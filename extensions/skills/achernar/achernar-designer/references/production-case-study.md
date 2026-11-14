# Production walkthrough: a short workflow explanation

This original worked example shows how the local plan and export contract scale beyond a single title. The schedule is illustrative, not a measured result, a required story structure, or a promise that a generator understands the product. Use approved content and change the format to fit the real task.

## 1. Establish evidence and a brief

Suppose the request is to explain a revision workflow in an 18-second landscape video. Gather the approved product name, a concise script, screenshots for the real states, and any required source or brand notices. Mark sample content visibly where applicable. If no actual productivity measurement exists, explain the workflow without inventing a percentage improvement.

Record the audience, language, delivery size, fps, audio requirement, and final action. Choose one direction that fits the existing brand. Compare a still composition before spending time on detailed motion.

## 2. Plan a sequence around comprehension

An editable starting schedule might be:

| Interval | Recipe | Communication job |
|---|---|---|
| 0–2400 ms | title | State the approved promise |
| 2400–6500 ms | cards | Compare the two relevant states |
| 6500–11000 ms | diagram | Explain the revision path |
| 11000–15000 ms | spotlight | Show the actual product detail |
| 15000–18000 ms | closing | Resolve the message and show the next action |

Each interval is half-open and connects continuously to the next. These numbers are provisional: inspect the final copy at its actual viewing size and redistribute or extend the timeline. Reserve each scene's final `holdMs` inside its slot. A longer sentence needs less movement, more time, or a shorter script.

Choose recipe variants by their job. Cards can resolve into a direct comparison instead of cycling through several pages. The diagram can trace a path or reveal aligned layers. The product detail can use an inset or a fixed-frame spotlight. These are alternative compositions, not effects to stack indiscriminately.

## 3. Keep content and render state explicit

Use the `.motion.json` sidecar for the scene schedule, text, direction, and seed. Keep approved assets and a small source manifest beside the project. A source record can distinguish supplied screenshot, approved copy, illustrative sample, and measured data. This is more useful than treating all content as equally verified.

Build revised HTML from an edited plan with `motion-plan.cjs build`. When a custom composition requires renderer changes, keep them explicit in source and preserve the plan's timing meaning. Generated demonstration text is replaced before delivery.

For every frame, compute layout and motion from the requested time. Do not advance particle positions by the number of preview frames. Restore the canvas and DOM properties owned by the current scene so a backward seek cannot expose a stale mask, label, or opacity. Repeated renders at the same timestamp should agree regardless of seek order.

## 4. Prepare assets and optional sound

Keep export dependencies local. Load the exact font faces and weights, await readiness, decode images, and test actual glyph coverage. A successful network preview does not prove that an offline frame export has its assets.

Sound is optional. If narration or music is supplied, mark its actual timing and document whether cue positions were measured or chosen editorially. A manually guessed beat grid must not be labeled as analyzed evidence. Use measured events where precision matters, and let reading needs outweigh decorative beat matching. For segment export, supply audio already aligned to that segment.

Do not describe a synthesized interaction sound as proof that an operation ran. Synchronization, rights, level, and the audio ending are checked in the encoded delivery.

## 5. Separate preview quality from export quality

A heavy preview may use reduced decorative detail, but the export uses a fixed documented configuration. Measure the actual slow scene before choosing an optimization. Cache immutable geometry, simplify an expensive effect, or reduce unnecessary layers where the result allows it. Do not silently alter data, text, or composition to meet a frame-time target.

A still picture can sleep between changes in preview. The frame exporter still requests every required timestamp explicitly. Deterministic export is concerned with what each frame contains, not the speed at which it was captured.

## 6. Validate and deliver

Run structural validation, then inspect arbitrary seeks and exported frames around each transition. For the full 18-second example at 30 fps, `[0, 18000)` contains 540 samples and no additional sample at 18000 ms. Verify actual counts and times in `manifest.json`, not only the planning calculation.

Review the encoded result at normal speed and the expected viewing size. Check labels, product fidelity, reading holds, crop, compression, sound, and ending. A static or reduced-motion version should preserve the same explanation. Keep HTML, plan, assets, notices, and export settings with the delivered media.

## Preserved historical provenance

The previous version of this document recorded a review on 2026-10-16 of FrostNova's “world.execute(me);” web player at `execute.frostnova.org`, describing 16 chapters, approximately 209 seconds, and a 60 fps master. Its existing legal record is retained: code AGPL-3.0-or-later; song and lyrics © Mili. The prior record stated that no code was copied. These are historical attribution records, not a fresh verification or a dependency of this walkthrough. This document's workflow and examples are independently written; the local scripts define the executable contract.
