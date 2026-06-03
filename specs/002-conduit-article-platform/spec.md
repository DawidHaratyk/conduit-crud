# Feature Specification: Conduit Article Platform

**Feature Branch**: `002-conduit-article-platform`

**Created**: 2026-06-03

**Status**: Draft

**Input**: User description: "Implement the Frontend Engineer assignment as a simple Conduit CRUD-style article application. The application entry point must be the article list page. It must support homepage article browsing, article details, author profiles, login with the provided Alice and Bob credentials, logout, favoriting articles, and following authors. It must preserve the provided Conduit design, omit unrequested scope such as registration, tags behavior, and comments, include at least one focused unit test, and run as a frontend container alongside the provided backend/database Docker Compose state, with the production frontend available at http://localhost:8080/ when built and run with the assignment commands."

## Clarifications

### Session 2026-06-03

- Q: How should follower counts be handled if the supplied backend does not provide a follower-count field? -> A: Show follower count only when available; otherwise show follow state/control without a count.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse Articles (Priority: P1)

As a visitor, I want the homepage to show a list of published articles so I can discover content immediately when I open the application.

**Why this priority**: The article list is the required entry point and provides the first useful experience before authentication or detail views.

**Independent Test**: Open the homepage and confirm article cards display required article metadata, author links, article links, and favorite controls.

**Acceptance Scenarios**:

1. **Given** articles are available, **When** a visitor opens the application homepage, **Then** the visitor sees articles with title, description, publication date, author, favorite count, and a favorite control.
2. **Given** a visitor is viewing the article list, **When** the visitor selects an article title or article link, **Then** the dedicated article page opens for that article.
3. **Given** a visitor is viewing the article list, **When** the visitor selects an author, **Then** the dedicated author profile page opens.
4. **Given** article tags are present in the source content, **When** the homepage is displayed, **Then** tag behavior is not required and does not block the article browsing experience.

---

### User Story 2 - Read Article Details (Priority: P1)

As a visitor or authenticated user, I want to open a dedicated article page so I can read the article body and see article-specific actions.

**Why this priority**: Reading an article is the core content consumption workflow and must work independently of authentication.

**Independent Test**: Open an article page from the list and confirm the article title, body, publication date, author, favorite state/count, follow author control, and follower count when available are visible.

**Acceptance Scenarios**:

1. **Given** an article exists, **When** a user opens its article page, **Then** the user sees the article title, body, publication date, author, favorite count, favorite control, follow author control, and follower count when available.
2. **Given** an authenticated user has favorited the article, **When** the user views the article page, **Then** the favorite control visually indicates the favorited state.
3. **Given** an authenticated user follows the article author, **When** the user views the article page, **Then** the follow control visually indicates the followed state.
4. **Given** comments are present or supported by the backend, **When** the article page is displayed, **Then** comment display and comment creation are not required.

---

### User Story 3 - View Author Profiles (Priority: P2)

As a visitor or authenticated user, I want to view an author's profile so I can learn about the author and browse articles written by that author.

**Why this priority**: Profiles connect article discovery to author discovery and are required from article and author links.

**Independent Test**: Open an author profile from an article and confirm author details, follow state, follower count when available, placeholder image behavior, and authored articles are displayed.

**Acceptance Scenarios**:

1. **Given** an author exists, **When** a user opens the author's profile, **Then** the user sees author name, bio, image or placeholder image, follow control, follower count when available, and a list of articles written by that author.
2. **Given** the author has no usable image, **When** the profile is displayed, **Then** a placeholder image appears instead of an empty or broken image.
3. **Given** an authenticated user already follows the author, **When** the profile is displayed, **Then** the follow control visually indicates the followed state.
4. **Given** an author has no articles, **When** the profile is displayed, **Then** the page communicates that no authored articles are available.

---

### User Story 4 - Log In and Log Out (Priority: P2)

As a user with the provided assignment credentials, I want to log in and log out so I can access member-only article and author interactions.

