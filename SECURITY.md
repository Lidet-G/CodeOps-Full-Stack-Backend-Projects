# Day 63 — Security exercise record

The following are the ten attacks exercised or manually checked against the local development API. Results describe this teaching build, not a production penetration test.

| # | Attack / check | Expected outcome | Control and observed evidence |
|---|---|---|---|
| 1 | Read `X-Powered-By` | Header absent | Helmet enabled globally |
| 2 | Inspect HSTS | `Strict-Transport-Security` present | Helmet HSTS default; production must use HTTPS |
| 3 | Send CORS preflight from configured origin | Explicit allow-origin, credentials and methods | CORS allowlist comes from `CORS_ORIGINS` |
| 4 | Send CORS preflight from an unlisted origin | No allow-origin permission | No wildcard origin is configured |
| 5 | Burst the public API beyond the global threshold | 429 with `Retry-After` | Global 300/minute throttler |
| 6 | Send six failed logins inside one minute | First five are 401; next is 429 | Auth endpoints have a 5/minute throttle |
| 7 | Try to register with `roles: ["admin"]` | 400 | `whitelist` + `forbidNonWhitelisted`; registration assigns customer role itself |
| 8 | Submit a JSON body larger than 1 MB | 413 with request ID | Express JSON parser size limit and explicit 413 response |
| 9 | Submit unexpected fields or script-like text | Unknown fields rejected; script text stripped from accepted string fields | Global validation and sanitisation middleware; no raw SQL/HTML rendering |
| 10 | Inspect an authentication failure response | No stack trace or internal paths | Global exception filter returns a safe error shape and logs only a correlation ID |

## Honest notes

- The in-memory throttle counters reset when the process restarts and are not shared across multiple API instances. A distributed store is required in production.
- The CORS allowlist must be set to the actual frontend origin(s); `localhost` is for local development only.
- HSTS is meaningful only behind HTTPS. Do not enable HSTS for an HTTP-only production deployment.
- The security matrix is a focused classroom check, not a substitute for a full OWASP test plan or external assessment.
