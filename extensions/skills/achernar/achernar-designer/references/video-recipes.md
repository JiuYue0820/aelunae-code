# Video transitions, rhythm, and accents

Use [scene-recipes.md](scene-recipes.md) for the eight content families. This reference covers editorial decisions between and within scenes. Values below are adaptable examples, not copied tuning constants or a substitute for the user's brand and content. Convert frame counts through time when changing fps.

## Choose the seam by meaning

| Seam | Useful intent | Implementation and review |
|---|---|---|
| Cut | A new point, comparison, or decisive change | Preserve a useful anchor where continuity matters; inspect both sides of the cut |
| Fade | A gentle arrival or change in emphasis | Keep essential text readable; the starter's fade is an incoming-scene treatment |
| Wipe | Direction, progression, or a reveal | Connect the wipe axis to the layout or story; preserve a static alternative |
| True crossfade | Two scenes need a period of coexistence | Requires two independent scene renders and compositing; not implied by the plan's `fade` value |
| Focus or camera handoff | A meaningful change in depth or point of view | Requires custom rendering, adequate assets, and comfort review; avoid using blur to conceal an incoherent cut |

`cut|fade|wipe` are the implemented plan values. Other rows are design options that require deliberate code changes. Give a seam one clear job. Multiple effects may be justified, but should not obscure the relationship or consume the reading budget. A flash is optional and needs a clear purpose and accessibility review; it is not a default transition.

## Rhythm patterns

### Steady explanation

Repeat a clear entrance, readable state, and handoff. Similar steps can share timing while denser content receives more time. A stable pattern helps viewers understand the sequence; variation should support a change in meaning.

### Deliberate acceleration

Shorten intervals only after viewers understand the pattern. Reduce content as intervals shorten rather than making each dense frame harder to read. Resolve the sequence with enough time to perceive the result. There is no universal frame threshold or mandatory doubling of the final hold.

### Contrast and release

A quiet composition can prepare a strong change, and a strong change can resolve into stillness. Use amplitude, density, sound, and duration in combination. Black, white, neutral, or textured intervals are all available materials; choose by the direction. Silence can be intentional.

### Music or speech alignment

Use supplied timing or measured audio events when synchronization matters. Record the source and confidence of beat, word, or onset data. A guessed grid is an editorial aid, not measured evidence. A caption may need a longer hold than a beat. Verify the encoded result and account for frame quantization; never claim more synchronization precision than the sampling supports.

## Accents to adapt

- Typographic emphasis: replace a phrase at a fixed anchor, or move a highlight across a complete sentence. Keep the words readable, and avoid joining-script damage from glyph splitting.
- Impact: a brief scale or position change can emphasize a genuine event. Overshoot, shake, sound, or a freeze are optional; choose the smallest combination that communicates the intended force.
- Texture: seeded grain or line variation can suggest material. Keep it subordinate and separate enough to disable for reduced motion, compression, or performance.
- Depth: parallax, crop, or camera movement can explain spatial relations. Its distance and duration should preserve orientation; the direction and image resolution matter more than a fixed number of layers.
- Glitch or distortion: reserve for a relevant tone or subject, keep essential labels stable, and restore an unambiguous reading state. Do not imply a real system failure in a product demonstration without context.

Every procedural accent must be deterministic in export. Derive its state from explicit time and a fixed seed, rather than accumulated preview frames or unseeded randomness.

## Data, code, product, and characters

Data entrances preserve units, scale, period, and source. Use actual endpoints and never fabricate a real metric to make an animation more dramatic. A count-up is an illustration of supplied data, not proof of change.

Code scenes use real code, clearly identified examples, or recorded results. Do not invent execution output, passing tests, or performance measurements. Product surfaces should match the approved product state; protect private information with approved redaction or labeled samples.

Character motion should fit the actual asset and intended action. A procedural 2D treatment, sprite animation, or measured 3D rig may each be appropriate. Palette, outline, proportions, and available directions depend on the art direction and source material. Do not force a universal pixel-art recipe or assume mirroring preserves asymmetric details.

## Opening, closing, and loop

An opening establishes the needed context at a time justified by the story. A closing resolves the message and holds the intended action or attribution long enough to read. First and last compositions need to connect only when the delivery is intended to loop; inspect both picture and audio across that seam.

When a hold is represented by plan `holdMs`, it is the final stable interval inside that scene, not extra timeline time. Represent a subsequent return movement as another scene when necessary.

## Historical provenance

The previous version recorded `kingselyjoe/video-shotcraft-dsh (MIT)` and an external archive named “JS Animation Playbook” containing 152 recipe cards and 202 tuning demos. This preserves that existing source and license record; it is not a new verification, a requirement to access the archive, or a claim that these independently written recommendations reproduce those materials. User intent, truthful content, and observed readability determine revisions.
