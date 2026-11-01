import { randomUUID } from 'node:crypto';
import type { Statement, Database } from 'better-sqlite3';
import {
	type IIdentifierProvider,
	type IEvent,
	type IEventSet,
	type EventQueryAfter,
	type IEventStorageReader,
	type IEventStream,
	type Identifier,
	type IDispatchPipelineProcessor,
	type DispatchPipelineBatch,
	type DispatchPipelineEnvelope,
	type AggregateEventsQueryParams,
	isSnapshotEvent
} from '../interfaces/index.ts';
import { parseSagaId, serializeEvent } from '../utils/index.ts';
import { ConcurrencyError } from '../errors/index.ts';
import { AbstractSqliteAccessor } from './AbstractSqliteAccessor.ts';
import { assertGuidIdentifier, guid, bufferToGuid } from './utils/index.ts';

type EventRow = {
	id: Buffer;
	aggregate_id: Buffer | null;
	aggregate_version: number | null;
	type: string;
	data: string;
	meta: string | null;
	rowid: number;
	saga_origins: string | null;
};

type RowidRow = {
	rowid: number;
};

function extractMeta(envelope: DispatchPipelineEnvelope): Record<string, unknown> | null {
	const { event: _event, ignoreConcurrencyError: _ignore, ...rest } = envelope;
	if (Object.keys(rest).length === 0)
		return null;

	return rest;
}

function reconstructEvent(row: EventRow): Readonly<IEvent> {
	const data = JSON.parse(row.data);
	const event: IEvent = {
		id: bufferToGuid(row.id),
		...data
	};

	if (row.saga_origins)
		event.sagaOrigins = JSON.parse(row.saga_origins) as Record<string, string>;

	return event;
}

