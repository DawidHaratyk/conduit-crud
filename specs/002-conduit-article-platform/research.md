# Research: Conduit Article Platform

## Decision: Keep TypeScript in the CRA skeleton

**Rationale**: The project already ships with TypeScript, `tsconfig.json`, and React type dependencies. Adding practical domain types for Article, Profile, and User reduces API integration mistakes while still allowing incremental migration from the static template pages.

**Alternatives considered**:

- Plain JavaScript: allowed by the assignment, but gives up useful compile-time checks already available in the skeleton.
- Heavy generated API types: unnecessary for this scope and would add tooling complexity for a short assignment.

## Decision: Use React Router 5 with the current hash routing approach

**Rationale**: `react-router-dom` 5.3.0 is already installed and `App.tsx` currently uses `HashRouter`. Keeping it avoids extra routing dependencies and works reliably with the provided Nginx static hosting setup.

**Alternatives considered**:

- BrowserRouter: feasible because `nginx.conf` already rewrites to `index.html`, but hash routing is already wired into the template links and is lower-risk for preserving behavior.
- Adding a newer router: not justified for the assignment scope.

## Decision: Add a small HTTP client layer, with axios acceptable

**Rationale**: The app must call several protected and optional-auth endpoints. A single API client module can centralize base URL handling, JSON errors, and `Authorization: Token <jwt>` attachment. `axios` is a reasonable dependency if chosen because it keeps request and response handling concise.

**Alternatives considered**:

- Native `fetch`: avoids a dependency, but requires repeated boilerplate for JSON parsing, errors, and auth headers unless wrapped carefully.
- Native `fetch` plus React Query query functions: still viable if axios is skipped, but an axios client remains acceptable for concise auth/error handling.

## Decision: Use TanStack React Query v4 for server state

**Rationale**: The feature has multiple remote resources with shared invalidation needs: articles, profiles, current user, favorites, and follows. React Query gives clear loading/error states, cache reuse during back navigation, mutation state for duplicate-click prevention, and targeted invalidation after favorite/follow changes. Version 4 is the appropriate choice for this skeleton because it supports React 17, while current TanStack Query v5 targets React 18+.

**Alternatives considered**:

- React Query v5: not suitable without upgrading the assignment skeleton to React 18.
- Local page state only: simpler dependency graph, but weaker demonstration of modern server-state handling and more repeated loading/error/mutation code.
- SWR: also capable for reads, but React Query gives a fuller mutation/invalidation workflow for favorite/follow interactions.

## Decision: Preserve Conduit design through existing CSS classes and markup

**Rationale**: The assignment explicitly asks not to change the application design, and the skeleton already contains Conduit template HTML. Reusing classes and layout keeps visual risk low and focuses effort on behavior.

**Alternatives considered**:

- Installing a component/design system: contrary to the assignment preference and likely to alter the design.
- Full CSS rewrite: unnecessary and risky for a time-constrained assignment.

## Decision: Use AuthContext plus localStorage for session state

**Rationale**: Only current user/token state is global. A small context provider can expose login, logout, token, user, and refresh behavior while `localStorage` preserves login across page refreshes.

**Alternatives considered**:

- Global state libraries: too much dependency surface for one session object.
- Page-local auth state: would duplicate logic and make navigation state inconsistent.

## Decision: Keep UI-only state local and server state in React Query

**Rationale**: Query and mutation hooks should own remote data, loading, error, pending, invalidation, and response synchronization. Component-local state should be reserved for form inputs, pagination selection, transient messages, and other UI-only concerns.

**Alternatives considered**:

- Storing fetched data in AuthContext or page state: duplicates cache concerns and makes invalidation harder.
- Browser-only static data: fails the API integration requirement.

## Decision: Markdown rendering is optional and can be deferred

**Rationale**: The spec marks Markdown conversion as optional. Required behavior is to display the article body readably. If time permits, a small Markdown renderer can be added; otherwise the raw body should still be displayed safely as text.

**Alternatives considered**:

- Always add Markdown dependency: improves formatting but is lower priority than required CRUD-like flows.
- Render raw HTML from Markdown manually: risky and unnecessary.

## Decision: Show follower counts only when backend data supplies them

**Rationale**: The supplied Swagger profile schema exposes `following` but no follower-count field. The clarified requirement is to show count only when available and never invent a number.

**Alternatives considered**:

- Hardcode or infer follower counts: misleading and brittle.
- Omit follow controls entirely: fails the assignment requirement.

## Decision: Test focused user-visible behavior

**Rationale**: The assignment asks for one showcased unit test, not exhaustive coverage. The best demonstration is a component or flow with state transitions, disabled pending state, and visible output.

**Alternatives considered**:

- Snapshot-only tests: low signal and poor demonstration of React testing skill.
- End-to-end test suite: valuable in real projects, but outside the requested scope.
