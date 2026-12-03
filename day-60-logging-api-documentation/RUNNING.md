# Windows quick run card

Run commands from the folder where `package.json` is visible.

```powershell
Get-ChildItem package.json
Copy-Item .env.example .env
npm install
npm run build
npm run start:dev
```

Open `http://localhost:3000/docs`. Use Swagger Try it out on `POST /api/v1/orders` with the example from README.md. The first order in a fresh process is `1001`.

Stop the server with `Ctrl+C`. To export the spec:

```powershell
npm run export:openapi
Get-ChildItem openapi.json
```

Do not start `npm install` in the parent Downloads folder. If `Get-ChildItem package.json` fails, use `cd .\day-60-logging-api-documentation` (or enter the extracted folder that contains the package file) first.
