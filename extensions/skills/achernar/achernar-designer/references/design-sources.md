# Source and resource index

The earlier index was compiled in October 2026. Its old “verified” labels describe that historical record, not verification in this revision. Design guidance and browser compatibility can change; consult the relevant official source when an exact current API, requirement, or support claim matters. External examples are optional learning material. They do not override the user's brand, content, or feedback.

## Local resources: the executable workflow

| Resource | Use |
|---|---|
| `references/motion-direction.md` | Turn intent, audience, brand, and constraints into a motion brief |
| `references/scene-recipes.md` | Eight content families, each with two original variants |
| `references/motion-system.md` | Distinguish interactive timing from video timing and deterministic rendering |
| `references/video-recipes.md` | Choose transitions, rhythm, and accents by meaning |
| `references/video-pipeline.md` | Prepare resources, generate and edit plans, export frames and optional MP4 |
| `references/web-patterns.md` | Interaction semantics, interruption, progressive enhancement, reduced motion |
| `references/typography.md` | Language coverage, readability, font loading, bundled font notices |
| `references/aesthetic-rules.md` | Intent-first visual and technical review |
| `references/production-case-study.md` | Original worked production walkthrough and retained historical provenance |
| `assets/templates/video-starter.html` | Local HTML starter exposing the deterministic render contract |
| `assets/motion-presets.json` | Original editable directions and scene-family mappings |
| `scripts/motion-plan.cjs` | `list`, `create`, `validate`, and `build` plan operations |
| `scripts/render-video.cjs` | Local browser frame capture, manifest, optional FFmpeg encoding |
| `assets/fonts/LICENSE.md` | Existing bundled font copyright and license notices |

The scripts and assets can be retrieved through the skill resource interface and copied into a project with their relative layout. No application source checkout, packaged archive, sibling repository, or external recipe archive is required.

## Design systems, easing, and accessibility

These entries preserve sources in the earlier index. Their recommendations are context, not universal duration or style laws.

| Source | Useful context |
|---|---|
| Material 3 Motion — `m3.material.io/styles/motion` | Motion purposes, easing, duration systems |
| IBM Carbon Motion — `carbondesignsystem.com/guidelines/motion` | Productive and expressive motion choices |
| Ant Design Motion — `ant.design/docs/spec/motion` | Natural, performant, concise movement |
| Apple HIG Motion — `developer.apple.com/design/human-interface-guidelines/motion` | Platform context and purposeful continuity |
| `easings.net` | Easing shapes and comparisons |
| MDN `prefers-reduced-motion`; WCAG 2.3.3 Animation from Interactions | Preference handling and interaction-motion accessibility |
| NN/g Response Times — `nngroup.com/articles/response-times-3-important-limits` | Perceived system responsiveness; distinguish from a video's reading time |

## Web, color, and type

| Source retained from the earlier index | Useful context |
|---|---|
| Codrops — `tympanus.net/codrops`; recorded scroll-driven introduction, Elastic Grid Scroll (2025-06), and build retrospectives | Implementation ideas to assess and adapt |
| web.dev scroll-driven animations, View Transitions, entry and exit animation articles | Platform guidance; check current support rather than assuming a historical Baseline label |
| MDN View Transitions API, `:focus-visible`, `mix-blend-mode` | API behavior and accessible fallbacks |
| Utopia — `utopia.fyi/type/calculator` | Responsive type scales |
| Butterick, Practical Typography — `practicaltypography.com` | Reading and typographic craft |
| Evil Martians, OKLCH in CSS — `evilmartians.com/chronicles/oklch-in-css-why-rgb-hsl-should-give-up` | Color-system reasoning |
| Material dark theme; NN/g dark mode | Theme context and tradeoffs |
| Emil Kowalski, Good vs Great Animations and 7 Practical Animation Tips — `emilkowal.ski/ui` | Interaction timing and origins |
| Alex Murrell, The Age of Average (2023) — `alexmurrell.co.uk` | Discussion of visual convergence |
| Sparkbox, Design Systems: The Antidote to AI Sameness (recorded as 2026) — `sparkbox.com` | Earlier index's design-system reading record; not independently reverified here |

## Video and historical provenance

- Remotion documentation — `remotion.dev/docs`: a retained reference for explicit frame/time rendering and seeded randomness. Remotion is not a prerequisite of the local workflow.
- Achernar-Code `docs/cli-animation/`: a historical in-project example recorded by the earlier index. The current skill is self-contained and does not require this path or that repository.
- FrostNova, “world.execute(me);” web player — `execute.frostnova.org`: existing attribution retained, code AGPL-3.0-or-later; song/lyrics © Mili. The earlier record states a source review on 2026-10-16. See the preserved historical note in `production-case-study.md`; no new verification is claimed.
- `kingselyjoe/video-shotcraft-dsh (MIT)`: existing license and source record retained. The earlier index described 152 recipe cards and 202 tuning demos. The current recommendations are independently written and do not require those originals.
- Codrops handwritten demos (SmoothScroll, RevealSlideshow, HoverGrid), `juliendargelos/easings`, and GSAP easing documentation: retained implementation-reference records.
- `slop.ee` liquid ink-drop engine (`drips.js`, recorded as 131 KB) and public Claude-family works: retained historical references, not proof that the starter implements fluid dynamics or procedural 3D.
- `larsdittinger/character-lab` and `MozeeB/pixel-asset-gen`: retained character-workflow references; choose a method based on the actual asset and rigging requirement.

The earlier index identified a project-external archive called “JS Animation Playbook” as containing original cards, demos, and character material. It is optional historical material, not an executable dependency or mandatory first step. Preserve applicable source licenses and copyright notices when using any external asset or implementation. The existence of an attribution does not authorize copying protected prompts, artwork, or code into a new deliverable.
