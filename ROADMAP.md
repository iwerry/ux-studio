# UX Studio development specification

Status: phase one implemented in version 2.0.0. English instructions, 35 canonical commands with legacy aliases, the English PDF manual, a trilingual searchable site, interactive command fixtures, WebGL depth rendering and repeatable browser checks are included. Deeper research templates, host adapters, automated installation and the broader pattern library remain planned. README and the verification record describe actual coverage.

## Direction

Prioritize professional personal use. Commercial distribution is undecided. Maintain original implementation and a distinct interface while benchmarking Impeccable workflows. Keep SKILL.md short and load focused references on demand.

English is the canonical language for instructions, command names, examples, README and the PDF manual. Respond in the user's language. Provide the full site in English, Spanish and Portuguese. Preserve Portuguese command aliases during migration. Normalize command case. Use namespaced invocation appropriate to the host, such as $ux-studio polish or /ux-studio polish. Standalone shortcuts require explicit host support.

## Command migration and comparison

Map planejar → shape, criar → create, redesenhar → redesign, variantes → generate, criticar → critique, auditar → audit, refinar → refine, tipografia → typeset, cor → colorize, assinatura → signature, simplificar → distill, texto → clarify, localizar → localize, adaptar → adapt, finalizar → polish, robustez → harden, otimizar → optimize, onboarding → onboard, documentar → document, tokens → extract, sombras → elevation, motion → animate, som → sound. Keep init, layout, handoff, anti-slop, canvas-2d, canvas-3d and vfx.

Impeccable's current command reference also exposes bolder, quieter, delight, overdrive and live. UX Studio currently lacks dedicated implementations for those workflows. Add original specifications and observable acceptance examples. Review context capture, design-system extraction, browser iteration, variants, technical audit and refinement against their actual behavior. Keep UX Studio init's full-cycle semantics documented.

Source reviewed: https://impeccable.style/docs/#command-reference

## Research, strategy and structure

Support desk research, benchmarking, known facts/assumptions/questions, moodboards, sketches, wireframes and navigable prototypes from low to high fidelity. Include interview guides, questionnaires, moderated and unmoderated usability studies, affinity synthesis, evidence-backed personas, journeys and empathy maps. Label proto-personas as hypotheses. Cover sitemaps, flows, card sorting, tree testing, design sprints, JTBD, service blueprints, opportunity solution trees and continuous discovery. Provide method selection, inputs, output examples and limitations.

## UI and systems

Provide concrete configurable typography, spacing, grids, breakpoints, palettes, dark mode and motion tokens. Export semantic tokens and component specifications with anatomy, variants, states and interactions. Cover governance, versioning and multiple brands. Maintain patterns for forms, navigation, tables, search, login, checkout and dashboards.

Add Figma workflows for authorized screen reading, component creation and token synchronization using available connector capabilities. Document supported directions and conflict handling. Verify access and actual API capabilities before promising synchronization.

Cover Nielsen heuristics, applicable UX principles, severity and evidence. Provide WCAG 2.2 AA criteria and component mappings with manual and automated checks. Include Apple HIG and Material guidance with source/version references.

## Measurement, ethics and delivery

Provide briefing, audit report, usability test plan and handoff templates. Add HEART, SUS, funnel analysis, event planning and A/B experiment design with assumptions and interpretation limits. Address privacy, consent, LGPD and deceptive patterns against current authoritative sources. Include an example output for each command.

Add runnable contrast, axe, Lighthouse and viewport capture checks. Distinguish static findings, automated checks and observed user behavior. Record tool versions, environment and reproducible evidence.

## Motion library

Implement examples for hover, press, focus, loading, success and error; inline validation, floating labels, password strength; toggle, checkbox, favorite, counters; copy, save, undo and toasts.

Cover shrinking or revealing headers, mobile and mega menus, sliding tab indicators, breadcrumbs, reading progress, shared-element transitions, modals, drawers, bottom sheets, tooltips and popovers.

Cover section reveal, sticky narratives, subtle parallax, scroll timelines and horizontal galleries with visible controls. Add skeletons, progress, percentage uploads, optimistic changes with rollback, illustrated empty/error/success states.

Cover accordions, carousels, comparisons, filtering, sorting and FLIP, progressive charts, counters, drag/drop, swipe and pull-to-refresh. Add purposeful kinetic type, optional custom cursors, magnetic controls, 3D tilt, highlights, Lottie, Rive, particles, shaders and WebGL.

For every pattern define purpose, state machine, interruption, duration/easing or spring tokens, reduced-motion behavior, keyboard and touch equivalent, performance verification and fallback. Preserve scroll control and task responsiveness. Prefer native CSS where suitable. Measure transform and opacity effects rather than assuming GPU acceleration or a frame-rate guarantee.

Browser release dates and universal-support claims supplied in the brief remain unverified. Check each feature and relevant subfeature, including same-document versus cross-document View Transitions. Use feature detection and progressive enhancement.
Sources: https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API and https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Scroll-driven_animations

## AI interfaces

Add references/ai-interfaces.md for generative structured UI, streaming partial content, progress, tool activity summaries, human approval/edit/rejection, stop, retry, compare, undo, queueing, citations, uncertainty and multimodal inputs.

Expose task status, actions and concise decision summaries appropriate to the user. Keep private model reasoning private. Include cancellation, partial failure, reconnection, safe retry, stale results, pending approval and recovery. Treat visual trends such as glass, bento, expressive type, spatial depth and adaptive themes as optional choices guided by the product.

## Distribution

Provide installation and update in one command, versioned releases, changelog, migration and rollback guidance. Support Codex, Claude Code and Cursor first. Maintain verified support matrices for GitHub Copilot, Gemini CLI, Grok Build, Antigravity, OpenCode, Pi, Hermes Agent, Devin and Replit Agent. Distinguish readable skill format, host invocation, tool availability and tested workflows. Avoid claiming all models have identical capabilities.

The supplied repository-language chart describes an implementation mix. Choose languages according to actual needs and maintainability. Support UX work across project stacks and platforms through adapters. Rust percentage is not a design quality criterion.

## Website and evidence

Deliver English, Spanish and Portuguese navigation, descriptions, examples, accessible labels, status feedback and installation instructions. Add searchable command catalog, shareable command/language URLs, favicon and social sharing artwork.

Each command needs a distinct runnable demonstration with a meaningful user action and measurable state transition. Keep controls reachable by keyboard and touch. Label illustrative fixtures. Record the brief, skill version, original input, generated result and checks for examples claimed to be skill-generated.

Create at least one end-to-end case study from briefing through evidence and delivery. Include an example for each motion and AI interface pattern over staged releases. Keep a coherent independent visual identity.

## Acceptance and sequence

1. Inventory current code and evidence, establish English command registry and compatibility aliases.
2. Complete multilingual site and real command demos, with accessible comparisons and real 3D where claimed.
3. Expand focused professional guides, exportable templates and examples.
4. Add installer, host adapters, regression prompts and automated checks.
5. Produce the English manual, case study and versioned release after verification.

Check known reference requests, command routing, broken links, installer/update behavior, internationalization and rendered accessibility on each relevant change. Publish only tested claims and disclose incomplete coverage.
