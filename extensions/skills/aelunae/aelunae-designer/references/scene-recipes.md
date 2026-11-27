# Scene recipes

Eight original families for planning and adapting an animation. Each family has two distinct composition strategies. These are editable design recipes, not a claim that every variant is implemented by the starter generator. Choose by message, then adapt the code and timing.

Intervals below are percentages of a scene's usable duration and are illustrative. Reallocate them for real reading needs. `holdMs` reserves the scene's final stable interval inside `[startMs, endMs)`; it does not append time. Keep the focal content stable during that hold. Entrances and transitions consume the remaining budget.

Curves: a restrained arrival can use `cubic-bezier(0.22, 1, 0.36, 1)`; an even transfer can use `cubic-bezier(0.4, 0, 0.2, 1)`; a deliberate departure can use `cubic-bezier(0.4, 0, 1, 1)`. Linear interpolation suits a continuously measured quantity. A spring or overshoot is optional when its tone and settling time fit. The generated plan uses `cut`, `fade`, or `wipe`; richer transitions require an explicit implementation. A one-scene fade is not a two-scene crossfade.

## title

Use for the principal promise, a chapter marker, or a concise framing statement. The title should carry meaning without its entrance effect.

### Variant A: editorial rule reveal

- Composition: fixed title block aligned to a thin rule and a small contextual label.
- Timing and curve: reveal the rule during roughly the first 10%; lift or unmask the title over the next 15% with the restrained arrival curve.
- Movement: the title is primary; the rule's extension is subordinate and stops before reading begins. Keep letter spacing stable once the words appear.
- Readable hold: allocate the middle and final hold to the complete phrase, verified at the destination size.
- Transition: cut to a matched alignment or fade the title before the next scene. Reduced motion: show the complete aligned composition immediately.

### Variant B: spatial word assembly

- Composition: two or three phrase groups start in distinct grid positions and converge into one intentional lockup.
- Timing and curve: assembly uses about the first third, with a short offset between groups and the even transfer curve. Avoid a long letter-by-letter delay.
- Movement: phrase blocks travel as units; a subtle background scale change can support depth without moving the reading plane.
- Readable hold: the finished lockup holds through the remaining interval and final `holdMs`.
- Transition: use a wipe aligned with the assembly axis or a cut on the completed layout. Reduced motion: retain the final lockup and remove travel.

## kinetic-type

Use when wording, contrast, or cadence is the subject. Keep captions and essential secondary text independent of rapid emphasis.

### Variant A: phrase replacement

- Composition: successive short phrases occupy the same reading anchor; replacement creates rhythm without a roaming eye path.
- Timing and curve: use discrete word-group beats; a brief masked arrival can use the restrained curve. Budget a real reading interval for each phrase, then hold the final one.
- Movement: phrase replacement is primary; one punctuation or accent-rule change is subordinate. Avoid overlapping two essential phrases during a fade.
- Readable hold: no phrase disappears before it can be understood; shorten the script when the slot is insufficient.
- Transition: cut or fade after the final hold. Reduced motion: display the phrases as a static, ordered block or use user-controlled steps.

### Variant B: traveling emphasis

- Composition: the complete sentence remains on a fixed baseline while color, weight, or an underline moves through semantic groups.
- Timing and curve: a measured emphasis pass occupies the middle of the scene; use the even transfer curve between groups, followed by a stable final hold.
- Movement: emphasis is primary; a small annotation may appear only after its target is established. Do not shift line breaks while highlighting.
- Readable hold: the whole sentence stays visible throughout, with enough time after the emphasis pass to reread it.
- Transition: cut on the final emphasis or use a restrained fade. Reduced motion: keep the full sentence with a static emphasis on the key phrase.

## cards

Use for related ideas, alternatives, steps, or product surfaces. Cards should express a meaningful relationship, not just fill space.

### Variant A: stack to comparison

- Composition: an initial stack resolves into two or three aligned comparison columns.
- Timing and curve: separation occupies roughly the first quarter with the restrained arrival curve. A small stagger can clarify order, but all comparison headings arrive early.
- Movement: card separation is primary; subordinate labels fade in after the grid settles.
- Readable hold: keep the comparison stationary for the majority of the scene; verify the densest card, not only the shortest.
- Transition: cut to one selected card or fade the group. Reduced motion: render the final comparison grid immediately.

### Variant B: horizontal handoff

- Composition: one card is central while a side preview establishes a sequence; each handoff preserves the same heading anchor.
- Timing and curve: travel uses the even transfer curve over a short part of each step; most of every step is a stationary read.
- Movement: the active card's handoff is primary; a progress mark changes discretely as subordinate feedback.
- Readable hold: each active card receives its own reading interval; reserve final `holdMs` for the last card.
- Transition: wipe along the handoff direction or cut after the last read. Reduced motion: use a static numbered sequence or deliberate page changes.

## metrics

Use only for supplied, sourced, or clearly labeled illustrative values. Preserve units, period, denominator, and comparison basis. Animation never supplies evidence.

### Variant A: anchored value change

- Composition: a value and unit occupy a stable anchor; context and source remain readable nearby.
- Timing and curve: establish context first, then interpolate between actual endpoints with linear or even transfer timing, then hold the exact final value.
- Movement: the numeric change is primary; a small delta label is subordinate. Avoid invented starting values and excessive decimal flicker.
- Readable hold: the final value, unit, period, and source remain stable together.
- Transition: cut or fade once the final value is readable. Reduced motion: show the final value and explicit before/after labels.

