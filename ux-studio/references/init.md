# init — complete creation and update cycle

Use the current request as scope. With a bare invocation, inspect the open project and conversation for the target and objective. Ask only what cannot be inferred from the codebase.

1. **Inspect stack & baseline**: Detect the project's engine/framework (`package.json`, Astro/Next/Vite/Svelte/Vue/Unity/WordPress/vanilla HTML), Git state, scripts, existing `PRODUCT.md`, and the running product. Preserve unrelated local edits. Capture the baseline at narrow and wide sizes.
2. **Structured discovery (ask the right questions)**: Before designing, resolve any missing piece of the 5-point brief (skip anything already clear from the repo or prompt):
   - **Audience & Core Task**: Who uses this, in what context (mobile, desktop, field), and what is the #1 task they must complete?
   - **Product Purpose & Style Path**: What problem does it solve, and which visual/tech direction fits best? Proactively offer 3–4 concrete paths (e.g., *Tactile Hardware*, *3D Kinetic / WebGL*, *Editorial Luxury*, *Minimal SaaS*) and recommend the strongest one—never wait for the user to ask for shadows, motion, depth, or interactivity.
   - **Engine & Constraints**: Confirm stack/engine boundaries, performance budgets, or CMS/backend contracts to preserve.
   - **Accessibility & Inclusion**: Confirm target contrast, keyboard/screen-reader needs, and localization languages.
   - **Success Metric**: How do we know the result works (conversion, task completion time, zero-error checkout, etc.)?
3. **Persist `PRODUCT.md`**: Save or update `PRODUCT.md` in the project root with sections `## Users`, `## Product Purpose`, `## Engine & Stack`, `## Visual Direction`, `## Accessibility & Inclusion`, and `## Success Criteria`. Every subsequent `ux-studio` command reads `PRODUCT.md` before design work.
4. **Plan & build**: Use [Product and UX](product-ux.md), [Interface](interface.md) and [Content](content.md) to plan hierarchy, states and recovery. Complete the main path and relevant alternatives, connecting real controls and destinations. Evaluate [Motion](motion.md) according to purpose.
5. **Anti-slop & verify**: Apply [Anti-slop](anti-slop.md) and [Verification](verification.md). Run appropriate checks, inspect the rendered result, fix introduced issues and retest affected scenarios.
6. **Deliver**: Compare the result with acceptance criteria. Review the diff and deliver a usable result with tested behavior and remaining limits. Deploy when authorized and verify the public URL.

On resumption, inspect actual state and `PRODUCT.md`, then continue from the first incomplete requirement. Preserve approved decisions unless new evidence requires change. Finish independent work around a blocker and identify the exact resume point.