export class SqliteEventStorage extends AbstractSqliteAccessor implements
	IEventStorageReader,
	IIdentifierProvider,
	IDispatchPipelineProcessor {

	#insertEventQuery!: Statement<[Buffer, Buffer | null, number | null, string, string, string | null]>;
	#insertSagaRefQuery!: Statement<[string, Buffer, Buffer]>;
	#checkConcurrencyQuery!: Statement<[Buffer, number], 1 | null>;
	#getRowidQuery!: Statement<[Buffer], RowidRow>;
	#getAggregateEventsQuery!: Statement<[{
		aggregateId: Buffer;
		afterVersion: number | null;
		eventTypes: string | null;
		tail: string | null;
	}], EventRow>;
	#getSagaEventsQuery!: Statement<[{
		sagaDescriptor: string;
		originId: Buffer;
		originRowid: number;
		beforeRowid: number;
	}], EventRow>;
	#getEventsByTypesQuery!: Statement<[number], EventRow>;

	protected initialize(db: Database) {
		db.pragma('foreign_keys = ON');

		db.exec(`CREATE TABLE IF NOT EXISTS tbl_events (
			id BLOB PRIMARY KEY,
			aggregate_id BLOB,
			aggregate_version INTEGER,
			type TEXT NOT NULL,
			data JSON NOT NULL,
			meta JSON
		)`);

		db.exec(`CREATE TABLE IF NOT EXISTS tbl_event_sagas (
			saga_descriptor TEXT NOT NULL,
			origin_id BLOB NOT NULL,
			event_id BLOB NOT NULL,
			PRIMARY KEY (saga_descriptor, origin_id, event_id),
			FOREIGN KEY (event_id) REFERENCES tbl_events(id)
		)`);

		db.exec('CREATE INDEX IF NOT EXISTS idx_events_aggregate_id ON tbl_events (aggregate_id)');
		db.exec('CREATE INDEX IF NOT EXISTS idx_event_sagas_event_id ON tbl_event_sagas (event_id)');

		this.#insertEventQuery = db.prepare(`
			INSERT INTO tbl_events (id, aggregate_id, aggregate_version, type, data, meta)
			VALUES (?, ?, ?, ?, ?, ?)
		`);

		this.#insertSagaRefQuery = db.prepare(`
			INSERT INTO tbl_event_sagas (saga_descriptor, origin_id, event_id)
			VALUES (?, ?, ?)
		`);

		this.#checkConcurrencyQuery = db.prepare(`
			SELECT 1 FROM tbl_events
			WHERE aggregate_id = ? AND aggregate_version = ?
			LIMIT 1
		`);

		this.#getRowidQuery = db.prepare(`
			SELECT rowid FROM tbl_events WHERE id = ?
		`);

		this.#getAggregateEventsQuery = db.prepare(`
			WITH tail AS (
				SELECT id AS tail_id
				FROM tbl_events
				WHERE aggregate_id = @aggregateId
					AND (@afterVersion IS NULL OR aggregate_version > @afterVersion)
				ORDER BY rowid DESC
				LIMIT 1
			)
			SELECT
				e.id,
				e.aggregate_id,
				e.aggregate_version,
				e.type,
				e.data,
				e.meta,
				e.rowid,
				NULLIF(
					json_group_object(sr.saga_descriptor, lower(hex(sr.origin_id)))
						FILTER (WHERE sr.saga_descriptor IS NOT NULL),
					'{}'
				) AS saga_origins
			FROM tbl_events e
			CROSS JOIN tail
			LEFT JOIN tbl_event_sagas sr
				ON sr.event_id = e.id
			WHERE e.aggregate_id = @aggregateId
				AND (@afterVersion IS NULL OR e.aggregate_version > @afterVersion)
				AND (
					@eventTypes IS NULL
					OR e.type IN (SELECT value FROM json_each(@eventTypes))
					OR (@tail = 'last' AND e.id = tail.tail_id)
				)
			GROUP BY e.id, e.aggregate_id, e.aggregate_version, e.type, e.data, e.meta, e.rowid
			ORDER BY e.rowid
		`);

		this.#getSagaEventsQuery = db.prepare(`
			SELECT
				e.id,
				e.aggregate_id,
				e.aggregate_version,
				e.type,
				e.data,
				e.meta,
				e.rowid,
				NULLIF(
					json_group_object(all_sr.saga_descriptor, lower(hex(all_sr.origin_id)))
						FILTER (WHERE all_sr.saga_descriptor IS NOT NULL),
					'{}'
				) AS saga_origins
			FROM tbl_events e
			LEFT JOIN tbl_event_sagas sr
				ON sr.event_id = e.id
				AND sr.saga_descriptor = @sagaDescriptor
				AND sr.origin_id = @originId
			LEFT JOIN tbl_event_sagas all_sr
				ON all_sr.event_id = e.id
			WHERE e.rowid >= @originRowid AND e.rowid < @beforeRowid
				AND (e.id = @originId OR sr.event_id IS NOT NULL)
			GROUP BY e.id, e.aggregate_id, e.aggregate_version, e.type, e.data, e.meta, e.rowid
			ORDER BY e.rowid
		`);

		this.#getEventsByTypesQuery = db.prepare(`
			SELECT
				e.id,
				e.aggregate_id,
				e.aggregate_version,
				e.type,
				e.data,
				e.meta,
				e.rowid,
				NULLIF(
					json_group_object(sr.saga_descriptor, lower(hex(sr.origin_id)))
						FILTER (WHERE sr.saga_descriptor IS NOT NULL),
					'{}'
				) AS saga_origins
			FROM tbl_events e
			LEFT JOIN tbl_event_sagas sr
				ON sr.event_id = e.id
			WHERE e.rowid > ?
			GROUP BY e.id, e.aggregate_id, e.aggregate_version, e.type, e.data, e.meta, e.rowid
			ORDER BY e.rowid
		`);

	}

	// eslint-disable-next-line class-methods-use-this
	getNewId(): string {
		return randomUUID().replaceAll('-', '');
	}

	async commitEvents(events: IEventSet, options?: {
		ignoreConcurrencyError?: boolean;
		meta?: Record<string, unknown> | null;
	}): Promise<IEventSet> {
		const metaJson = options?.meta ? JSON.stringify(options.meta) : null;

		await this.runExclusively(db => db.transaction(() => {
			for (const event of events) {
				if (event.aggregateId !== undefined)
					assertGuidIdentifier(event.aggregateId, 'event.aggregateId');

				if (!options?.ignoreConcurrencyError && event.aggregateId && event.aggregateVersion !== undefined) {
					const conflict = this.#checkConcurrencyQuery.get(guid(event.aggregateId), event.aggregateVersion);
					if (conflict)
						throw new ConcurrencyError(`Duplicate aggregateVersion ${event.aggregateVersion} for aggregate ${event.aggregateId}`);
				}

				const { sagaOrigins, id, ...eventData } = event;
				assertGuidIdentifier(id, 'event.id');
				const eventId = guid(id);

				this.#insertEventQuery.run(
					eventId,
					event.aggregateId !== undefined ? guid(event.aggregateId) : null,
					event.aggregateVersion ?? null,
					event.type,
					serializeEvent(eventData),
					metaJson
				);

				if (sagaOrigins) {
					for (const [descriptor, originId] of Object.entries(sagaOrigins)) {
						assertGuidIdentifier(originId, `event.sagaOrigins.${descriptor}`);
						this.#insertSagaRefQuery.run(
							descriptor,
							guid(originId),
							eventId
						);
					}
				}
			}
		})());

		return events;
	}

	async* getAggregateEvents(aggregateId: Identifier, options?: AggregateEventsQueryParams): IEventStream {
		assertGuidIdentifier(aggregateId, 'aggregateId');

		const rows = await this.runExclusively(() => this.#getAggregateEventsQuery.all({
			aggregateId: guid(aggregateId),
			afterVersion: options?.snapshot?.aggregateVersion ?? null,
			eventTypes: options?.eventTypes
				? JSON.stringify(options.eventTypes)
				: null,
			tail: options?.tail ?? null
		}));

		for (const row of rows)
			yield reconstructEvent(row);
	}

	async* getSagaEvents(sagaId: Identifier, { beforeEvent }: { beforeEvent: IEvent }): IEventStream {
		const beforeEventId = beforeEvent?.id;
		assertGuidIdentifier(beforeEventId, 'beforeEvent.id');

		const { sagaDescriptor, originEventId } = parseSagaId(sagaId);
		if (beforeEvent.sagaOrigins?.[sagaDescriptor] !== originEventId)
			throw new TypeError('beforeEvent.sagaOrigins does not match sagaId');

		const rows = await this.runExclusively(() => {
			const originRowid = this.#getRowidQuery.get(guid(originEventId));
			if (!originRowid)
				throw new Error(`origin event ${originEventId} not found`);

			const beforeRowid = this.#getRowidQuery.get(guid(beforeEventId));
			if (!beforeRowid)
				throw new Error(`beforeEvent ${beforeEventId} not found`);

			return this.#getSagaEventsQuery.all({
				sagaDescriptor,
				originId: guid(originEventId),
				originRowid: originRowid.rowid,
				beforeRowid: beforeRowid.rowid
			});
		});

		for (const row of rows)
			yield reconstructEvent(row);
	}

	async* getEventsByTypes(eventTypes: Readonly<string[]>, options?: EventQueryAfter): IEventStream {
		const lastEventId = options?.afterEvent?.id;
		if (options?.afterEvent)
			assertGuidIdentifier(lastEventId, 'options.afterEvent.id');

		const rows = await this.runExclusively(() => {
			let afterRowid = 0;
			if (lastEventId) {
				const row = this.#getRowidQuery.get(guid(lastEventId));
				if (!row)
					return [];

				afterRowid = row.rowid;
			}

			return this.#getEventsByTypesQuery.all(afterRowid);
		});

		for (const row of rows) {
			if (eventTypes.includes(row.type))
				yield reconstructEvent(row);
		}
	}

	async process(batch: DispatchPipelineBatch): Promise<DispatchPipelineBatch> {
		const events: IEvent[] = [];
		for (const item of batch) {
			if (!item.event)
				throw new Error('Event batch does not contain `event`');

			if (!isSnapshotEvent(item.event))
				events.push(item.event);
		}

		if (!events.length)
			return batch;

		const meta = extractMeta(batch[0]);
		const ignoreConcurrencyError = batch[0]?.ignoreConcurrencyError;

		await this.commitEvents(events, { ignoreConcurrencyError, meta });

		return batch;
	}

}
