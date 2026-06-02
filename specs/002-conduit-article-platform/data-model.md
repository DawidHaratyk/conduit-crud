# Data Model: Conduit Article Platform

## Article

**Purpose**: Published content shown in lists and detail pages.

**Fields**:
- `slug`: Stable article identifier used for article detail navigation.
- `title`: Display title.
- `description`: Short preview text for article cards.
- `body`: Full article content for detail view.
- `createdAt`: Publication timestamp.
- `author`: Author profile summary.
- `favorited`: Whether the current authenticated user has favorited the article.
- `favoritesCount`: Number of users who favorited the article.
- `tagList`: Optional content tags when provided.

**Relationships**:
- Belongs to one Author Profile.
- May have one Article Favorite relationship for the current authenticated user.

**Validation and State Rules**:
- `slug`, `title`, `description`, `createdAt`, `author`, `favorited`, and `favoritesCount` are required for list rendering.
- `body` is required for detail rendering.
- `favoritesCount` must not be displayed below zero.
- Favorite state can transition from inactive to active after successful favorite operation.
- Favorite state can transition from active to inactive after successful unfavorite operation.

## Author Profile

**Purpose**: Public author identity and relationship state.

**Fields**:
- `username`: Stable author identifier used for profile navigation.
- `bio`: Optional author biography.
- `image`: Optional avatar image URL.
- `following`: Whether the current authenticated user follows this author.

**Relationships**:
- Owns zero or more Articles.
- May have one Author Follow relationship for the current authenticated user.

**Validation and State Rules**:
- `username` is required.
- Missing `image` must render with a placeholder avatar.
- Missing `bio` must not break profile layout.
- Follow state can transition from inactive to active after successful follow operation.
- Follow state can transition from active to inactive after successful unfollow operation.

## Authenticated User

**Purpose**: Current logged-in user and session information.

**Fields**:
- `email`: User email.
- `username`: Display and identity handle.
- `bio`: Optional biography.
- `image`: Optional avatar image URL.
- `token`: Authentication token for member-only actions.

**Relationships**:
- Can create Article Favorite relationships.
- Can create Author Follow relationships.

**Validation and State Rules**:
- `email`, `username`, and `token` are required after successful login.
- Token is persisted across refreshes until logout or invalidation.
- Logout clears token and current user state.

## Article Favorite

**Purpose**: Current user's relationship to an article.

**Fields**:
- `articleSlug`: Target article identifier.
- `active`: Whether the relationship currently exists.

**Relationships**:
- Belongs to one Authenticated User.
- Belongs to one Article.

**Validation and State Rules**:
- Can only be created or removed by an authenticated user.
- Related UI control is disabled while a favorite/unfavorite operation is pending.
- Successful creation sets `favorited` to true and increments `favoritesCount`.
- Successful removal sets `favorited` to false and decrements `favoritesCount`.

## Author Follow

**Purpose**: Current user's relationship to an author.

**Fields**:
- `username`: Target author identifier.
- `active`: Whether the relationship currently exists.

**Relationships**:
- Belongs to one Authenticated User.
- Belongs to one Author Profile.

**Validation and State Rules**:
- Can only be created or removed by an authenticated user.
- Related UI control is disabled while a follow/unfollow operation is pending.
- Successful creation sets `following` to true.
- Successful removal sets `following` to false.

## Pagination State

**Purpose**: Tracks article list navigation.

**Fields**:
- `page`: Current one-based page number displayed to users.
- `limit`: Number of articles requested per page.
- `offset`: Number of skipped articles for the current request.
- `totalCount`: Total matching articles when provided.

**Relationships**:
- Controls Article list requests.

**Validation and State Rules**:
- `page` must be at least 1.
- `offset` is derived from `page` and `limit`.
- Empty pages display an empty-state message rather than stale articles.
