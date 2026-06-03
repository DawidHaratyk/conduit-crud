# Tasks: Conduit Article Platform

**Input**: Design documents from `/specs/002-conduit-article-platform/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/api.md, quickstart.md

**Tests**: Focused automated tests are included because FR-026 requires at least one showcased automated behavior test.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel because it touches different files and does not depend on incomplete tasks
- **[Story]**: Maps a task to a specific user story: US1, US2, US3, US4, US5
- Every task includes an exact file path

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install planned dependencies and create the target source layout without changing feature behavior yet.

- [X] T001 Install runtime dependencies `@tanstack/react-query@4` and `axios` in `package.json`
- [X] T002 Create source directories `src/api`, `src/components`, `src/context`, `src/pages`, `src/queries`, `src/tests`, `src/types`, and `src/utils`
- [X] T003 [P] Add shared Article, Profile, User, and API response types in `src/types/article.ts`, `src/types/profile.ts`, and `src/types/user.ts`
- [X] T004 [P] Add date formatting helper with invalid-date fallback in `src/utils/date.ts`
- [X] T005 [P] Add browser storage helpers for auth session persistence in `src/utils/storage.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core API, React Query, routing, and shell infrastructure that all user stories depend on.

**Critical**: No user story work should begin until this phase is complete.

- [X] T006 Configure axios API client with `/api` base path, JSON error normalization, and optional `Authorization: Token <jwt>` header support in `src/api/client.ts`
- [X] T007 [P] Implement article API functions for list, detail, favorite, and unfavorite endpoints in `src/api/articles.ts`
- [X] T008 [P] Implement auth API functions for login and current-user endpoints in `src/api/auth.ts`
- [X] T009 [P] Implement profile API functions for profile, follow, and unfollow endpoints in `src/api/profiles.ts`
- [X] T010 Create React Query `QueryClient` defaults and exported test helper factory in `src/utils/queryClient.ts`
- [X] T011 Wrap the app with `QueryClientProvider` and `AuthProvider` in `src/index.tsx`
- [X] T012 Implement AuthContext with session restore, login state, logout state clearing, and query-cache clearing on auth changes in `src/context/AuthContext.tsx`
- [X] T013 [P] Create reusable Header component with authenticated and unauthenticated Conduit navigation in `src/components/Header.tsx`
- [X] T014 [P] Create reusable Avatar component with placeholder fallback behavior in `src/components/Avatar.tsx`
- [X] T015 [P] Create reusable LoadingMessage and ErrorMessage components in `src/components/LoadingMessage.tsx` and `src/components/ErrorMessage.tsx`
- [X] T016 Preserve the skeleton route architecture while wiring required routes to feature page components in `src/App.tsx`

**Checkpoint**: Foundation ready; user story implementation can now begin.

---

## Phase 3: User Story 1 - Browse Articles (Priority: P1) MVP

**Goal**: Homepage displays live article previews as the application entry point with article links, author links, dates, and favorite counts.

**Independent Test**: Open the homepage and confirm article cards display required metadata, link to article pages, link to profile pages, and show loading/error/empty states instead of static template content.

### Tests for User Story 1

- [X] T017 [P] [US1] Add ArticleCard rendering test for title, description, author link, article link, date, and favorite count in `src/tests/ArticleCard.test.tsx`

### Implementation for User Story 1

- [X] T018 [P] [US1] Add article list React Query hook with pagination query key `["articles", { limit, offset }]` in `src/queries/articles.ts`
- [X] T019 [P] [US1] Implement reusable ArticleCard component using Conduit preview markup in `src/components/ArticleCard.tsx`
- [X] T020 [US1] Implement HomePage with live article list, pagination state, loading, error, and empty states in `src/pages/HomePage.tsx`
- [X] T021 [US1] Wire homepage route `/` to HomePage and article route links to `/:slug` in `src/App.tsx`
- [X] T022 [US1] Remove or bypass static ArticleList usage from required routing in `src/ArticleList.tsx`

**Checkpoint**: User Story 1 is fully functional and testable independently.

---

## Phase 4: User Story 2 - Read Article Details (Priority: P1)

**Goal**: Article detail pages display live article content, author metadata, favorite state/count, follow control, and omit comments from required scope.

**Independent Test**: Navigate from a homepage article to its detail page and confirm title, body, date, author link, favorite control, follow control, loading/error states, and no comment UI.

### Implementation for User Story 2

