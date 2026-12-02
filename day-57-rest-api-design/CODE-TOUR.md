# Code Tour — Day 57

1. `src/main.ts` creates the Nest application, adds the `/api` prefix, enables URI versioning with default version `1`, and turns on DTO validation.
2. `src/restaurants` contains restaurant routes, filtering, creation and the `fields` example.
3. `src/dishes` contains dish collection/member routes and the restaurant-dishes sub-resource.
4. `src/orders` contains order listing, filtering, sorting, creation, status changes and idempotent deletion.
5. `src/common` contains shared area/status types, paging and query helpers.
6. `docs/api-standard.md` is the written contract. The controllers and query DTOs are the implementation of that contract.
7. `starter/audit-checklist.md` records the route audit. `starter/requests-v1.http` contains the calls used to check the acceptance criteria.

## Decisions to explain

- `open` and `pending` are filters, not separate resources, so they moved into query parameters.
- `PATCH /orders/:id/status` stays because it is a deliberate status transition with rules.
- URI versioning is used for the whole API.
- `Location` identifies a resource created by POST.
- DELETE returns 204 even if the item was already deleted, making retries safe.
- The leading minus in `sort=-totalSantim` means descending order.
