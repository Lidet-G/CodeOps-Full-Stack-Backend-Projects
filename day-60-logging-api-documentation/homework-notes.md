# Day 60 homework notes

1. Ask a person outside the cohort to place an order using `/docs` only. Record each question they ask; those questions reveal missing examples or explanations.
2. DTO fields have JSDoc descriptions and examples in Swagger. Try each example through the page and correct any request that does not work.
3. Generate a TypeScript client from `openapi.json` with openapi-generator. Compare its endpoint names, DTOs and error handling with the actual API.
4. Extra logging: `OrdersService.create` uses `info` because a new order is a notable normal event; `updateStatus` uses `info` because a state change is worth retaining; `remove` and `cancel` use `warn` because they are unusual but handled actions. Debug list counts are diagnostic detail.

Passwords, tokens, API keys, full TeleBirr numbers, complete request bodies and bank/card details must not appear in logs. Redaction is centralised in Pino rather than left to each call site.
