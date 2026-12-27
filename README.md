# UX Studio

Product design guidance for coding agents, with a short entry point and focused references loaded when needed.

[Interactive website](https://iwerry.github.io/ux-studio/) · [English PDF manual](docs/UX-Studio.pdf) · [Command reference](ux-studio/references/commands.md)

## Use

```text
$ux-studio init Update the booking flow and test recovery on mobile.
$ux-studio audit checkout keyboard navigation
$ux-studio polish the publishing screen
$ux-studio distill the return flow
$ux-studio clarify the upload error
```

English command names are canonical. Existing Portuguese aliases remain accepted. Instructions and the manual are in English; the agent responds in your language.

## Install in Codex

Clone into a working directory, then copy the skill directory into your skills folder.

```powershell
git clone https://github.com/iwerry/ux-studio.git
New-Item -ItemType Directory -Force ~/.codex/skills | Out-Null
Copy-Item ./ux-studio/ux-studio ~/.codex/skills -Recurse
```

On macOS or Linux:

```sh
git clone https://github.com/iwerry/ux-studio.git
mkdir -p ~/.codex/skills
cp -R ux-studio/ux-studio ~/.codex/skills/
```

If CODEX_HOME is customized, use its skills directory. Start a new conversation in the project. To update an existing installation, pull this repository and replace the installed ux-studio folder with the current folder. Host-specific installers and verified integrations beyond Codex remain on the [roadmap](ROADMAP.md).

## Commands

- `init` — Complete the website cycle.
- `shape` — Plan flows and acceptance criteria.
- `create` — Implement a usable interface.
- `redesign` — Replace a visual direction while preserving product contracts.
- `generate` — Compare structural alternatives.
- `critique` — Review usability and prioritize improvements.
- `audit` — Report reproducible technical findings.
- `anti-slop` — Review generic content and unsupported claims.
- `refine` — Improve hierarchy within the current system.
- `typeset` — Improve typography and reading.
- `layout` — Improve grouping, spacing and structure.
- `colorize` — Give color meaningful semantic roles.
- `signature` — Create a recognizable product detail.
- `distill` — Reduce unnecessary task steps.
- `clarify` — Improve labels, errors and instructions.
- `localize` — Adapt language and regional formatting.
- `adapt` — Adapt the experience to another surface.
- `polish` — Complete a focused finishing pass.
- `harden` — Handle failure, retry and recovery.
- `optimize` — Improve measured runtime performance.
- `onboard` — Guide a first useful action.
- `document` — Record the implemented design system.
- `extract` — Extract semantic tokens and components.
- `handoff` — Deliver implementable specifications and QA criteria.
- `elevation` — Clarify layers with surface and shadow.
- `animate` — Communicate changes through motion.
- `sound` — Design optional audio feedback.
- `vfx` — Add purposeful visual effects.
- `canvas-2d` — Create procedural drawings and particles.
- `canvas-3d` — Build interactive depth and shaders.
- `bolder` — Amplify the meaningful focal point.
- `quieter` — Reduce competing emphasis.
- `delight` — Add a useful moment of personality.
- `overdrive` — Build ambitious effects with tested fallbacks.
- `live` — Inspect and edit an identified rendered element.

## Demonstrations

The site supports English, Spanish and Portuguese, command search and shareable language/command links. Each example has local interaction state. The WebGL example uses real depth testing; the Canvas 2D example draws particles. Forms, downloads and recovery simulations can be exercised directly.

Examples use fictional data and were authored during the UX Studio development session. They are illustrative fixtures with local state. Independent agent benchmarks remain on the roadmap.

## Verification

See [the verification record](docs/verification.md) and [the case study](docs/case-study.md). Automated checks exercise behavior across the three languages and two viewport sizes. Automated accessibility checks complement manual review.

## License

Daniel Rodrigues · [Apache 2.0](LICENSE) · [Historical attribution](NOTICE.md)
