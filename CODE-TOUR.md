# Day 56 Code Tour

## 1. How Nest builds a route

The full path is made from three pieces:

- `setGlobalPrefix('api')` in `main.ts`
- `@Controller('orders')` in the controller
- A method decorator such as `@Get('pending')`

Together they make `GET /api/orders/pending`.

## 2. Why pending is above :id

The `pending` path is a fixed word. The `:id` path accepts a variable segment. The fixed route is declared first so that `pending` is handled as a route name and not treated as an id.

## 3. Query DTO

`FindOrdersQuery` validates status and area. It converts limit and offset from strings to numbers using `@Type(() => Number)`. The limit has a maximum of 50 to stop a client asking for an extremely large page.

## 4. Filter, sort, then page

`OrdersService.findAll` filters the rows first, sorts a copy second, and then `makePage` slices the rows. `total` is calculated before slicing so the client knows how many records matched.

## 5. Parent validation

The restaurant controller calls `restaurants.findOne(id)` before asking for that restaurant's orders. A missing restaurant throws 404. It does not return an empty page because that would incorrectly suggest the restaurant exists but has no orders.

## 6. 204 delete

The delete handler uses `@HttpCode(HttpStatus.NO_CONTENT)` and returns `void`. A 204 response has no response body.

## 7. Status update

`UpdateStatusDto` accepts only one of the values in `ORDER_STATUSES`. An unknown status is rejected by the global validation pipe with 400.
