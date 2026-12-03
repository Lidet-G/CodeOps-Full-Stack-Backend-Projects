# Day 59 — Middleware

## Acceptance list

- [ ] Every response carries an `x-request-id` header.
- [ ] A caller-supplied request id is returned unchanged.
- [ ] A missing API key returns 401 and a wrong API key returns 403.
- [ ] `@Roles('staff')` blocks a customer key from cancelling an order.
- [ ] The logging interceptor records method, path, handler, outcome, duration and request id on success and failure.
- [ ] A six-second service method returns 408 because the timeout is five seconds.
- [ ] `ParseAreaPipe` accepts `bole` and `BOLE`, and rejects `adama`.
- [ ] The cross-cutting behaviour is kept in `src/common/`, not copied into controller handlers.

Run the twelve calls in `starter/requests-d59.http` after starting the API. See `RUNNING.md` for the exact commands.
