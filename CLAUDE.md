# Claude Instructions

This project is backroom.

Before major work, read:

1. `00_START_HERE.md`
2. `PROJECT_BRIEF.md`
3. `PRODUCT_CONTEXT.md`
4. `DECISIONS.md`
5. `TODO.md`

Use the files in `specs/` and `research/` for detailed context. Use `backroom_project_knowledge.md` only when you need to verify the original source material.

Do not invent missing details. If something is unclear, preserve it and mark it as needing clarification. Prefer small, reviewable changes and update `DECISIONS.md` or `TODO.md` when decisions or task statuses change.

Production deploys use `https://backroom-os.vercel.app` only. Do not reference other Vercel deployment URLs unless the user explicitly changes this. Vercel-generated URLs such as `backroom-peach.vercel.app`, `backroomos-*.vercel.app`, or `backroomos-pablos-projects-*.vercel.app` are internal deployment identifiers only; after deploying, verify the canonical alias points at the newest ready deployment and smoke-test `https://backroom-os.vercel.app`.

For UI work, use the design system and UI kit first. Avoid duplicated components, create new components only when needed, and keep them aligned with the established design direction so shared component updates can improve the whole app.

