# Task Manager API

A Dockerized task manager backend built with **Node.js**, **Express**, and **MySQL**.

## Tech Stack

* Node.js
* Express
* MySQL
* mysql2
* bcryptjs
* jsonwebtoken
* cookie-parser
* dbmate
* Docker / Docker Compose
* k6

## Features

* User signup
* User login
* User logout
* JWT access token stored in cookies
* Protected task routes
* Add tasks
* Get current user's tasks
* Centralized error handling middleware
* Page-not-found middleware
* Dockerized MySQL and application containers
* Dockerized k6 load testing service

## Project Structure

```txt
.
├── app.js
├── compose.yaml
├── Dockerfile
├── package.json
├── config/
├── controller/
├── db/
│   └── migrations/
├── middleware/
├── model/
├── routes/
├── scripts/
│   └── tests/
│       ├── populate_db.js
│       └── load/
│           └── task_flow.js
└── utils/
```

## Environment Variables

Create a `.env` file in the project root.

You can start from `.env.example`:

```bash
cp .env.example .env
```

## Running the Project with Docker

Start the application and MySQL:

```bash
docker compose up
```

The API will be available at:

```txt
http://localhost:3000
```

The MySQL container is exposed on the host port configured by:

```env
MYSQL_HOST_PORT=3307
```

## Database Migrations

This project uses `dbmate` for database migrations.

Create a new migration:

```bash
docker compose exec app npm run db:new migration_name
```

Run migrations:

```bash
docker compose exec app npm run db:up
```

Rollback the latest migration:

```bash
docker compose exec app npm run db:down
```

Check migration status:

```bash
docker compose exec app npm run db:status
```

## Seeding Test Data

The project includes a script for populating the database with test users and tasks:

```bash
docker compose exec app npm run populate-db
```

The script is located at:

```txt
scripts/tests/populate_db.js
```

This is useful before running load tests with k6.

## API Routes

### Authentication

```txt
POST /signup
POST /login
POST /logout
```

### Tasks

Task routes are protected and require a valid JWT cookie.

```txt
GET  /users/tasks
POST /users/tasks
```

## Authentication Flow

The application uses JWT authentication with cookies.

A typical flow is:

1. User signs up or logs in.
2. The server creates a JWT access token.
3. The token is sent to the client as a cookie.
4. Protected routes read and verify the cookie.
5. If the token is valid, the request is allowed.
6. If the token is missing or invalid, the request is rejected.

## Error Handling

The project uses centralized error handling.

Instead of handling every error separately inside every route, errors are passed to a shared error-handling middleware.

The application also includes a page-not-found middleware for invalid routes.

## Load Testing with k6

This project includes a Dockerized k6 service for load testing.

The load test script is located at:

```txt
scripts/tests/load/task_flow.js
```

The current load test simulates virtual users that repeatedly:

1. Log in
2. Get their tasks
3. Sleep briefly
4. Repeat while the test is running

Start the application:

```bash
docker compose up
```

Then run the k6 load test in another terminal:

```bash
docker compose --profile loadtest run --rm k6
```

The k6 service is placed under the `loadtest` Docker Compose profile, so it does not run during a normal `docker compose up`.

## Example k6 Test Goal

The load test can be used to answer questions like:

* How many users can log in concurrently?
* How slow does `POST /login` become under load?
* How slow does `GET /users/tasks` become under load?
* Does MySQL become the bottleneck?
* Do requests fail under high concurrency?

## Development Notes

The app container uses a bind mount for development, so code changes on the host machine are visible inside the container.

The project also uses a separate Docker volume for `node_modules`, so dependencies stay inside the container environment while the source code remains editable from the host machine.

## Useful Commands

Start the project:

```bash
docker compose up
```

Start in detached mode:

```bash
docker compose up -d
```

Stop containers:

```bash
docker compose down
```

Run database population:

```bash
docker compose exec app npm run populate-db
```

Run k6 load test:

```bash
docker compose --profile loadtest run --rm k6
```

Open a shell inside the app container:

```bash
docker compose exec app sh
```

View running containers:

```bash
docker compose ps
```

Watch container resource usage:

```bash
docker stats
```

## Current Status

The application is functional and includes authentication, task management, Dockerized development, and basic load testing.

The next focus is performance improvement, especially under concurrent login and task-fetching load.

## License

See the `LICENSE` file.
