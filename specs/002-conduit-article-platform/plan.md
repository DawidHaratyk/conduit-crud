# Implementation Plan: Conduit Article Platform

**Branch**: `002-conduit-article-platform` | **Date**: 2026-06-03 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/002-conduit-article-platform/spec.md`

## Summary

Build the provided Create React App Conduit skeleton into the required article browsing application. The implementation will preserve the existing Conduit HTML/CSS visual language, replace static template data with live backend data, add authenticated session handling, and support article list, article detail, author profile, login, logout, favorite, and follow flows.

The technical approach is a single React 17 + TypeScript frontend using the existing CRA and React Router setup, small typed API client modules around the provided Swagger contract, TanStack React Query v4 for server-state queries/mutations, context-based authentication state, and focused Jest + React Testing Library tests that showcase behavior without aiming for exhaustive coverage.

## Technical Context

**Language/Version**: TypeScript 4.4.4 with React 17.0.2 in the provided Create React App skeleton. The skeleton can behave like plain JavaScript, but this plan keeps TypeScript and adds practical domain types because the project already has TypeScript configuration and type dependencies.

**Primary Dependencies**: Existing React, React DOM, React Router DOM 5.3.0, react-scripts 4.0.3, Jest, and React Testing Library. Add `@tanstack/react-query` v4 for server-state caching/mutations because the skeleton uses React 17; add `axios` for HTTP client/interceptor behavior if useful; optionally add a Markdown renderer only if article-body rendering is implemented. Avoid design-system dependencies because the supplied Conduit styling must remain unchanged.

**Storage**: Browser `localStorage` for persisted auth token/current user session metadata. Remote Conduit backend/database container state for articles, profiles, favorites, follows, and login.

**Testing**: Jest and React Testing Library from CRA. Add at least one focused automated test, with preferred coverage around reusable favorite/follow button behavior or login flow because those demonstrate state, async behavior, and user interaction.

**Target Platform**: Browser frontend served from the production Docker/Nginx image on port 80 and reviewed locally at `http://localhost:8080/`; development server remains available through CRA when needed.

**Project Type**: Single frontend web application.

**Performance Goals**: Required pages render loading feedback immediately; article list/detail/profile content becomes usable promptly once backend responses arrive; React Query cache reuse keeps return navigation responsive; favorite/follow controls block duplicate submissions while pending and settle without full page refresh.

**Constraints**: Use the provided CRA skeleton; preserve Conduit design and provided template structure where practical; omit registration, comments, editor/settings functionality, and tag behavior from required scope; use dependencies conservatively; choose React Query v4 rather than v5 to stay compatible with React 17; keep the frontend runnable beside the existing backend/database Docker Compose services; support the assignment Docker build/run commands.

**Scale/Scope**: Five required user-facing flows: homepage article list, article detail, author profile, login/logout, and favorite/follow interactions. Implementation touches `src/` only plus dependency metadata if a dependency is added.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The constitution file still contains placeholder principles and no enforceable project-specific gates. No constitutional violations are identified.

Pre-design gate result: PASS

Post-design gate result: PASS

## Project Structure

### Documentation (this feature)

```text
specs/002-conduit-article-platform/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── api.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── api/
│   ├── client.ts
│   ├── articles.ts
│   ├── auth.ts
│   └── profiles.ts
├── components/
│   ├── ArticleCard.tsx
│   ├── Avatar.tsx
│   ├── ErrorMessage.tsx
│   ├── FavoriteButton.tsx
│   ├── FollowButton.tsx
│   ├── Header.tsx
│   ├── LoadingMessage.tsx
│   └── ProfileArticleList.tsx
├── context/
│   └── AuthContext.tsx
├── mutations/
│   ├── useFavoriteArticle.ts
│   ├── useFollowProfile.ts
│   ├── useLogin.ts
│   ├── useUnfavoriteArticle.ts
│   └── useUnfollowProfile.ts
├── queries/
│   ├── useArticleQuery.ts
│   ├── useArticlesQuery.ts
│   ├── useProfileQuery.ts
│   └── useProfileArticlesQuery.ts
├── pages/
│   ├── ArticlePage.tsx
│   ├── HomePage.tsx
│   ├── LoginPage.tsx
│   ├── LogoutPage.tsx
│   └── ProfilePage.tsx
├── tests/
│   ├── FavoriteButton.test.tsx
│   └── LoginPage.test.tsx
├── types/
│   ├── article.ts
│   ├── profile.ts
│   └── user.ts
├── utils/
│   ├── date.ts
│   ├── queryClient.ts
│   └── storage.ts
├── App.tsx
├── index.tsx
├── setupTests.ts
└── react-app-env.d.ts
```

**Structure Decision**: Use a single frontend project. Keep the existing CRA root, migrate the provided static page templates into route-level `pages/`, extract repeated Conduit markup into small reusable `components/`, isolate raw backend calls under `api/`, place React Query read hooks in `queries/`, place React Query write hooks in `mutations/`, keep one custom hook per file with hook-local query keys, and keep shared domain shapes in `types/`. Do not add a separate frontend/backend split because the backend is supplied as an external Docker image.

## Complexity Tracking

No constitution violations require complexity justification.
