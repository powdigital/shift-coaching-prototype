# Shift Coaching UI foundations

This is a usability pass over the existing product. No new product features,
framework, external font or motion library was introduced.

## Principles

- A change should be visible where it matters, not replayed across the page.
- Keep identity, navigation and controls steady while the work area changes.
- Use one principal action per work area; remove duplicate header actions on
  Sessions and Client Notes. Preserve access to existing functionality.
- Use native buttons, inputs, disclosure controls and modal dialogs. Keep content
  readable, controls visibly interactive and keyboard focus recoverable.

## Motion contract

The shared native helper is source/ui.js. Presentation tokens and cross-feature
states live in source/ui.css. Feature modules retain their domain logic.

| Interaction | Treatment | Timing |
| --- | --- | --- |
| Hover/pressed/selected state | Colour, border or inset emphasis | 150 ms |
| Section change | Small fade and 8 px entry, content only | 250 ms |
| Dialog entry | Fade with short spatial entry | 250 ms |
| Card and exercise relocation | Translate only elements whose position changed | 300 ms |
| Drag initiation | Visible hold feedback before arranging | 350 ms |
| Drag destination | Retain existing dwell and rate limits | 250 / 300 ms |
| Disclosure | Fade newly revealed content | 250 ms |
| Reduce Motion | No animated travel or decorative effects | Immediate |

The standard curve is cubic-bezier(.2,0,0,1), drawn from Material's utility motion
system. Exact timing choices here are product decisions, not accessibility
requirements. The native browser handles scroll easing. Chart reveal cancels its
in-flight transform first so scrolling targets the final layout location.

No decorative loops, chart line-drawing effects, count-up numbers, bouncing
surfaces or artificial loading delays. No automatic staggering of dense data.
Unchanged cards do not fade on every update. Reduced motion cancels active shared
animations as well as suppressing new ones. The existing deliberate drag hold
and settle rules remain, even when travel animation is disabled.

## Keyboard and accessibility

- Client sections use tablist/tab/tabpanel relationships. Left/Right, Home and End
  navigate sections; the main landmark remains separate from the tab panel.
- Focus and input selections survive routine rerenders. Expanding a card keeps
  focus on the corresponding control. Closing a dialog returns focus to its
  opener, including when the underlying screen was rerendered.
- High-contrast focus rings, meaningful exercise reorder labels and polite drag
  announcements supplement colour. Native dialog focus trapping and Escape work.
- Coarse-pointer controls use a 48 CSS-pixel target. Android's 48 dp guidance is
  the design reference; CSS pixels and native density-independent pixels are not
  interchangeable physical units. Desktop controls use a more compact scale.
- Header-aware scroll offsets keep selected content below the sticky navigation.
- Secondary text is darkened. Forced-colour mode retains visible selected states.
- Charts retain keyboard inspection, descriptive labels and live reading output.

These improvements are not a claim of complete WCAG conformance. Real screen
reader and device testing remains part of a production accessibility review.

## Efficiency and maintenance

- Shared animations use the Web Animations API, primarily transform and opacity.
  Replacements cancel prior animations on the same element.
- Position measurements are captured once per relevant layout update; only moved,
  visible cards animate. The drag system retains its dedicated interaction loop.
- Charts draw only at a new width or on new DOM/configuration, including when
  hidden cards become visible. Duplicate mount calls no longer redraw them.
- Tooltip content does not rebuild on every pointer pixel within the same date.
- The build now inlines all declared styles through one rule instead of a block
  per feature. The standalone demo still works offline.
- All new styling is in a named shared layer instead of mixing more presentation
  policy into trainer/session/AI business logic. Existing legacy screens are kept.

## References checked 29 September 2026

- Material 3 styles: https://m3.material.io/styles
- Material Android motion tokens and transition patterns:
  https://github.com/material-components/material-components-android/blob/master/docs/theming/Motion.md
- Android accessibility guidance:
  https://developer.android.com/guide/topics/ui/accessibility/views/apps-views
- Android animation guidance:
  https://developer.android.com/develop/ui/compose/animation/quick-guide

The Material site requires JavaScript for its page content. The official Android
component documentation supplied the readable token values and transition
patterns used for this lightweight web adaptation. This is not an Android library
port or an implementation of the full Material component system.
