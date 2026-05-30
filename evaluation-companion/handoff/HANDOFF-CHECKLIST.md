# Handoff checklist — Evaluation Companion

Use this before dev kickoff and usability test build.

## Design assets

| Asset | Location | Export settings |
|-------|----------|-----------------|
| Lo-fi wireframes (3) | `balsamiq/screens/01–03-*.html` | PNG 1366×768, 1×, sRGB |
| Lo-fi PNGs / SVG | `balsamiq/exports/` | Run `node export-screenshots.mjs` or export SVG |
| Hi-fi screens (3 core) | `hifi/screens/core-*.html` | PNG @1x and @2x from browser |
| Hi-fi edge cases (4) | `hifi/screens/01–04-*.html` | Optional for edge QA |
| Design tokens JSON | `figma/tokens.json` | Import as Figma variables |
| Design tokens CSS | `figma/tokens.css` | Copy into app stylesheet |
| Component spec | `figma/components.spec.md` | Figma dev mode reference |
| Interaction notes | `figma/interactions.md` | Linked in tickets |
| Responsive notes | `figma/responsive-notes.md` | Breakpoint behavior |

## Copy & research

| Asset | Location |
|-------|----------|
| Microcopy pack | `microcopy/microcopy.md` |
| Usability script (5 flows, 3 tasks) | `prototype/PROTOTYPE-TEST-SCRIPT.md` |
| Accessibility checklist | `accessibility/checklist.md` |

## Interactive prototype

| Asset | Location | Notes |
|-------|----------|-------|
| HTML prototype | `prototype/index.html` | Open locally; no backend |
| Edge scenarios | `prototype/edge-scenarios.js` | Optional test paths |

## Pre-handoff design QA

- [ ] All body text ≥ 16px web (14pt slides noted in spec)
- [ ] Companion panel 360px; rail 56px; answer max 680px
- [ ] Signal badges 88×36px with icon + label (not color-only)
- [ ] No single opaque confidence score in UI
- [ ] Consent called out for telemetry and team-visible notes
- [ ] Focus order documented: answer → rail → panel (trap when open)
- [ ] Reduced-motion variant documented
- [ ] Contrast AA for text on colored alert backgrounds spot-checked

## Dev implementation notes

1. **Panel:** `position: fixed; right: 0; width: 360px`; transform slide `translateX(100%)` → `0`; 200ms ease-out.
2. **Rail:** `aria-pressed` on Eval toggle; `aria-expanded` on signal badges.
3. **Progressive disclosure:** Overview shows summaries; deep dive loads provenance map + alternatives; chain-of-thought behind “Show reasoning trace” (not default).
4. **Autosave:** Evaluation note debounce 800ms; show “Saved” / “Saving…” / error retry.
5. **Streaming:** Provenance rows append with skeleton placeholders; ETA in `aria-live="polite"` region.
6. **Privacy:** Calibration telemetry and team tags require explicit opt-in modals (see microcopy keys `consent.*`).
7. **API boundaries:** Companion reads answer id + evaluation signals from backend; actions call existing Perplexity endpoints (deep dive, sources, alternatives).

## Figma file structure (recommended)

```
📁 Evaluation Companion
  📁 Tokens (variables from tokens.json)
  📁 Components
    SignalBadge, ConcernTile, ProvenanceRow, AltCard, EvalNote, CalibrationModal
  📁 Screens
    01-Collapsed, 02-Overview, 03-DeepDive
  📁 Edge cases (optional)
  📄 Cover — links to handoff checklist
```

## Sign-off

| Role | Name | Date |
|------|------|------|
| Product design | | |
| Engineering lead | | |
| Accessibility | | |
| Research (usability) | | |