- [X] T023 [P] [US2] Extend article React Query hooks with `["article", slug]` detail query and favorite/unfavorite mutation shells in `src/queries/articles.ts`
- [X] T024 [P] [US2] Create FollowButton presentational component that supports active, pending, optional count, and unauthenticated states in `src/components/FollowButton.tsx`
- [X] T025 [P] [US2] Create FavoriteButton presentational component that supports active, pending, count, and unauthenticated states in `src/components/FavoriteButton.tsx`
- [X] T026 [US2] Implement ArticlePage with live article detail, body rendering, Conduit article metadata, loading/error states, and comments omitted in `src/pages/ArticlePage.tsx`
- [X] T027 [US2] Wire `/:slug` route to ArticlePage and remove static Article required routing in `src/App.tsx`

**Checkpoint**: User Stories 1 and 2 both work independently.

---

## Phase 5: User Story 3 - View Author Profiles (Priority: P2)

**Goal**: Profile pages show live author information, avatar fallback, follow state, optional follower count, and authored article list.

**Independent Test**: Navigate from any author link to the profile page and confirm author name, bio, avatar or placeholder, follow control, authored articles, and empty state.

### Implementation for User Story 3

- [X] T028 [P] [US3] Add profile query and follow/unfollow mutation shells with `["profile", username]` key in `src/queries/profiles.ts`
- [X] T029 [P] [US3] Add author article list query key `["articles", "author", username, { limit, offset }]` in `src/queries/articles.ts`
- [X] T030 [US3] Implement ProfilePage with live profile header, optional follower count, Avatar fallback, authored article list, loading/error/empty states in `src/pages/ProfilePage.tsx`
- [X] T031 [US3] Wire `/profile/:username` route to ProfilePage and remove static Profile required routing in `src/App.tsx`

**Checkpoint**: User Story 3 works independently after foundational data hooks are available.

---

## Phase 6: User Story 4 - Log In and Log Out (Priority: P2)

**Goal**: Users can log in with the two provided credential sets, remain logged in across refreshes, and log out back to the homepage.

**Independent Test**: Submit Alice or Bob credentials, refresh and confirm authenticated navigation remains visible, then log out and confirm homepage unauthenticated state.

### Tests for User Story 4

- [X] T032 [P] [US4] Add LoginPage behavior test for email/password submission, pending state, and error display in `src/tests/LoginPage.test.tsx`

### Implementation for User Story 4

- [X] T033 [P] [US4] Add login React Query hook that coordinates with AuthContext in `src/mutations/useLogin.ts`
- [X] T034 [US4] Implement LoginPage with email/password form, valid credential support, pending state, and API error display in `src/pages/LoginPage.tsx`
- [X] T035 [US4] Implement LogoutPage that clears session/query cache and redirects to homepage in `src/pages/LogoutPage.tsx`
- [X] T036 [US4] Wire `/login` and `/logout` routes to LoginPage and LogoutPage in `src/App.tsx`
- [X] T037 [US4] Update Header authenticated navigation to show username/logout and unauthenticated navigation to show sign-in only in `src/components/Header.tsx`

**Checkpoint**: User Story 4 works independently and enables authenticated actions for later stories.

---

## Phase 7: User Story 5 - Favorite Articles and Follow Authors (Priority: P3)

**Goal**: Authenticated users can favorite/unfavorite articles and follow/unfollow authors with correct visual states, counts when available, and duplicate-click prevention.

**Independent Test**: Log in, toggle favorite from list and detail views, toggle follow from article and profile views, and confirm active states/counts update after successful operations.

### Tests for User Story 5

- [X] T038 [P] [US5] Add FavoriteButton behavior test for active state, pending disabled state, count display, and unauthenticated action in `src/tests/FavoriteButton.test.tsx`

### Implementation for User Story 5

- [X] T039 [US5] Complete favorite/unfavorite mutations with returned article synchronization and invalidation of article list/detail/profile article queries in `src/mutations/useFavoriteArticle.ts` and `src/mutations/useUnfavoriteArticle.ts`
- [X] T040 [US5] Complete follow/unfollow mutations with returned profile synchronization and invalidation of profile/article metadata queries in `src/mutations/useFollowProfile.ts` and `src/mutations/useUnfollowProfile.ts`
- [X] T041 [US5] Connect FavoriteButton to authenticated favorite/unfavorite behavior in ArticleCard, ArticlePage, and HomePage through `src/components/FavoriteButton.tsx`, `src/components/ArticleCard.tsx`, and `src/pages/ArticlePage.tsx`
- [X] T042 [US5] Connect FollowButton to authenticated follow/unfollow behavior in ArticlePage and ProfilePage through `src/components/FollowButton.tsx`, `src/pages/ArticlePage.tsx`, and `src/pages/ProfilePage.tsx`
- [X] T043 [US5] Redirect unauthenticated favorite/follow attempts to `/login` without mutating server state in `src/components/FavoriteButton.tsx` and `src/components/FollowButton.tsx`

