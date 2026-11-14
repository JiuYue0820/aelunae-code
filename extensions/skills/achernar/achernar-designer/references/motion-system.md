# Motion system

Use motion to explain a change, establish hierarchy, or support a narrative. These are adjustable starting values, not brand-independent laws. Separate interactive feedback from video editing: a responsive button and a readable title scene solve different timing problems.

## Interactive timing

| Purpose | Useful starting range | What determines the final value |
|---|---|---|
| Immediate visual feedback | 80–180 ms | Input frequency, amplitude, perceived responsiveness |
| Small state or position change | 150–350 ms | Distance, interruption behavior, visual complexity |
| Panel or spatial context change | 250–500 ms | Amount of content and orientation needed |
| Decorative ambient motion | Task-specific | Distraction, battery cost, ability to pause |

Feedback should begin when the action is recognized. A long animation must not delay a usable control or fabricate progress. A pending operation needs a truthful pending state. Frequent interactions usually benefit from shorter, smaller movement than a first-time explanation.

Use a monotonic arrival such as `cubic-bezier(0.22, 1, 0.36, 1)` when an object should settle decisively. `cubic-bezier(0.4, 0, 0.2, 1)` can support a balanced spatial transfer. Linear timing suits clocks, progress derived from actual work, and other continuously measured values. Choose departure timing by continuity and causality. Springs and overshoot are optional expressive choices, with enough time to settle; they are not mandatory punctuation.

## Video timing

A scene includes entrance, explanation, reading, and departure where needed. Budget in milliseconds, then inspect at the actual fps. Convert only when useful: `milliseconds = frames * 1000 / fps`. Never copy a frame count between frame rates while assuming its duration is unchanged.

- Start with the content's reading or comprehension requirement, then fit movement around it.
- Make essential text fully visible before its reading interval starts.
- Reserve `holdMs` at the end of each generated scene, inside its `[startMs, endMs)` slot. Keep the focal content stable during that hold.
- Transitions consume scene time. A `fade` entrance is not a genuine crossfade between two independently rendered scenes.
- Extend the total duration, reduce content, or change sequence when a scene cannot fit; do not hide the problem with faster staggering.

A short scene can be forceful; a long scene can be unreadable. Review density, contrast, amplitude, and simultaneous events as well as speed. Static time is useful when it gives viewers a chance to think, and wasteful when it adds no purpose.

## Build a consistent vocabulary

Choose a small vocabulary of distances, curves, origins, and transition types for the project. Scale movement to the subject and viewport. An object should enter from an origin that explains where it came from. Preserve a useful anchor across a handoff so the viewer can follow the relationship.

One focal action at a time is a good starting point, not a fixed layer limit. Multiple moving layers can be appropriate when their hierarchy stays clear. Subordinate motion should support the focal action and avoid competing during reading. Use blur, texture, gradients, particles, or camera movement only when they advance the direction and survive delivery compression.

## Deterministic video rendering

The export picture must be determined by fixed content, assets, seed, and explicit time. The same `render(ms)` call must produce the same frame after a forward seek, backward seek, or repeated call.

- Do not derive picture state from wall-clock time, unseeded randomness, elapsed preview frames, or a mutable particle history.
- A preview may use `performance.now()` to choose the next explicit timeline time; that clock does not belong inside picture calculations.
- Use indexed, seeded samples or analytic trajectories for procedural elements. Evaluate from absolute or scene-local time.
- Reset canvas state and all visible properties that can survive from the previous render. A scene change must not inherit stale opacity, transforms, clips, or text.
- Resolve fonts and images before capture. Explicitly load required font faces and weights, await `document.fonts.ready`, and decode images. Freeze network-dependent data into local assets or approved content first.

The starter exposes `window.designerAnimation` with `render(ms)` and `duration` in milliseconds. See [video-pipeline.md](video-pipeline.md) for the executable workflow and capture interval.

## Reduced motion and interruption

For interactive content, honor reduced-motion preferences with less spatial travel, less repetition, or a static equivalent. Preserve information, controls, state, and focus. Removing decorative movement entirely is valid. Let users stop or pause substantial autoplaying content where appropriate.

For a video, decide whether the deliverable needs an alternative static sequence or a separate reduced-motion cut; a browser preference cannot change an already encoded file. For browser preview, defaulting to a paused state under reduced motion avoids surprising autoplay.

New input should cancel, reverse, or retarget an interaction animation coherently. Do not queue every hover or selection change. Define which state owns focus and hit testing during entry and exit.

## Performance and review

For UI transitions, transform and opacity are useful first choices. Layout, canvas, SVG, and 3D work are appropriate when the result requires them and the cost is measured. Rendering can sleep while the picture is unchanged. Restart it on input, timeline movement, resize, or another relevant state change.

Measure preview performance separately from export correctness. Preview may reduce decorative detail if necessary; export should use a fixed, documented quality level. Do not silently change composition, labels, frame count, or data. Review a still, a normal-speed preview, arbitrary seeks, and representative exported frames before delivery.
