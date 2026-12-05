# To Do List

Full-stack task manager: React frontend, Express API, PostgreSQL database.

**Live demo:** https://to-do-list-1-ek89.onrender.com
**API:** https://to-do-list-q5uc.onrender.com/tasks

> The API runs on a free hosting plan and sleeps when idle, so the first
> request can take about a minute.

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

## Tech stack

- **Frontend:** React, Vite, SCSS modules, Feature-Sliced Design structure
- **Backend:** Node.js, Express, `pg`
- **Database:** PostgreSQL (Neon)
- **Hosting:** Render (API and static site)

## Project structure

```
frontend/   React app
  src/app, pages, widgets, features, entities, shared
backend/    Express API
  src/routes, controllers, repositories, middleware
```

## API

| Method | URL        | Description          |
|--------|------------|----------------------|
| GET    | /tasks     | List tasks           |
| GET    | /tasks/:id | Get one task         |
| POST   | /tasks     | Create (`{ title }`) |
| PATCH  | /tasks/:id | Set `{ isDone }`     |
| DELETE | /tasks/:id | Delete a task        |

## Run locally

### 1. Database

Create a PostgreSQL database (for example on Neon) and run:

```sql
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  is_done BOOLEAN NOT NULL DEFAULT FALSE
);
```

### 2. Backend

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

### 3. Frontend

```bash
cd frontend
npm install
npm run dev
```

The app opens on http://localhost:5173. To use another API address, set
`VITE_API_URL` (for example `https://example.com/tasks`).

## Author

GitHub: [metisssi](https://github.com/metisssi)
