# Day 65 – Email Notifications


### . Acceptance Criteria

| No. | Requirement | Expected result |
|---|---|---|
| 1 | Rendered HTML email | Opens and reads correctly |
| 2 | Plain-text email | Contains every fact from HTML |
| 3 | Email privacy | No full email address in logs |
| 4 | Broken mailer | Order still returns HTTP 201 |
| 5 | Idempotency | Two calls send only once |
| 6 | Git ignore | `./tmp` is included in `.gitignore` |
## API Testing (Postman)

I tested the API endpoints locally using Postman and saved the screenshots in the `POSTMAN_TEST` folder (`POSTMAN_TEST.zip`)[cite: 3].

- **Base URL:** `http://localhost:3000/api/v1`[cite: 1, 2]
- **Tested Endpoints:**
  - `POST /restaurants/:id/image` — Upload restaurant image (`form-data`, key: `Image`)[cite: 1]
  - `POST /dishes/:id/image` — Upload dish image (`form-data`, key: `image`)[cite: 2]
