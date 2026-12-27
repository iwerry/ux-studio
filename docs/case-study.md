# UX Studio website renewal

## Brief

Make each command demonstrable through a distinct local interaction. Migrate canonical commands and skill instructions to English and offer the website in English, Spanish and Portuguese.

## Baseline

The previous catalog reused a generic card. Its invisible comparison slider covered the content and captured pointer input. The 3D example projected a decorative shape through Canvas 2D. English and Spanish navigation were absent.

## Design decisions

Use two independently operable surfaces and place the comparison control below them. On narrow screens, stack the surfaces with explicit labels. Use search, a command selector and shareable query parameters. Keep command identifiers stable across languages.

Create fixtures suited to each command. The booking flow selects and confirms a time; the form reports invalid input and restores focus; the payment fixture models an uncertain response; tokens export as JSON. Creative coding fixtures include a configurable particle field and a WebGL cube with depth testing.

## Implementation evidence

The examples are original fixtures authored in the development session using UX Studio guidance. They run in the browser with fictional data. They do not call real booking or payment services. The visual examples illustrate a focused change; independent agent benchmark runs remain pending.

- Source and localized copy live in [studio.js](studio.js).
- Layout and motion rules live in [studio.css](studio.css).
- GPU resources, shaders and depth rendering live in [webgl.js](webgl.js).
- The canonical registry lives in [commands.json](../ux-studio/commands.json).

## Lessons incorporated into the skill

The demonstrations guide now requires a unique task, action and observable result, reachable controls, honest provenance and checks appropriate to the claim. Localization covers accessible labels and feedback as well as navigation. The 3D guide distinguishes projection from actual depth rendering.

## Result and limits

The verification record describes the executed checks. The broader roadmap still includes research deliverable templates, verified host adapters, installation automation and additional motion and AI interface patterns.
