# Tasks: Conduit Article Platform

**Input**: Design documents from `specs/002-conduit-article-platform/`

**Prerequisites**: `plan.md`, `spec.md`, `research.md`, `data-model.md`, `contracts/api.md`, `quickstart.md`

**Tests**: Test tasks are included because the implementation plan requests React Testing Library + Jest coverage for `FavoriteButton` behavior and login flow.

**Organization**: Tasks are grouped by user story so each story can be implemented and tested independently after the shared foundation is complete.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel because it touches different files and has no dependency on incomplete tasks in the same phase.
- **[Story]**: Maps to user stories from `spec.md`.
- Every task includes an exact file path.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Prepare dependencies and planned folders without changing behavior.

- [ ] T001 Add axios dependency to `package.json` and `package-lock.json`
- [ ] T002 [P] Create API module files in `src/api/client.ts`, `src/api/articles.ts`, `src/api/auth.ts`, and `src/api/profiles.ts`
- [ ] T003 [P] Create type module files in `src/types/article.ts`, `src/types/profile.ts`, and `src/types/user.ts`
- [ ] T004 [P] Create utility module files in `src/utils/date.ts` and `src/utils/storage.ts`
- [ ] T005 [P] Create shared component folders under `src/components/ArticleCard/`, `src/components/Avatar/`, `src/components/ErrorMessage/`, `src/components/FavoriteButton/`, `src/components/FollowButton/`, `src/components/Header/`, and `src/components/LoadingSpinner/`
- [ ] T006 [P] Create page folders under `src/pages/HomePage/`, `src/pages/ArticlePage/`, `src/pages/ProfilePage/`, `src/pages/LoginPage/`, and `src/pages/NotFoundPage/`
- [ ] T007 [P] Create hook and context files in `src/hooks/useApi.ts`, `src/hooks/useAuth.ts`, and `src/context/AuthContext.tsx`
- [ ] T008 [P] Create planned test files in `src/tests/FavoriteButton.test.tsx` and `src/tests/LoginPage.test.tsx`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Build shared data, API, auth, routing, and layout primitives needed by all user stories.

**CRITICAL**: No user story work should begin until this phase is complete.

- [ ] T009 Define `Profile` and `User` TypeScript shapes in `src/types/profile.ts` and `src/types/user.ts`
- [ ] T010 Define `Article`, `ArticleListResponse`, and `ArticleResponse` TypeScript shapes in `src/types/article.ts`
- [ ] T011 Implement localStorage token helpers in `src/utils/storage.ts`
- [ ] T012 Implement publication date formatting helper in `src/utils/date.ts`
- [ ] T013 Implement axios client with base URL, JSON response handling, and `Authorization: Token <token>` attachment in `src/api/client.ts`
- [ ] T014 Implement `getCurrentUser` and `loginUser` API functions in `src/api/auth.ts`
- [ ] T015 Implement article list, article detail, favorite, and unfavorite API functions in `src/api/articles.ts`
- [ ] T016 Implement profile detail, follow, and unfollow API functions in `src/api/profiles.ts`
- [ ] T017 Implement `AuthContext` with session restore, login, logout, and current user state in `src/context/AuthContext.tsx`
- [ ] T018 Implement `useAuth` wrapper hook in `src/hooks/useAuth.ts`
- [ ] T019 Implement reusable async state helper hook in `src/hooks/useApi.ts`
- [ ] T020 Implement shared Conduit `Header` component with authenticated and unauthenticated navigation in `src/components/Header/Header.tsx`
- [ ] T021 Implement shared `LoadingSpinner` component in `src/components/LoadingSpinner/LoadingSpinner.tsx`
- [ ] T022 Implement shared `ErrorMessage` component in `src/components/ErrorMessage/ErrorMessage.tsx`
- [ ] T023 Implement shared `Avatar` component with placeholder fallback in `src/components/Avatar/Avatar.tsx`
- [ ] T024 Update `src/index.tsx` to wrap the app in `AuthProvider`
- [ ] T025 Update `src/App.tsx` to use HashRouter routes for `/`, `/login`, `/article/:slug`, `/profile/:username`, `/logout`, and a fallback route

