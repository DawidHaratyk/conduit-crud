# API Contract: Conduit Article Platform

This frontend consumes the provided Conduit service. Request and response bodies follow the RealWorld Conduit shape.

## Authentication

### Login

`POST /users/login`

Request:

```json
{
  "user": {
    "email": "user@example.com",
    "password": "password"
  }
}
```

Success response:

```json
{
  "user": {
    "email": "user@example.com",
    "token": "jwt-token",
    "username": "username",
    "bio": null,
    "image": null
  }
}
```

UI contract:
- Store `user.token` after success.
- Show validation or service errors on failure.
- Redirect or return user to a useful authenticated state after success.

### Current User

`GET /user`

Headers:

```text
Authorization: Token <jwt-token>
```

Success response:

```json
{
  "user": {
    "email": "user@example.com",
    "token": "jwt-token",
    "username": "username",
    "bio": null,
    "image": null
  }
}
```

UI contract:
- Used to restore authenticated state after refresh when a stored token exists.
- If the request fails because the token is invalid, clear stored authentication state.

## Articles

### List Articles

`GET /articles?limit=<limit>&offset=<offset>`

Success response:

```json
{
  "articles": [
    {
      "slug": "article-slug",
      "title": "Article title",
      "description": "Article description",
      "body": "Article body",
      "tagList": [],
      "createdAt": "2026-06-02T00:00:00.000Z",
      "updatedAt": "2026-06-02T00:00:00.000Z",
      "favorited": false,
      "favoritesCount": 0,
      "author": {
        "username": "author",
        "bio": null,
        "image": null,
        "following": false
      }
    }
  ],
  "articlesCount": 1
}
```

UI contract:
- Render loading state while pending.
- Render empty state when `articles` is empty.
- Render pagination from `articlesCount`, `limit`, and current page.

### Get Article

`GET /articles/:slug`

Success response:

```json
{
  "article": {
    "slug": "article-slug",
    "title": "Article title",
    "description": "Article description",
    "body": "Article body",
    "tagList": [],
    "createdAt": "2026-06-02T00:00:00.000Z",
    "updatedAt": "2026-06-02T00:00:00.000Z",
    "favorited": false,
    "favoritesCount": 0,
    "author": {
      "username": "author",
      "bio": null,
      "image": null,
      "following": false
    }
  }
}
```

UI contract:
- Render article detail data and author relationship state.
- Show not-found or error feedback if article cannot be loaded.

### Favorite Article

`POST /articles/:slug/favorite`

Headers:

```text
Authorization: Token <jwt-token>
```

Success response:

```json
{
  "article": {
    "slug": "article-slug",
    "favorited": true,
    "favoritesCount": 1
  }
}
```

UI contract:
- Require authentication before calling.
- Disable the clicked favorite control while pending.
- After success, update `favorited` and `favoritesCount` from the returned article.

### Unfavorite Article

`DELETE /articles/:slug/favorite`

Headers:

```text
Authorization: Token <jwt-token>
```

Success response:

```json
{
  "article": {
    "slug": "article-slug",
    "favorited": false,
    "favoritesCount": 0
  }
}
```

UI contract:
- Require authentication before calling.
- Disable the clicked favorite control while pending.
- After success, update `favorited` and `favoritesCount` from the returned article.

## Profiles

### Get Profile

`GET /profiles/:username`

Success response:

```json
{
  "profile": {
    "username": "author",
    "bio": null,
    "image": null,
    "following": false
  }
}
```

UI contract:
- Render placeholder avatar when `image` is missing.
- Load authored articles separately using the article list endpoint with author filtering.

### Follow Profile

`POST /profiles/:username/follow`

Headers:

```text
Authorization: Token <jwt-token>
```

Success response:

```json
{
  "profile": {
    "username": "author",
    "bio": null,
    "image": null,
    "following": true
  }
}
```

UI contract:
- Require authentication before calling.
- Disable the clicked follow control while pending.
- After success, update the displayed follow state from the returned profile.

### Unfollow Profile

`DELETE /profiles/:username/follow`

Headers:

```text
Authorization: Token <jwt-token>
```

Success response:

```json
{
  "profile": {
    "username": "author",
    "bio": null,
    "image": null,
    "following": false
  }
}
```

UI contract:
- Require authentication before calling.
- Disable the clicked follow control while pending.
- After success, update the displayed follow state from the returned profile.
