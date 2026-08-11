# Task Manager REST Client regression suite

These files target the current `refactor/typescript-oop` branch of:

`https://github.com/moHamiEbad/task-manager`

Base URL: `http://localhost:3000`

## Why the suite is grouped this way

REST Client supports multiple named requests in one `.http` file, separated by `###`. For this project, grouping by feature is easier to maintain than creating one file for every individual request.

Files:

- `00-regression-flow.http` — complete happy-path flow across all five endpoints.
- `01-auth.http` — signup/login/logout success and failure cases.
- `02-tasks.http` — protected task-route behavior.
- `03-routing-and-auth-errors.http` — 404s and unauthenticated access.
- `04-known-edge-cases.http` — useful behavior probes that expose likely bugs in the current implementation.

## Before running

1. Start the app and MySQL.
2. Make sure migrations have been applied.
3. Open one of the `.http` files in VS Code with the REST Client extension installed.
4. Run requests from top to bottom inside a file when the comments say they depend on earlier requests.

REST Client remembers cookies between requests by default. The suite deliberately uses that behavior because your API authenticates with the `accessToken` cookie.

## Important limitation

These are manual regression requests, not automated assertions. The comments above each request state the expected HTTP status and important response fields.

Before/while doing the Clean Architecture migration, use `00-regression-flow.http` as the fastest smoke/regression check. The other files are for focused behavior checks.
