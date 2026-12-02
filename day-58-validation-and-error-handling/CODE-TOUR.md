# Code Tour — Day 58

1. `src/main.ts` sets the `/api` prefix, URI version `1`, the global validation pipe and the global exception filter. `ApiValidationPipe` rejects unknown fields on writes and strips them from query parameters.
2. `src/common/validators/is-telebirr-number.validator.ts` contains the reusable TeleBirr phone rule.
3. `src/common/validators/is-santim.constraint.ts` contains the reusable whole-santim amount rule. The payment DTO demonstrates it without allowing a client to set an order total.
4. `src/orders/order-line.dto.ts` defines one nested order line. `CreateOrderDto` uses both `@ValidateNested({ each: true })` and `@Type(() => OrderLineDto)`.
5. `src/orders/scheduled-needs-time.validator.ts` checks the relationship between `isScheduled` and `scheduledFor`.
6. `src/common/filters/all-exceptions.filter.ts` maps Nest and domain errors into the same five-field response. Only unexpected 5xx errors are logged as errors.
7. `src/orders/orders.service.ts` checks restaurant existence, restaurant state and dish ownership before calculating the total and saving an order.
8. The `ALLOWED` record in `OrdersService` defines the valid order status transitions.
9. `starter/bad-requests/` contains the twelve negative test bodies; `starter/run-all.sh` sends them and checks their status codes and response shape.
10. `docs/api-standard.md` is the written contract that the implementation follows.

## A few decisions

- Format and cross-field checks stay in DTO validators because they use the request data only.
- Restaurant state, dish ownership and order transitions stay in the service because they depend on current application data.
- A malformed request returns 400; a valid request that conflicts with current state returns 409; a dish belonging to another restaurant returns 422.
- The order total is calculated on the server from dish prices. The client does not submit `totalSantim`.