### Variant B: scale comparison

- Composition: directly compare bars, areas, or aligned markers on a labeled, honest scale.
- Timing and curve: reveal the axes and labels before the marks; grow marks over the first third with a monotonic curve.
- Movement: the relative marks are primary; an annotation arrives after the relationship is visible. Preserve the same scale across the comparison.
- Readable hold: the complete chart holds through the final interval. Inspect labels at actual export size.
- Transition: cut on a labeled endpoint or fade the whole chart. Reduced motion: show the fully drawn chart with the same scale and annotation.

## code

Use for a real technical explanation, approved example, or recorded product workflow. Do not imply execution, passing tests, or a performance result without actual evidence.

### Variant A: line focus trace

- Composition: a stable code block remains visible while a focus band follows a small number of relevant lines.
- Timing and curve: establish the block first; move the focus with the even transfer curve between intentional stops. Reading time belongs to each stop.
- Movement: the focus band is primary; one concise explanation appears beside the active line. Avoid gratuitous simulated typing.
- Readable hold: keep the final relevant region unobscured for the final hold.
- Transition: cut to its demonstrated output only when that output is truthful, otherwise fade to the next explanation. Reduced motion: static code with numbered annotations.

### Variant B: before and after diff

- Composition: align two short versions or a compact diff so the meaningful change can be compared directly.
- Timing and curve: establish the baseline, reveal the changed region with a short restrained arrival, then stop.
- Movement: the changed block is primary; an explanatory connector is subordinate. Use explicit text labels as well as color.
- Readable hold: both states remain visible together; trim unrelated lines instead of shrinking them beyond legibility.
- Transition: cut or fade after comparison. Reduced motion: show the complete labeled diff from the start.

## diagram

Use to explain a process, dependency, architecture, or relationship. Connector direction must match the underlying meaning.

### Variant A: progressive path

- Composition: nodes follow a clear reading path; connections reveal cause or order.
- Timing and curve: establish each node before drawing its outgoing path; use linear path progression and restrained node arrivals.
- Movement: path construction is primary; an active-node accent is subordinate. Do not animate unrelated branches simultaneously without a reason.
- Readable hold: hold the completed structure so viewers can reconstruct the route.
- Transition: cut to a named node's detail or fade the whole diagram. Reduced motion: show the complete diagram with static step numbers.

### Variant B: aligned layers

- Composition: layers or bands reveal the same system at different levels, preserving shared vertical or horizontal alignment.
- Timing and curve: separate layers over the opening quarter with the even transfer curve; add one relationship label once they settle.
- Movement: layer separation is primary; connector emphasis is subordinate. Keep labels on a stable reading plane.
- Readable hold: the complete layered relationship occupies the majority of the scene.
- Transition: wipe parallel to the layers or cut to a selected band. Reduced motion: use the final exploded or stacked diagram without animated separation.

## spotlight

Use to direct attention to a real product detail, object, image, or specific region of evidence. Preserve meaningful context and image fidelity.

### Variant A: framed crop

- Composition: a bounded inset enlarges one meaningful region while the full view remains as orientation.
- Timing and curve: establish the full view, reveal the inset with the restrained arrival curve, then keep it stable.
- Movement: inset framing is primary; a connector or caption is subordinate. Enlarge a region without inventing unseen detail.
- Readable hold: hold the detailed region and its explanation together.
- Transition: cut to a matched region or fade the inset before leaving. Reduced motion: show the full view and inset side by side from the start.

### Variant B: subdued surroundings

- Composition: the original view remains fixed while a mask or contrast change isolates a focal area.
- Timing and curve: establish context first, then introduce the spotlight during a short opening interval with an even transfer.
- Movement: contrast isolation is primary; a stationary label provides subordinate explanation. Avoid dramatic brightness pulses.
- Readable hold: keep the selected area at full fidelity through the final hold. Essential surrounding controls and labels must remain discoverable.
- Transition: release the mask before a cut or use a quiet fade. Reduced motion: use a static border and caption instead of moving masks or dimming.

## closing

Use to resolve the message and provide the intended action, source, or signature. A closing is not automatically a logo animation.

### Variant A: signature lockup

- Composition: one final message, brand mark, and optional action share a simple hierarchy.
- Timing and curve: a short restrained arrival leads into a long stable interval; avoid spending the final reading time on an elaborate reveal.
- Movement: the message arrival is primary; one small alignment or rule accent is subordinate.
- Readable hold: reserve enough time for the complete action and any required attribution at actual delivery size.
- Transition: end on the stable composition or cut to the destination. Reduced motion: show the lockup immediately and preserve the same hold.

### Variant B: return loop

- Composition: the conclusion reconnects to the opening's spatial anchor so a repeated playback has intentional continuity.
- Timing and curve: resolve the message first, hold it, then use a brief even transfer toward the opening state if the loop requires it.
- Movement: the return is primary; a recurring motif can supply subordinate continuity. Audio and readable text need their own seam checks.
- Readable hold: the final `holdMs` is still inside the scene budget; if motion must occur after a hold, represent that return as a separate scene.
- Transition: use a matched cut, fade, or wipe justified by the loop. Reduced motion: use a static closing card or a deliberate cut between equivalent compositions.
