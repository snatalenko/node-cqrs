import { setFlagsFromString } from 'node:v8';
import { runInNewContext } from 'node:vm';
import type * as Comlink from 'comlink';
import { AsyncSqliteStatement } from '../../../src/sqlite-workers/AsyncSqliteStatement.ts';
import type { ISqliteWorkerApi } from '../../../src/sqlite-workers/protocol.ts';

// Jest does not run with --expose-gc, so the collector is exposed for this suite only
setFlagsFromString('--expose-gc');
const collectGarbage: () => void = runInNewContext('gc');

/** Finalization callbacks run some time after a collection, so collect until the condition is met */
async function collectUntil(isDone: () => boolean) {
	for (let attempt = 0; attempt < 100 && !isDone(); attempt++) {
		collectGarbage();
		await new Promise(resolve => setTimeout(resolve, 10));
	}
}

function createWorkerApi(releasePrepared: (handle: number) => unknown = async () => undefined) {
	return {
		allPrepared: jest.fn(async () => [{ id: 1 }]),
		releasePrepared: jest.fn(releasePrepared)
	};
}

type WorkerApiMock = ReturnType<typeof createWorkerApi>;

const asRemote = (workerApi: WorkerApiMock) => workerApi as unknown as Comlink.Remote<ISqliteWorkerApi>;

/** Query as a caller that prepares a statement for one use and does not keep it */
async function queryOnce(workerApi: WorkerApiMock, handle: number) {
	const statement = new AsyncSqliteStatement(asRemote(workerApi), handle);
	return statement.all();
}

describe('AsyncSqliteStatement', () => {

	it('releases the worker statement once the statement is no longer referenced', async () => {
		const workerApi = createWorkerApi();

		await expect(queryOnce(workerApi, 7)).resolves.toEqual([{ id: 1 }]);
		await collectUntil(() => workerApi.releasePrepared.mock.calls.length > 0);

		expect(workerApi.releasePrepared).toHaveBeenCalledTimes(1);
		expect(workerApi.releasePrepared).toHaveBeenCalledWith(7);
	});

	it('keeps the worker statement while the statement is referenced', async () => {
		const workerApi = createWorkerApi();
		const droppedWorkerApi = createWorkerApi();
		const statement = new AsyncSqliteStatement(asRemote(workerApi), 7);

		// A dropped statement being released shows that collection has run
		await queryOnce(droppedWorkerApi, 8);
		await collectUntil(() => droppedWorkerApi.releasePrepared.mock.calls.length > 0);

		expect(droppedWorkerApi.releasePrepared).toHaveBeenCalledWith(8);
		expect(workerApi.releasePrepared).not.toHaveBeenCalled();
		await expect(statement.all()).resolves.toEqual([{ id: 1 }]);
	});

	it('ignores a release that fails, as it does once the worker is disposed', async () => {
		const unhandled = jest.fn();
		process.on('uncaughtException', unhandled);
		process.on('unhandledRejection', unhandled);

		try {
			// A released Comlink proxy throws synchronously on access
			const disposedWorkerApi = createWorkerApi(() => {
				throw new Error('Proxy has been released and is not useable');
			});
			const stoppedWorkerApi = createWorkerApi(async () => {
				throw new Error('Worker terminated');
			});

			await queryOnce(disposedWorkerApi, 7);
			await queryOnce(stoppedWorkerApi, 8);
			await collectUntil(() => disposedWorkerApi.releasePrepared.mock.calls.length > 0
				&& stoppedWorkerApi.releasePrepared.mock.calls.length > 0);
			await new Promise(resolve => setTimeout(resolve, 10));

			expect(disposedWorkerApi.releasePrepared).toHaveBeenCalledWith(7);
			expect(stoppedWorkerApi.releasePrepared).toHaveBeenCalledWith(8);
			expect(unhandled).not.toHaveBeenCalled();
		}
		finally {
			process.off('uncaughtException', unhandled);
			process.off('unhandledRejection', unhandled);
		}
	});
});