**Checkpoint**: Shared foundation is ready; user story implementation can now begin.

---

## Phase 3: User Story 1 - Browse Articles (Priority: P1) MVP

**Goal**: Visitors can browse a paginated article list and navigate to article and author pages.

**Independent Test**: Open the homepage, confirm article cards show required article metadata, change pages, open an article, and open an author profile.

### Implementation for User Story 1

- [ ] T026 [P] [US1] Implement reusable article preview card markup with title, description, date, author link, favorite count, and read-more link in `src/components/ArticleCard/ArticleCard.tsx`
- [ ] T027 [P] [US1] Implement presentational favorite count button state for article cards in `src/components/FavoriteButton/FavoriteButton.tsx`
- [ ] T028 [US1] Implement homepage article fetch, loading state, error state, empty state, and pagination state in `src/pages/HomePage/HomePage.tsx`
- [ ] T029 [US1] Render article cards and pagination controls from fetched data in `src/pages/HomePage/HomePage.tsx`
- [ ] T030 [US1] Wire article links to `/article/:slug` and author links to `/profile/:username` in `src/components/ArticleCard/ArticleCard.tsx`
- [ ] T031 [US1] Replace or remove the static `src/ArticleList.tsx` route usage from `src/App.tsx`

**Checkpoint**: User Story 1 is fully functional and independently testable.

---

## Phase 4: User Story 2 - Read Article Details (Priority: P1)

**Goal**: Users can open and read a full article with author information and relationship controls.

**Independent Test**: Open `/article/:slug`, confirm title, body, date, author information, favorite count, favorite control, and follow control render correctly.

### Implementation for User Story 2

- [ ] T032 [P] [US2] Implement reusable follow button visual states and pending disabled state in `src/components/FollowButton/FollowButton.tsx`
- [ ] T033 [US2] Implement article detail fetch, loading state, error state, and not-found state in `src/pages/ArticlePage/ArticlePage.tsx`
- [ ] T034 [US2] Render article title, body, publication date, author avatar/name, favorite count, favorite control, and follow control in `src/pages/ArticlePage/ArticlePage.tsx`
- [ ] T035 [US2] Render article body paragraphs and authored formatting safely in `src/pages/ArticlePage/ArticlePage.tsx`
- [ ] T036 [US2] Wire author links from article details to `/profile/:username` in `src/pages/ArticlePage/ArticlePage.tsx`
- [ ] T037 [US2] Replace or remove the static `src/Article.tsx` route usage from `src/App.tsx`

**Checkpoint**: User Stories 1 and 2 both work independently.

---

## Phase 5: User Story 3 - View Author Profiles (Priority: P2)

**Goal**: Users can view an author's profile and browse articles written by that author.

**Independent Test**: Open `/profile/:username`, confirm author details, placeholder avatar behavior, follow state, and authored article list.

### Implementation for User Story 3

- [ ] T038 [US3] Implement profile fetch, loading state, error state, and missing-profile state in `src/pages/ProfilePage/ProfilePage.tsx`
- [ ] T039 [US3] Implement authored articles fetch using author filtering and pagination in `src/pages/ProfilePage/ProfilePage.tsx`
- [ ] T040 [US3] Render profile username, bio, avatar fallback, follow control, and authored article cards in `src/pages/ProfilePage/ProfilePage.tsx`
- [ ] T041 [US3] Reuse `ArticleCard` for profile article list navigation in `src/pages/ProfilePage/ProfilePage.tsx`
- [ ] T042 [US3] Replace or remove the static `src/Profile.tsx` route usage from `src/App.tsx`

**Checkpoint**: User Story 3 is fully functional and independently testable.

---

## Phase 6: User Story 4 - Authenticate and Maintain Session (Priority: P2)

**Goal**: Users can log in with email/password, stay authenticated after refresh, see authenticated navigation, and log out.

