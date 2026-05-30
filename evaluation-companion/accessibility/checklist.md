# Accessibility checklist — Evaluation Companion

Target: **WCAG 2.1 Level AA** (desktop). Companion is keyboard-operable with screen reader support and reduced-motion fallbacks.

---

## Perceivable

| # | Criterion | Status | Notes |
|---|-----------|--------|-------|
| 1.1 | Non-text content has text alternatives | ✅ | Badge icons marked `aria-hidden`; labels carry meaning |
| 1.3 | Info and structure programmatically determined | ✅ | Landmarks: `main`, `nav`, `dialog`; lists in accordion |
| 1.4.3 | Contrast (text) ≥ 4.5:1 (body), 3:1 (large) | ✅ | Body `#0B1220` on `#FFFFFF`; verify accent on banners in QA |
| 1.4.11 | Non-text contrast ≥ 3:1 | ✅ | Badge left borders + focus ring `#0B66FF` |
| 1.4.12 | Text spacing adjustable | ✅ | No fixed heights on note textarea |
| 1.4.13 | Content on hover/focus dismissible | ✅ | Tooltips N/A in v1; concern tile static |

**Color-blind safety:** Badge type uses icon + label + border pattern (not hue alone). Reputation uses text chip (“high/medium/low”).

---

## Operable

| # | Criterion | Status | Notes |
|---|-----------|--------|-------|
| 2.1.1 | Keyboard | ✅ | Tab order: answer → rail → panel; all buttons operable |
| 2.1.2 | No keyboard trap (except modal) | ✅ | Focus trap only when companion/modal open; Esc exits |
| 2.4.3 | Focus order | ✅ | Open panel → Close; deep dive → Back |
| 2.4.7 | Focus visible | ✅ | `:focus-visible` 2px outline |
| 2.5.3 | Accessible name (label in name) | ✅ | Rail `aria-label`; badges include dimension name |

---

## Understandable

| # | Criterion | Status | Notes |
|---|-----------|--------|-------|
| 3.1.1 | Language of page | ✅ | `lang="en"` on document |
| 3.2.2 | On input (no unexpected context change) | ✅ | Badge expand does not navigate away |
| 3.3.1 | Error identification | ✅ | Calibration submit without selection → toast |
| 3.3.2 | Labels or instructions | ✅ | All inputs have visible `<label>` |

---

## Robust

| # | Criterion | Status | Notes |
|---|-----------|--------|-------|
| 4.1.2 | Name, role, value | ✅ | `role="dialog"`, `aria-expanded`, `aria-live` on search status |
| 4.1.3 | Status messages | ✅ | Toasts use `role="status"`; search uses `aria-live="polite"` |

---

## Feature-specific

| Feature | Requirement | Implementation |
|---------|-------------|----------------|
| Panel open | Focus trap + return focus | `app.js` trap; focus Close on open, rail on close |
| Signal badges 88×36 | Name + icon | `title` attr full label; expand shows rationale |
| Concern tiles | `role="radiogroup"` | `aria-pressed` per tile |
| Adaptive actions | 44px min touch (tablet) | Grid buttons full width in 360px panel |
| Provenance pills | Text + color | Low/Med/High always spelled out |
| CoT | Progressive disclosure | `aria-expanded` on toggle; hidden by default |
| Note visibility | Consent for Team | `confirm()` + toast in prototype |
| Autosave | Status announced | `aria-live="polite"` on Saved/Saving |
| No confidence score | Cognitive | Copy states multi-dimensional review explicitly |
| Telemetry | Opt-in checkbox | Required disclosure before share |
| Reduced motion | `prefers-reduced-motion` | CSS disables panel slide, accordion, shimmer |

---

## Manual test script

1. **Keyboard only:** Tab to Eval → Enter → Tab through badges → Enter to expand → Esc to overview → Esc to close.
2. **VoiceOver/NVDA:** Verify “Evaluation, dialog” announced; badge counts read; provenance rows read domain + reputation.
3. **200% zoom:** Panel remains scrollable; no horizontal scroll on 1280px width.
4. **Windows High Contrast:** Focus ring and borders remain visible.
5. **Color filter (protanopia):** Distinguish four badge types by icon/text.

---

## Open items for production QA

- [ ] Verify `#FFB020` on `#FFF8E6` banner meets 4.5:1 for microcopy
- [ ] Live region politeness for streaming (avoid interrupting mid-sentence)
- [ ] Sign-off legal copy review for regulated domains
- [ ] Localization: expand strings ~30% without clipping 360px panel

---

## Sign-off

| Role | Name | Date |
|------|------|------|
| Design | | |
| Engineering | | |
| A11y | | |
