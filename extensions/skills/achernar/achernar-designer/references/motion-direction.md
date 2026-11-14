# Motion direction: from request to executable brief

Use this reference before choosing effects or generating a scene plan. The user's content, brand, audience, and delivery constraints take precedence over a preset. A direction is a coherent set of choices that makes the message easier to perceive; it is not a bag of decorative effects.

## 1. Extract the constraints

Record what is known; infer ordinary defaults and label consequential assumptions. Ask only when the missing answer would materially change the result.

| Axis | Decision to make | Evidence to use |
|---|---|---|
| Intent | What should viewers understand, feel, or do? | The request, approved script, desired action |
| Audience | What knowledge, language, and viewing conditions can be assumed? | Actual audience and accessibility needs |
| Readability | Which words or values must be read accurately? | Final text length, glyph coverage, mobile crop |
| Format | Is this an interactive page, loop, presentation, or encoded video? | Aspect ratio, dimensions, fps, duration, playback context |
| Energy | How assertive should movement feel? | Brand voice and subject; calm, balanced, or bold are starting labels |
| Material | Should surfaces suggest paper, glass, ink, light, or a flat system? | Brand assets and available implementation budget |
| Type | Which font roles and language coverage are required? | Brand fonts, licensing, real text, numeral alignment |
| Space | What anchors the composition and where does attention move? | Safe areas, alignment, camera distance, product fidelity |
| Time | What needs anticipation, explanation, a readable hold, or repetition? | Speech, text, events, music, interaction latency |

Do not derive energy from industry stereotypes alone. A sports subject may need a quiet analytical treatment; a scientific explainer may benefit from a decisive opening. Recognizable branded material generally matters more than a fashionable surface treatment.

## 2. Write a short, testable brief

Use this shape, with real project content:

- Message and action: one sentence each.
- Deliverable: dimensions, duration, fps, language, destination, loop behavior, audio requirement.
- Fixed content: approved claims, screenshots, data units, brand assets, and source records.
- Direction: one base grammar and at most a few purposeful accents; name the intended feeling and its visible cause.
- Reading budget: text by scene, necessary hold, smallest delivered size, caption and crop limits.
- Constraints: reduced-motion version, local asset availability, export environment, and rights.
- Acceptance: observable conditions, such as all labels remaining legible in a phone-sized preview and the call to action holding long enough to read.

Avoid vague instructions such as “make it premium.” Translate them into choices: a restrained palette, wider negative space, fewer concurrent subjects, precise alignment, and low-amplitude movement might support that intent. The same adjective can imply a different system for a different brand.

## 3. Choose a compatible motion grammar

Start with a dominant organization: typographic hierarchy, measured diagrams, modular cards, product framing, or an expressive poster. Choose accent motion that reinforces it. For example, a restrained grid with one line-draw accent is coherent; adding a spring, orbiting particles, liquid masks, and handheld camera motion needs a narrative reason.

The catalog returned by `node scripts/motion-plan.cjs list` offers original, editable directions. `list --query text` filters that catalog and returns JSON metadata. Inspect the result rather than inventing preset identifiers. Catalog names describe starting choices, not guarantees of actual 3D, fluid dynamics, or physical simulation. Adapt colors, type, density, scene order, and content to the task.

A direction should survive with decoration disabled. Check the composition as a still frame before adding movement. If the hierarchy depends on constant motion to be intelligible, simplify the content or strengthen placement and contrast.

## 4. Turn the brief into a motion blueprint

For each scene, specify:

1. Its communication job and exact content.
2. Its interval `[startMs, endMs)`, chosen recipe, and focal anchor.
3. Entrance: subject, distance, duration, and easing curve.
4. Main movement and the subordinate movement that supports it.
5. Reading interval and the final `holdMs`, contained inside the scene's duration.
6. Transition ownership and continuity into the next scene.
7. Static or lower-motion behavior that preserves the message.

See [scene-recipes.md](scene-recipes.md) for eight families and variant choices. They are design instructions; adapting a variant may require editing the generated starter's rendering code. Neither the catalog nor a generator replaces editorial judgment. Scenes need not follow a fixed four-part structure.

## 5. Revise by the observed problem

When asked to redesign, present materially different alternatives only when useful: one might change temporal hierarchy while another changes spatial composition. Explain the tradeoff with the actual content. Do not treat these alternatives as fixed answers or replace a supplied brand system.

If a result feels rushed, test less text, a longer hold, fewer staggered entrances, or a different sequence. If it feels inert, shorten dead time, strengthen a meaningful state change, or redistribute emphasis. “Always slower” and “always add overshoot” are not review criteria. User feedback and observable comprehension determine the next revision.
