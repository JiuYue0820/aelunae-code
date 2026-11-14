# Video pipeline: plan, render, and export

This skill contains its own starter, catalog, planner, and frame exporter. No sibling project, source checkout, or packaged application archive is required. Browser preview and PNG/video export are separate operations; a browser automation tool is not automatically a video exporter.

## 1. Prepare a local project

Planning requires Node.js. Frame export additionally requires `playwright-core` available in the current project or the copied script's project, plus installed Chrome or Edge (or an explicitly supplied browser executable). MP4 encoding additionally requires FFmpeg on `PATH`. The scripts do not install dependencies or browsers automatically. Where appropriate, install the project dependency explicitly:

```sh
npm install --save-dev playwright-core
```

Read skill resources with the actual tool interface, for example:

```js
skills({action: 'read', id: 'skills/achernar/achernar-designer', resource: 'scripts/motion-plan.cjs'})
```

Copy the returned script contents and the required asset resources into the output project, preserving this layout:

```text
project/
  scripts/motion-plan.cjs
  scripts/render-video.cjs
  assets/motion-presets.json
  assets/templates/video-starter.html
```

Retrieve each resource through `skills` with `action: 'read'` and the matching resource path; write its returned content with `files` using `action: 'write'`, `path`, and `content`. Keep any additional fonts or images at the relative paths used by the HTML and retain their notices. The planner resolves its catalog and template relative to its own `scripts/` directory.

Desktop also supports copying the bare starter with `files({action: 'write', path: 'new.html', template: 'video-starter'})`, targeting a new HTML file. The current CLI file schema uses `content` instead of that template option: read `assets/templates/video-starter.html` through `skills` and write the returned HTML content. A bare starter can be edited directly; a plan-based workflow uses the planner below.

## 2. Choose a direction and create a starter

Run these commands from the prepared project:

```sh
node scripts/motion-plan.cjs list
node scripts/motion-plan.cjs list --query editorial
node scripts/motion-plan.cjs create --preset editorial-contrast --title "A clearer workflow" --duration 12 --fps 30 --size 1920x1080 --seed 42 --out new.html
node scripts/motion-plan.cjs validate new.motion.json
```

`list` returns JSON catalog information. `create` writes `new.html` and its sibling `new.motion.json`; it refuses to replace either existing file. Flags and values are separate arguments. `--duration` is in seconds; plan timestamps are in milliseconds. Size accepts `landscape`, `portrait`, `square`, or `WIDTHxHEIGHT`. The generated scene sequence is an editable demonstration, not an AI-written narrative or a required four-scene structure. Replace demonstration text and adapt the direction to the user's content and brand.

## 3. Edit the plan, validate, and rebuild

The version 1 structure is:

```js
{
  version: 1,
  title: 'A clearer workflow',
  canvas: {width: 1920, height: 1080, fps: 30, durationMs: 12000},
  seed: 42,
  direction: {
    preset: 'editorial-contrast',
    background: '#f3f0e8', foreground: '#191a1b',
    accent: '#c4472d', muted: '#8a857b',
    fontFamily: 'Georgia, serif', energy: 'balanced', density: 'low'
  },
  scenes: [
    {id: 'message', startMs: 0, endMs: 12000, recipe: 'title',
     title: 'A clearer workflow', body: '', transition: 'fade', holdMs: 2500}
  ]
}
```

Save valid JSON rather than the JavaScript formatting above. Use your own approved content and measured reading needs. Constraints enforced by the validator:

- Width and height are even integers from 128 to 4096; fps is from 1 to 120; duration is 1000 to 600000 ms; seed is an unsigned 32-bit integer.
- Direction colors are six-digit hex strings; energy is `calm|balanced|bold`; density is `low|medium|high`.
- There are 1–32 scenes with unique lowercase IDs. Scenes continuously cover `[0, durationMs)` in order with no gaps or overlaps.
- Recipes are `title|kinetic-type|cards|metrics|code|diagram|spotlight|closing`. Transitions are `cut|fade|wipe`. A fade entrance does not imply a true two-scene crossfade.
- `holdMs` is nonnegative and fits inside its scene. It reserves the scene's final stable interval, rather than extending the timeline.

After editing a plan, validate and build a new delivery:

```sh
node scripts/motion-plan.cjs validate edited.motion.json
node scripts/motion-plan.cjs build --plan edited.motion.json --out revised.html
```

`build` creates `revised.html` and `revised.motion.json`, refusing existing targets. Editing the sidecar alone does not update previously generated HTML. Visual changes beyond the starter's renderer require adapting its code. Keep plan and renderer consistent; read [motion-direction.md](motion-direction.md) and [scene-recipes.md](scene-recipes.md) for the editorial work.

## 4. Preview and deterministic render contract

The HTML exposes `window.designerAnimation`:

- `render(ms)`: render the requested explicit time; it may return a promise.
- `duration`: total duration in milliseconds.
- `width`, `height`, `fps`: output metadata used by the exporter.
- Optional `ready`: a promise for custom fonts, image assets, or other initialization.
- Optional `setPlaying(boolean)` and `setGrain(boolean)`: preview and decorative-grain controls.

Use the starter's seek control to inspect a specific time, or call `designerAnimation.render(4200)` after pausing playback. Export mode uses `?export`, hides preview controls, and must not autoplay. A preview clock may advance time; picture generation must depend only on fixed content, assets, seed, and the requested timestamp. Seek backward, forward, and repeatedly to the same time to catch accumulated state.

Make required fonts explicit and load them before capture; await `document.fonts.ready`, the optional `ready` promise, and decoded images. The exporter blocks remote network resources and fails on page errors or console errors. Localize assets and fixed data before rendering.

## 5. Render frames and optionally encode

```sh
node scripts/render-video.cjs --input revised.html --out frames-v1 --fps 30 --from 0 --to 12000
```

The output frame directory must not exist. It contains `frame-000000.png` onward and `manifest.json`. If fps or the end time is omitted, the exporter uses the animation metadata. Optional flags:

- `--browser-path PATH`: use a specific local browser executable.
- `--width N --height N`: scale output while preserving the animation's aspect ratio; change the plan for a different composition.
- `--no-grain`: request removal of the separate decorative grain layer when supported.
- `--video new.mp4`: encode with FFmpeg into a new MP4; its parent directory must already exist.
- `--audio local.wav`: attach a local audio file; requires `--video`. Supply a track already aligned to the chosen segment; the supplied track starts at its beginning.

For example, using new output paths:

```sh
node scripts/render-video.cjs --input revised.html --out frames-v2 --fps 30 --video final.mp4 --audio soundtrack.wav
```

Capture uses the half-open interval `[from, to)`: frame `n` samples `from + n * 1000 / fps`, strictly before `to`. There is no extra terminal frame. The count is `ceil((to - from) * fps / 1000)`, so a non-frame-aligned range encodes up to one frame interval beyond its nominal length. The manifest records sample timestamps, expected and actual counts, range, encoded duration, and status. Failed captures retain a failed manifest when the output was created; choose a new directory after correcting the error.

## 6. Delivery checks

Inspect exported frames around scene boundaries, dense text, the first sample, and the last sample. Check the manifest count, dimensions, fps, and success status. Watch the actual encoded file for clipping, compression, synchronization, and audio ending. Compare repeated timestamp renders when determinism matters. Validate reading speed with final text at destination size; structural validation is not a readability guarantee. Looping deliveries need a seam review; other narratives need an intentional ending. Keep the plan, source HTML, local assets, notices, and export settings with the delivery.
