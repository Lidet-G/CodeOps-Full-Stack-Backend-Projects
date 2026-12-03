# Code tour — Day 61

- `src/users/` defines a repository interface and an in-memory implementation for this exercise.
- `src/auth/auth.service.ts` hashes passwords, checks credentials and issues/rotates tokens.
- `src/auth/strategies/jwt.strategy.ts` verifies access tokens and creates `req.user`.
- `src/auth/guards/jwt-auth.guard.ts` protects routes globally; `@Public()` marks exceptions.
- `src/common/guards/roles.guard.ts` reads the real roles attached by the JWT strategy.
- `src/restaurants/` is public; `src/orders/` requires a valid access token.
- `starter/auth-flow.sh` and `starter/auth-flow.ps1` exercise the main flow.

The repository is in-memory so data resets when the API restarts. PostgreSQL replaces this storage layer in the later module.
