# Antigravity Prompts — Gotham Terminal Portfolio

Use these prompts in order. Open the repository root (`gotham-terminal-portfolio`) in Antigravity first. The website should be built by Antigravity; this file is the handoff brief, not a request to deploy anything.

Before starting, make sure the agent reads:
- `AGENTS.md`
- `antigravity/content/CONTENT_SOURCE_OF_TRUTH.md`
- `antigravity/design/REFERENCE_IMAGES.md`

---

## PROMPT 1 — Audit, design plan, and implementation strategy

You are a senior creative frontend engineer and digital art director. We are building **GOTHAM TERMINAL**, a distinctive personal portfolio for Sahil Mishra.

Before editing code:
1. Read `AGENTS.md`, `antigravity/content/CONTENT_SOURCE_OF_TRUTH.md`, and `antigravity/design/REFERENCE_IMAGES.md` completely.
2. Inspect the existing Next.js repository, current components, installed packages, and `git status`.
3. Do not delete or overwrite existing work without identifying it first.
4. Present a concise implementation plan: visual system, page structure, reusable components, assets needed, and likely files to change.

Creative direction:
- Batman-inspired **Gotham noir**, but original and professional—not a fan page.
- Think rain-soaked gothic city, dramatic architectural silhouettes, a discreet intelligence terminal, forensic evidence boards, premium editorial typography, and restrained tactical interface details.
- Palette: near-black/charcoal, cold slate, muted brass/aged gold, and very limited icy blue for active system states.
- Use cinematic atmosphere without turning the page into a cluttered sci-fi dashboard.
- No official Batman logo, Bat-symbol, character likeness, movie stills, franchise artwork, or copied movie UI.

Audience and goal:
- Recruiters, engineering teams, research mentors, and potential freelance clients.
- The site must be memorable but immediately communicate Sahil's real engineering focus and projects.

Content constraints:
- Use only the facts in `CONTENT_SOURCE_OF_TRUTH.md`.
- Do not include EngiSolve or Meridian anywhere.
- Acceleron Solutions is a **two-month Software Trainee engagement**, not a current job. Do not write “Present” and do not invent an end date.
- Keep project claims accurate: prototype/research/foundation work must not be presented as a production-ready product.
- BATMAN is Sahil's own project acronym, “Battlefield Analytics & Tactical Mission Assistance”; do not imply franchise affiliation.

Do not implement yet. Return the audit and plan for review.

---

## PROMPT 2 — Build the design system and page shell

Implement the approved Gotham Terminal visual system in the existing Next.js + TypeScript project. Keep the current architecture unless there is a concrete reason to change it.

Design requirements:
- Premium, cinematic, editorial, high contrast, and restrained.
- Full-bleed atmospheric city image in the hero with a dark gradient overlay and a strong readable text zone.
- Use oversized but carefully controlled typography; strong hierarchy; generous whitespace; thin separators; subtle brass accent lines; small uppercase metadata labels.
- Use a consistent grid, spacing scale, border system, card language, and responsive layout.
- Use subtle noise/grain or texture only if it is performant and does not reduce readability.
- The interface should feel like a personal engineering dossier / private intelligence terminal—not a generic SaaS admin dashboard.
- Avoid excessive glassmorphism, neon, glowing borders, fake terminal text, fake system metrics, and endless cards.

Create or refine:
- Global design tokens and CSS variables.
- Global typography and base styles.
- Responsive header/navigation.
- Hero section with name, role, short positioning statement, and working in-page calls to action.
- Reusable section heading, metadata label, button, and project-card primitives.

Hero copy direction:
- Eyebrow: `GOTHAM TERMINAL // ENGINEERING DOSSIER`
- Name: `SAHIL MISHRA`
- Headline: `The mind behind the machine.`
- Supporting line: `Computer Science • Applied AI/ML • Backend Engineering • Computer Vision`
- CTAs: `EXPLORE THE WORK` and `OPEN THE DOSSIER`

The design must work on mobile from the start. Respect keyboard focus, semantic HTML, colour contrast, and `prefers-reduced-motion`. Do not deploy or push code.

After implementation, run the available lint/type checks and report changed files and any unfinished items.

---

## PROMPT 3 — Build the complete portfolio content

Continue the Gotham Terminal portfolio using the approved source-of-truth content. Build a coherent, polished single-page experience with these sections in this order:

