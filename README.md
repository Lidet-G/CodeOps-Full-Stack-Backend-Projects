# Addis Eats API — Day 56: Orders Route Surface

CodeOps · Full Stack Software Development · Module 4 · Backend Track

## Project purpose

This project continues the Addis Eats API from Day 55. Day 56 adds the orders route surface and applies the routing, query DTO, sub-resource, status-code and response-shape lessons from the lecture.

## Run the project

```powershell
npm install
npm run build
npm run start:dev
```

The API uses port `3000` and the global prefix `api`.

## Response-shape decision

- Every collection endpoint returns a `Page<T>` object with `items`, `total`, `limit` and `offset`.
- A single resource endpoint returns the resource object directly.
- Errors use Nest's normal error response shape: `statusCode`, `message` and `error`.
- A successful create uses `201`.
- A successful delete uses `204` and returns no body.

## Day 56 order routes

| Method | Path | Purpose | Success |
|---|---|---|---|
| GET | `/api/orders` | List, filter, sort and page orders | 200 |
| GET | `/api/orders/pending` | List pending orders | 200 |
| GET | `/api/orders/:id` | Read one order | 200 |
| PATCH | `/api/orders/:id/status` | Change order status | 200 |
| DELETE | `/api/orders/:id` | Delete an order | 204 |
| GET | `/api/restaurants/:id/orders` | List orders for one restaurant | 200 |

The static `/pending` route is declared before `/:id`.

## Query parameters

`GET /api/orders` accepts:

- `status`: one of `PENDING`, `CONFIRMED`, `PREPARING`, `READY`, `COMPLETED`
- `area`: one of `Bole`, `Kazanchis`, `Piassa`, `Megenagna`
- `limit`: integer from 1 to 50; default 20
- `offset`: integer 0 or greater; default 0
- `sort`: `customer` or `area`; default `customer`

Example:

```text
GET http://localhost:3000/api/orders?status=PENDING&area=Bole&limit=5&offset=0&sort=customer
```

Filtering happens first, sorting second, and paging last.

## Day 56 acceptance checklist

- [ ] `/api/orders/pending` is mapped above `/api/orders/:id` in the startup log.
- [ ] `?limit=999` returns 400.
- [ ] `?limit=5` returns at most five items and reports the total before paging.
- [ ] `/api/restaurants/99/orders` returns 404, not an empty array.
- [ ] DELETE returns 204 with an empty body.
- [ ] Every collection endpoint returns `Page<T>`.
- [ ] The twelve calls in `requests-orders.http` have been tested.

## Folder guide

- `src/orders`: order type, seed data, repository, service, DTOs and controller.
- `src/restaurants`: restaurant resource and the restaurant-orders sub-resource route.
- `src/dishes`: dish collection, now using the same page response shape.
- `src/common`: shared `Area`, `Page<T>` and query paging helpers.
