# Run and test Day 59 (Windows)

## 1. Open the correct folder

Extract the ZIP, then open the folder named `day-59-middleware` in VS Code. In the VS Code terminal run:

```powershell
Get-Location
Get-ChildItem package.json
```

The second command must show `package.json`. If it does not, you are in the wrong folder.

## 2. Install and build

```powershell
npm install
npm run build
```

Do not continue to GitHub until the build finishes without TypeScript errors.

## 3. Configure the keys

Copy `.env.example` to `.env` in the project root. The example keys are for this local classroom exercise only:

```env
PORT=3000
API_KEY=day59-staff-key
CUSTOMER_API_KEY=day59-customer-key
```

PowerShell copy command:

```powershell
Copy-Item .env.example .env
```

## 4. Start the API

```powershell
npm run start:dev
```

Base URL: `http://localhost:3000/api/v1`

## 5. Run the twelve requests

Open `starter/requests-d59.http` in VS Code. If the REST Client extension is installed, click **Send Request** above each request. Otherwise use curl or Postman. Expected results:

| Request | Expected |
|---|---|
| 1 | 200 and `x-request-id` response header |
| 2 | 200 and response header `mine-123` |
| 3 | 404 and body `requestId` equals `error-check-59` |
| 4 | 401 — missing key |
| 5 | 403 — wrong key |
| 6 | 403 — customer is not staff |
| 7 | 204 — staff key accepted |
| 8 | 200 — area normalised to Bole |
| 9 | 200 — area normalised to Bole |
| 10 | 400 — unsupported area |
| 11 | 200 — one-second service delay |
| 12 | 408 — six-second service exceeds five-second limit |

The terminal should show one HTTP log line per handler execution. It includes the method, URL, controller and method, outcome, milliseconds and request id. Guards run before interceptors, so a request refused by a guard does not enter a controller handler.

## 6. GitHub — create a separate Day 59 branch

Use the existing CodeOps backend repository. First check the current branch and working tree:

```powershell
git status
git branch
```

If this is a fresh extracted project, initialise Git and connect the existing repository only if it is not already connected. If you are adding this folder inside your existing cloned CodeOps repository, do not run `git init` and do not replace the remote.

Recommended approach when working inside your existing repository:

1. Copy the complete `day-59-middleware` folder into the repository's appropriate Module 4 location.
2. Open the repository root in VS Code.
3. Create a new branch:

```powershell
git switch main
git pull origin main
git switch -c day-59-middleware
```

If your latest working branch is not `main`, first confirm with `git branch -a` and use the branch your class repository uses as its base. Do not merge or overwrite Day 57/58 files.

4. Add and commit only the Day 59 folder:

```powershell
git add day-59-middleware
git status
git commit -m "Complete Day 59 middleware guards and interceptors"
git push -u origin day-59-middleware
```

If you created a standalone Git repository from the extracted folder instead, use your existing remote only after checking `git remote -v`; do not add a second `origin` blindly.

## Troubleshooting

- `ENOENT package.json`: terminal is not inside `day-59-middleware`.
- `EADDRINUSE`: another server is already using port 3000; stop it with Ctrl+C or change `PORT` in `.env`.
- 401 on staff request: check the `x-api-key` header and `.env` values, then restart the server.
- 403 on staff request: make sure the request uses the staff key, not the customer key.
- No request id: confirm `RequestIdMiddleware` is applied in `AppModule.configure()`.
