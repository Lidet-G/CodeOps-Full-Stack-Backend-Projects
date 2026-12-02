# Addis Eats API Standard

## Naming
- Use plural nouns for collection paths, such as `/orders` and `/restaurants`.
- Use lowercase, hyphenated path names.
- Do not put actions or collection filters in the path.
- Nest a resource only when it belongs to its parent, and keep nesting to two levels.
- Use query parameters for collection filters such as `?status=PENDING`.

## Versioning
- Use URI versioning: `/api/v1`.
- Version the whole API surface together.
- Do not use a query parameter to select an API version.

## Methods
- `GET` reads a resource and does not change server state.
- `POST` creates a resource and returns `201 Created` with a `Location` header.
- `PATCH` changes part of a resource. Order status changes use `PATCH /orders/:id/status`.
- `DELETE` removes a resource and returns `204 No Content`. Repeating a delete still returns 204.
- This API does not use `PUT` because clients do not send a complete replacement representation.

## Responses
- Collection responses use `{ items, total, limit, offset }`.
- A member endpoint returns the resource object itself.
- Every error response uses the same five fields:

```json
{
  "statusCode": 400,
  "message": "A useful error message",
  "path": "/api/v1/orders",
  "timestamp": "2026-12-02T12:00:00.000Z",
  "requestId": null
}
```

- `message` may be an array when more than one DTO rule fails.
- Never send a stack trace or internal exception details to the client.

## Query controls
- `limit` controls page size and has a maximum of 50.
- `offset` selects the starting position.
- `sort` sorts fields; a leading minus means descending, for example `?sort=-totalSantim`.
- Multiple sort fields are comma-separated.
- `fields` selects response fields, for example `?fields=id,name,area`.
- `q` is the free-text search key.
- Multiple filter values use one comma-separated key, for example `?status=PENDING,PREPARING`.
- Reserved query names are `sort`, `fields`, `q`, `limit`, `offset` and `after`.

## Status codes
- `200 OK` — successful read or update.
- `201 Created` — successful creation, with a `Location` header.
- `204 No Content` — successful deletion, including a repeated delete.
- `400 Bad Request` — invalid input, including DTO and nested validation failures.
- `402 Payment Required` — payment declined.
- `404 Not Found` — the requested order, restaurant or dish does not exist.
- `409 Conflict` — the resource exists, but its current state does not allow the action (for example, a closed restaurant or invalid order transition).
- `422 Unprocessable Entity` — the request is valid, but a dish does not belong to the selected restaurant.
- `500 Internal Server Error` — unexpected server failure; the client receives only `Internal server error`.

## Validation and business rules
- DTO validators check request format and values that can be decided from the request alone.
- `@ValidateNested({ each: true })` and `@Type(() => OrderLineDto)` are both required for order lines.
- TeleBirr phone numbers use `09xxxxxxxx` or `+2519xxxxxxxx`.
- Santim amounts are positive whole numbers no greater than 10,000,000.
- The order total is calculated by the server from the selected dish prices and quantities. A client must not submit `totalSantim`.
- Rules that need current restaurant, dish or order state belong in the service, not in the DTO.
- Order transitions are `PENDING -> PREPARING or CANCELLED`, `PREPARING -> ON_THE_WAY or CANCELLED`, and `ON_THE_WAY -> DELIVERED`. `DELIVERED` and `CANCELLED` are terminal states.
