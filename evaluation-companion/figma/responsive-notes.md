# Responsive behavior notes

Desktop-first. Companion is primary evaluation surface on large screens.

## Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Desktop (default) | ≥1280px | Answer max 680px; rail 56px; companion 360px |
| Tablet | 768–1279px | Answer fluid; companion **overlays** answer (not reflow); backdrop 20% scrim optional |
| Phone | &lt;768px | Companion **full-width sheet** from bottom (max-height 85vh) or full-screen modal; rail becomes bottom tab “Evaluate” |

## Tablet (768–1279px)

- Rail remains 56px fixed right.
- Companion slides over content; answer does not shrink below 320px readable width.
- Signal badges: 2×2 grid if 4 badges don’t fit one row (wrap at 328px inner width).
- Adaptive actions: 2×2 grid of buttons, min height 44px touch target.

## Phone (&lt;768px)

- Hide secondary rail icons (Sources) behind “More” menu.
- Signal badges: horizontal scroll snap (`scroll-snap-type: x mandatory`) OR stacked full-width rows (88px min width maintained).
- Provenance map: single column; pills below claim text.
- Evaluation note: full width; sticky footer with Save + Calibrate.
- Deep dive: back chevron + title in sticky header.

## Typography scaling

- Do not scale body below **16px** on web.
- Slides/export: **14pt** minimum per stakeholder spec.

## Motion

- Panel: on phone prefer `translateY` from bottom; keep 200ms unless reduced motion.
- Accordion: 150ms height; on reduced motion use `display` toggle without animation.
