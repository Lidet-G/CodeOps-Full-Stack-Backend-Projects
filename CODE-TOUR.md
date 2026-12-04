# Code tour — Days 61–65

- `src/auth/` — Day 61 JWT register/login/refresh/logout; refresh tokens are hashed and rotated, with unique `jti` values.
- `src/users/` — in-memory user repository, Argon2id seed hashes, roles and optional restaurant ownership.
- `src/orders/` — Day 62 role/ownership policies, `@CheckPolicy()`, one-load `OrderPolicyGuard`, order routes and owner-filtered collections.
- `src/common/security/` — Day 63 request sanitisation middleware.
- `src/common/middleware/` — request ID and request log correlation.
- `src/common/filters/` — safe API error responses with request IDs and no stack traces.
- `src/main.ts` — Helmet, configured CORS, body-size limit, validation, throttling setup and development-only Swagger.
- `src/uploads/` — Day 64 magic-byte validation and Sharp transformations.
- `src/storage/` — storage interface and local filesystem implementation.
- `src/notifications/` — Day 65 mailer interface, console/broken implementations, templates and idempotent notification composition.
- `starter/` — PowerShell and Bash acceptance matrices plus upload fixtures.
- `SECURITY.md` — ten documented Day 63 attack checks.

The API uses in-memory data stores as required for this module. It is intentionally not a production database, durable queue or cloud storage implementation.