**Checkpoint**: All required user stories are independently functional.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final integration, verification, and assignment readiness across all stories.

- [ ] T044 [P] Remove or quarantine unused required-scope static pages Editor, Settings, LoginRegister, Logout, Article, ArticleList, and Profile from `src/`
- [ ] T045 [P] Ensure Conduit design classes and hosted CSS assumptions remain intact in `public/index.html` and all `src/pages/*.tsx`
- [ ] T046 [P] Add consistent user-readable copy for loading, empty, network error, unauthorized, and not-found states across `src/pages/*.tsx`
- [ ] T047 Run lint and focused test command `npm test -- --watchAll=false` and fix issues in `src/`
- [ ] T048 Run production build `npm run build` and fix issues in `src/` or `package.json`
- [ ] T049 Verify assignment Docker commands from `specs/002-conduit-article-platform/quickstart.md` and fix runtime issues in `Dockerfile`, `nginx.conf`, or `src/api/client.ts`
- [ ] T050 Manually smoke test homepage, article page, profile page, login, logout, favorite, and follow flows against the running backend at `http://localhost:8080/`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies; can start immediately.
- **Foundational (Phase 2)**: Depends on Setup completion; blocks all user stories.
- **User Stories (Phase 3+)**: Depend on Foundational completion.
- **Polish (Phase 8)**: Depends on desired user stories being complete.

### User Story Dependencies

- **US1 Browse Articles (P1)**: Starts after Foundation; MVP scope.
- **US2 Read Article Details (P1)**: Starts after Foundation; benefits from ArticleCard/linking from US1 but can be tested by direct route.
- **US3 View Author Profiles (P2)**: Starts after Foundation; benefits from author links from US1/US2 but can be tested by direct route.
- **US4 Log In and Log Out (P2)**: Starts after Foundation; enables authenticated variants of US2/US3/US5.
- **US5 Favorite Articles and Follow Authors (P3)**: Depends on US4 for authenticated session behavior and uses UI from US1/US2/US3.

### Within Each User Story

- Write included tests before implementation where a test task exists.
- API/query hooks before page integration.
- Presentational components before pages that consume them.
- Route wiring after page implementation.
- Story checkpoint before moving to the next priority if working sequentially.

### Parallel Opportunities

- Setup type/util tasks T003-T005 can run in parallel after T002.
- Foundation API/component tasks T007-T009 and T013-T015 can run in parallel after T006.
- US1 tasks T017-T019 can run in parallel after Foundation.
- US2 tasks T023-T025 can run in parallel after Foundation.
- US3 tasks T028-T029 can run in parallel after Foundation.
- US4 tasks T032-T033 can run in parallel after Foundation.
- Polish tasks T044-T046 can run in parallel after required stories are complete.

---

## Parallel Example: User Story 1

```text
Task: "T017 [P] [US1] Add ArticleCard rendering test for title, description, author link, article link, date, and favorite count in src/tests/ArticleCard.test.tsx"
Task: "T018 [P] [US1] Add article list React Query hook with pagination query key [\"articles\", { limit, offset }] in src/queries/articles.ts"
Task: "T019 [P] [US1] Implement reusable ArticleCard component using Conduit preview markup in src/components/ArticleCard.tsx"
```

## Parallel Example: User Story 3

```text
Task: "T028 [P] [US3] Add profile query and follow/unfollow mutation shells with [\"profile\", username] key in src/queries/profiles.ts"
Task: "T029 [P] [US3] Add author article list query key [\"articles\", \"author\", username, { limit, offset }] in src/queries/articles.ts"
```

## Parallel Example: User Story 4

```text
Task: "T032 [P] [US4] Add LoginPage behavior test for email/password submission, pending state, and error display in src/tests/LoginPage.test.tsx"
Task: "T033 [P] [US4] Add login React Query hook that coordinates with AuthContext in src/mutations/useLogin.ts"
```

---

## Implementation Strategy

### MVP First

1. Complete Phase 1: Setup.
2. Complete Phase 2: Foundational.
3. Complete Phase 3: US1 Browse Articles.
4. Stop and validate homepage article discovery independently.

### Incremental Delivery

1. Add US1 for live homepage discovery.
2. Add US2 for article reading.
3. Add US3 for profile browsing.
4. Add US4 for authentication.
5. Add US5 for authenticated relationship interactions.
6. Complete Polish verification and Docker smoke test.

### Notes

- `[P]` tasks are intended for separate files and no dependency on incomplete tasks.
- Keep Conduit visual design unchanged while replacing static content with live data.
- Do not implement registration, comments, editor/settings functionality, or tag behavior unless explicitly re-scoped.
- Prefer React Query mutation state for pending favorite/follow buttons and query invalidation for count/state refresh.
