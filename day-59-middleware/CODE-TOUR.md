# Day 59 code tour

This project follows the six deliverables on slide 28. The shared behaviour is placed in `src/common/`; controller methods only describe the resource action.

| Lecture deliverable | File | Purpose |
|---|---|---|
| Request id middleware | `src/common/middleware/request-id.middleware.ts` | Keeps a caller's id or generates a UUID; writes it to request and response. |
| API key guard | `src/common/guards/api-key.guard.ts` | Reads keys from ConfigService; missing key is 401, invalid key is 403. |
| Roles decorator and guard | `src/common/decorators/roles.decorator.ts`, `src/common/guards/roles.guard.ts` | Decorator stores role metadata; Reflector reads handler first, then controller. |
| Logging interceptor | `src/common/interceptors/logging.interceptor.ts` | Logs method, path, handler, result/error, duration and request id. |
| Timeout interceptor | `src/common/interceptors/timeout.interceptor.ts` | Applies five seconds and converts RxJS TimeoutError to HTTP 408. |
| ParseAreaPipe | `src/common/pipes/parse-area.pipe.ts` | Normalises area text and rejects unsupported values. |

## Important design choices

- `ApiKeyGuard` and `RolesGuard` are registered through `APP_GUARD`, so Nest can inject ConfigService and Reflector. The API-key guard only acts on routes marked with `@ApiKeyRequired()`.
- The sample staff and customer API keys are loaded from `.env`, not written inside the guard. They are classroom placeholders, not production authentication.
- `RolesGuard` uses `getAllAndOverride([handler, class])`, so method metadata takes precedence.
- `LoggingInterceptor` is registered before `TimeoutInterceptor`, making it the outer interceptor and allowing it to record the timeout outcome and total waiting time.
- The response-envelope interceptor from slide 18 is deliberately not registered: it would change the published response shape from Day 58. The homework asks you to build and observe it, then delete it; `homework-notes.md` records the two-sentence explanation.
- The ownership guard homework example is kept separate and is not registered in the API. Week 12's JWT authentication will supply a real user id.

## Request lifecycle used here

1. RequestIdMiddleware
2. ApiKeyGuard, then RolesGuard
3. LoggingInterceptor starts
4. TimeoutInterceptor starts
5. Pipes and controller handler run
6. TimeoutInterceptor finishes or throws 408
7. LoggingInterceptor records outcome and duration
8. The Day 58 exception filter (when integrated into the full Day 58 API) formats thrown errors

The Day 58 five-field exception filter is carried forward in `src/common/filters/all-exceptions.filter.ts`, so the request id now appears in error bodies as it did in the previous exercise.
