# Day 57 Route Audit Checklist

| Day 56 route | Rule checked | Verdict | Day 57 route / reason |
|---|---|---|---|
| `GET /restaurants/open` | Filters belong in query | Rename | `GET /restaurants?isOpen=true` |
| `GET /orders/pending` | Filters belong in query | Rename | `GET /orders?status=PENDING` |
| `PATCH /orders/:id/status` | Named sub-action is allowed when deliberate | Keep | Status transition has its own rules |
| `GET /restaurants/:id/dishes` | Nesting shows belonging | Keep | No change |
| `GET /restaurants/:id/orders` | Nesting shows belonging | Keep | No change |
| `GET /restaurants` | Plural collection noun | Keep | No change |
| `GET /restaurants/:id` | ID identifies one member | Keep | No change |
| `GET /orders` | Plural collection noun | Keep | No change |
| `GET /orders/:id` | ID identifies one member | Keep | No change |

## My rename explanations

1. `/restaurants/open` was a filter hidden in the path. `?isOpen=true` makes it combine with other filters.
2. `/orders/pending` was a filter hidden in the path. `?status=PENDING` supports every status without adding new routes.
