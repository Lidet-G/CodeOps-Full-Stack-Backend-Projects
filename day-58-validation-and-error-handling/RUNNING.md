# Running Day 58

This is the Day 57 Addis Eats API continued for the Day 58 validation and error-handling exercise. It uses in-memory classroom data, so restarting the server resets changes.

## 1. Install and build

Open PowerShell in the folder that contains `package.json` and run:

```powershell
npm install
npm run build
npm run start:dev
```

The API starts at `http://localhost:3000`. The versioned base path is `http://localhost:3000/api/v1`.

## 2. Run the twelve bad requests

Keep the API running. Open Git Bash in this project folder and run:

```bash
bash starter/run-all.sh
```

The script sends the twelve JSON files in `starter/bad-requests/`, prints the expected and actual status plus the error message, checks the five common error fields, and verifies the forced generic 500. It exits with an error if a check fails. The script uses `curl` and Node.js, which are already part of this project setup.

## 3. Useful manual checks

Use the VS Code REST Client extension with `starter/requests-v1.http`, or run these commands in PowerShell:

```powershell
# A valid order should return 201 and a Location header.
curl.exe -i -X POST http://localhost:3000/api/v1/orders -H "Content-Type: application/json" -d '{"customer":"Mekdes Tadesse","phone":"0912345678","area":"Bole","restaurantId":1,"isScheduled":false,"lines":[{"dishId":1,"quantity":1}]}'

# Every error should have the same five fields.
curl.exe -i http://localhost:3000/api/v1/orders/99999

# This test route deliberately throws a TypeError. It should return a generic 500.
curl.exe -i http://localhost:3000/api/v1/orders/boom
```

The `orders/boom` route exists only to demonstrate the exception filter in this classroom exercise. It should be removed from a production API.

## 4. Main files

- `src/main.ts` — global ValidationPipe and AllExceptionsFilter registration.
- `src/common/validators/` — reusable TeleBirr and santim validators.
- `src/orders/order-line.dto.ts` — nested order-line DTO.
- `src/orders/scheduled-needs-time.validator.ts` — cross-field scheduled-order rule.
- `src/common/filters/all-exceptions.filter.ts` — one error response shape and status mapping.
- `src/orders/orders.service.ts` — service guards, server-side total calculation and order transition table.
- `docs/api-standard.md` — updated API contract.
- `starter/bad-requests/` — the twelve negative test bodies.
- `starter/expected.md` — expected HTTP codes only.