**Why this priority**: Authentication is required for favorite and follow actions while anonymous browsing must remain available.

**Independent Test**: Log in with each provided credential set, refresh the page, confirm authenticated navigation remains available, then log out and confirm the homepage is shown in an unauthenticated state.

**Acceptance Scenarios**:

1. **Given** the user opens the login page, **When** the user submits `alice@example.com` with `I_<3-R0ber7`, **Then** the user is logged in and authenticated actions are available.
2. **Given** the user opens the login page, **When** the user submits `bob@example.com` with `4L1ce-I5 mY_li3f`, **Then** the user is logged in and authenticated actions are available.
3. **Given** a user is logged in, **When** the user refreshes the application, **Then** the logged-in state remains available.
4. **Given** a user is logged in, **When** the user logs out, **Then** the session is cleared and the user is redirected to the homepage.
5. **Given** a user submits invalid credentials, **When** authentication fails, **Then** the user sees a readable error and remains logged out.

---

### User Story 5 - Favorite Articles and Follow Authors (Priority: P3)

As an authenticated user, I want to favorite articles and follow authors so I can express interest and see accurate relationship states.

**Why this priority**: These interactions complete the required authenticated behavior after browsing, reading, profiles, and login are available.

**Independent Test**: Log in, toggle favorite and follow controls from list, article, and profile views, and confirm active states and counts update after successful operations.

**Acceptance Scenarios**:

1. **Given** an authenticated user views an unfavorited article, **When** the user favorites it, **Then** the favorite control becomes active and the favorite count increases after the operation succeeds.
2. **Given** an authenticated user views a favorited article, **When** the user unfavorites it, **Then** the favorite control becomes inactive and the favorite count decreases after the operation succeeds.
3. **Given** an authenticated user views an unfollowed author, **When** the user follows the author, **Then** the follow control becomes active and the follower count updates after the operation succeeds when the backend provides a follower count.
4. **Given** an authenticated user views a followed author, **When** the user unfollows the author, **Then** the follow control becomes inactive and the follower count updates after the operation succeeds when the backend provides a follower count.
5. **Given** a visitor is not logged in, **When** the visitor attempts to favorite an article or follow an author, **Then** the application directs the visitor to log in instead of changing the relationship state.

### Edge Cases

- Article, profile, login, favorite, follow, or logout data is loading slowly.
- Article list, article detail, profile, login, favorite, follow, or logout operations fail.
- The backend/database service is unavailable while the frontend is running.
- The article list or an author's article list is empty.
- A requested article or author cannot be found.
- Article body contains Markdown-style formatting.
- Author bio, image, or follower count is missing or empty.
- A saved session becomes invalid while the application is open.
- A user repeatedly clicks favorite or follow while a previous request is pending.
- The application is used on narrow, medium, and wide screens.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST display the article list page as the application entry point.
- **FR-002**: Each article list item MUST display article title, description, publication date, author, favorite count, and a favorite control.
- **FR-003**: Each article list item MUST link to a dedicated article page.
- **FR-004**: Each displayed author reference MUST link to a dedicated author profile page.
- **FR-005**: The article page MUST display article title, body, publication date, author, favorite count, favorite control, follow author control, and follower count when available.
- **FR-006**: The article page SHOULD display Markdown-formatted article body content as readable rich content when practical within the assignment scope.
- **FR-007**: The profile page MUST display author name, bio, image or placeholder image, follow control, follower count when available, and articles written by that author.
- **FR-008**: The login page MUST provide email and password fields.
- **FR-009**: Users MUST be able to log in with `alice@example.com` / `I_<3-R0ber7`.
- **FR-010**: Users MUST be able to log in with `bob@example.com` / `4L1ce-I5 mY_li3f`.
- **FR-011**: The system MUST preserve the logged-in state across page refreshes until logout or session invalidation.
- **FR-012**: Logout MUST clear the logged-in state and redirect to the homepage.
- **FR-013**: Favorite controls MUST visually indicate whether the current logged-in user has favorited the article.
- **FR-014**: Follow controls MUST visually indicate whether the current logged-in user follows the author.
- **FR-015**: Authenticated users MUST be able to favorite and unfavorite articles.
- **FR-016**: Authenticated users MUST be able to follow and unfollow authors.
- **FR-017**: Favorite counts MUST update after successful favorite or unfavorite operations without requiring a page refresh.
- **FR-018**: Follower counts MUST update after successful follow or unfollow operations without requiring a page refresh when the backend provides a follower count.
- **FR-019**: Users who are not logged in MUST be prompted to log in before performing favorite or follow actions.
- **FR-020**: The system MUST prevent duplicate favorite or follow submissions from the same control while a previous operation is pending.
- **FR-021**: The system MUST show readable loading, empty, and error states for article list, article detail, profile, login, favorite, follow, and logout flows.
- **FR-022**: The system MUST preserve the provided Conduit visual design and must not introduce unrelated redesigns or additional business features.
- **FR-023**: The system MUST omit user registration, comment functionality, and tag behavior from the required scope.
- **FR-024**: The system MUST remain usable on common phone, tablet, and desktop viewport sizes without hiding required content.
- **FR-025**: The frontend application MUST run in the assignment-specified container runtime and be accessible at the expected local review address while the provided backend/database services are running.
- **FR-026**: The delivered work MUST include at least one focused automated test that demonstrates the approach to testing application behavior.

