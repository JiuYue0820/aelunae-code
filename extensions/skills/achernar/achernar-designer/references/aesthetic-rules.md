# Aesthetic review criteria

Review against the user's intent, brand, content, audience, and delivery format. The criteria below are diagnostic questions and adjustable recommendations. Historical examples and personal taste do not overrule explicit user direction or observed comprehension.

## Message and fidelity

Can a viewer identify the subject and the point at the moment the story needs them? A product demonstration may need immediate recognition; a deliberate reveal can justify later recognition. Judge the chosen narrative, not a universal two-second deadline.

Use approved product material and truthful claims. Preserve meaningful control names, numbers, units, proportions, and interaction states. Protect private information through authorization, redaction, or clearly labeled samples as appropriate. Do not fabricate real metrics, customer claims, code execution, or test results. A stylized replica should not imply evidence that does not exist.

## Hierarchy and composition

Inspect the opening, a dense middle frame, and the closing as still images. Each should have a readable focal hierarchy, intentional alignment, and enough space for its content. Multiple layers are acceptable when their roles are clear. Remove a layer when it competes with the message, not merely because it is the third layer.

Use color and material consistently with the brief. Neutral palettes, bright accents, gradients, blur, texture, or glow can all be appropriate. None is mandatory, forbidden, or a substitute for a meaningful composition. Do not add an effect on a timer just to keep the frame busy.

Check the actual destination size, aspect ratio, safe areas, and common crops. A beautiful desktop frame may fail as a phone-sized preview or a compressed video.

## Motion and pacing

Does each substantial movement explain a relation, direct attention, or express the intended tone? Is the origin understandable? Does subordinate movement quiet down when viewers need to read? Does an arrival settle in a way that fits the subject? Overshoot can be playful or forceful, but a monotonic arrival may be more appropriate.

Allocate reading and comprehension time using the final content. A stable hold does not need decoration to justify its existence. Conversely, a pause that serves no purpose can be shortened. If the result is rushed, test less content, longer reading time, fewer entrances, or a different sequence. If it drags, remove dead time or strengthen a useful change. Pace can move in either direction.

Transitions should clarify continuity or a purposeful break. Fast cuts, slow moves, fixed cameras, and dynamic cameras are all available choices. Verify their effect on orientation and comfort. Avoid flashes or aggressive movement that interferes with viewing. For reduced motion, preserve the message with a static or calmer equivalent.

## Type and sound

Type must support the language and survive the final viewing size. Check missing glyphs, line breaks, contrast, caption placement, and holds with the actual copy. Bundled fonts are optional; use [typography.md](typography.md) for selection and loading.

Use audio when requested or justified by the format. Recorded, synthesized, musical, and silent approaches can all be right. Match accents to meaningful visual events. A sound effect should not imply that a simulated interface operation actually occurred. Verify rights, level, abrupt endings, and synchronization in the encoded delivery.

## Technical acceptance

For interactive work, exercise keyboard, pointer, touch, focus, rapid repeated input, and reduced motion. Optional animation support must have a usable fallback. Do not let invisible surfaces block controls.

For video, seek out of order and repeat the same timestamp. Check that deterministic rendering produces the same composition, that fonts and images are ready, and that no stale scene state survives. Review actual exported frames around cuts, a dense scene, and the last captured time. A dropped preview frame alone is not proof of a broken export.

Check errors and missing assets, frame dimensions, fps, frame count, audio, clipping, and the full encoded playback. A loop needs a seam review; a non-looping narrative does not need identical first and last frames. Use [video-pipeline.md](video-pipeline.md) for the runnable export contract.

## Responding to feedback

Translate a comment into a testable problem: “too busy” might mean competing focal actions, excessive text, noisy material, or insufficient hold. Propose a focused revision and compare against the original intent. Use the user's response and the visible outcome to choose the next step. Do not dismiss feedback because it conflicts with an old case study, and do not redesign unrelated parts of an approved system.
