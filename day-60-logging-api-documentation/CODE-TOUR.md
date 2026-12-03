# Code tour — Day 60

- `src/common/logger.config.ts` — Pino level, request id, redaction and development-only pretty transport.
- `src/common/swagger.setup.ts` — OpenAPI title, description, tags, API-key scheme and Swagger UI setup.
- `src/main.ts` — request-id header, global prefix, validation, production docs condition and OpenAPI export mode.
- `src/orders/orders.service.ts` — service-level Pino log; request context is supplied by nestjs-pino, not by adding requestId to method arguments.
- `src/orders/orders.controller.ts` — endpoint summaries and success/error response documentation.
- `src/orders/orders.dto.ts` — request/response DTOs, validation decorators and examples.
- `nest-cli.json` — enables the `@nestjs/swagger` CLI plugin so DTO fields are inferred from types and validator decorators.
- `openapi.json` — exported specification to commit and share with frontend developers.
- `starter/check-logs.ps1` — Windows check for leaked test phone/token/key values.

The logger centralises redaction. Controllers and services should not each implement their own masking logic.
