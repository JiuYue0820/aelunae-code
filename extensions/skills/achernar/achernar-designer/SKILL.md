---
name: achernar-designer
description: Design and implement purposeful interface motion, animated explainers, product films, and kinetic typography. Includes 24 configurable art directions, eight deterministic scene recipes, an editable motion plan, offline HTML preview, and frame export with optional video encoding. Use for animation direction, JavaScript motion graphics, UI transitions, or animation review.
---

# Achernar Motion Design

Turn the user's message into a readable sequence with an intentional visual language. Build on the project's brand, layout, content, and runtime. The supplied directions are starting points for palette, typography, energy, and composition; adapt them to the brief. They are not separate physics or 3D engines.

## Choose the path

- **Interface motion:** read `references/motion-system.md` and the relevant section of `references/web-patterns.md`. Implement state feedback, hierarchy, and transitions in the existing stack. A small interaction does not need a film storyboard or a video dependency.
- **Motion graphics or film:** read `references/motion-direction.md`, then the selected families in `references/scene-recipes.md`. Use the plan/template workflow below when a self-contained Canvas animation fits. Use the project's renderer when it already has one.
- **Review or repair:** read `references/aesthetic-rules.md`, reproduce the problem, and change the cause. Check reading time, clipping, timeline boundaries, interruption, reduced motion, and output dimensions before adding decoration.

## Direct before animating

1. Extract the audience, one-sentence message, exact deliverable, aspect ratio, duration, source assets, and constraints from the request and project. Ask only for a missing decision that materially changes the result. Otherwise state a reasonable assumption and proceed.
2. Choose one primary art direction and one supporting contrast. Inspect `assets/motion-presets.json`, or run `node scripts/motion-plan.cjs list --query editorial`. Explain the choice in terms of the message and audience. Do not mix unrelated effects simply to demonstrate range.
3. Write a short scene table: time range, viewer takeaway, verified content, recipe, transition, and reading hold. Let the message determine pacing. A static comparison can be more effective than continuous movement.
4. Build the core narrative, review at delivery size, and refine typography and timing. Keep user names, product facts, code, and measured results accurate. Mark any sample content as a demonstration and replace it before a production delivery.

The eight runnable recipe families are `title`, `kinetic-type`, `cards`, `metrics`, `code`, `diagram`, `spotlight`, and `closing`. The recipe reference gives variants and adaptation guidance; a preset does not generate a finished product story.

## Create an editable animation

When running inside Achernar, resources are retrieved with the actual Skills tool:

```js
skills({action: "read", id: "skills/achernar/achernar-designer", resource: "assets/motion-presets.json"})
```

Use `files({action:"write",path:"new-film.html",template:"video-starter"})` when that template option exists. Otherwise read `assets/templates/video-starter.html` and write its content to a new local HTML file. A packaged resource is readable content; do not assume the app's internal directory is a runnable project path.

For the planner/exporter, copy only these resources into a project folder, preserving their relative paths:

```text
scripts/motion-plan.cjs
scripts/render-video.cjs
assets/motion-presets.json
assets/templates/video-starter.html
```

Node.js runs the planner without extra packages:

```sh
node scripts/motion-plan.cjs list --query calm
node scripts/motion-plan.cjs create --title "A clearer workflow" --subtitle "Your verified message" --preset precision-grid --duration 12 --fps 30 --size landscape --seed 42 --out first-cut.html
node scripts/motion-plan.cjs validate first-cut.motion.json
node scripts/motion-plan.cjs build --plan edited.motion.json --out revised.html
```

`create` writes an editable starter and its `.motion.json` sidecar. Replace the sample scene content, choose recipes, and adjust timing in that plan; `build` embeds the edited plan in a new HTML file and writes a new sidecar. Both commands refuse to replace existing files. Sizes include `landscape`, `portrait`, `square`, and even `WIDTHxHEIGHT` dimensions. The actual schema, limits, and workflow are in `references/video-pipeline.md`.

Scenes cover the timeline in order. `holdMs` is the still period at the end of a scene, **inside** its time budget. Transitions are `cut`, `fade`, or `wipe`. A seed plus an absolute timestamp must reproduce the same frame even after scrubbing backward.

## Preview and export

The HTML runs offline without a framework or remote fonts. Use its playback, seek, and loop controls to assess composition. Honor reduced motion in interactive previews; an explicitly requested video export renders its defined timeline. Keep user font choices and provide usable fallback stacks. See `references/typography.md` for font loading and multilingual fit.

Read `references/video-pipeline.md` before exporting. The exporter requires a locally available Chrome/Edge-compatible browser and project-resolvable `playwright-core`; MP4 encoding additionally requires `ffmpeg`. Install dependencies only within the user's authorized project scope.

```sh
node scripts/render-video.cjs --input revised.html --out frames-review --fps 30 --from 0 --to 12000 --width 1920 --height 1080 --video review.mp4
```

Use fresh output paths. The frame interval is half-open `[from,to)`, so 12 seconds at 30 fps produces 360 frames. Inspect the manifest and actual image dimensions; do not infer success from the preview or command invocation. Add `--audio local.wav` only with user-provided or appropriately licensed audio. Beat analysis is an optional project workflow described in the references, not an automatic feature of the planner.

## Delivery checks

- Check the opening, each seam, densest frame, reading holds, and final state at the intended size. Inspect portrait and square layouts when those are deliverables.
- Scrub out of order and return to the same timestamp; compare the resulting frame. Verify that export is independent of the playback clock.
- Check long text, multilingual glyphs, font readiness, contrast, safe areas, and clipping. State any remaining limitation with the actual affected output.
- For UI, check interruption, repeated input, keyboard access, small screens, and reduced motion. Keep animations from blocking essential actions.
- For exports, verify expected frame count, dimensions, duration, missing frames, and any encoded audio. Distinguish tested behavior from assumptions.
- Deliver the runnable artifact, editable plan/source, relevant verification results, and concise edit instructions. Do not claim a rendered video, measured performance, or successful encoding without producing and inspecting it.

## Read on demand

| Resource | Read when |
|---|---|
| `references/motion-direction.md` | Choosing an art direction, composition, or scene structure |
| `references/scene-recipes.md` | Selecting and adapting one of the eight runnable families |
| `references/motion-system.md` | Defining UI timing, easing, orchestration, or interruption |
| `references/web-patterns.md` | Implementing interface animation with compatible fallbacks |
| `references/video-pipeline.md` | Editing plans, using the runtime contract, or exporting frames/video |
| `references/video-recipes.md` | Extending transitions, rhythm, or effects beyond the starter |
| `references/typography.md` | Setting type, loading fonts, or handling multiple scripts |
| `references/aesthetic-rules.md` | Reviewing readability, visual hierarchy, and motion quality |
| `references/production-case-study.md` | Scaling a project to audio timing and longer sequences |
| `references/design-sources.md` | Checking existing design references and font licenses |

Load the relevant references, not the whole library.