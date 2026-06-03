# Quickstart: Conduit Article Platform

## Prerequisites

- Node.js compatible with the existing CRA setup (`>=14.0.0` per `package.json`).
- Docker available for assignment verification.
- Backend/database services running with:

```bash
docker-compose up
```

The frontend should be reachable on `http://localhost:8080`, the backend on `http://localhost:3000`, and the database on `localhost:3306`.

## Install

```bash
npm install
```

Expected added runtime dependencies for the planned implementation:

```bash
npm install @tanstack/react-query@4 axios
```

Use React Query v4 for compatibility with the provided React 17 skeleton.

## Development Server

```bash
npm start
```

Open `http://localhost:3000` for local frontend development if the backend is already running on the same port, adjust the frontend dev server port when prompted or use a proxy/runtime base URL as implemented.

## Tests

Run focused tests once:

```bash
npm test -- --watchAll=false
```

Expected coverage scope: at least one focused React behavior test, preferably favorite/follow interaction or login flow.

## Production Build

```bash
npm run build
```

## Assignment Docker Verification

Build and run the frontend container:

```bash
docker build -t job-assignment-frontend-engineer .
docker run --rm -p 8080:80 job-assignment-frontend-engineer
```

Open `http://localhost:8080/`.

## Compose Verification

Bring up the full review stack:

```bash
docker-compose up --build
```

This starts:

- frontend on `http://localhost:8080`
- backend on `http://localhost:3000`
- database on `localhost:3306`

## Manual Acceptance Smoke Test

1. Homepage shows article list entries with title, description, date, author, favorite count, and favorite control.
2. Selecting an article opens its dedicated article page.
3. Selecting an author opens the author's profile page.
4. Profile page shows author details, avatar or placeholder, follow control, and authored articles.
5. Login page accepts `alice@example.com` / `I_<3-R0ber7`.
6. Login page accepts `bob@example.com` / `4L1ce-I5 mY_li3f`.
7. Logout clears session and returns to homepage.
8. Favorite controls visually toggle and count updates after successful operations.
9. Follow controls visually toggle; follower count appears and updates only if backend data provides it.
10. Required pages show loading/error/empty states instead of static template placeholders.
