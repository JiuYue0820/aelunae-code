# Web animation patterns

Use this reference for interactive pages and product interfaces. Keep the user's existing framework, component behavior, visual identity, and accessibility conventions unless the task asks for a change. Video scene timing belongs in [video-pipeline.md](video-pipeline.md), not in button feedback.

## Start with interaction and state

Name the state change before choosing an animation. A disclosure reveals content; a tab changes a panel; navigation changes context; loading reflects real pending work. Define the final DOM, keyboard behavior, and focus destination first. A visually persuasive transition does not repair an incorrect interaction.

For each transition, decide its origin, interruption behavior, and which elements accept input. Preserve semantic controls and visible focus. Do not leave an invisible overlay intercepting clicks or a visually hidden panel exposing interactive descendants. Synchronize removal and focus transfer with the actual state, including when motion is disabled.

## Patterns to adapt

### Disclosure and panel entry

Use a short opacity or small-distance transition to make the changed region apparent. Keep the triggering control's expanded state accurate. Large content can appear immediately while a subtle surface treatment supplies continuity. Do not delay access to the panel until a long entrance completes.

### Shared context navigation

A stable shared element can help explain continuity across views. A View Transition is an optional implementation, selected only after capability detection and testing. Keep the normal navigation path fully usable without it. Avoid moving essential labels so far that they become hard to track.

### Scroll-linked explanation

Use scroll position when it has a meaningful relationship to the explanation. Prefer progressive enhancement: the ordinary document still contains the complete story. Check capability support for the chosen scroll animation API and supply a visible static fallback. Avoid trapping scrolling, hiding most content outside a narrow trigger window, or making reading depend on a precise scroll speed.

### Reordering and selection

Preserve a clear spatial anchor when items reorder. Compare the previous and new layout to animate only the displacement when that helps. Keep logical order, keyboard navigation, and announcements accurate. Rapid selection changes should retarget the current transition instead of replaying a queue of stale choices.

### Hover and pointer response

Treat hover as supplementary feedback. The same action must remain understandable with keyboard, touch, and reduced motion. Pointer-following effects should have bounded amplitude and stop when the pointer leaves; they must not obscure labels or cause essential targets to drift away.

## Typography, color, and layout

Use actual content to test wrapping and overflow at multiple widths. Keep critical labels readable while they change. A mask or blend mode can create an accent, but contrast must remain sufficient throughout the animation and against real backgrounds. Feature detection and a plain fallback are more useful than assuming a browser version from an example.

Color, blur, and gradients are materials, not substitutes for hierarchy. Limit the number of competing treatments according to the brand and content. See [typography.md](typography.md) for language coverage and font readiness.

## Reduced motion and control

Use `prefers-reduced-motion` to remove or reduce nonessential motion. A static final state, a brief opacity change, or a manual step can preserve the same explanation. Do not make reduced motion erase information or disable an action. Offer pause or stop controls for substantial ambient or autoplaying movement when appropriate to the experience.

A preference is not a reason to block navigation while an animation runs. Support interruption and ensure focus is visible after the transition, including when no animation occurs.

## Implementation and acceptance

Use existing project tools and platform APIs when they meet the need. Add a library only when its capability justifies its footprint and maintenance. Avoid a permanent frame loop for a static page; sleep when unchanged and resume on relevant state changes.

Check keyboard and touch interaction, focus placement, reduced motion, a narrow viewport, fast repeated input, and missing optional animation support. Inspect console errors and layout shifts during the actual workflow. Performance should be assessed with representative content rather than an empty demo. User feedback and measured behavior determine whether to simplify or enrich the motion.
