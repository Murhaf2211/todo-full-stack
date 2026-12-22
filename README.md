# Todo Full Stack

[English](README.md) | [Deutsch](README.de.md) | [العربية](README.ar.md)

A small full-stack todo application built as a learning project in 2024.
It pairs a Java / Spring Boot REST API with a React + TypeScript frontend.
The interface is available in English (default), German and Arabic
(with right-to-left layout) through the EN / DE / AR switcher in the navbar.

## Features

- Create, edit and delete tasks
- Task status: `OPEN`, `IN_PROGRESS`, `DONE`
- REST API under `/api/todo`
- Trilingual UI (EN / DE / AR), language choice saved in the browser
- Friendly message when the backend is not reachable

## Tech stack

- **Backend:** Java 21, Spring Boot 3.3.4 (Spring Web), Maven
- **Frontend:** React 18, TypeScript, Vite, React Bootstrap, Axios

## Honest project status

This is a learning project, not a production app:

- Tasks are stored **in memory** in the backend and are lost on restart.
  The MongoDB starter is present in `pom.xml` but is not used yet;
  wiring a real database is the natural next step.
- There is no login or user management; everyone sees the same list.
- There is no live demo yet.

## Run locally

You need JDK 21, Maven, and Node.js.

Backend (port 8080):

```bash
cd backend
mvn spring-boot:run
```

Frontend (Vite dev server, proxies `/api` to `localhost:8080`):

```bash
cd frontend
npm install
npm run dev
```

## Tests

```bash
cd backend
mvn test
```

## API

| Method | Path           | Description              |
| ------ | -------------- | ------------------------ |
| GET    | `/api/todo`    | List all tasks           |
| POST   | `/api/todo`    | Create a task            |
| GET    | `/api/todo/{id}` | Get one task (404 if missing) |
| PUT    | `/api/todo/{id}` | Update a task          |
| DELETE | `/api/todo/{id}` | Delete a task          |

Example task:

```json
{ "id": "1", "description": "Test", "status": "OPEN" }
```

## Author

Murhaf Orfali — Fachinformatiker für Anwendungsentwicklung (IHK).
More projects: https://github.com/Murhaf2211
