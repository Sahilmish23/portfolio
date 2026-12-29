# Antigravity Project Instructions — Gotham Terminal

Before changing code, read:
1. `antigravity/START_HERE.md`
2. `antigravity/content/CONTENT_SOURCE_OF_TRUTH.md`
3. `antigravity/design/REFERENCE_IMAGES.md`
4. `antigravity/ANTIGRAVITY_PROMPTS.md`

## Non-negotiable content rules

- Do not include **EngiSolve** or **Meridian** anywhere in the portfolio.
- Acceleron Solutions Private Limited was a **two-month Software Trainee engagement**, not a current role. Do not label it “Present”. Do not invent an exact ending date.
- Do not invent achievements, metrics, project completion, users, deployments, awards, repositories, demos, LinkedIn URLs, or contact details.
- Do not present prototypes, research, concepts, or backend foundations as production-ready products.
- BATMAN is Sahil's project acronym, **Battlefield Analytics & Tactical Mission Assistance**. It is not affiliated with DC or Warner Bros.

## Design and implementation rules

- Build an original Batman-inspired / Gotham-noir engineering portfolio, not a Batman fan page.
- Do not use official Batman logos, the Bat-symbol, character likenesses, movie stills, franchise artwork, or copied movie UI.
- Use the visual references only for atmosphere, composition, typography, and interface hierarchy. Do not hotlink reference URLs in production.
- Preserve the existing Next.js / TypeScript project unless a real technical reason requires a change. Inspect before editing.
- Work locally only. Never deploy, publish, push commits, create a remote repository, or change Git remotes unless explicitly asked.
- Do not overwrite or discard user work. Check `git status` before destructive operations.
- Prioritise accessibility, keyboard navigation, contrast, responsive behaviour, and `prefers-reduced-motion` over decorative effects.
- Use only real links supplied in the source-of-truth file. Do not invent missing social links.

## Working method

1. Audit the current code and report the plan before major edits.
2. Implement in small, coherent passes using `antigravity/ANTIGRAVITY_PROMPTS.md`.
3. Run lint, type checks, and production build; report outcomes accurately.
4. Check desktop and mobile layouts, navigation, contact links, and every CTA.
5. Summarize modified files, checks run, unresolved issues, and any personal details still needing confirmation.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
