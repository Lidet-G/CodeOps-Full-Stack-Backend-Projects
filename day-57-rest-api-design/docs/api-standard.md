# Addis Eats API Standard

## Naming
- Use plural nouns for collections, lowercase and hyphenated where needed.
- Do not put verbs or view names in paths.
- Use the ID to identify one member: `/orders/4821`.
- Use nesting to show belonging, and stop at two levels.
- Put filters in the query string, not in extra path segments.
- Do not use file extensions or trailing slashes.

## Versioning
- Use URI versioning: `/api/v1`.
- The whole API surface moves together.
- Do not add a version query parameter.
- Add a new version only for breaking changes such as renaming/removing a response field or making an optional request field required.

## Methods
- GET reads and is safe and idempotent.
- POST creates a resource and is not idempotent by default.
- PATCH changes only the supplied part of a resource.
- DELETE is idempotent: repeating the request has the same intended result.
- PUT is not used because clients do not own/send the complete resource representation.

## Responses
- Collections: `{ "items": [], "total": 0, "limit": 20, "offset": 0 }`.
- Members: return the resource object.
- Create: `201 Created` with a `Location` header.
- Delete: `204 No Content`, with no response body.
- Validation errors: use Nest's standard 400 response.
- Errors must not expose stack traces.

## Query controls
- `limit`: page size, default 20, maximum 50.
- `offset`: number of records to skip, default 0.
- `sort`: comma-separated fields; a leading `-` means descending.
- `fields`: comma-separated sparse fields for a collection response.
- `q`: free-text search.
- `after`: reserved for a future cursor-paging implementation.
- Multi-value filters use comma-separated values, for example `status=PENDING,PREPARING`.

Reserved names: `limit`, `offset`, `sort`, `fields`, `q`, `after`.

## Status codes
- 200: successful read/update.
- 201: resource created; include `Location`.
- 204: successful delete; no body.
- 400: malformed or invalid request.
- 404: requested member/parent does not exist.
- 409: valid request conflicts with current resource state (future business rule example).
- 500: unexpected server failure; do not intentionally return it.
