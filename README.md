# To Do List

Full-stack task manager: React frontend, REST API (Express or Spring Boot), PostgreSQL database.

**Live demo:** https://to-do-list-1-ek89.onrender.com
**API:** https://to-do-list-q5uc.onrender.com/tasks

> The API runs on a free hosting plan and sleeps when idle, so the first
> request can take about a minute. The live demo uses the Express backend.

![Main page](screenshots/main.png)

## Features

- Add, complete and delete tasks (data is stored in PostgreSQL)
- Search with highlighting of matches
- "Done X from Y" counter and "Delete all"
- "Show first incomplete task" button that scrolls to the task
- Separate page for each task (`/tasks/:id`) with a custom router
- Appear and disappear animations
- Basic XSS protection: user text is HTML-escaped before highlighting

![Search with highlighting](screenshots/search.png)

![Task page](screenshots/task-page.png)

## Two backends, one API

The repository contains two implementations of the same REST API. The React app works with either of them without changes.

| Folder | Stack | Status |
| --- | --- | --- |
| `backend/` | Node.js, Express, `pg` | Deployed on Render |
| `backend-spring/` | Java 25, Spring Boot 4, Spring Data JPA, Flyway | Runs locally (a Java rewrite of the same API) |

## Tech stack

- **Frontend:** React, Vite, SCSS modules, Feature-Sliced Design structure
- **Backend (Express):** Node.js, Express, `pg`
- **Backend (Spring Boot):** Java, Spring Web, Spring Data JPA (Hibernate), Bean Validation, Flyway migrations, Docker Compose for the local database
- **Database:** PostgreSQL (Neon in production, a Docker container locally)
- **Hosting:** Render (API and static site)

## Project structure

```
frontend/        React app
  src/app, pages, widgets, features, entities, shared
backend/         Express API
  src/routes, controllers, repositories, middleware
backend-spring/  Spring Boot API
  src/main/java/com/example/todo/
    controllers/   HTTP endpoints
    services/      business logic
    repositories/  database access (Spring Data JPA)
    entities/      JPA entities (the tasks table)
    dto/           request and response objects with validation
    exceptions/    custom exceptions and the global error handler
    config/        CORS configuration
  src/main/resources/db/migration/   Flyway SQL migrations
```

## API

| Method | URL        | Description          |
|--------|------------|----------------------|
| GET    | /tasks     | List tasks           |
| GET    | /tasks/:id | Get one task         |
| POST   | /tasks     | Create (`{ title }`) |
| PATCH  | /tasks/:id | Set `{ isDone }`     |
| DELETE | /tasks/:id | Delete a task        |

A task looks like `{ "id": 1, "title": "Buy milk", "isDone": false }`.
Errors are returned as `{ "error": "..." }`: `400` for invalid input (empty title, title longer than 200 characters, missing `isDone`) and `404` when a task does not exist.

The Spring Boot version also accepts an optional `isDone` when creating a task.

## Run locally

The frontend works with either backend. Both backends use port 3001, so run only one of them at a time.

### Option A: Spring Boot backend

Requirements: JDK 25 and Docker.

```bash
cd backend-spring
docker compose up -d        # PostgreSQL on localhost:5433
./mvnw spring-boot:run      # API on http://localhost:3001
```

The `tasks` table is created automatically by the Flyway migration on the first start, so no manual SQL is needed.

Settings are read from environment variables, and the defaults match the Docker database:

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `3001` | Server port |
| `DATABASE_URL` | `jdbc:postgresql://localhost:5433/todo` | Database address (JDBC format) |
| `DB_USER` | `todo` | Database user |
| `DB_PASSWORD` | `todo` | Database password |
| `APP_CORS_ORIGINS` | `http://localhost:5173` | Allowed frontend addresses, comma separated |

### Option B: Express backend

#### 1. Database

Create a PostgreSQL database (for example on Neon) and run:

```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  is_done BOOLEAN NOT NULL DEFAULT FALSE
);
```

#### 2. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"
```

```bash
npm run dev
```

The API starts on http://localhost:3001.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The app opens on http://localhost:5173. To use another API address, set
`VITE_API_URL` (for example `https://example.com/tasks`).

## Author

GitHub: [metisssi](https://github.com/metisssi)