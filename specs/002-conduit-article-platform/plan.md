# Implementation Plan: Conduit Article Platform

**Branch**: `master` | **Date**: 2026-06-02 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/002-conduit-article-platform/spec.md`

**Note**: Spec Kit branch creation previously failed because the Codex sandbox blocked `.git/index.lock`; planning continues against the active feature directory recorded in `.specify/feature.json`.

## Summary

Build the existing Conduit skeleton into a functional Medium-like article platform. The implementation will keep the provided Conduit visual design and React 17 app shell, replace static page placeholders with typed data flows, add authenticated session state, and support article browsing, article details, author profiles, login/logout, favorites, and follows.

The technical approach is a single React + TypeScript frontend using React Router 5, an axios API client with token attachment, AuthContext for global authentication state, local page state for server data and pending actions, and the existing Jest + React Testing Library setup for focused component and flow tests.

## Technical Context

**Language/Version**: TypeScript 4.4.4, React 17.0.2, Node >=14.0.0 per `package.json`

**Primary Dependencies**: React, React DOM, React Router DOM 5.3.0, react-scripts 4.0.3, axios to be added for HTTP client/interceptor behavior

**Storage**: Browser localStorage for authentication token and persisted current-user session metadata; remote Conduit service for articles, profiles, favorites, follows, and user identity

**Testing**: Jest and React Testing Library from the existing CRA test setup; add focused tests for `FavoriteButton` behavior and login flow

**Target Platform**: Browser-based frontend, production build served by the provided Docker/Nginx setup on port 80

**Project Type**: Single frontend web application

**Performance Goals**: Homepage and detail/profile routes show loading feedback immediately, article navigation remains responsive on common phone/tablet/desktop viewports, and relationship toggles visibly settle after successful operations without a page refresh

**Constraints**: Preserve Conduit design and hosted CSS conventions; keep implementation compatible with React Router 5 hash routing unless Docker/runtime verification proves browser routing is safe; prevent duplicate favorite/follow requests while a control is pending; keep member-only actions gated by authentication

**Scale/Scope**: Five user-facing routes (`/`, `/login`, `/article/:slug`, `/profile/:username`, fallback/not found), typed client modules for articles/auth/profiles, reusable article/favorite/follow/avatar/header/loading/error components, and two primary test areas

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
├── checklists/
│   └── requirements.md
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
│   ├── ArticleCard/
│   ├── Avatar/
│   ├── ErrorMessage/
│   ├── FavoriteButton/
│   ├── FollowButton/
│   ├── Header/
│   └── LoadingSpinner/
├── context/
│   └── AuthContext.tsx
├── hooks/
│   ├── useApi.ts
│   └── useAuth.ts
├── pages/
│   ├── ArticlePage/
│   ├── HomePage/
│   ├── LoginPage/
│   ├── NotFoundPage/
│   └── ProfilePage/
├── tests/
│   ├── FavoriteButton.test.tsx
│   └── LoginPage.test.tsx
├── types/
│   ├── article.ts
│   ├── profile.ts
│   └── user.ts
├── utils/
│   ├── date.ts
│   └── storage.ts
├── App.tsx
├── index.tsx
├── reportWebVitals.ts
├── setupTests.ts
└── react-app-env.d.ts
```

**Structure Decision**: Use a single frontend project. Move the current flat placeholder screens into route-specific `pages/` folders, extract repeated Conduit UI into reusable `components/`, keep remote service calls in `api/`, keep shared session state in `context/`, and keep domain shapes in `types/`.

## Implementation Notes

- Keep the Conduit CSS classes and hosted `main.css` already referenced by `public/index.html`.
- Keep hash routing from the current `App.tsx` unless final Docker verification confirms the Nginx config rewrites browser routes correctly.
- Prefer AuthContext plus small custom hooks over zustand because only authenticated user/token state is global.
- Do not introduce React Query for this scope; local route state and explicit reload/update functions are enough for five routes and avoid another dependency.
- Add axios because the requested plan depends on an interceptor that attaches the `Authorization` header.
- Existing static pages (`ArticleList`, `Article`, `Profile`, `LoginRegister`, `Logout`) can be replaced or migrated into the new page/component structure.

## Complexity Tracking

No constitution violations require complexity justification.
