<!-- SPECKIT START -->

For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan:
specs/002-conduit-article-platform/plan.md

<!-- SPECKIT END -->

- Do not add `import React from "react"` in components
- Prefer TypeScript's type inference over explicit annotations when the inferred type is clear and correct
- Always design state management to minimize unnecessary re-renders and ensure only the UI affected by a state change is updated.
