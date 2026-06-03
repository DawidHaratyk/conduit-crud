# Data Model: Conduit Article Platform

## Article

Represents published content displayed on the homepage, article page, and profile article list.

**Fields**:

- `slug`: unique article identifier used in routes and article API calls.
- `title`: article heading shown in list and detail views.
- `description`: article summary shown in list/profile previews.
- `body`: full article content shown on the article page.
- `tagList`: source-provided tags; displayed only if useful for existing visuals, with tag behavior out of scope.
- `createdAt`: publication timestamp shown as a readable date.
- `updatedAt`: update timestamp; not required in UI but retained from the backend shape.
- `favorited`: whether the current logged-in user has favorited the article.
- `favoritesCount`: current article favorite count.
- `author`: related Author Profile.

**Validation and behavior rules**:

- `slug`, `title`, `description`, `body`, `createdAt`, `favorited`, `favoritesCount`, and `author` are required for required article views.
- Missing or malformed dates should not break page rendering; show a readable fallback.
- Favorite state/count update from successful favorite/unfavorite responses.

## Author Profile

Represents an article author displayed in article metadata and profile pages.

**Fields**:

- `username`: unique author identifier used in profile routes and follow API calls.
- `bio`: optional author biography.
- `image`: optional author image URL.
- `following`: whether the current logged-in user follows the author.
- `followersCount`: optional count shown only if supplied by backend data.

**Validation and behavior rules**:

- `username` is required.
- Empty or missing `image` uses a consistent placeholder image.
- Empty or missing `bio` uses unobtrusive empty-state text.
- Follow state updates from successful follow/unfollow responses.
- Follower count is never fabricated.

## Authenticated User

Represents the logged-in user and session metadata.

**Fields**:

- `email`: logged-in account email.
- `token`: JWT token used for protected requests.
- `username`: logged-in username.
- `bio`: optional current-user bio.
- `image`: optional current-user image URL.

**Validation and behavior rules**:

- `token` is required for favorite and follow operations.
- Valid assignment credential sets are `alice@example.com` / `I_<3-R0ber7` and `bob@example.com` / `4L1ce-I5 mY_li3f`.
- Invalid or expired sessions are cleared and the user is returned to unauthenticated behavior.

## Session

Represents persisted authentication state in the browser.

**Fields**:

- `token`: stored auth token.
- `user`: stored current user metadata.

**State transitions**:

- `anonymous` -> `authenticated`: successful login returns user and token.
- `authenticated` -> `anonymous`: user logs out, token is missing, or session validation fails.
- `authenticated` -> `authenticated`: page refresh restores stored session.

## Article Favorite

Represents the relationship between the current logged-in user and an article.

**Fields**:

- `slug`: target article.
- `favorited`: relationship state after the latest successful operation.
- `favoritesCount`: article count after the latest successful operation.
- `pending`: local UI state while the request is in flight.

**State transitions**:

- `not favorited` -> `favorited`: successful favorite operation.
- `favorited` -> `not favorited`: successful unfavorite operation.
- Any state -> same state with error: failed operation.

## Author Follow

Represents the relationship between the current logged-in user and an author.

**Fields**:

- `username`: target author.
- `following`: relationship state after the latest successful operation.
- `followersCount`: optional count after the latest successful operation, when available.
- `pending`: local UI state while the request is in flight.

**State transitions**:

- `not following` -> `following`: successful follow operation.
- `following` -> `not following`: successful unfollow operation.
- Any state -> same state with error: failed operation.

## Article Collection

Represents a list response for homepage or profile article previews.

**Fields**:

- `articles`: ordered list of Article records.
- `articlesCount`: total number of matching articles.
- `limit`: requested page size.
- `offset`: requested page offset.
- `author`: optional author filter for profile pages.

**Validation and behavior rules**:

- Empty lists show an empty state instead of static placeholder content.
- Pagination is derived from `articlesCount`, `limit`, and `offset`.

## Server-State Cache

Represents frontend-owned cache entries managed through React Query.

**Query key groups**:

- `["articles", { limit, offset }]`: homepage article list.
- `["articles", "author", username, { limit, offset }]`: profile authored article list.
- `["article", slug]`: article detail.
- `["profile", username]`: author profile.
- `["currentUser"]`: current logged-in user validation/restore.

**Mutation behavior rules**:

- Successful favorite/unfavorite mutations update or invalidate affected article detail, homepage list, and author article list queries.
- Successful follow/unfollow mutations update or invalidate affected profile, article detail author metadata, and article list author metadata queries.
- Mutation pending state disables the originating favorite/follow control until the operation settles.
- Authentication changes clear or invalidate user-specific query state so anonymous and authenticated relationship states do not leak into each other.
