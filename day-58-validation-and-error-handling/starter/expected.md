| Request | Expected HTTP code |
|---|---:|
| 01-invalid-phone.json | 400 |
| 02-fractional-santim.json | 400 |
| 03-negative-santim.json | 400 |
| 04-empty-lines.json | 400 |
| 05-missing-dish-id.json | 400 |
| 06-unknown-property.json | 400 |
| 07-scheduled-without-time.json | 400 |
| 08-scheduled-in-the-past.json | 400 |
| 09-restaurant-not-found.json | 404 |
| 10-restaurant-closed.json | 409 |
| 11-dish-not-on-menu.json | 422 |
| 12-invalid-status-transition.json | 409 |
