# API Contract: Conduit Article Platform

Source of truth: `docs/schema/swagger.json` (Swagger 2.0), base path `/api`.

## Authentication

Protected requests use the header:

```text
Authorization: Token <jwt>
```

The frontend stores the token after successful login and attaches it to protected favorite/follow/current-user requests.

## Required Endpoints

### Login

```text
POST /api/users/login
```

Request:

```json
{
  "user": {
    "email": "alice@example.com",
    "password": "I_<3-R0ber7"
  }
}
```

Success response:

```json
{
  "user": {
    "email": "alice@example.com",
    "token": "<jwt>",
    "username": "<username>",
    "bio": "<bio>",
    "image": "<image-url>"
  }
}
```

Failures: `401` or `422` produce user-readable login errors.

### Current User

```text
GET /api/user
```

Auth required. Used to validate/restore a persisted session when appropriate.

### List Articles

```text
GET /api/articles?limit=20&offset=0
GET /api/articles?author=<username>&limit=20&offset=0
```

Auth optional. Include auth token when available so `favorited` and `following` reflect current-user state.

Success response:

```json
{
  "articles": [
    {
      "slug": "article-slug",
      "title": "Article title",
      "description": "Article summary",
      "body": "Article body",
      "tagList": ["react"],
      "createdAt": "2026-06-03T12:00:00.000Z",
      "updatedAt": "2026-06-03T12:00:00.000Z",
      "favorited": false,
      "favoritesCount": 0,
      "author": {
        "username": "alice",
        "bio": "",
        "image": "",
        "following": false
      }
    }
  ],
  "articlesCount": 1
}
```

### Get Article

```text
GET /api/articles/{slug}
```

Auth optional. Used for dedicated article pages.

### Favorite Article

```text
POST /api/articles/{slug}/favorite
DELETE /api/articles/{slug}/favorite
```

Auth required. Both operations return `SingleArticleResponse`; the frontend updates `favorited` and `favoritesCount` from the returned article.

### Get Profile

```text
GET /api/profiles/{username}
```

Auth optional. Used for profile page header and author metadata. Swagger exposes `username`, `bio`, `image`, and `following`; follower count is not guaranteed.

### Follow Profile

```text
POST /api/profiles/{username}/follow
DELETE /api/profiles/{username}/follow
```

Auth required. Both operations return `ProfileResponse`; the frontend updates `following` from the returned profile and updates follower count only if a count is present in the response.

## Out of Scope Endpoints

The following Swagger capabilities are intentionally not part of the required implementation:

- User registration.
- Article create/update/delete.
- Comments.
- Tag filtering or tag browsing.
- Settings.
- Favorited-articles profile tab, unless implemented only as non-required polish.

## Error Contract

The frontend must normalize API failures into readable messages:

- `401`: session missing/expired or invalid credentials.
- `422`: backend validation or unexpected error.
- Network failure: backend/database unavailable or request blocked.

Required UI behavior is to keep the previous stable state where possible and show an error instead of replacing the page with static placeholder data.

## Frontend Query Contract

React Query hooks sit above the raw API modules and expose page-ready server state:

- Article list query returns `{ articles, articlesCount }` plus loading/error/fetching states.
- Article detail query returns `article` plus loading/error/fetching states.
- Profile query returns `profile` plus loading/error/fetching states.
- Login mutation returns `user`, persists the session, and invalidates current-user dependent data.
- Favorite mutation returns the updated `article` and refreshes affected article list/detail queries.
- Follow mutation returns the updated `profile` and refreshes affected profile/article metadata queries.

Query keys must include route parameters and pagination parameters so homepage, detail, and profile data do not overwrite each other.
