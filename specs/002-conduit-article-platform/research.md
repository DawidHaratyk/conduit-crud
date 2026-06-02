# Research: Conduit Article Platform

## Decision: Use AuthContext for Global Authentication State

**Rationale**: The feature only needs global access to current user, token, login, logout, and authenticated-state checks. React Context fits this scope and is already available without adding a store dependency.

**Alternatives considered**: zustand was considered for broader global state, but the current scope does not need cross-feature state slices or advanced store ergonomics.

## Decision: Use Local Route State for Article and Profile Data

**Rationale**: Article list, article detail, and profile data are route-specific and can be fetched on mount or route/page changes. Keeping this state local makes loading/error behavior explicit and keeps implementation small.

**Alternatives considered**: React Query was considered for caching and mutation orchestration. It is not necessary for the assignment scope and would add dependency and configuration work without a strong payoff.

## Decision: Add Axios for HTTP Client and Token Interceptor

**Rationale**: The requested implementation plan calls for an interceptor that attaches the authorization token. A small axios client centralizes base URL, token attachment, response parsing, and error mapping.

**Alternatives considered**: Native `fetch` would avoid adding a dependency, but it does not have interceptor semantics and would repeat token/header logic across requests unless wrapped manually.

## Decision: Preserve HashRouter for Routing

**Rationale**: The current app uses `HashRouter`, and the existing Conduit skeleton links use hash URLs. Hash routing also avoids server rewrite issues in the provided Nginx container unless the server is explicitly configured for browser history fallback.

**Alternatives considered**: Browser history routing is cleaner for URLs, but it depends on deployment rewrite behavior and would require additional verification or Nginx changes.

## Decision: Keep Conduit Hosted CSS and Existing Visual Classes

**Rationale**: The assignment asks to preserve the provided Conduit design. The existing `public/index.html` imports the RealWorld/Conduit CSS and icon font, and current placeholders already use those classes.

**Alternatives considered**: CSS modules were considered for new component-specific styling, but most required UI can be implemented with the provided classes. Add small local CSS only if required for loading/error/placeholder polish.

## Decision: Gate Favorite and Follow Actions by Authentication

**Rationale**: Favorite and follow are member-only actions. Unauthenticated users should be directed to login and should not see local UI state change for protected actions.

**Alternatives considered**: Optimistically changing the UI before authentication would be misleading and would violate the requirement that protected actions reflect successful API responses.

## Decision: Use Immediate Post-Success UI Updates for Favorites/Follows

**Rationale**: The spec requires favorite/follow buttons to update immediately after successful operations. Updating the affected local article/profile object after the response avoids a full page reload and keeps counts/states accurate.

**Alternatives considered**: Full refetch after each mutation is simpler but slower and can feel jumpy. Fully optimistic pre-response updates are faster but conflict with the spec wording that updates happen after successful response.
