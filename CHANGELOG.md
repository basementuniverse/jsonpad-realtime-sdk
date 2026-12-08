# Changelog

All notable changes to `@basementuniverse/jsonpad-realtime-sdk`.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this package adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

Dates are npm publish dates. Entries up to and including 1.2.1 were backfilled
on 2026-09-14 from git history and are deliberately brief.

## [2.1.1] - 2026-12-08

### Changed

- The README explains that events from before you start listening are never
  sent, and shows subscribing first, then fetching (again on each
  `connected` event).

## [2.1.0] - 2026-12-07

Needs the JSONPad API from the 2026-12-07 release for `listPathName`,
`identity` and `size` to be sent; with an older API they're missing.

### Added

- **`detail.listPathName`**: the path name of the list an event happened
  in, so a client that listened by path name doesn't have to look the list
  up to know which one it was.
- **Items in events have the same shape as items from the API**: `identity`
  (`{ id, displayName }` or `null`) and `size` are in the `Item` type (`size`
  was in the type before but never sent). `identityId` and `listId` are
  still sent, and are in the type as deprecated.

### Changed

- Items in events no longer have `locked`. It was never in the `Item` type.

### Fixed

- **README**: the event object's data is in `detail`, not `details`. The
  `connected` / `disconnected` events and the `connected` getter are now
  documented (a refused connection sends `error`, not `disconnected`),
  with a polling fallback for when the connection limit is reached.

## [2.0.0] - 2026-12-03

### Breaking

- **The package has an `exports` map.** Only the package itself,
  `package.json` and files under `build/` can be imported; deep imports of
  anything else no longer resolve.

### Fixed

- **A default import works in Node's ES modules.** `import JSONPadRealtime
  from '@basementuniverse/jsonpad-realtime-sdk'` gave the whole module
  object, so code had to use `JSONPadRealtime.default`. There's now an ES
  module build for Node (`build/jsonpad-realtime-sdk.node.mjs`, with its own
  types) that `import` resolves to. `require()` still gets the CommonJS build
  (`require(...).default` is the class), and bundlers targeting browsers
  still get the browser build through the `browser` condition. Change any
  `.default` in ES module code.

## [1.6.0] - 2026-09-16

### Fixed

- The SDK now works in Node. `listen()` never connected there, and never
  dispatched an error: the only build bundled socket.io-client's browser build,
  which connects with `XMLHttpRequest`, and Node doesn't have one. A
  `XMLHttpRequest` polyfill is no longer needed.

### Changed

- The package has a separate CommonJS build for Node,
  `build/jsonpad-realtime-sdk.node.js`, which `main` now points to. It loads
  `socket.io-client` (already a dependency) instead of bundling it, so Node gets
  socket.io-client's Node build. `require()` and `import` give the same exports
  as before.
- The UMD build, `build/jsonpad-realtime-sdk.js`, is unchanged, and is still
  what a script tag loads from a CDN. The `browser`, `jsdelivr` and `unpkg`
  fields point to it, so bundlers targeting the browser keep using it.

## [1.5.1] - 2026-09-14

### Added

- This changelog was added in version 1.5.1.

## [1.5.0] - 2026-09-13

### Added

- `RealtimeErrorEvent` now carries the server's `code` and `errorName` for
  failures that are not connection refusals — for example `16006`, raised when
  an alias index is still being built.

## [1.4.0] - 2026-09-13

### Added

- `tags` on the `List` and `Item` event payload types.

## [1.3.1] - 2026-09-12

### Changed

- Documented the interaction with guard indexes: realtime clients authenticate
  with an API token and never with an identity, so any value covered by a guard
  index has already been removed from `data` before the event is published.

## [1.3.0] - 2026-09-12

The platform now caps concurrent realtime connections per account according to
plan, and refuses connections over that cap.

### Added

- `RealtimeErrorEvent`, dispatched as an `'error'` event, carrying the server's
  error `code` and `errorName`, the plan's connection limit (`max`), the delay
  the server asked for (`retryAfter`) and the delay this client will actually
  wait (`retryIn`). The event's `detail` is still the error message, so existing
  `'error'` listeners keep working.
- Automatic retry when a connection is refused for exceeding the connection
  limit, backing off exponentially from the server's requested delay with
  jitter. A connection lost to a network problem holds its server-side slot for
  up to 45 seconds, so an immediate reconnect can be refused for a limit the
  account is not really over.
- A `retry` option to turn that behaviour off. Defaults to `true`.

### Fixed

- A socket that was still connecting, or reconnecting in the background, was
  not closed by `close()` or by a subsequent `listen()`, and went on holding a
  connection slot on the server.

## [1.2.1] - 2024-12-17

### Changed

- Updated README.

## [1.2.0] - 2024-12-14

### Changed

- Model data on item events is parsed rather than passed through as a string.

## [1.1.0] - 2024-11-17

### Added

- Additional event and payload types.

### Fixed

- Build output.

## [1.0.0] - 2024-11-17

Initial release, alongside the JSONPad launch.

### Added

- `JSONPadRealtime`, a socket.io client for the JSONPad realtime server, for
  both Node and the browser.
- `listen()` with event type, list and item filtering, `close()`, and a
  `connected` getter.
- `connected`, `disconnected`, `error` and per-event-type events dispatched
  through `EventTarget`.
