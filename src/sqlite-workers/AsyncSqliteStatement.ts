import * as Comlink from 'comlink';
import type {
	SqliteRunResult,
	ISqliteWorkerApi,
	SqliteWorkerQueryParams,
	SqliteWorkerStatementHandle
} from './protocol.ts';

type AsyncSqliteStatementParams<BindParameters extends unknown[]> =
	SqliteWorkerQueryParams & (BindParameters | Record<string, unknown>);

/** The worker keeps a prepared statement until told to release it, which is once its proxy is collected */
const collectedStatements = new FinalizationRegistry<() => Promise<void>>(release => {
	// The worker may be gone by then, along with its statements
	release().catch(() => undefined);
});

export class AsyncSqliteStatement<
	BindParameters extends unknown[] = unknown[],
	Result = unknown
> {

	readonly #workerApi: Comlink.Remote<ISqliteWorkerApi>;
	readonly #handle: SqliteWorkerStatementHandle;

	constructor(
		workerApi: Comlink.Remote<ISqliteWorkerApi>,
		handle: SqliteWorkerStatementHandle
	) {
		this.#workerApi = workerApi;
		this.#handle = handle;

		// The callback must not reference `this`, or the statement would never be collected
		collectedStatements.register(this, async () => workerApi.releasePrepared(handle));
	}

	async all<TRow = Result>(params?: AsyncSqliteStatementParams<BindParameters>): Promise<TRow[]> {
		return this.#workerApi.allPrepared(this.#handle, params) as Promise<TRow[]>;
	}

	async get<TRow = Result>(params?: AsyncSqliteStatementParams<BindParameters>): Promise<TRow | undefined> {
		return this.#workerApi.getPrepared(this.#handle, params) as Promise<TRow | undefined>;
	}

	async run(params?: AsyncSqliteStatementParams<BindParameters>): Promise<SqliteRunResult> {
		return this.#workerApi.runPrepared(this.#handle, params);
	}
}