**Independent Test**: Log in with valid credentials, refresh, confirm authenticated state remains, log out, and confirm homepage unauthenticated state.

### Tests for User Story 4

- [ ] T043 [P] [US4] Write login success, invalid credentials, and session restore tests in `src/tests/LoginPage.test.tsx`

### Implementation for User Story 4

- [ ] T044 [US4] Implement login form state, validation messages, loading state, error state, and submit handling in `src/pages/LoginPage/LoginPage.tsx`
- [ ] T045 [US4] Wire successful login to `AuthContext.login` and redirect behavior in `src/pages/LoginPage/LoginPage.tsx`
- [ ] T046 [US4] Implement logout route that clears auth state and redirects home in `src/App.tsx`
- [ ] T047 [US4] Update `Header` authenticated navigation and unauthenticated navigation display in `src/components/Header/Header.tsx`
- [ ] T048 [US4] Replace or remove the static `src/LoginRegister.tsx` and `src/Logout.tsx` route usage from `src/App.tsx`

**Checkpoint**: User Story 4 is fully functional and independently testable.

---

## Phase 7: User Story 5 - Favorite Articles and Follow Authors (Priority: P3)

**Goal**: Authenticated users can favorite/unfavorite articles and follow/unfollow authors with accurate visual state after successful operations.

**Independent Test**: Log in, toggle favorite from list and article views, toggle follow from article and profile views, and confirm counts/states update after successful operations.

### Tests for User Story 5

- [ ] T049 [P] [US5] Write `FavoriteButton` active, inactive, pending, unauthenticated, and success callback tests in `src/tests/FavoriteButton.test.tsx`

### Implementation for User Story 5

- [ ] T050 [US5] Implement authenticated favorite/unfavorite action handling in `src/components/FavoriteButton/FavoriteButton.tsx`
- [ ] T051 [US5] Update homepage article state after successful favorite/unfavorite operations in `src/pages/HomePage/HomePage.tsx`
- [ ] T052 [US5] Update article detail state after successful favorite/unfavorite operations in `src/pages/ArticlePage/ArticlePage.tsx`
- [ ] T053 [US5] Implement authenticated follow/unfollow action handling in `src/components/FollowButton/FollowButton.tsx`
- [ ] T054 [US5] Update article author follow state after successful follow/unfollow operations in `src/pages/ArticlePage/ArticlePage.tsx`
- [ ] T055 [US5] Update profile follow state after successful follow/unfollow operations in `src/pages/ProfilePage/ProfilePage.tsx`
- [ ] T056 [US5] Redirect unauthenticated favorite/follow attempts to `/login` without changing local relationship state in `src/components/FavoriteButton/FavoriteButton.tsx` and `src/components/FollowButton/FollowButton.tsx`

**Checkpoint**: All user stories are independently functional.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final cleanup and validation across all flows.