### Key Entities *(include if feature involves data)*

- **Article**: Published content with title, description, body, publication date, author, favorite count, and current-user favorite state.
- **Author Profile**: A content author with username or display name, bio, image, optional follower count, current-user follow state, and authored articles.
- **Authenticated User**: A logged-in user represented by provided assignment credentials and session state.
- **Article Favorite**: A relationship between the current logged-in user and an article that affects visual state and favorite count.
- **Author Follow**: A relationship between the current logged-in user and an author that affects visual state and follower count when available.
- **Session**: The persisted logged-in state used to keep authenticated behavior available across page refreshes.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 95% of first-time visitors can open the homepage and identify at least one article title, author, date, and favorite count in under 30 seconds.
- **SC-002**: 95% of first-time visitors can navigate from the homepage to an article page and back to article discovery in under 60 seconds.
- **SC-003**: 95% of first-time visitors can navigate from an article author to the author's profile in under 60 seconds.
- **SC-004**: Users can log in with either provided credential set in under 60 seconds.
- **SC-005**: Logged-in users remain logged in after a page refresh unless they log out or the session is no longer valid.
- **SC-006**: Logged-in users can log out in one action and see the homepage in an unauthenticated state immediately afterward.
- **SC-007**: Authenticated users can favorite or unfavorite an article and see the updated visual state and count after the operation succeeds.
- **SC-008**: Authenticated users can follow or unfollow an author and see the updated visual state after the operation succeeds, plus an updated follower count when the backend provides one.
- **SC-009**: 100% of required pages provide either useful content, a loading state, an empty state, or a readable error state.
- **SC-010**: The application supports the required browse, article, profile, login, logout, favorite, and follow flows at common phone, tablet, and desktop viewport widths.
- **SC-011**: A reviewer can start the frontend with the assignment container commands and access the application at the expected local review address while the provided backend/database services are running.

## Assumptions

- Visitors can browse article lists, article pages, and author profiles without logging in.
- Favorite and follow actions require a logged-in user.
- The provided Alice and Bob credentials are valid in the supplied backend state.
- The supplied backend/database container state provides the content, profile, authentication, favorite, and follow data needed for the required flows.
- The frontend is expected to run alongside the already running backend/database services shown in the provided Docker state.
- Missing author images should use a consistent placeholder.
- Markdown conversion is optional and should not displace required page content or interactions.
- Registration, comments, and tag behavior are intentionally outside the required implementation scope.
- The provided Conduit design is the baseline and should be preserved.
