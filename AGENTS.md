# AI Agent Instructions

This project is backroom.

These instructions are for Cursor, Claude, ChatGPT, and other AI agents working in this project.

## Read Order

Before major changes, read:

1. `00_START_HERE.md`
2. `PROJECT_BRIEF.md`
3. `PRODUCT_CONTEXT.md`
4. `DECISIONS.md`
5. `TODO.md`
6. Relevant files in `specs/`, `research/`, or `docs/`

Use `backroom_project_knowledge.md` when you need to verify original context.

## Source-Of-Truth Rules

- Treat Markdown files as project memory.
- `PROJECT_BRIEF.md` is the canonical short explanation of the project.
- `PRODUCT_CONTEXT.md` holds deeper product context, audience, tone, constraints, and open questions.
- `DECISIONS.md` records decisions that should not be rediscovered.
- `TODO.md` tracks actionable work and uncertainty.
- Files in `specs/` hold more detailed product specifications.
- Do not invent context that is not present in the project memory.

## Updating Docs

- Update `DECISIONS.md` when a project, product, or technical decision is made.
- Update `TODO.md` when task status changes or new actionable work is discovered.
- Update `PROJECT_BRIEF.md` if the short canonical project explanation changes.
- Update `PRODUCT_CONTEXT.md` if audience, problem, tone, constraints, or open questions change.
- Keep changes small and reviewable.

## Handling Uncertainty

- Preserve unclear information.
- Mark uncertain items as needing clarification.
- Do not fill gaps with assumptions unless explicitly asked.
- If an assumption is necessary to proceed, state it clearly.

## Deployment

- Production deploys use `https://backroom-os.vercel.app` only.
- Do not reference or suggest other Vercel deployment URLs unless the user explicitly changes this.
- Vercel-generated URLs such as `backroom-peach.vercel.app`, `backroomos-*.vercel.app`, or `backroomos-pablos-projects-*.vercel.app` are internal deployment identifiers only. After deploying, confirm the canonical alias `https://backroom-os.vercel.app` points at the newest ready production deployment and smoke-test that URL before reporting success.

## Making Changes

- Prefer small, shippable changes.
- Explain plans before large edits.
- Preserve original intent and wording where useful.
- Avoid overbuilding for enterprise venues, multi-location platforms, or complex pricing unless the project memory changes.
- Keep booking status, availability status, and payment status conceptually separate.
- Optimize for the first tiny office / podcast studio use case before generalizing.
- For UI work, use the design system and UI kit first. Avoid creating duplicate components when an existing shared component or pattern can be reused or extended.
- New UI components are allowed when needed, but they should follow the established design direction and become reusable system components when appropriate.

