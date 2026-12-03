# API Standard — Day 59 additions

- Base path: `/api/v1`.
- Every response includes an `x-request-id` header. A caller-provided value is preserved; otherwise the API generates a UUID.
- Protected staff actions use `x-api-key`. A missing key returns 401; an invalid key returns 403. Keys are read from environment configuration.
- Role requirements are attached with `@Roles()` and read by `RolesGuard` using handler-first `getAllAndOverride`.
- Successful DELETE returns 204 with no response body.
- A handler that exceeds five seconds returns 408.
- Area query values are normalised to the supported spelling. Unsupported values return 400.
- Logging records HTTP method, path, controller handler, outcome, duration and request id.
- Existing response bodies are not wrapped in a new envelope, preserving the Day 58 API contract.