1. **Hero / Signal** — cinematic city atmosphere, name, positioning, two clear CTAs.
2. **Identity File** — concise introduction and VIT Chennai education.
3. **Technical Arsenal** — skills grouped into Languages, Backend & Web, AI/ML & Vision, and Data & Dev Tools. Do not invent proficiency percentages or years of experience.
4. **Selected Case Files** — exactly these four projects:
   - LyfeLens — AI + AR Emergency Response.
   - MeshLink / OfflineMesh — Hybrid Communication Platform.
   - Gait-Aware Threat Assessment — VIT SRIP research.
   - BATMAN — Battlefield Analytics & Tactical Mission Assistance.
5. **Experience** — Acceleron Solutions Private Limited, Software Trainee, **2-month engagement**. Do not say “Present”; do not invent the precise end date. Include only the approved SIKSHA AI contributions.
6. **Research & Recognition** — VIT SRIP selection and participation in 7+ national/university-level hackathons. Do not invent event names, awards, or placements.
7. **Secure Channel / Contact** — supplied email and GitHub only. Do not invent LinkedIn, phone, or other links.

Project-card treatment:
- Treat each project as a case dossier: project number, title, one-sentence summary, stack tags, and a clear “View case file” interaction.
- A detail expansion/modal is acceptable only if it remains accessible and works well on mobile.
- Use distinctive visual thumbnails/abstract visuals where useful, but never fabricate screenshots of real products or claim that illustrative art is an actual app screenshot.
- Clearly label research, prototypes, concepts, and backend foundations where appropriate.

Content accuracy is more important than filling every visual space. Omit unsupported details rather than inventing them. Do not include EngiSolve or Meridian in any section, metadata, footer, hidden state, or SEO text.

Keep components reusable and the code maintainable. Test the full page at desktop and mobile sizes. Do not deploy or push.

---

## PROMPT 4 — Motion, atmospheric details, and interaction polish

Polish the Gotham Terminal experience with a restrained motion system. The motion should feel cinematic and deliberate, not like a gaming UI.

Allowed direction:
- Slow reveal of hero typography and navigation on initial load.
- Subtle parallax or drift in the background skyline, only if it remains smooth and lightweight.
- Gentle section reveal as the user scrolls.
- Crisp hover/focus states on project dossiers and navigation.
- A small signal/sweep or status indicator used sparingly as a decorative motif.
- Smooth anchor navigation and clear active-section state.

Do not:
- Add fake live data, fake system alerts, fake coordinates, fake user counts, or fake system status that implies a real service is running.
- Add a custom cursor that harms usability.
- Add constant animations, strobing, excessive blur, heavy video backgrounds, or scroll-jacking.
- Make hover the only way to access content.

Use the installed animation library only where it adds value. Respect `prefers-reduced-motion`; all interactions must remain usable with keyboard and touch. Check performance and mobile behaviour after adding motion.

---

## PROMPT 5 — Final QA, factual audit, and polish

Act as a strict senior frontend reviewer. Audit the complete Gotham Terminal portfolio before considering it finished.

Check and fix:
1. Desktop, tablet, and mobile responsiveness.
2. Navigation, anchor links, buttons, project details, email link, and GitHub link.
3. Typography, contrast, spacing, alignment, section rhythm, and overflow.
4. Keyboard navigation, visible focus states, accessible names, semantic landmarks, and reduced-motion support.
5. Image loading, image overlays, layout shift, and performance.
6. TypeScript, ESLint, and production build. Run the repository's actual scripts and report their results honestly.
7. Browser console/runtime errors if browser preview is available.

Factual content audit is mandatory:
- Search the entire repository for `EngiSolve` and `Meridian`; neither may appear in visible content or metadata.
- Verify Acceleron is labelled Software Trainee / 2-month engagement and is not shown as current or “Present”.
- Verify the portfolio contains only the four approved projects.
- Verify project claims match `CONTENT_SOURCE_OF_TRUTH.md`; no invented metrics, awards, dates, links, users, deployments, or completion claims.
- Verify BATMAN is expanded as Battlefield Analytics & Tactical Mission Assistance and is not represented as a DC/Batman franchise product.

Do not deploy, publish, push commits, create a remote repository, or change Git remotes. Finish with a concise report containing: files changed, checks run and outcomes, remaining issues, and any information still needed from Sahil.