- [ ] T057 [P] Remove unused static placeholder files from `src/ArticleList.tsx`, `src/Article.tsx`, `src/Profile.tsx`, `src/LoginRegister.tsx`, `src/Logout.tsx`, `src/Editor.tsx`, and `src/Settings.tsx`
- [ ] T058 [P] Add small responsive/loading/error polish styles only if needed in `src/index.css`
- [ ] T059 Run formatting on changed TypeScript files with `npm run format`
- [ ] T060 Run linting and fix reported issues with `npm run lint`
- [ ] T061 Run focused test suite for `src/tests/FavoriteButton.test.tsx` and `src/tests/LoginPage.test.tsx`
- [ ] T062 Run production build validation with `npm run build`
- [ ] T063 Validate Docker build and port 80 runtime using `Dockerfile` and `nginx.conf`
- [ ] T064 Manually verify quickstart flows from `specs/002-conduit-article-platform/quickstart.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion and blocks all user stories.
- **User Story 1 (Phase 3)**: Depends on Foundational completion and is the MVP.
- **User Story 2 (Phase 4)**: Depends on Foundational completion; can be implemented after or alongside US1 once shared `Article` types and controls exist.
- **User Story 3 (Phase 5)**: Depends on Foundational completion; can be implemented after or alongside US1 once `ArticleCard` exists.
- **User Story 4 (Phase 6)**: Depends on Foundational completion; can be implemented independently after `AuthContext`, auth API, and `Header` exist.
- **User Story 5 (Phase 7)**: Depends on Foundational completion plus favorite/follow controls from earlier stories; best implemented after US1, US2, US3, and US4.
- **Polish (Phase 8)**: Depends on all desired user stories being complete.

### User Story Dependencies

- **US1 Browse Articles**: No dependency on other user stories after Foundation; recommended MVP.
- **US2 Read Article Details**: Can start after Foundation, but reuses article metadata patterns from US1.
- **US3 View Author Profiles**: Can start after Foundation, but reuses `ArticleCard` from US1.
- **US4 Authenticate and Maintain Session**: Can start after Foundation and can be validated independently.
- **US5 Favorite Articles and Follow Authors**: Requires authentication behavior from US4 and integrates controls into US1, US2, and US3.

### Within Each User Story

- Tests listed for US4 and US5 should be written before their implementation tasks.
- Types and API functions come before pages that consume them.
- Shared controls come before route-specific integration.
- Complete each story checkpoint before moving to the next priority if working sequentially.

---

## Parallel Opportunities

- Setup tasks T002-T008 can run in parallel after T001 is understood.
- Type/util tasks T009-T012 can run in parallel.
- API module tasks T014-T016 can run in parallel after T013.
- Shared UI tasks T020-T023 can run in parallel.
- US1 tasks T026 and T027 can run in parallel before homepage integration.
- US2 task T032 can run in parallel with T033.
- US4 test task T043 can run before implementation tasks T044-T048.
- US5 test task T049 can run before implementation tasks T050-T056.

## Parallel Example: User Story 1

```bash
Task: "T026 [P] [US1] Implement reusable article preview card markup with title, description, date, author link, favorite count, and read-more link in src/components/ArticleCard/ArticleCard.tsx"
Task: "T027 [P] [US1] Implement presentational favorite count button state for article cards in src/components/FavoriteButton/FavoriteButton.tsx"
```

## Parallel Example: User Story 4

```bash
Task: "T043 [P] [US4] Write login success, invalid credentials, and session restore tests in src/tests/LoginPage.test.tsx"
Task: "T047 [US4] Update Header authenticated navigation and unauthenticated navigation display in src/components/Header/Header.tsx"
```

## Parallel Example: User Story 5

```bash
Task: "T049 [P] [US5] Write FavoriteButton active, inactive, pending, unauthenticated, and success callback tests in src/tests/FavoriteButton.test.tsx"
Task: "T053 [US5] Implement authenticated follow/unfollow action handling in src/components/FollowButton/FollowButton.tsx"
```

---

## Implementation Strategy

### MVP First

1. Complete Phase 1 Setup.
2. Complete Phase 2 Foundational.
3. Complete Phase 3 User Story 1.
4. Stop and validate homepage browsing, pagination, article links, and author links.

### Incremental Delivery

1. Add US1 Browse Articles for a usable homepage.
2. Add US2 Article Details for complete reading flow.
3. Add US3 Author Profiles for author exploration.
4. Add US4 Authentication and Session.
5. Add US5 Favorite and Follow interactions.
6. Finish Phase 8 validation and Docker runtime checks.

### Commit Strategy

- Commit after Phase 1 + Phase 2 as the foundation.
- Commit after each completed user story checkpoint.
- Commit after Phase 8 validation.

## Notes

- `[P]` tasks touch separate files and can run concurrently.
- Story labels map to `spec.md` user stories.
- Keep Conduit CSS classes intact unless a task explicitly adds small polish styles.
- Do not start relationship mutation tasks before authentication gating is available.
- Use `specs/002-conduit-article-platform/contracts/api.md` when implementing request and response shapes.
