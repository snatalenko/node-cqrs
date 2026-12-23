node-cqrs
=========

[![Version](https://img.shields.io/npm/v/node-cqrs.svg)](https://www.npmjs.com/package/node-cqrs)
[![Tests](https://github.com/snatalenko/node-cqrs/actions/workflows/tests.yml/badge.svg?branch=master&event=push)](https://github.com/snatalenko/node-cqrs/actions/workflows/tests.yml)
[![Audit](https://github.com/snatalenko/node-cqrs/actions/workflows/audit.yml/badge.svg?branch=master)](https://github.com/snatalenko/node-cqrs/actions/workflows/audit.yml)
[![Coverage](https://coveralls.io/repos/github/snatalenko/node-cqrs/badge.svg?branch=master)](https://coveralls.io/github/snatalenko/node-cqrs?branch=master)
[![Downloads](https://img.shields.io/npm/dm/node-cqrs.svg)](https://www.npmjs.com/package/node-cqrs)
[![License](https://img.shields.io/github/license/snatalenko/node-cqrs.svg)](https://github.com/snatalenko/node-cqrs)

TypeScript building blocks for CQRS and Event Sourcing with aggregates, sagas, projections, dependency injection,
and pluggable persistence and messaging.

<p align="center">
  <img src="docs/images/logo.svg" width="250" alt="node-cqrs">
</p>

## Features

The framework supports both single-process and distributed CQRS applications. In distributed deployments,
it helps prevent conflicting writes, deliver events across instances, and restore read models
after interruptions.

`node-cqrs` provides the storage, messaging, and coordination code for these cases. You choose which
parts to use and which to implement yourself.

- **Plain JavaScript objects** - Serialize, log, and send commands and events with your existing tools.
- **Concurrency control** - Skip writing per-aggregate command queues and version checks. The framework
  handles command ordering within a process and shared event stores detect conflicting writes.
- **Projection recovery** - Persistent views resume from checkpoints and skip events they've already
  processed, so you can restart without rebuilding each view from scratch.
- **Storage adapters** - Use [built-in adapters](#infrastructure) for SQLite, PostgreSQL, or MongoDB
  to store events and views, or keep views in Redis.
- **Cross-instance delivery** - Route commands and events through RabbitMQ or use the PostgreSQL
  [event feed](#event-feeds) to distribute events without running a broker.
- **Interchangeable components** - [Small interfaces](#messages-and-replacement-points) let you swap
  databases or connect your own message broker without rewriting your domain logic.

## Installation

The quick start requires Node.js 18 or later. You can run it without a database or message broker.

```bash
npm install node-cqrs
```

To use a database or RabbitMQ, install the matching driver listed under [Infrastructure](#infrastructure).

The [browser example](examples/browser/README.md) uses the core library. Database adapters, RabbitMQ, and
worker threads require Node.js.

## Quick Start

The example uses `.exposes()` from node-cqrs 1.3. On 1.2.x, replace the two-line projection registration
with `builder.registerProjection(UsersProjection, 'users');`.

Save this as `users.mjs`. It creates a user, saves the `userCreated` event in memory, and looks up the user
by ID. The data disappears when the process exits.

```js
import { AbstractAggregate, AbstractProjection, ContainerBuilder, InMemoryEventStorage } from 'node-cqrs';

class UserAggregate extends AbstractAggregate {
	createUser({ username }) {
		// Enforce business rules before emitting events.
		if (!username.trim())
			throw new Error('Username is required');

		this.emit('userCreated', { username });
	}
}

class UsersProjection extends AbstractProjection {
	userCreated({ aggregateId, payload }) {
		return this.view.create(aggregateId, payload);
	}
}

const builder = new ContainerBuilder();
builder.register(InMemoryEventStorage);
builder.registerAggregate(UserAggregate);
builder.registerProjection(UsersProjection).exposes(p => p.view, 'users');

const container = builder.container();
const users = container.users; // Accessing the view starts the projection.

const [created] = await container.commandBus.send({
	type: 'createUser',
	payload: { username: 'alice' }
});

// Wait for the in-memory projection before reading the view.
await container.eventStore.drain();
console.log(await users.get(created.aggregateId));
```

```console
$ node users.mjs
{ username: 'alice' }
```

The [TypeScript example](examples/user-domain-ts/index.ts) adds commands to rename a user and change a
password. Run it directly on Node.js 24 or later. On earlier versions, compile it first or use a TypeScript loader.

## How It Fits Together

**CQRS** (Command Query Responsibility Segregation) means you use separate code to change data and to
read it. In the example, `createUser` asks for a change. The query `users.get(id)` reads the result.

**Event sourcing** keeps a history of changes as a sequence of events. If Alice changes her username,
the event store keeps both `userCreated` and `userRenamed`. The user directory only needs to show her current name.

![The command bus routes createUser to an aggregate. The event store saves userCreated and the event bus delivers it to a projection that updates the users view.](docs/images/node-cqrs-flow.svg)

1. The command bus routes `createUser` to the [aggregate](#aggregates). Its `createUser` method checks the
   username and emits `userCreated`.
2. The event store saves the event. The event bus delivers it to subscribers, which can react independently.
3. The [projection](#projections-and-views) handles `userCreated` and adds a record to the `users` view.
   Queries read that view directly.
4. A [saga](#sagas) can respond to the same `userCreated` event by sending a `sendWelcomeEmail` command.

## Deployment Patterns

### Single Instance

Run commands, projections, and queries in one process. Use the in-memory setup from the
[Quick Start](#quick-start) for tests, or [SQLite](src/sqlite) to keep events and views across restarts.

![One node uses its own event store and view.](docs/images/deployment-single.svg)

### Shared Event Storage and Views

Use this when any instance should be able to serve the same queries. Each instance projects its own
commits into a shared view. [PostgreSQL](src/postgresql) and [MongoDB](src/mongodb) support both event
storage and views. You can also keep the shared view in [Redis](src/redis).

![Two nodes read and update the same view and share one event store.](docs/images/deployment-shared-view.svg)

### Shared Event Storage, Independent Views

Keep a view in memory or in [SQLite](src/sqlite) on each instance for local reads. To keep the views
current, deliver commits from other instances through the [PostgreSQL event feed](src/postgresql/README.md#multiple-application-instances)
or, for a shared MongoDB store, the [RabbitMQ event bridge](src/rabbitmq/README.md#event-bridge-for-a-shared-event-store).

![Each node maintains its own view from a shared event history.](docs/images/deployment-local-views.svg)

### Independent Event Storage and Views

Use this when services own separate event histories. Route each aggregate's commands to the service
that owns it. An event bus such as [RabbitMQ](src/rabbitmq/README.md#events) delivers events to subscribers without
replicating the stores. If a view depends on another service's events, plan how to replay them.

![Each node owns its event store and view. Both exchange events through an event bus such as RabbitMQ.](docs/images/deployment-rabbitmq.svg)

## Messages And Replacement Points

Commands and events are plain objects. A message needs only a type and payload; identifiers, context, aggregate
versions, and saga origins are added when the workflow needs them:

```ts
type Message<TPayload> = {
	type: string;
	aggregateId?: Identifier;
	payload: TPayload;
	context?: unknown;
};

const command: Message<{ username: string }> = {
	type: 'createUser',
	payload: { username: 'alice' }
};
```

Library blocks are similarly narrow. For example, a projection only needs a view and three lifecycle methods:

```ts
interface Projection<TView> {
	readonly view: TView;
	subscribe(eventStore: IObservable): void | Promise<void>;
	restore(eventStore: IEventStorageReader): void | Promise<void>;
	project(event: IEvent): void | Promise<void>;
}
```

Applications can implement these contracts directly or extend the supplied base classes:

| Contract | Replace it to customize |
|---|---|
| [`ICommandBus`](src/interfaces/ICommandBus.ts) | Command transport and routing |
| [`IEventBus`](src/interfaces/IEventBus.ts) | Event broadcast and worker queues |
| [`IEventStorageReader`](src/interfaces/IEventStorageReader.ts) | Aggregate, saga, and projection event reads |
| [`IDispatchPipelineProcessor`](src/interfaces/IDispatchPipelineProcessor.ts) | Persistence, encoding, validation, or event augmentation |
| [`IProjection`](src/interfaces/IProjection.ts) | Projection routing and view ownership |
| [`IViewLocker`](src/interfaces/IViewLocker.ts) | Projection restore coordination |
| [`IEventTracker`](src/interfaces/IEventTracker.ts) | Event deduplication, projection checkpoints, and awaiting projected events; replaces the deprecated `IEventLocker` |

The [framework-free example](examples/user-domain-framework-free/index.ts) implements the core interfaces without
using the supplied aggregate or projection base classes.

## Aggregates

`AbstractAggregate` maps public method names to command types. This aggregate handles a `createUser` command and
emits a `userCreated` event:

```ts
class UserAggregate extends AbstractAggregate {
	createUser(payload: { username: string }) {
		this.emit('userCreated', { username: payload.username });
	}
}
```

Override `static handles` when command types should be declared explicitly.

### Aggregate State

State is rebuilt by applying the aggregate's historical events. Keep mutation deterministic and validate in the
command method before emitting a new event:

```ts
class UserState {
	username!: string;

	userCreated(event: IEvent<{ username: string }>) {
		this.username = event.payload.username;
	}

	userRenamed(event: IEvent<{ username: string }>) {
		this.username = event.payload.username;
	}
}

class UserAggregate extends AbstractAggregate<UserState> {
	protected readonly state = new UserState();

	renameUser(payload: { username: string }) {
		if (payload.username === this.state.username)
			throw new Error('Username is unchanged');

		this.emit('userRenamed', payload);
	}
}
```

Constructor dependencies are resolved from the container, so domain behavior can use application services
without service locators:

```ts
type UserAggregateOptions = IAggregateConstructorParams<void> & {
	authService?: AuthService;
};

class UserAggregate extends AbstractAggregate {
	readonly #authService: AuthService;

	constructor({ authService, ...options }: UserAggregateOptions) {
		super(options);
		if (!authService)
			throw new TypeError('authService is required');

		this.#authService = authService;
	}
}

interface AggregateContainer extends IContainer {
	authService: AuthService;
}

const builder = new ContainerBuilder<AggregateContainer>();
builder.register(AuthService).as('authService');
builder.registerAggregate(UserAggregate);
```

## Projections And Views

`AbstractProjection` maps event types to methods in the same way:

```ts
class UsersProjection extends AbstractProjection<Map<Identifier, UserRecord>> {
	constructor() {
		super({ view: new Map() });
	}

	userCreated(event: IEvent<UserRecord>) {
		this.view.set(event.aggregateId!, event.payload);
	}
}
```

Override `static handles` to declare event types explicitly.

Expose a projection view through the typed container and wait for startup restoration before serving reads:

```ts
interface AppContainer extends IContainer {
	usersView: Map<Identifier, UserRecord>;
}

const builder = new ContainerBuilder<AppContainer>();
builder.registerProjection(UsersProjection, 'usersView');

const container = builder.container();
await Promise.all(container.restorePromises ?? []);

const usersView = container.usersView;
```

Persistent projection implementations provide restore locking, event deduplication, and checkpoints. Their exact
transaction and retry guarantees are documented by each infrastructure module.

The restore checkpoint is saved by restoration only. Runtime events are marked as processed but do not move the
checkpoint, since events processed concurrently can complete out of order. Restoration replays events after the
checkpoint, skips those already processed, projects the ones missed at runtime, and saves the last restored event;
when it fails, the last event restored before the failure is saved. When runtime events cannot complete out of
order, for example in the `sequential` projection mode with a single instance, override `shouldRecordLastEvent()`
to return `true` so that runtime events also save the checkpoint and shorten the next restoration.

When the view implements `ITransactionalView`, as the SQLite and PostgreSQL views do, the projection processes each
runtime event within `view.runInTransaction()`: the view changes and the processed marker are committed together,
or rolled back when the handler fails.

By default, runtime events are projected concurrently, so handlers awaiting asynchronous work, or transactions
committed on separate connections, can complete in a different order than events were received. When a projection
depends on the order of events, set `projectionMode` in the constructor parameters, or assign `this.projectionMode`
in the derived class constructor:

| `projectionMode` | Behavior |
|---|---|
| `'concurrent'` (default) | Events are projected as they are received, without waiting for each other |
| `'per-aggregate'` | Events of the same aggregate are projected one at a time, in the order they are received; events of different aggregates are projected concurrently, and events without `aggregateId` form a queue of their own |
| `'sequential'` | All events are projected one at a time, in the order they are received |

```ts
class UsersProjection extends AbstractProjection<UsersView> {
	constructor() {
		super({ view: new UsersView(), projectionMode: 'per-aggregate' });
	}
}
```

Use `'per-aggregate'` when each handler only depends on earlier events of the same aggregate, and `'sequential'` when
the view combines data across aggregates. The ordering applies within one projection instance; another application
instance can still project the same events concurrently. Restoration always projects events sequentially.

### Repeated Events

The same event can reach a projection more than once: from restoration and from an [event feed](#event-feeds), or
through a message broker redelivering it. Persistent views skip events already projected using their event tracker.
Projections whose view does not track events, such as in-memory views, get an in-process event tracker instead. It
remembers the IDs of the most recently projected events and skips repeated ones, as well as an event repeated while
it is still being projected. An event whose handler fails is not remembered, so it is projected again when
redelivered. Events without an ID are always projected.

The number of remembered IDs is set by `DEDUPLICATION_WINDOW`, `10_000` by default. Override it in a projection
class, or change the default for all of them before projections are created; `0` disables the in-process tracker:

```ts
class UsersProjection extends AbstractProjection<Map<Identifier, UserRecord>> {
	static DEDUPLICATION_WINDOW = 50_000;
}

AbstractProjection.DEDUPLICATION_WINDOW = 0; // projections without their own setting keep every repeated event
```

Raise the window when an event can be repeated after many other events were projected, for example when
restoration overlaps a heavy stream of events committed by other instances.

### Awaiting Projected Events

Projections update their views asynchronously: a command resolves once its events are stored, while projections
process them shortly after. Most of the time this is unnoticeable, but sometimes the next step depends on a view
being up to date. For example, an API handler returns the record it has just created, a receptor sends an email
using data from another projection's view, or one projection reads another one's view while handling the same event.

In such cases, wait until the projection has processed the events in question with `eventTracker.waitFor(eventIds)`.
Projections backed by the SQLite, PostgreSQL, MongoDB, or Redis views provide an event tracker shared across
processes, and other projections an in-process one; expose it on the container next to the view:

```ts
interface AppContainer extends IContainer {
	usersView: SqliteObjectView<UserRecord>;
	usersViewTracker: IEventTracker;
}

builder.registerProjection(UsersProjection, 'usersView')
	.exposes(p => p.eventTracker, 'usersViewTracker');

const events: IEventSet = await container.commandBus.send('createUser', undefined, { payload });
const userCreated = events.find(e => e.type === 'userCreated')!;
await container.usersViewTracker.waitFor(userCreated.id!, { timeout: 5_000 });

const user = await container.usersView.get(userCreated.aggregateId!);
```

`waitFor` accepts one or more event IDs. Pass IDs of events the projection handles: waiting for any other event
lasts until the timeout. It rejects when the projection of any of the events fails, on timeout, or when the
`signal` is aborted. It guarantees completion only: by the time it resolves, the view may already reflect
subsequent events.

The timeout can be set per call with the `timeout` option. Defaults are stored in static properties of
`EventProgressTracker`, used by the event trackers of the SQLite, PostgreSQL, MongoDB, and Redis views. Change them
before views are created:

```ts
EventProgressTracker.DEFAULT_TIMEOUT = 30_000;          // wait timeout, in milliseconds; `0` disables it
EventProgressTracker.DEFAULT_POLL_INTERVAL = 50;        // initial interval of polling events projected by other processes, in milliseconds
EventProgressTracker.DEFAULT_MAX_POLL_INTERVAL = 1_000; // maximum polling interval the initial one grows to, in milliseconds
```

The in-memory and RabbitMQ event buses run all handlers of an event concurrently, so a handler waiting for another
projection does not prevent that projection from processing the same event. When one projection needs data at the
exact state of an event, handling that event in the projection itself is usually simpler than waiting for another one.

Events projected in the same process resolve waits immediately. Events projected by other processes sharing the same
storage are found by checking the event lock table once the wait starts, then polling it with an interval doubling
from `DEFAULT_POLL_INTERVAL` up to `DEFAULT_MAX_POLL_INTERVAL` while waits are pending. Projection failures reject
waits only in the process where they occur; other processes keep waiting until the event is projected or the wait
times out.

Projections whose view does not track events, such as the default in-memory view, provide the in-process event
tracker described in [Repeated Events](#repeated-events), so `waitFor` works for them too.
`projection.eventTracker` is `null` when the projection has no event tracker, for example when its
`DEDUPLICATION_WINDOW` is `0`. Its type follows the view type: it is non-nullable when the view implements
`IEventTracker`, so exposing it under a non-nullable container alias type-checks only for such projections.

## Sagas

Sagas coordinate multi-step work by handling events and producing follow-up commands:

```ts
class WelcomeEmailSaga extends AbstractSaga {
	userSignedUp(event: IEvent<{ email: string }>) {
		this.enqueue('sendWelcomeEmail', undefined, {
			email: event.payload.email
		});
	}
}

builder.registerSaga(WelcomeEmailSaga);
```

Starter events use `event.id` as the saga origin; the default dispatch pipeline assigns missing IDs automatically.

By default, a saga starts when a handled event has no origin for that saga type. Use `static startsWith` for
explicit starter event types, `static handles` for additional events, and `static sagaDescriptor` for a stable
origin key independent of the class name.

Sagas handle only events dispatched with the `EventStore.DEFAULT_ORIGIN` origin (`'internal'`), which
`eventStore.dispatch()` sets unless the dispatch meta sets another one, and events without an origin. Events delivered
by [event feeds](#event-feeds) are ignored, so each saga reacts once, on the application instance that committed the
event.

The [simple saga](examples/sagas-simple/index.ts) and
[overlapping sagas](examples/sagas-overlaps/index.ts) demonstrate state restoration and origin propagation.

## Event Dispatch Pipeline

Before publishing events, `EventStore` runs a pipeline for cross-cutting work. `ContainerBuilder` provides defaults that assign missing event IDs, persist events, and save snapshots when the corresponding storage processors are registered.

Extend the defaults with another processor:

```ts
builder.register(c => [
	...c.defaultEventDispatchPipeline,
	c.createInstance(AuditProcessor)
]).as('eventDispatchPipeline');
```

Omit the defaults to replace the pipeline entirely:

```ts
builder.register(c => [
	c.eventIdAugmenter,
	c.createInstance(CustomStorageWriter)
]).as('eventDispatchPipeline');
```

Pipeline registrations replace earlier registrations, so the last one wins. A replacement must include every required processor, including `eventIdAugmenter` when consumers need event IDs. Extend `defaultEventDispatchPipeline`, not `eventDispatchPipeline`, from its own factory to avoid a circular dependency. Named pipelines supplied through `eventDispatchPipelines` are also explicit and do not inherit the defaults.

`eventIdAugmenter` only fills in missing IDs, keeping IDs already assigned to events and IDs returned by the `IIdentifierProvider` as they are, whether they are strings, numbers or objects. Components that need a string key, such as saga correlation, projection locks and transport metadata, stringify the ID at their own boundary and never modify the event, so object IDs must have a stable and unique string representation. Storage modules add their own requirements: MongoDB event storage needs ObjectId-compatible IDs, SQLite event storage needs GUID-compatible ones.

### Event Feeds

When several application instances share one event store, each instance dispatches the events it commits to its own
event bus, so its in-process views and receptors never see events committed by the other instances. An event feed
delivers those events: it watches the shared store, or a message broker, and passes events committed elsewhere to
the local event bus.

```ts
builder.registerEventFeed(PostgresqlEventStorage);
```

Feeds are provided by the [PostgreSQL event storage](src/postgresql/README.md), which detects commits of other
instances on its own, and by the [RabbitMQ event bridge](src/rabbitmq/README.md), for shared stores that cannot.
Register one feed per shared store: two feeds watching the same store deliver every event twice.

Events committed locally keep their usual path: they are published to the local event bus right after the commit,
with `meta.origin` set to `'internal'`, without waiting for a feed. Events delivered by a feed are dispatched with
the feed origin, `'external'` by default, through a pipeline of their own, which is empty by default, so they are
not committed again. The builder creates the feed with that origin as the `eventFeedOrigin` constructor parameter.
Pass processors when feed events need local processing:

```ts
builder.registerEventFeed(RabbitMqEventBridge, {
	origin: 'external',
	pipeline: c => [c.createInstance(DecryptionProcessor)]
}).as('rabbitMqEventBridge');
```

Feeds registered with the same origin share its pipeline, combining their processors in registration order, after
the processors of a pipeline configured under that origin in `eventDispatchPipelines`. Feeds are never added to the
local dispatch pipeline: a feed that also publishes local events, such as the RabbitMQ bridge, is added there
explicitly. An application that registers its own `eventDispatcher` must pass it
`eventFeedPipelines` or configure the feed origin pipelines itself; otherwise feed
events fall back to the default pipeline and are committed again.

Local and remote events can reach a view in a different order than they were committed. For example, an instance
continuing an aggregate created by another instance can project its own event before the earlier remote one arrives.
Handle the order in projections that depend on it.

Every instance receives feed events, so components that must act once per event across the deployment check the
origin. Sagas handle only events of the `EventStore.DEFAULT_ORIGIN` origin: each saga reacts on the instance that
committed the event. Receptors with side effects, such as sending emails, should do the same:

```ts
class WelcomeEmailReceptor {
	static get handles() {
		return ['userSignedUp'];
	}

	userSignedUp(event: IEvent, meta?: IEventMeta) {
		if (meta?.origin !== EventStore.DEFAULT_ORIGIN)
			return; // handled by the instance that committed the event

		// send the email
	}
}
```

Projections skip events they have already projected, so an event delivered both by restoration and by a feed is
projected once; see [Repeated Events](#repeated-events).

## Runtime Lifecycle And Guarantees

Container dependencies are resolved lazily. Access each exposed projection view during startup to create its
projection, subscribe it to the event store, and start restoration. Then await `restorePromises` before accepting
requests that depend on those views. In the quick start, reading `container.users` starts the projection before the
command runs.

Event dispatch has two stages:

1. `commandBus.send()` waits for command handling and the configured dispatch pipeline, including event storage.
2. Event-bus publication runs asynchronously after pipeline processing so command throughput is not tied to every
   subscriber.

The event store starts event feeds when projections first read events to restore, before the read, so events
committed by other instances during restoration are delivered by the feed; projection views stay locked until
restoration completes. Feeds start concurrently. Without projections, start the registered feeds explicitly; stop
them during shutdown:

```ts
await Promise.all(container.eventFeeds?.map(feed => feed.startEventFeed()) ?? []);
// ...
await Promise.all(container.eventFeeds?.map(feed => feed.stopEventFeed()) ?? []);
```

Use `await eventStore.drain()` when a caller, test, or shutdown path must wait for all currently queued event
publications. A completed command does not otherwise guarantee that every projection has finished processing its
events. Configure `eventPublishErrorHandler` when publication failures must be logged or reported; draining waits
for publication attempts but does not make subscriber handling part of the storage transaction.

Infrastructure determines distributed guarantees:

- In-memory locks and buses coordinate only one process.
- Persistent event stores define transaction boundaries and optimistic concurrency behavior.
- Persistent views define restore locking, event deduplication, retries, and checkpoint semantics.
- RabbitMQ can redeliver acknowledged-late messages, so distributed handlers should be idempotent.

Review the selected module documentation before relying on a specific failure or multi-instance behavior.

## Infrastructure

Choose infrastructure by deployment need. Modules can be used independently or combined.

| Need | Module | Deployment | Peer dependency |
|---|---|---|---|
| Learning, tests, and ephemeral state | `node-cqrs` | One process | - |
| Embedded event storage and views | [`node-cqrs/sqlite`](src/sqlite) | One process | `better-sqlite3` |
| Distributed event storage and document views | [`node-cqrs/mongodb`](src/mongodb) | Multiple instances | `mongodb` |
| Distributed document projection views | [`node-cqrs/redis`](src/redis) | Multiple instances | `ioredis` |
| Transactional event storage and relational views | [`node-cqrs/postgresql`](src/postgresql) | Multiple instances | `pg` |
| Distributed command and event delivery | [`node-cqrs/rabbitmq`](src/rabbitmq) | Multiple instances | `amqplib` |
| CPU-intensive projections | [`node-cqrs/workers`](src/workers) | One application process | `comlink` |

MongoDB, Redis, and PostgreSQL support is currently experimental and has not yet been validated in production.
Their APIs may change in minor versions.

Use `{ projectionName, schemaVersion }` in view connection factories to choose a database per projection or version.
See the setup for [SQLite](src/sqlite/README.md#database-setup),
[PostgreSQL](src/postgresql/README.md#container-setup), [MongoDB](src/mongodb/README.md#database-setup)
and [Redis](src/redis/README.md#client-setup).

### Event Storage

| Implementation | Notes |
|---|---|
| `InMemoryEventStorage` | Data is lost on restart; intended for learning and tests |
| `SqliteEventStorage` | Embedded storage for a single application process |
| `MongoEventStorage` | Distributed document event storage |
| `PostgresqlEventStorage` | Distributed transactional event storage |

See the [SQLite example](examples/sqlite/index.ts),
[MongoDB event-storage example](examples/mongodb-eventstore/index.ts), and
[PostgreSQL example](examples/postgresql/index.ts).

## Advanced: Manual Composition

The container is optional. The same components can be assembled directly:

```ts
const commandBus = new InMemoryMessageBus();
const eventBus = new InMemoryMessageBus();
const eventStorage = new InMemoryEventStorage();
const eventStore = new EventStore({
	eventStorageReader: eventStorage,
	identifierProvider: eventStorage,
	eventDispatchPipeline: [eventStorage],
	eventBus
});

const aggregateHandler = new AggregateCommandHandler({
	aggregateType: UserAggregate,
	eventStore
});
aggregateHandler.subscribe(commandBus);

const projection = new UsersProjection();
projection.subscribe(eventStore);
await projection.restore(eventStore);

const [userCreated] = await commandBus.send('createUser', undefined, {
	payload: { username: 'alice' }
});
await eventStore.drain();

console.log(projection.view.get(userCreated.aggregateId!));
```

## OpenTelemetry

Register a tracer factory to enable spans across commands, event dispatch, projections, sagas, storage adapters,
and RabbitMQ transport. Install `@opentelemetry/api` alongside the library:

```ts
import { trace } from '@opentelemetry/api';

builder.register(() => (name: string) => trace.getTracer(`cqrs.${name}`)).as('tracerFactory');
```

See the [telemetry example](examples/telemetry/index.ts) for a complete setup with exporters.

The project was inspired by [Lokad.CQRS](https://github.com/Lokad/lokad-cqrs).
