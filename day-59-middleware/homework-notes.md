# Day 59 homework notes

## OwnershipGuard

An example is in `homework/ownership-guard.example.ts`. It uses a temporary hard-coded user and a small in-memory order-owner map. In Week 12 it should read the authenticated user's id from `req.user`, which the JWT guard will populate. The guard must compare that id with the order owner before allowing the request.

## EnvelopeInterceptor — build, observe, then remove

The response envelope from slide 18 would wrap every response in `{ data, requestId, timestamp }`. That changes the response contract already documented on Day 58, so existing clients expecting a plain object or `Page<T>` could break. It is intentionally not registered in this finished project after the exercise; the API keeps the Day 58 response shape.

## Eleven-step request order (slide 24)

1. Helmet middleware (not installed in this exercise)
2. RequestIdMiddleware
3. ApiKeyGuard
4. RolesGuard
5. LoggingInterceptor starts
6. TimeoutInterceptor starts
7. ParseAreaPipe / parameter pipes
8. Controller handler
9. TimeoutInterceptor finishes
10. LoggingInterceptor logs
11. Exception filter handles a thrown error

The exercise does not install Helmet because the slide says its package is a map for a later day, not a task for today.
