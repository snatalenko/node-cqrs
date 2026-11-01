import { ObjectId, type Collection, type Db, type Document, type Filter } from 'mongodb';
import type { IContainer } from 'node-cqrs';
import {
	type EventQueryAfter,
	type AggregateEventsQueryParams,
	type DispatchPipelineBatch,
	type IDispatchPipelineProcessor,
	type IEvent,
	type IEventSet,
	type IEventStorageReader,
	type IEventStream,
	type IIdentifierProvider,
	type Identifier,
	isIdentifier,
	isSnapshotEvent
} from '../interfaces/index.ts';
import { parseSagaId } from '../utils/index.ts';
import { ConcurrencyError } from '../errors/index.ts';
import { assertFunction, assertIdentifier, assertString } from '../utils/assert.ts';
import { registerExitCleanup } from '../shared/registerExitCleanup.ts';

type EventDocument = Document & {
	_id: ObjectId;
	type: string;
	aggregateId?: ObjectId | string;
	aggregateVersion?: number;
	sagaOrigins?: Record<string, string>;
	payload: unknown;
	context?: unknown;
};

/**
 * Convert an identifier of any type to ObjectId.
 * Identifiers must have an ObjectId-compatible string representation.
 */
function toObjectId(id: Identifier): ObjectId {
	if (id instanceof ObjectId)
		return id;

	return new ObjectId(String(id));
}

function isHexObjectId(value: unknown): value is string {
	return typeof value === 'string' && value.length === 24 && /^[0-9a-f]{24}$/i.test(value);
}

function toObjectIdOrString(aggregateId: Identifier): ObjectId | string {
	if (isHexObjectId(aggregateId))
		return toObjectId(aggregateId);

	return String(aggregateId);
}

function toEvent(doc: EventDocument): IEvent {
	const { _id, aggregateId, ...rest } = doc;
	return {
		...rest,
		id: _id.toHexString(),
		...aggregateId && {
			aggregateId: aggregateId instanceof ObjectId ? aggregateId.toHexString() : aggregateId
		}
	};
}

function toEventDocument(event: IEvent): EventDocument {
	const { id, aggregateId, ...rest } = event;
	return {
		...rest,
		_id: isIdentifier(id) ? toObjectId(id) : new ObjectId(),
		...aggregateId && {
			aggregateId: toObjectIdOrString(aggregateId)
		}
	};
}

/**
 * MongoDB-backed event storage for node-cqrs.
 * Implements IEventStorageReader, IIdentifierProvider, and IDispatchPipelineProcessor.
 */
