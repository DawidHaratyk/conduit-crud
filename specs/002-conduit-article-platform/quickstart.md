# Quickstart: Conduit Article Platform

## Prerequisites

- Node.js compatible with the project `package.json` engine.
- npm installed.
- Access to the provided Conduit service and credentials.
- Docker available for final container verification.

## Install

```bash
npm install
```

If axios has not been added yet, install it before implementation:

```bash
npm install axios
```

## Run Locally

```bash
npm start
```

Open the local development URL printed by Create React App.

## Expected Routes

- `/#/` shows the article list.
- `/#/login` shows the login form.
- `/#/article/:slug` shows article details.
- `/#/profile/:username` shows author profile details.
- Unknown routes show the not found page.

## Verification Checklist

- Homepage loads article cards with pagination.
- Article card links open article details.
- Author links open profile pages.
- Login succeeds with provided credentials.
- Authenticated state remains after refresh.
- Logout clears authenticated state and returns to homepage.
- Favorite and unfavorite controls update count and visual state after success.
- Follow and unfollow controls update visual state after success.
- Missing profile image renders a placeholder.
- Loading and error states are visible for article, profile, auth, favorite, follow, and logout operations.
- Layout remains usable on phone, tablet, and desktop viewport widths.

## Test

```bash
npm test
```

Focused test coverage should include:
- `FavoriteButton` active/inactive, pending, unauthenticated, and success states.
- Login flow success, invalid credentials error, and persisted session restore.

## Build

```bash
npm run build
```

## Docker Verification

Build and run using the provided assignment Docker setup:

```bash
docker build -t conduit-article-platform .
docker run --rm -p 8080:80 conduit-article-platform
```

Open `http://localhost:8080` and verify the same browse, detail, profile, login, logout, favorite, and follow flows.
