# Day 58 — Validation & Error Handling

## Acceptance checklist

- [ ] `starter/run-all.sh` matches `starter/expected.md` for all twelve bad requests.
- [ ] Every error body contains `statusCode`, `message`, `path`, `timestamp` and `requestId`.
- [ ] No error response exposes a stack trace.
- [ ] A forced `TypeError` returns a generic 500 response.
- [ ] `docs/api-standard.md` is updated to the five-field error body.