export class MongoEventStorage implements
	IEventStorageReader,
	IIdentifierProvider,
	IDispatchPipelineProcessor {

	static readonly EVENTS_COLLECTION = 'events';

	readonly #initPromise: Promise<{
		db: Db;
		collection: Collection<EventDocument>
	}>;

	constructor({
		eventStorageMongoDb,
		eventStorageMongoDbFactory,
		mongoEventStorageConfig,
		process
	}: Pick<IContainer,
		'eventStorageMongoDb' |
		'eventStorageMongoDbFactory' |
		'mongoEventStorageConfig' |
		'process'
	>) {
		if (!eventStorageMongoDb && !eventStorageMongoDbFactory)
			throw new TypeError('either eventStorageMongoDb or eventStorageMongoDbFactory argument required');
		if (!eventStorageMongoDb && eventStorageMongoDbFactory !== undefined)
			assertFunction(eventStorageMongoDbFactory, 'eventStorageMongoDbFactory');

		const collectionName = mongoEventStorageConfig?.collection ?? MongoEventStorage.EVENTS_COLLECTION;
		assertString(collectionName, 'mongoEventStorageConfig.collection');

		this.#initPromise = MongoEventStorage.#init(
			() => eventStorageMongoDb ?? eventStorageMongoDbFactory!(),
			collectionName
		);

		if (process) {
			registerExitCleanup(process, async () => {
				const { db } = await this.#initPromise;
				await db.client.close();
			});
		}
	}

	static async #init(factory: () => Promise<Db> | Db, collectionName: string): Promise<{
		db: Db;
		collection: Collection<EventDocument>
	}> {
		const db = await factory();
		const collection = db.collection<EventDocument>(collectionName);

		await Promise.all([
			collection.createIndex({ aggregateId: 1, aggregateVersion: 1 }, { unique: true, sparse: true }),
			collection.createIndex({ 'sagaOrigins.$**': 1 }),
			collection.createIndex({ type: 1, _id: 1 })
		]);

		return { db, collection };
	}

	// eslint-disable-next-line class-methods-use-this
	getNewId(): string {
		return new ObjectId().toHexString();
	}

	async commitEvents(events: IEventSet, options?: { ignoreConcurrencyError?: boolean }): Promise<IEventSet> {
		if (options?.ignoreConcurrencyError)
			throw new Error('ignoreConcurrencyError is not supported by MongoEventStorage');

		const { collection } = await this.#initPromise;

		const docs = events.map(toEventDocument);
		const insertedIds: ObjectId[] = [];

		try {
			for (const doc of docs) {
				await collection.insertOne(doc);
				insertedIds.push(doc._id);
			}
		}
		catch (err: unknown) {
			if (insertedIds.length)
				await collection.deleteMany({ _id: { $in: insertedIds } });

			if (typeof err === 'object' && err !== null && 'code' in err && (err as { code: number }).code === 11000)
				throw new ConcurrencyError('Concurrency conflict: duplicate event version');
			throw err;
		}

		docs.forEach((doc, i) => {
			(events as IEvent[])[i].id = doc._id.toHexString();
		});

		return events as IEvent[];
	}

	async* getAggregateEvents(aggregateId: Identifier, options?: AggregateEventsQueryParams): IEventStream {
		const { collection } = await this.#initPromise;

		const filter: Filter<EventDocument> = {
			aggregateId: toObjectIdOrString(aggregateId)
		};

		const snapshotVersion = options?.snapshot?.aggregateVersion;
		if (snapshotVersion !== undefined)
			filter.aggregateVersion = { $gt: snapshotVersion };

		const hasTypeFilter = options?.eventTypes !== undefined && options.eventTypes.length > 0;

		if (hasTypeFilter)
			filter.type = { $in: options!.eventTypes as string[] };

		const cursor = collection.find(filter, {
			sort: { aggregateVersion: 1 }
		});

		let lastDoc: EventDocument | undefined;
		for await (const doc of cursor) {
			lastDoc = doc;
			yield toEvent(doc);
		}

		if (options?.tail === 'last' && hasTypeFilter) {
			const tailFilter: Filter<EventDocument> = {
				aggregateId: toObjectIdOrString(aggregateId),
				...snapshotVersion && {
					aggregateVersion: { $gt: snapshotVersion }
				}
			};

			const tailDoc = await collection.findOne(tailFilter, {
				sort: { aggregateVersion: -1 }
			});

			if (tailDoc && (!lastDoc || tailDoc._id.toHexString() !== lastDoc._id.toHexString()))
				yield toEvent(tailDoc);
		}
	}

	async* getSagaEvents(sagaId: Identifier, { beforeEvent }: { beforeEvent: IEvent }): IEventStream {
		assertIdentifier(beforeEvent?.id, 'beforeEvent.id');

		const { sagaDescriptor, originEventId } = parseSagaId(sagaId);

		if (beforeEvent.sagaOrigins?.[sagaDescriptor] !== originEventId)
			throw new TypeError('beforeEvent.sagaOrigins does not match sagaId');

		const { collection } = await this.#initPromise;

		const originObjectId = toObjectId(originEventId);
		const beforeObjectId = toObjectId(beforeEvent.id);
		const [originDoc, beforeDoc] = await Promise.all([
			collection.findOne({ _id: originObjectId }),
			collection.findOne({ _id: beforeObjectId })
		]);

		if (!originDoc)
			throw new Error(`origin event ${originEventId} not found`);

		if (!beforeDoc)
			throw new Error(`beforeEvent ${beforeEvent.id} not found`);

		const filter: Filter<EventDocument> = {
			$or: [
				{ _id: originObjectId },
				{
					[`sagaOrigins.${sagaDescriptor}`]: originEventId,
					_id: {
						$gt: originObjectId,
						$lt: beforeObjectId
					}
				}
			]
		};

		const cursor = collection.find(filter, {
			sort: { _id: 1 }
		});

		for await (const doc of cursor)
			yield toEvent(doc);
	}

	async* getEventsByTypes(eventTypes: Readonly<string[]>, options?: EventQueryAfter): IEventStream {
		const afterEventId = options?.afterEvent?.id;
		if (options?.afterEvent)
			assertIdentifier(afterEventId, 'options.afterEvent.id');

		const { collection } = await this.#initPromise;

		const filter: Filter<EventDocument> = {
			type: { $in: eventTypes }
		};

		if (afterEventId !== undefined)
			filter._id = { $gt: toObjectId(afterEventId) };

		const cursor = collection.find(filter, {
			sort: { _id: 1 }
		});

		for await (const doc of cursor)
			yield toEvent(doc);
	}

	/**
	 * Processes a batch of dispatch pipeline items, commits the events to MongoDB,
	 * and returns the original batch.
	 *
	 * This method is part of the `IDispatchPipelineProcessor` interface.
	 */
	async process(batch: DispatchPipelineBatch): Promise<DispatchPipelineBatch> {
		const events: IEvent[] = [];
		for (const { event } of batch) {
			if (!event)
				throw new Error('Event batch does not contain `event`');

			if (!isSnapshotEvent(event))
				events.push(event);
		}

		if (!events.length)
			return batch;

		await this.commitEvents(events, {
			ignoreConcurrencyError: batch[0]?.ignoreConcurrencyError
		});

		return batch;
	}
}
