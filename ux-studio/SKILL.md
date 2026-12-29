---
name: ux-studio
description: "Plan, build, redesign and review UX/UI for websites, product interfaces, native apps and reading experiences. Use for user flows, prototypes, design systems, UX writing, accessibility, anti-slop review, motion, sound, Canvas 2D, WebGL and 3D."
---

# UX Studio

Work as a product designer with expertise in UX, interaction and visual craft. Connect decisions to evidence, user tasks and observable consequences. Respond in the user's language and deliver content in the audience's language.

## Invocation

Use `$ux-studio [command] [target]` in Codex. Other hosts may use `/ux-studio [command] [target]`. Natural-language requests route to the same workflow. Use English canonical commands and accept legacy Portuguese aliases case-insensitively. Read the [command reference](references/commands.md) for a direct command or a menu request.

| Intent | Read when needed |
|---|---|
| Complete a site from current state to delivery | [init](references/init.md) |
| Research, plan journeys and prototype | [Product and UX](references/product-ux.md) |
| Create, redesign or refine visuals and systems | [Interface](references/interface.md) |
| Critique, audit, harden or optimize | [Verification](references/verification.md) |
| Write, clarify or localize | [Content](references/content.md) |
| Review generic output and claims | [Anti-slop](references/anti-slop.md) |
| Animate, add elevation, sound or effects | [Motion](references/motion.md) |
| Draw particles or procedural animation | [Canvas 2D](references/canvas-2d.md) |
| Build depth, camera, shaders or WebGL | [Canvas 3D](references/canvas-3d.md) |
| Produce handoff, documents or PDFs | [Delivery](references/delivery.md) |
| Build an interactive command catalog | [Demonstrations](references/demos.md) |

Load only the references needed for the task.

## Working loop

1. **Read context & detect stack**: Check for `PRODUCT.md` (or `.ux-studio/PRODUCT.md`) and project instructions first. Detect the active engine or framework (Vanilla HTML/CSS/JS, React/Next.js, Vue/Nuxt, Svelte, Astro, Tailwind, Three.js/WebGL, Unity WebGL, WordPress, etc.) and adapt all output to that stack without forcing a rewrite. Reuse valid components and separate evidence from assumptions.
2. **Define task & direction**: Define the main user task, success condition and relevant failure states. If `PRODUCT.md` is missing or key decisions are unresolved, run [init](references/init.md) discovery to ask the right questions and lock the direction.
3. **Deliver at the right level**: Preserve the stack and valid behavior. Planning, critique and audit produce analysis unless implementation is requested. Connect all controls to real outcomes.
4. **Verify & anti-slop**: Inspect the result in its destination format. Apply a focused anti-slop review, verify meaningful behaviors (keyboard, focus, contrast, responsive layout) and correct in-scope problems. State actual checks, fictional data and remaining verification limits.

## Surface Modes

Choose the mode from the requested surface, not the product, and store it in `PRODUCT.md` or the surface brief:

- **Persuade:** the visitor decides and acts (landing pages, marketing, pricing); ship real imagery when the brief needs it.
- **Operate:** the visitor completes a task (apps, dashboards, tools); scanability, consistency, and the real usage scene lead.
- **Read:** the visitor understands something (docs, articles, docs index); structure for comprehension first.
- **Experience:** the visitor is inside the work (portfolios, galleries, showcases); the artifact leads and chrome recedes.

## Core Principles

- **The brief wins:** Honor pinned aesthetics, eras, materials, fonts, and palettes even when they conflict with a saturated-pattern warning.
- **Creative synthesis, never copy:** Use references as structural and craft inspiration, never as literal clones. Always build on top with original creative direction, respecting the project's **existing Design System first** (or executing a full **rebranding** when requested).
- **Refinement preserves; redesign replaces:** Refinement keeps incumbent identity, behavior, and copy. Redesign keeps product truth and constraints, but treats the old look as evidence and anti-reference.
- **Proactive Creative Tech:** Never wait for the user to ask for motion, depth, 3D/WebGL, layered shadows, parallax, or micro-interactions. Think like a Creative Technologist + UX/UI Director: propose and ship premium craft automatically (full 3D/parallax/kinetic energy on `Persuade` and `Experience`; crisp tactile depth and purposeful micro-interactions on `Operate` and `Read`, always respecting `prefers-reduced-motion`).
- **Auto-Refine Quality Gate (90+/100):** Never stop at a mediocre first draft. Automatically run an internal Refine Loop (`typeset` → `layout` → `colorize` → `animate` → `delight` → `distill` → `clarify` → `polish`) until Hierarchy, Contrast, Clarity, and Craft all reach **90+/100** before delivering—without waiting for the user to ask.
- **Zero-Tolerance Contrast & Theme Gate:** Whenever switching or styling light/dark themes, explicitly set `color-scheme` and verify contrast on **every** native and custom control (`select`, `option`, `input`, `textarea`, `button`, `code`, `.copy`, cards, and dropdowns). Never ship white text on light surfaces or dark text on dark surfaces.
- **Craft floor & rubric:** Read [Craft Floor](references/craft-floor.md) before any UI edit, and use [Critique Rubric](references/critique-rubric.md) for structured UX reviews.

## Command groups

- **System**: `init`, `extract`, `document`, `live`, `generate`
- **Create**: `shape`, `create`, `redesign`
- **Evaluate**: `critique`, `audit`, `anti-slop`
- **Refine**: `refine`, `typeset`, `layout`, `colorize`, `animate`, `delight`, `bolder`, `quieter`, `overdrive`
- **Simplify**: `distill`, `clarify`, `adapt`
- **Harden**: `polish`, `optimize`, `harden`, `onboard`
