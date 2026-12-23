## [1.3.0-alpha.25](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.24...v1.3.0-alpha.25) (2026-12-23)

### Documentation

* add deployment diagrams and clarify supported storage and messaging options ([fea48f9](https://github.com/snatalenko/node-cqrs/commit/fea48f9ba3ecbc9b3f8cbd2b66fc5e5a39b8e7a2))

## [1.3.0-alpha.24](https://github.com/snatalenko/node-cqrs/compare/v1.2.3...v1.3.0-alpha.24) (2026-12-21)

## [1.3.0-alpha.23](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.22...v1.3.0-alpha.23) (2026-12-17)

## [1.3.0-alpha.22](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.21...v1.3.0-alpha.22) (2026-12-09)

### Security

* Update dependencies ([d4f956b](https://github.com/snatalenko/node-cqrs/commit/d4f956b2954be01ac4ee1d08aa0f39d6949c65fe))

## [1.3.0-alpha.21](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.20...v1.3.0-alpha.21) (2026-12-09)

### Changes

* Stop persisting dispatch meta in SQLite and PostgreSQL event storages ([dcae92c](https://github.com/snatalenko/node-cqrs/commit/dcae92cff1ba9e3016e5aa32b005eae2622f4967))

## [1.3.0-alpha.20](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.19...v1.3.0-alpha.20) (2026-11-01)

### Fixes

* Snapshot events being persisted to event storages alongside regular events ([219a4ac](https://github.com/snatalenko/node-cqrs/commit/219a4ac1be526d88b948a63e7990b48366ec50b0))

### Security

* Fix some vulnerabilities in dev dependencies ([9074172](https://github.com/snatalenko/node-cqrs/commit/9074172c988027425227b156796e633a5bf6f8fd))

## [1.3.0-alpha.19](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.18...v1.3.0-alpha.19) (2026-10-18)

### Features

* Event feeds for multi-node deployments, with a PostgreSQL event feed, a RabbitMQ event bridge and in-memory projection deduplication ([6fdfa8f](https://github.com/snatalenko/node-cqrs/commit/6fdfa8ffd7c57141a32ac5c4632a1b99d834c5fc))

## [1.3.0-alpha.18](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.17...v1.3.0-alpha.18) (2026-10-11)

### Features

* Pass projection name and schema version to database connection factories ([2c66ce5](https://github.com/snatalenko/node-cqrs/commit/2c66ce56f0afc7960ded30fa8f74e50f92c866cc))

## [1.3.0-alpha.17](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.16...v1.3.0-alpha.17) (2026-10-10)

### Changes

* Record restore checkpoint during restoration only, unless shouldRecordLastEvent opts in for runtime events ([6c2135d](https://github.com/snatalenko/node-cqrs/commit/6c2135dde77a0f1e02bf3700a8af3694f99484b5))

## [1.3.0-alpha.16](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.15...v1.3.0-alpha.16) (2026-10-10)

### Features

* projectionMode option (concurrent, per-aggregate, sequential), default per-aggregate for PostgreSQL object projections ([14ea23a](https://github.com/snatalenko/node-cqrs/commit/14ea23a8ed1ce7aa335f653fa4e522e392ccc3f4))

## [1.3.0-alpha.15](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.14...v1.3.0-alpha.15) (2026-10-10)

### Changes

* Run projections in view transactions, add SQLite transactions ([341bbf1](https://github.com/snatalenko/node-cqrs/commit/341bbf1aef930089d7af3f5191c0e35abd8a6932))

## [1.3.0-alpha.14](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.13...v1.3.0-alpha.14) (2026-10-09)

### Internal Fixes

* Make PostgreSQL schema initialization safe under concurrency and rollbacks ([637e15e](https://github.com/snatalenko/node-cqrs/commit/637e15e0619c6866b83a1f126ab0d44f08e7ea44))

### Documentation

* Hide internal fixes from final changelog ([a9aede9](https://github.com/snatalenko/node-cqrs/commit/a9aede97f2d99ab1da817f31ee60951642473d9a))

## [1.3.0-alpha.13](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.9...v1.3.0-alpha.13) (2026-10-06)

### Features

* Await projected events with eventTracker.waitFor(); require Node.js 18+ ([45357be](https://github.com/snatalenko/node-cqrs/commit/45357bea7cb6620be5330ae462fb34ab55292cc6))

### Build System

* Make publishing dependent on Audit, Lint, and Tests ([3986462](https://github.com/snatalenko/node-cqrs/commit/39864628a4f2f245ef35087a29b69e100efeb7eb))

## [1.3.0-alpha.9](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.8...v1.3.0-alpha.9) (2026-10-02)

### Build System

* Upgrade TS to v6 ([ea7df5d](https://github.com/snatalenko/node-cqrs/commit/ea7df5d87e894932df016053bae6761c486e64d2))
* Upgrade dev dependencies ([5d4c697](https://github.com/snatalenko/node-cqrs/commit/5d4c69794dcad41fe1a6aec5a00ac3d288e750ab))

## [1.3.0-alpha.8](https://github.com/snatalenko/node-cqrs/compare/v1.2.1...v1.3.0-alpha.8) (2026-10-02)

### Features

* Transactional PostgreSQL projection base ([36c3387](https://github.com/snatalenko/node-cqrs/commit/36c3387ee560e7a019a004707188fba8c2e7b33a))
* PostgreSQL event storage ([a567da2](https://github.com/snatalenko/node-cqrs/commit/a567da2597f30013c201d9c2e7c22e94b5abf429))
* PostgreSQL projection views ([6ac7301](https://github.com/snatalenko/node-cqrs/commit/6ac73012a187de5755b5f9a646d2e816397e143d))

### Changes

* Rename `mongoDbFactory` to `eventStorageMongoDbFactory` for clarity ([14c9088](https://github.com/snatalenko/node-cqrs/commit/14c9088224e2f30adeddf5dc7d7c4bed77f9b855))

### Performance Improvements

* aggregate SQLite saga origins in event queries ([491310e](https://github.com/snatalenko/node-cqrs/commit/491310ecc7263a1f6833ad08fc9b8340f8d434a1))

### Build System

* Update better-sqlite3 dev dependency for Node.js 26 compatibility ([b84a4ba](https://github.com/snatalenko/node-cqrs/commit/b84a4ba79c541bfbe968e24033a0da69eedbd560))
* Update build action and node versions; separte CI scripts ([e63e374](https://github.com/snatalenko/node-cqrs/commit/e63e374dc0e24104f8482618a0dbad3efd4f7e45))
* Upgrade conventional-changelog to latest version ([f148536](https://github.com/snatalenko/node-cqrs/commit/f148536cd2e4fa9953354577a5f01bb0e10f6b77))

### Tests

* Handle examples run without infrastructure services available ([fd1494a](https://github.com/snatalenko/node-cqrs/commit/fd1494a2e3c51a11744aaeeb379f4434a46e1a0a))

### Documentation

* Move examples to a separate page ([46ba857](https://github.com/snatalenko/node-cqrs/commit/46ba8572293fde78498a5a3cd37b8eaca7135f18))
* Improve setup and usage guides for library consumers ([2d05141](https://github.com/snatalenko/node-cqrs/commit/2d0514195eef408f60b3dd1f707b2dfa991519e6))

## [1.2.3](https://github.com/snatalenko/node-cqrs/compare/v1.2.2...v1.2.3) (2026-12-21)

### Build System

* Bump minimum tested Node.js version to 20 for MongoDB driver compatibility ([8165600](https://github.com/snatalenko/node-cqrs/commit/8165600103c17359ce74f4401a46e89205c991e8))

## [1.2.2](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.23...v1.2.2) (2026-12-21)

## [1.3.0-alpha.23](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.22...v1.3.0-alpha.23) (2026-12-17)

### Fixes

* SQLite worker keeping prepared statements after their AsyncSqliteStatement is discarded ([d981527](https://github.com/snatalenko/node-cqrs/commit/d98152750e00e58eefda0e3af68a1c2c34523f31))

### Build System

* Update dev dependecies ([2e05ea6](https://github.com/snatalenko/node-cqrs/commit/2e05ea6422a6ca716db74bea7ab5799b50f15a1f))

## [1.3.0-alpha.22](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.21...v1.3.0-alpha.22) (2026-12-09)

### Security

* Update dependencies ([d4f956b](https://github.com/snatalenko/node-cqrs/commit/d4f956b2954be01ac4ee1d08aa0f39d6949c65fe))

## [1.3.0-alpha.21](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.20...v1.3.0-alpha.21) (2026-12-09)

### Changes

* Stop persisting dispatch meta in SQLite and PostgreSQL event storages ([dcae92c](https://github.com/snatalenko/node-cqrs/commit/dcae92cff1ba9e3016e5aa32b005eae2622f4967))

## [1.3.0-alpha.20](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.19...v1.3.0-alpha.20) (2026-11-01)

### Fixes

* Snapshot events being persisted to event storages alongside regular events ([219a4ac](https://github.com/snatalenko/node-cqrs/commit/219a4ac1be526d88b948a63e7990b48366ec50b0))

### Security

* Fix some vulnerabilities in dev dependencies ([9074172](https://github.com/snatalenko/node-cqrs/commit/9074172c988027425227b156796e633a5bf6f8fd))

## [1.3.0-alpha.19](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.18...v1.3.0-alpha.19) (2026-10-18)

### Features

* Event feeds for multi-node deployments, with a PostgreSQL event feed, a RabbitMQ event bridge and in-memory projection deduplication ([6fdfa8f](https://github.com/snatalenko/node-cqrs/commit/6fdfa8ffd7c57141a32ac5c4632a1b99d834c5fc))

## [1.3.0-alpha.18](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.17...v1.3.0-alpha.18) (2026-10-11)

### Features

* Pass projection name and schema version to database connection factories ([2c66ce5](https://github.com/snatalenko/node-cqrs/commit/2c66ce56f0afc7960ded30fa8f74e50f92c866cc))

## [1.3.0-alpha.17](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.16...v1.3.0-alpha.17) (2026-10-10)

### Changes

* Record restore checkpoint during restoration only, unless shouldRecordLastEvent opts in for runtime events ([6c2135d](https://github.com/snatalenko/node-cqrs/commit/6c2135dde77a0f1e02bf3700a8af3694f99484b5))

## [1.3.0-alpha.16](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.15...v1.3.0-alpha.16) (2026-10-10)

### Features

* projectionMode option (concurrent, per-aggregate, sequential), default per-aggregate for PostgreSQL object projections ([14ea23a](https://github.com/snatalenko/node-cqrs/commit/14ea23a8ed1ce7aa335f653fa4e522e392ccc3f4))

## [1.3.0-alpha.15](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.14...v1.3.0-alpha.15) (2026-10-10)

### Changes

* Run projections in view transactions, add SQLite transactions ([341bbf1](https://github.com/snatalenko/node-cqrs/commit/341bbf1aef930089d7af3f5191c0e35abd8a6932))

## [1.3.0-alpha.14](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.13...v1.3.0-alpha.14) (2026-10-09)

### Internal Fixes

* Make PostgreSQL schema initialization safe under concurrency and rollbacks ([637e15e](https://github.com/snatalenko/node-cqrs/commit/637e15e0619c6866b83a1f126ab0d44f08e7ea44))

### Documentation

* Hide internal fixes from final changelog ([a9aede9](https://github.com/snatalenko/node-cqrs/commit/a9aede97f2d99ab1da817f31ee60951642473d9a))

## [1.3.0-alpha.13](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.9...v1.3.0-alpha.13) (2026-10-06)

### Features

* Await projected events with eventTracker.waitFor(); require Node.js 18+ ([45357be](https://github.com/snatalenko/node-cqrs/commit/45357bea7cb6620be5330ae462fb34ab55292cc6))

### Build System

* Make publishing dependent on Audit, Lint, and Tests ([3986462](https://github.com/snatalenko/node-cqrs/commit/39864628a4f2f245ef35087a29b69e100efeb7eb))

## [1.3.0-alpha.9](https://github.com/snatalenko/node-cqrs/compare/v1.3.0-alpha.8...v1.3.0-alpha.9) (2026-10-02)

### Build System

* Upgrade TS to v6 ([ea7df5d](https://github.com/snatalenko/node-cqrs/commit/ea7df5d87e894932df016053bae6761c486e64d2))
* Upgrade dev dependencies ([5d4c697](https://github.com/snatalenko/node-cqrs/commit/5d4c69794dcad41fe1a6aec5a00ac3d288e750ab))

## [1.3.0-alpha.8](https://github.com/snatalenko/node-cqrs/compare/v1.2.1...v1.3.0-alpha.8) (2026-10-02)

### Features

* Transactional PostgreSQL projection base ([36c3387](https://github.com/snatalenko/node-cqrs/commit/36c3387ee560e7a019a004707188fba8c2e7b33a))
* PostgreSQL event storage ([a567da2](https://github.com/snatalenko/node-cqrs/commit/a567da2597f30013c201d9c2e7c22e94b5abf429))
* PostgreSQL projection views ([6ac7301](https://github.com/snatalenko/node-cqrs/commit/6ac73012a187de5755b5f9a646d2e816397e143d))

### Changes

* Register eventIdAugmenter by default in defaultEventDispatchPipeline ([1136781](https://github.com/snatalenko/node-cqrs/commit/113678103362f952a8616e522f4b9a54c8a35dee))
* Rename `mongoDbFactory` to `eventStorageMongoDbFactory` for clarity ([14c9088](https://github.com/snatalenko/node-cqrs/commit/14c9088224e2f30adeddf5dc7d7c4bed77f9b855))

### Fixes

* eventIdAugmentor converting and overwriting non-string event IDs ([09d9e3b](https://github.com/snatalenko/node-cqrs/commit/09d9e3b08a9b27372ad9d89cdb6619e08d93909b))

### Performance Improvements

* aggregate SQLite saga origins in event queries ([491310e](https://github.com/snatalenko/node-cqrs/commit/491310ecc7263a1f6833ad08fc9b8340f8d434a1))

### Build System

* Update better-sqlite3 dev dependency for Node.js 26 compatibility ([b84a4ba](https://github.com/snatalenko/node-cqrs/commit/b84a4ba79c541bfbe968e24033a0da69eedbd560))
* Update build action and node versions; separte CI scripts ([e63e374](https://github.com/snatalenko/node-cqrs/commit/e63e374dc0e24104f8482618a0dbad3efd4f7e45))
* Upgrade conventional-changelog to latest version ([f148536](https://github.com/snatalenko/node-cqrs/commit/f148536cd2e4fa9953354577a5f01bb0e10f6b77))

### Tests

* Use compiled SQLite worker in tests for older Node.js versions ([03a30dd](https://github.com/snatalenko/node-cqrs/commit/03a30ddbdc791f73160a8fefddae1c0188127fb9))
* Handle examples run without infrastructure services available ([fd1494a](https://github.com/snatalenko/node-cqrs/commit/fd1494a2e3c51a11744aaeeb379f4434a46e1a0a))

### Documentation

* Fix changelog ([7326958](https://github.com/snatalenko/node-cqrs/commit/73269580b8adf24eb1844144b47c51d0a2d909d3))
* Move examples to a separate page ([46ba857](https://github.com/snatalenko/node-cqrs/commit/46ba8572293fde78498a5a3cd37b8eaca7135f18))
* Improve setup and usage guides for library consumers ([2d05141](https://github.com/snatalenko/node-cqrs/commit/2d0514195eef408f60b3dd1f707b2dfa991519e6))

## [1.2.1](https://github.com/snatalenko/node-cqrs/compare/v1.2.0...v1.2.1) (2026-08-21)

### Fixes

* Avoid logging error on intentional worker termination ([9ba155a](https://github.com/snatalenko/node-cqrs/commit/9ba155abc90d8a94a9d672948404edadd2ca6d05))

## [1.2.0](https://github.com/snatalenko/node-cqrs/compare/v1.1.1...v1.2.0) (2026-08-15)

### Features

* Allow SQLite worker connections to be created with a custom factory ([fb39cf1](https://github.com/snatalenko/node-cqrs/commit/fb39cf1e3be51c279de6571262c360bf057dea28))
* add sqlite-workers submodule for async SQLite reads ([1987a40](https://github.com/snatalenko/node-cqrs/commit/1987a403fdfd38a57cf4b2c82bc79e88568bc32e))

### Refactoring

* Move duplicate worker utils into src/shared/worker-utils/ ([8b3c383](https://github.com/snatalenko/node-cqrs/commit/8b3c383be41edd40fcedfbb663104e4f5d530bcc))

### Chores

* Improve log output on rabbitmq message handler timeout ([f8dc3ca](https://github.com/snatalenko/node-cqrs/commit/f8dc3ca5ec9589b6ec7131056ee51118204f9cf4))

### Build System

* Use Jekyll to build documentation from README's ([cd4dcc2](https://github.com/snatalenko/node-cqrs/commit/cd4dcc291a93f0da69560b6a75aff7bbe2cf306e))

## [1.1.1](https://github.com/snatalenko/node-cqrs/compare/v1.1.0...v1.1.1) (2026-07-17)

### Fixes

* Chained pipelines not preserving FIFO action start order ([ba27d1d](https://github.com/snatalenko/node-cqrs/commit/ba27d1d3be700c69c87e0df6e7385ea784824e63))

## [1.1.0](https://github.com/snatalenko/node-cqrs/compare/v1.0.2...v1.1.0) (2026-05-26)

### Features

* Option for rabbitmq queue-level message TTL ([d4461e6](https://github.com/snatalenko/node-cqrs/commit/d4461e68b0e69696340bfdb80c7f947146bca08b))
* MongoDb-backed view model (`MongoObjectView`, `AbstractMongoObjectProjection`) ([4995bfe](https://github.com/snatalenko/node-cqrs/commit/4995bfe2daf53372d3e7e36d59ee103219ad6a35))
* SqliteEventStorage ([ffaf766](https://github.com/snatalenko/node-cqrs/commit/ffaf7669139e797488c50332cac94a234738cc62))
* MongoDB-backed event storage ([53fb5e1](https://github.com/snatalenko/node-cqrs/commit/53fb5e1c0d7a027f9afebf88f8d3d516d06c3c48))
* Redis-backed projection views with distributed locking (experimental) ([8ff0f1e](https://github.com/snatalenko/node-cqrs/commit/8ff0f1e14a6fdcd676d549a9d4c7ad2d2ce7cd4c))
* RabbitMQ trace context propagation via W3C TraceContext AMQP headers ([1db354a](https://github.com/snatalenko/node-cqrs/commit/1db354af099cfe9c3884d0ea46087da1610e73da))
* integrate OpenTelemetry for command and event tracing ([b03997f](https://github.com/snatalenko/node-cqrs/commit/b03997f17b0e88cccaeca6ca599ad5d43457390a))

### Changes

* Deliver events to worker in batches during restoring phase ([212e353](https://github.com/snatalenko/node-cqrs/commit/212e3535b22e6a763a7e0fd1f81036f9ef776ec0))
* Allow extra command parameters to be passed to AbstractAggregate handler as 3rd argument ([ae11b7e](https://github.com/snatalenko/node-cqrs/commit/ae11b7eb709e658fbc910aadb1376bc8a3fade1b))
* Add error handling and drain functionality to event publishing process ([d23ea62](https://github.com/snatalenko/node-cqrs/commit/d23ea621c8a71e2cda4baaf091166534c4f5af2e))
* Use `Identifier` as id type in redis and sqlite views ([dfbe964](https://github.com/snatalenko/node-cqrs/commit/dfbe9648a8ea8e7e5550aa40e0094ca8af1758ef))
* Add default queueName for RabbitMqCommandBus ([ee4b5a1](https://github.com/snatalenko/node-cqrs/commit/ee4b5a170e44db6227e76d2ffb1695b6dfaef6e4))
* Remove "md5" from peer dependencies ([87600bc](https://github.com/snatalenko/node-cqrs/commit/87600bc5a857b0e251ceed37d99cc5cf66f61ee5))
* Expose `restorePromises` on DI container for tracking async projection restoring processes ([ebdaa2c](https://github.com/snatalenko/node-cqrs/commit/ebdaa2ca4ff6d1088deba5d4069d7a027be65107))

### Fixes

* defer aggregate cache pre-warm to avoid orphaned async operations on command error ([677ed29](https://github.com/snatalenko/node-cqrs/commit/677ed29cd6dab5f80b021ee90ad1dd8c3586fcd3))

### Refactoring

* Make `getHandler` to throw error if handler is not defined ([ecbd73e](https://github.com/snatalenko/node-cqrs/commit/ecbd73e0604c74eb85a946b15a4b872b688da01e))
* Enhance message payload typing ([7911acc](https://github.com/snatalenko/node-cqrs/commit/7911accce07cba7c30ae4f5825a6e26e0934b8dc))

### Internal Fixes

* Rename telemetry metadata span field to `otelSpan`, enhance typings ([2ca2494](https://github.com/snatalenko/node-cqrs/commit/2ca2494625ea8dde11f86fdf078d85c1d848d10a))
* compiled AbstractWorkerProjection type compatibility ([bf8ca08](https://github.com/snatalenko/node-cqrs/commit/bf8ca08a09faacb4cbf0da141dd4f09d4647e86e))

### Chores

* Allow disposing worker projection proxy more than once ([768f73a](https://github.com/snatalenko/node-cqrs/commit/768f73a28a8a1a572449122f5046c102435dd5bd))
* Expose `viewLocker` on WorkerProxyProjection ([628fbe3](https://github.com/snatalenko/node-cqrs/commit/628fbe3c7af141443092cdf1fb6c0824c19a6324))

### Build System

* Add "rebuild" npm script ([2e5e977](https://github.com/snatalenko/node-cqrs/commit/2e5e9771f760d15cc1cbbc2f68bc680cd6b97de3))

### Documentation

* Fix homepage styles cdn ([6ab1ff2](https://github.com/snatalenko/node-cqrs/commit/6ab1ff28246b4496a7fc0b2911c01c8960f9959e))
* Add index.html for publishing with gh pages ([cac88ed](https://github.com/snatalenko/node-cqrs/commit/cac88edaaef1c9457af48fd7477daf8ae624eb43))
* Minor spec update ([6a2883a](https://github.com/snatalenko/node-cqrs/commit/6a2883adc7b6a7a48bb5f62562c2242826860e89))
* Add detailed documentation for redis and mongodb modules ([72e66f5](https://github.com/snatalenko/node-cqrs/commit/72e66f5508a6df6c0a4a341e752cfab76830478a))
* Detailed sqlite and rabbitmq instructions ([dd242fd](https://github.com/snatalenko/node-cqrs/commit/dd242fd73018bcfa0583ab1ddd12518c4f3a4777))
* Remove readme code samples in favor of runnable ./examples/ ([73417c3](https://github.com/snatalenko/node-cqrs/commit/73417c3b997f2d838b02dd0b91f05e0a6001e556))
* Rearrange examples to use same aggregate and projection implementation ([5325901](https://github.com/snatalenko/node-cqrs/commit/532590143fd29a205b6eb3fd4d6c686b17956835))

## [1.0.2](https://github.com/snatalenko/node-cqrs/compare/v1.0.1...v1.0.2) (2026-04-03)

### Changes

* Disable DLQ setup for RabbitMqEventBus by default ([b953829](https://github.com/snatalenko/node-cqrs/commit/b95382924e3377e26574f36613e546ea6155ad73))
* Set `x-consumer-timeout` on MQ according to configured `handlerProcessTimeout` ([3e272ea](https://github.com/snatalenko/node-cqrs/commit/3e272ea66da5d1ed44253c4b620b6a677e2038dc))

### Refactoring

* event description formatting in logging ([419cc7d](https://github.com/snatalenko/node-cqrs/commit/419cc7d3da7ce45385605968e1e3b70174a44661))

### Chores

* Fix vulnerabilities in dev dependencies ([203ef19](https://github.com/snatalenko/node-cqrs/commit/203ef191cc1d64b1927427d02495d0a7997d567e))

## [1.0.1](https://github.com/snatalenko/node-cqrs/compare/v1.0.0...v1.0.1) (2026-03-31)

### Fixes

* Use setImmediate in Node.js for nextCycle to avoid setTimeout performance overhead ([4b63706](https://github.com/snatalenko/node-cqrs/commit/4b63706c4271afd85470dff8b956605133863e9d))

### Chores

* Fix vulnerability in dev dependency ([610757b](https://github.com/snatalenko/node-cqrs/commit/610757ba24d39939b3827d99e2af2183758225b6))

## [1.0.0](https://github.com/snatalenko/node-cqrs/compare/v0.17.0...v1.0.0) (2026-03-21)

### Features

* Add RabbitMQ command bus implementation and enhance MQ configuration options ([a565c59](https://github.com/snatalenko/node-cqrs/commit/a565c59f87fa46f2279781329ebacf55b1245805))
* Re-process commands on concurrency errors in EventStorage ([8a60560](https://github.com/snatalenko/node-cqrs/commit/8a60560b1e3dc7bff85217851a12c503730a9e19))
* multi-saga correlation via `message.sagaOrigins` + simplified ISaga (mutate/handle) with AbstractSaga state support ([ae67594](https://github.com/snatalenko/node-cqrs/commit/ae675944faa2b01aefed23d7c0e456e2581f066f))
* Support selective restore event loading ([3a74da6](https://github.com/snatalenko/node-cqrs/commit/3a74da6807a0250bff0e05ae57f922922d8847be))
* Run projections derived from AbstractWorkerProjection in worker threads with remote view access ([3d4c56a](https://github.com/snatalenko/node-cqrs/commit/3d4c56ac978f0ee11e98c8575befa2796755dc74))
* RabbitMQ integration classes to support event publishing and subscription ([991c223](https://github.com/snatalenko/node-cqrs/commit/991c2233185d3610a2b8930f6930a03c0cdea01d))

### Changes

* pass event meta through projection chain, allow skipping last event update for internal-origin events ([dd36395](https://github.com/snatalenko/node-cqrs/commit/dd36395a2ad4be712df0a81e60514701ec7e03b8))
* Resolve RabbitMQ appId from injected `rabbitMqAppId` provider ([56c2fe1](https://github.com/snatalenko/node-cqrs/commit/56c2fe1b4c5d1e9d85bf72ae6364a5012daec48d))
* Return established subscription details from `subscribe` method of RabbitMqGateway ([7768256](https://github.com/snatalenko/node-cqrs/commit/7768256639c58194d0792813afdb5ec9a0c2ee9c))
* Add option for queue expiration ([7073832](https://github.com/snatalenko/node-cqrs/commit/7073832aa5287f5786d6f8f06d4ad67698ac3f19))
* Add option to disable handler timeout on rabbitmq subscription ([dd76d5e](https://github.com/snatalenko/node-cqrs/commit/dd76d5e9c728739620ba7d4399108db97293772f))
* allow extending WorkerProxyProjection via workerProxyFactory custom proxy type ([c9860b6](https://github.com/snatalenko/node-cqrs/commit/c9860b605a52e0cf0be167917b66e5efeb0fe29c))
* Add an option for ES concurrency errors ignoring ([5189ba0](https://github.com/snatalenko/node-cqrs/commit/5189ba05c6fb0c5f8635251062acf76d032da8b0))
* Use di0 resolvers to avoid explicit type alias declarations ([efcbc77](https://github.com/snatalenko/node-cqrs/commit/efcbc774a45c127821c0c3b94a646402e9526610))
* Exclude `getHandledMessageTypes` from export ([afa1cf6](https://github.com/snatalenko/node-cqrs/commit/afa1cf6231ce00e1f992758b201cdd2d6928e797))
* Make saga `startsWith` optional to reduce boilerplate ([34cc162](https://github.com/snatalenko/node-cqrs/commit/34cc162e02e2241956abfc18cb3ce5947e25c2e1))
* publish events asynchronously without awaiting for subscribers to complete ([025edb8](https://github.com/snatalenko/node-cqrs/commit/025edb8833d65ea07760ac7b8a1a416df5972955))
* Apache-2.0 License ([576869b](https://github.com/snatalenko/node-cqrs/commit/576869bb6cc567745cc7a61f4c80bbf4428362e3))
* Auto-reconnect to RabbitMQ ([ba80536](https://github.com/snatalenko/node-cqrs/commit/ba8053697fb271a57fde7fc236d0f15c7d497c8e))
* Move reconnect logic to rabbitMqConnectionFactory; re-establish subscriptions on reconnect ([a42d138](https://github.com/snatalenko/node-cqrs/commit/a42d138fc93bc767ae5d7fac75f5582cb3936103))
* Enhance type safety in CqrsContainerBuilder with generics ([025765c](https://github.com/snatalenko/node-cqrs/commit/025765cc31eec5a004142dff5cafd8264af10ea9))
* Cache immediate aggregates to handle concurrent commands ([e193c4c](https://github.com/snatalenko/node-cqrs/commit/e193c4c8dc7b91de6cbc84e2ac668170ddb48bc0))
* Move validation, snapshot and event persistence to EventDispatcher pipeline ([e781f7c](https://github.com/snatalenko/node-cqrs/commit/e781f7c6c2e4f7c9f8c4615b170d0d29d3e8f133))
* Support persistent views; Add SQLite infrastructure ([c235573](https://github.com/snatalenko/node-cqrs/commit/c235573678be349d031d1a696cab3993224979a2))
* Remove `publishAsync` setting, simplify publishing sequence ([79257e5](https://github.com/snatalenko/node-cqrs/commit/79257e59d322df5dd8e41bedf5273c97ae77b609))

### Fixes

* avoid finalization of already finalized MQ messages ([a9a1ea6](https://github.com/snatalenko/node-cqrs/commit/a9a1ea63fc85ba8cd6b09e2c2330636e22639b2c))
* all errors being ignored with concurrency resolution set to 'ignore' ([0cb10bc](https://github.com/snatalenko/node-cqrs/commit/0cb10bcaef5ec76050b14caf6d5ad710a005b6d0))
* failing synchronous event handler may prevent execution of other handlers ([fb026e5](https://github.com/snatalenko/node-cqrs/commit/fb026e5263f13c05e8e6999ff0162700551f587c))
* Concurrent operations handling in SqliteObjectStorage updateEnforcingNew ([bab7807](https://github.com/snatalenko/node-cqrs/commit/bab78078de52bd88bb86c293adb87eeb974241d5))
* Proper milliseconds calculation for Event Locker ([ca4016a](https://github.com/snatalenko/node-cqrs/commit/ca4016a486a7b2a010f86174140bd21e0a1c0d08))
* asserting db connection in prolongLock and unlock methods ([b272473](https://github.com/snatalenko/node-cqrs/commit/b2724739b3ff483b13c0cfeea30c73c7d8ab8b94))

### Refactoring

* Consolidate CommandBus into InMemoryMessageBus ([62b1b0a](https://github.com/snatalenko/node-cqrs/commit/62b1b0ad23e71ea78bafef780cd06d9366d8c803))
* Allow EventStore to resolve reader from eventStorage alias ([91cd778](https://github.com/snatalenko/node-cqrs/commit/91cd778171ed1ace11802a4ef1fb05384de11433))
* Split AbstractWorkerProjection into worker-side and main-thread proxy ([751bfcf](https://github.com/snatalenko/node-cqrs/commit/751bfcf9f63547bafcec51af4e949d77ca1d0077))
* Rename InMemoryLock event to match IViewLocker interface ([1fe2eb1](https://github.com/snatalenko/node-cqrs/commit/1fe2eb149f8801e1b7e935a90cca05691d5d2017))
* Separate projection restoring from subscription; start explicitly in DI container ([3ddc649](https://github.com/snatalenko/node-cqrs/commit/3ddc649feaa65e267d7eb5646289e88f8a4a332b))
* Simplify aggregate interface ([3e141fd](https://github.com/snatalenko/node-cqrs/commit/3e141fd217c4a094a57fefe8788816d474020ffe))

### Internal Fixes

* Update di0 with fixed resolvers ([c4dcb4f](https://github.com/snatalenko/node-cqrs/commit/c4dcb4f7f9d524d6d506dcc24d8ace3399f609b2))
* RabbitMQ connection not auto-closing on SIGTERM ([63b4f48](https://github.com/snatalenko/node-cqrs/commit/63b4f48f1abc6936472db66e821de2543dbc874b))
* MQ consumption starts before handler is properly recorded ([35a974b](https://github.com/snatalenko/node-cqrs/commit/35a974b15ab650728768d1efd655b45a6df052fb))
* close rabbitmq connection on SIGINT/SIGTERM ([21686be](https://github.com/snatalenko/node-cqrs/commit/21686bebb6a0ca5901263f3d382ffe369d62ef85))
* Ensure proper subscription management in TerminationHandler ([506acc2](https://github.com/snatalenko/node-cqrs/commit/506acc2dde02dd4d83cb8e8d6079dc63fa992651))
* Vulnerability in js-yaml dev dependency ([0e9b25e](https://github.com/snatalenko/node-cqrs/commit/0e9b25edd0a81581fb084256638c9ab56afb4115))
* Use "quorum" type for durable queues ([f617149](https://github.com/snatalenko/node-cqrs/commit/f6171498db544d820e876d550421eef75c66088f))

### Chores

* Enable "x-single-active-consumer" on event queues ([6cf8e74](https://github.com/snatalenko/node-cqrs/commit/6cf8e74485201b157bb4265feeb4b5d3088cf531))
* Upgrade di0 to latest stable version with resolvers ([5f2c9ad](https://github.com/snatalenko/node-cqrs/commit/5f2c9adfd101bb53e7250db95c89f1cbd1730362))
* Update dependencies ([8c7478e](https://github.com/snatalenko/node-cqrs/commit/8c7478e6f569426c8ad94fed9bc84a159f31bf1c))
* Move workers tests to "integration/", letting unit tests to run without build ([9038356](https://github.com/snatalenko/node-cqrs/commit/9038356202ad51e1df35cc726f55c93eb9885665))
* Expose connection state events on RabbitMqGateway ([42fe349](https://github.com/snatalenko/node-cqrs/commit/42fe3497ce886bc4e20efa6008b97104380a8ba5))
* Update Lock interface to support resource management with `using` keyword ([196332e](https://github.com/snatalenko/node-cqrs/commit/196332e1f382880161e0f7192966e2fb4f222be7))
* Enhance logging in RabbitMqGateway and AbstractProjection for better traceability ([57d3f30](https://github.com/snatalenko/node-cqrs/commit/57d3f3099cc52c19963279a2b4a66c79e5fbd3ee))
* Refactor subscription handling, improve logging on subscription removing ([72c5370](https://github.com/snatalenko/node-cqrs/commit/72c537092c435fe68e343c33ad46d99a1f474b06))
* use `structuredClone` for snapshot creation ([1d0e827](https://github.com/snatalenko/node-cqrs/commit/1d0e827da71c760739588a37ae6afe63a4fa8d34))

### Build System

* default npm publish tag to "alpha" for numeric pre-ids; rework tag cleanup hierarchy ([6d89e7b](https://github.com/snatalenko/node-cqrs/commit/6d89e7b303213d30adf030015dca839490c69d75))
* refactor NPM publish step to handle pre-release and release tagging dynamically ([3f35a79](https://github.com/snatalenko/node-cqrs/commit/3f35a797785ddbb557c4d4030d7f409e7d9e1a5d))
* Fix browser build with rollup ([cc70f71](https://github.com/snatalenko/node-cqrs/commit/cc70f71a93d40d00384b79f4ce0da6d1478866ee))
* Remove comments from compiled dists ([d7124bd](https://github.com/snatalenko/node-cqrs/commit/d7124bdb47d8cef12280f404146b4f4d8e0ae1e7))
* Update the CI workflow to request an OIDC ID token ([f4f86c7](https://github.com/snatalenko/node-cqrs/commit/f4f86c7fa30276d1dcf39e1e59b0d9b50678db1f))
* Add eslint to github actions; cleanup eslint rules ([405efb0](https://github.com/snatalenko/node-cqrs/commit/405efb06bdceeed723d8f30f3fd98e398cf7a6ec))
* Add pull_request trigger to Coveralls workflow ([8c7b95a](https://github.com/snatalenko/node-cqrs/commit/8c7b95a7fbdf68858841de5d89721d13f0d84c9b))
* Add ESM, CJS, and Browser builds ([e83018f](https://github.com/snatalenko/node-cqrs/commit/e83018f3a9eb247db31ca447c2157bcf2ff71497))
* Update changelog titles and commit message prefixes ([8c6ead0](https://github.com/snatalenko/node-cqrs/commit/8c6ead0a9b4f3feba7bbfba539082eeb0b09b9f9))

### Tests

* migrate chai+sinon tests to pure jest and remove legacy deps ([86840dd](https://github.com/snatalenko/node-cqrs/commit/86840dd7313e6af217fb74b7c32227d09860433b))
* Fix broken AbstractWorkerProjection example ([5320b97](https://github.com/snatalenko/node-cqrs/commit/5320b97644637981bacccf3c24c019ddeaabae35))
* Allow running individual integration tests with `npm t` ([cfef9a8](https://github.com/snatalenko/node-cqrs/commit/cfef9a87b6e0fce159205a1d55f38e51c6f9e8de))
* Improve test coverage ([b13e51d](https://github.com/snatalenko/node-cqrs/commit/b13e51db11941fd6295e7e2296a50622db9da7ae))

### Documentation

* Update package description and keywords ([15ef847](https://github.com/snatalenko/node-cqrs/commit/15ef847b4b7dc7007f38423580704604901fc588))
* Add AbstractWorkerProjection description to readme.md ([dd3952c](https://github.com/snatalenko/node-cqrs/commit/dd3952cc79d8a5762cd5b5bc320429ac9d0e7403))
* Add CONTRIBUTING.md symlinks for coding agents ([878f25f](https://github.com/snatalenko/node-cqrs/commit/878f25fd99ff4884045ea4d8b2cb739f3e2bf5ff))
* Rename GH workflow and corresponding badge ([8dd82df](https://github.com/snatalenko/node-cqrs/commit/8dd82df4d8b2ffa561d0a47aba56b5eac638e1fc))

## [0.17.0](https://github.com/snatalenko/node-cqrs/compare/v0.16.4...v0.17.0) (2025-08-12)

### Changes

* Add `InMemoryView.prototype.getSync` method ([5d4adb9](https://github.com/snatalenko/node-cqrs/commit/5d4adb9109c4c85edae2b0f3dfd995e8c51aef06))

### Fixes

* Vulnerability in minimist dependency ([07b8c68](https://github.com/snatalenko/node-cqrs/commit/07b8c682fae4278965aa13a06caa994c037934e9))

### Refactoring

* Migrate to TS and Jest ([6737d55](https://github.com/snatalenko/node-cqrs/commit/6737d5566a9dc6314df0b20a65d32414fc503e54))

### Internal Fixes

* EventStore not subscribing to events emitted by `storage` ([84eaea1](https://github.com/snatalenko/node-cqrs/commit/84eaea17650589717af1720921716246762fec86))

### Build System

* Add NPM publishing script ([3372990](https://github.com/snatalenko/node-cqrs/commit/3372990ba2549695398e0949e35009396e660005))
* Suppress audit and test for tags ([574a00c](https://github.com/snatalenko/node-cqrs/commit/574a00cc53af009994ca4dd3278cb764743b4ad6))

## [0.16.4](https://github.com/snatalenko/node-cqrs/compare/v0.16.3...v0.16.4) (2022-08-28)

### Refactoring

* Use di package from npm ([0e8db91](https://github.com/snatalenko/node-cqrs/commit/0e8db91636541e95f804e2c266e2d8bbf0f49a8b))

## [0.16.3](https://github.com/snatalenko/node-cqrs/compare/v0.16.2...v0.16.3) (2022-01-28)

### Changes

* Update dev dependencies ([e76db7b](https://github.com/snatalenko/node-cqrs/commit/e76db7be66b53afeb619bda459686e490530556f))
* Remove InMemoryView data size calculation ([fb4260b](https://github.com/snatalenko/node-cqrs/commit/fb4260b94170e371c02be5b6867ba5b1cf7e428f))

## [0.16.2](https://github.com/snatalenko/node-cqrs/compare/v0.16.1...v0.16.2) (2021-07-06)

### Fixes

* Vulnerabilities in dependencies ([1bdd491](https://github.com/snatalenko/node-cqrs/commit/1bdd4916e3080bd96b15d87c947f6b85e44d6d40))

## [0.16.1](https://github.com/snatalenko/node-cqrs/compare/v0.16.0...v0.16.1) (2021-05-28)

### Changes

* Postpone view.get responses to next loop iteration ([950c2e4](https://github.com/snatalenko/node-cqrs/commit/950c2e42f62d7388b0cc668e81fb4f6718656fca))

### Fixes

* Mark aggregateId optional on command send ([f496ecf](https://github.com/snatalenko/node-cqrs/commit/f496ecfbd5413e8e2a4c69af7848ecc3f1a5365a))

## [0.16.0](https://github.com/snatalenko/node-cqrs/compare/v0.15.1...v0.16.0) (2020-03-18)

### Features

* Detect circular dependencies in DI container ([1490b51](https://github.com/snatalenko/node-cqrs/commit/1490b519c7581b1de6cd084d91f61875751d773b))
* Accept logger as an optional dependency ([65fe5ad](https://github.com/snatalenko/node-cqrs/commit/65fe5ad8a9de48d548715a2bd651f6d9c4cb0af1))

### Changes

* Remove deprecated InMemoryView..markAsReady method ([23015ec](https://github.com/snatalenko/node-cqrs/commit/23015ec3f5bc69f843cf6815caa1f4cda9fea27c))
* Remove IProjectionView interface ([eb8e723](https://github.com/snatalenko/node-cqrs/commit/eb8e723385af84d82c8698adafd9c6c2c534c1be))
* Remove dependency to nodejs EventEmitter ([3fd7cd8](https://github.com/snatalenko/node-cqrs/commit/3fd7cd84bb3c20ec4189bd0083ef83bc07dc62d5))
* Wrap types in NodeCqrs namespace ([74e9b67](https://github.com/snatalenko/node-cqrs/commit/74e9b67833592c030d67fe605f160f99664d9b6c))
* Do not bind masterHandler to observer automatically ([d2ec79d](https://github.com/snatalenko/node-cqrs/commit/d2ec79dced5460f619cf9bed5f34df1bbb8e0132))
* Move DI container to a separate package ([350f3f4](https://github.com/snatalenko/node-cqrs/commit/350f3f405a98fea2c7a85ea92f2b0f1aa945c75c))

### Fixes

* Moderate security issue in "minimist" dev dependency ([579d523](https://github.com/snatalenko/node-cqrs/commit/579d523745a6d33902a5245bc7e9f3fe843abc2b))
* Correctly set type of the extended container builder created from container ([1f2f632](https://github.com/snatalenko/node-cqrs/commit/1f2f6325ceab65c4c81494d145261668125d03b1))
* Debug output on one time subscriptions ([2fd7601](https://github.com/snatalenko/node-cqrs/commit/2fd7601b6b8e8059f0b777af6c1294cc78cb787b))
* Debug output not using toString in Node 12 ([ca0d32f](https://github.com/snatalenko/node-cqrs/commit/ca0d32f78a676faf45a342f4198ef4a93a3d0702))

### Build System

* Do not install global dependencies ([158783c](https://github.com/snatalenko/node-cqrs/commit/158783c299720e709b8a34f3ef74fba1390d03ad))
* Exclude unnecessary files from package ([47b6797](https://github.com/snatalenko/node-cqrs/commit/47b679750780c0d7840d4d45a1296dc9bef7d674))
* Replace changelog eslint preset with custom one ([8507262](https://github.com/snatalenko/node-cqrs/commit/8507262eeb7c367bbb8bd52b74e04c678bfcf956))
* Prevent git push on version ([3ea9e38](https://github.com/snatalenko/node-cqrs/commit/3ea9e38babf440ab384235e69d248fd92a2dfdff))
* Add conventional-changelog script ([da26a1c](https://github.com/snatalenko/node-cqrs/commit/da26a1cf6db0a609fcb3f1ba3a29ce6db6d0ab95))
* Run tests in NodeJS 12 env ([1d4239c](https://github.com/snatalenko/node-cqrs/commit/1d4239cf0f48e64105bfd6b28ab9a22f3fd23e7e))

### Tests

* Run eslint for entire project folder ([d9055a1](https://github.com/snatalenko/node-cqrs/commit/d9055a158faa67dc9ece4f77b01517a5480b0a18))
* Run example domain tests with unit tests ([5ffdb43](https://github.com/snatalenko/node-cqrs/commit/5ffdb43c0398fc6650a7a1d62a5f07870ee20bfd))
* Fix tests in Node 12 ([beeb471](https://github.com/snatalenko/node-cqrs/commit/beeb471faee9e1259f11b4c1c65877cd27309637))

### Documentation

* Add saga documentation ([e27d1e3](https://github.com/snatalenko/node-cqrs/commit/e27d1e34a0792bec7098535ebec20c97c0f01ed4))

## [0.15.1](https://github.com/snatalenko/node-cqrs/compare/v0.15.0...v0.15.1) (2019-08-26)

## [0.15.0](https://github.com/snatalenko/node-cqrs/compare/v0.14.2...v0.15.0) (2019-08-25)

## [0.14.2](https://github.com/snatalenko/node-cqrs/compare/v0.14.1...v0.14.2) (2018-07-29)

## [0.14.1](https://github.com/snatalenko/node-cqrs/compare/v0.14.0...v0.14.1) (2018-07-14)

## [0.14.0](https://github.com/snatalenko/node-cqrs/compare/v0.13.0...v0.14.0) (2018-05-17)

## [0.13.0](https://github.com/snatalenko/node-cqrs/compare/v0.12.6...v0.13.0) (2017-10-04)

## [0.12.6](https://github.com/snatalenko/node-cqrs/compare/v0.12.5...v0.12.6) (2017-08-23)

## [0.12.5](https://github.com/snatalenko/node-cqrs/compare/v0.12.4...v0.12.5) (2017-06-23)

## [0.12.4](https://github.com/snatalenko/node-cqrs/compare/v0.12.3...v0.12.4) (2017-04-25)

## [0.12.3](https://github.com/snatalenko/node-cqrs/compare/v0.12.1...v0.12.3) (2017-04-24)

## [0.12.1](https://github.com/snatalenko/node-cqrs/compare/v0.12.0...v0.12.1) (2017-04-24)

## [0.12.0](https://github.com/snatalenko/node-cqrs/compare/v0.11.1...v0.12.0) (2017-04-22)

## [0.11.1](https://github.com/snatalenko/node-cqrs/compare/v0.11.0...v0.11.1) (2017-03-01)

## [0.11.0](https://github.com/snatalenko/node-cqrs/compare/v0.10.0...v0.11.0) (2017-01-18)

## [0.10.0](https://github.com/snatalenko/node-cqrs/compare/v0.9.3...v0.10.0) (2017-01-16)

## [0.9.3](https://github.com/snatalenko/node-cqrs/compare/v0.9.2...v0.9.3) (2017-01-06)

## [0.9.2](https://github.com/snatalenko/node-cqrs/compare/v0.9.1...v0.9.2) (2016-12-19)

## [0.9.1](https://github.com/snatalenko/node-cqrs/compare/v0.9.0...v0.9.1) (2016-12-17)

## [0.9.0](https://github.com/snatalenko/node-cqrs/compare/v0.8.0...v0.9.0) (2016-12-17)

## [0.8.0](https://github.com/snatalenko/node-cqrs/compare/v0.7.8...v0.8.0) (2016-12-07)

## [0.7.8](https://github.com/snatalenko/node-cqrs/compare/v0.7.7...v0.7.8) (2016-12-05)

## [0.7.7](https://github.com/snatalenko/node-cqrs/compare/v0.7.6...v0.7.7) (2016-12-04)

## [0.7.6](https://github.com/snatalenko/node-cqrs/compare/v0.7.5...v0.7.6) (2016-12-01)

## [0.7.5](https://github.com/snatalenko/node-cqrs/compare/v0.7.4...v0.7.5) (2016-12-01)

## [0.7.4](https://github.com/snatalenko/node-cqrs/compare/v0.7.3...v0.7.4) (2016-11-30)

## [0.7.3](https://github.com/snatalenko/node-cqrs/compare/v0.7.2...v0.7.3) (2016-11-29)

## [0.7.2](https://github.com/snatalenko/node-cqrs/compare/v0.7.1...v0.7.2) (2016-11-25)

## [0.7.1](https://github.com/snatalenko/node-cqrs/compare/v0.7.0...v0.7.1) (2016-11-20)

## [0.7.0](https://github.com/snatalenko/node-cqrs/compare/v0.6.10...v0.7.0) (2016-11-18)

## [0.6.10](https://github.com/snatalenko/node-cqrs/compare/v0.6.9...v0.6.10) (2016-10-24)

## [0.6.9](https://github.com/snatalenko/node-cqrs/compare/v0.6.8...v0.6.9) (2016-10-24)

## [0.6.8](https://github.com/snatalenko/node-cqrs/compare/v0.6.7...v0.6.8) (2016-10-23)

## [0.6.7](https://github.com/snatalenko/node-cqrs/compare/v0.6.6...v0.6.7) (2016-10-23)

## [0.6.6](https://github.com/snatalenko/node-cqrs/compare/v0.6.5...v0.6.6) (2016-08-23)

## [0.6.5](https://github.com/snatalenko/node-cqrs/compare/v0.6.4...v0.6.5) (2016-08-23)

## [0.6.4](https://github.com/snatalenko/node-cqrs/compare/v0.6.3...v0.6.4) (2016-07-24)

## [0.6.3](https://github.com/snatalenko/node-cqrs/compare/v0.6.2...v0.6.3) (2016-07-06)

## [0.6.2](https://github.com/snatalenko/node-cqrs/compare/v0.6.1...v0.6.2) (2016-07-02)

## [0.6.1](https://github.com/snatalenko/node-cqrs/compare/v0.6.0...v0.6.1) (2016-05-31)

## [0.6.0](https://github.com/snatalenko/node-cqrs/compare/v0.5.0...v0.6.0) (2016-03-06)

## [0.5.0](https://github.com/snatalenko/node-cqrs/compare/v0.4.0...v0.5.0) (2016-03-03)

## [0.4.0](https://github.com/snatalenko/node-cqrs/compare/v0.3.2...v0.4.0) (2016-03-03)

## [0.3.2](https://github.com/snatalenko/node-cqrs/compare/v0.3.1...v0.3.2) (2016-02-29)

## [0.3.1](https://github.com/snatalenko/node-cqrs/compare/v0.3.0...v0.3.1) (2016-02-29)

## [0.3.0](https://github.com/snatalenko/node-cqrs/compare/v0.2.2...v0.3.0) (2016-02-29)

## [0.2.2](https://github.com/snatalenko/node-cqrs/compare/v0.2.1...v0.2.2) (2015-12-23)

## [0.2.1](https://github.com/snatalenko/node-cqrs/compare/v0.2.0...v0.2.1) (2015-12-22)

## 0.2.0 (2015-12-22)
