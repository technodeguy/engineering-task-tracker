# Engineering Task Tracker

A NestJS API for tracking tasks in engineering projects.

## Run locally

Use Node.js 22.13 or later and npm. To start PostgreSQL with the supplied Compose file, use Docker with the Compose plugin.

```bash
npm ci
npm run build
cp .env.example .env
docker compose up -d --wait db
npm run db:migrate
npm run db:seed
npm start
```

`GET /` returns `Hello, world!`. The server listens on port `3000` by default. Set `PORT` to use a different port.

After startup, open [Swagger UI](http://localhost:3000/docs) or download the [OpenAPI JSON](http://localhost:3000/docs-json) or [YAML](http://localhost:3000/docs-yaml). Use the app’s configured port if you changed `PORT`.

## PostgreSQL

![Database relationships for projects, users, memberships, tasks, comments, and attachments](docs/schema.svg)

For example, project → tasks is **1:M** (one to many). A project can contain zero or more tasks, and each task belongs to exactly one project. Users ↔ projects is **M:N** (many to many) through `membership`.

The Compose database uses local development credentials and publishes port `55432` on localhost so it can run alongside a local PostgreSQL service on port `5432`. To use another host port, set `POSTGRES_PORT` and update the port in `DATABASE_URL` in `.env`. If you already have a PostgreSQL instance, create a database there and set `DATABASE_URL` to its connection string.

NestJS opens a TypeORM connection before listening for HTTP requests. The app, migration command, and seed command read the same `DATABASE_URL`. Run the migrations explicitly before starting the app.

Repository interfaces and models live in `src/application/persistence`. Their TypeORM implementations live in `src/infrastructure/database/repositories` and are registered with NestJS using injection tokens. Database constraints enforce relationships and errors propagate to callers for handling by the application layer. Attachment sizes use decimal strings to preserve PostgreSQL `bigint` precision.

The seed command inserts a demo project, two users and their memberships, two tasks, one comment, and one attachment record. You can rerun it without creating duplicates.

Each task belongs to a project and has a deadline. A task can start unassigned. PostgreSQL requires any assignee to be a member of the same project. Attachments store file metadata.

## API contracts

The [Application service interfaces](src/application/services.ts) define the tracker operations. They use [Application DTOs](src/application/dtos.ts) for inputs and intended results.

| Workflow | HTTP routes |
|---|---|
| Browse projects | `GET /projects`, `GET /projects/:projectId` |
| Browse and create project tasks | `GET /projects/:projectId/tasks`, `POST /projects/:projectId/tasks` |
| View and update a task | `GET /tasks/:taskId`, `PATCH /tasks/:taskId` |
| Read and add task comments | `GET /tasks/:taskId/comments`, `POST /tasks/:taskId/comments` |
| Read and add file metadata | `GET /tasks/:taskId/attachments`, `POST /tasks/:taskId/attachments` |

The routes validate UUIDs and JSON request bodies. Invalid input returns `400 Bad Request`. Valid requests reach a stub and return `501 Not Implemented`.

Task creation requires a title and an ISO 8601 deadline with a time zone. Status defaults to `todo` in the intended contract. Omit the assignee for an unassigned task, and send `"assigneeId": null` in a patch to clear an assignment. Attachment creation accepts `fileName`, `contentType`, and `sizeBytes` as metadata. Send the size as a decimal string.

Each service contract accepts a caller ID. The intended authentication scheme is JWT Bearer. Once authentication is implemented, the app will validate the token before using its subject as the caller ID, including when setting the comment author or attachment uploader. The stub routes currently accept requests without a token.

Swagger UI includes a description, request and response schemas, and examples for these operations. Use **Try it out** to exercise validation and see the current `501` responses. Responses labeled **Intended** describe the completed API.

## Architecture

- The Application layer defines service interfaces, DTOs, and repository interfaces in plain TypeScript.
- The Infrastructure layer implements the repository interfaces with TypeORM and PostgreSQL. Migrations own schema changes, and NestJS connects the repositories to the app through dependency injection.
- The API layer handles HTTP input validation and OpenAPI documentation. It uses the Application DTOs to define the intended results.
