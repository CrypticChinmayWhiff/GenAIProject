# Balsamiq wireframes — Evaluation Companion

Three core screens at **1366×768** plus optional edge-case lo-fi screens.

## Core screens

| # | HTML | PNG (after export) | Description |
|---|------|-------------------|-------------|
| 1 | `screens/01-companion-collapsed.html` | `exports/01-companion-collapsed.png` | Answer + 56px rail; panel hidden |
| 2 | `screens/02-companion-overview.html` | `exports/02-companion-overview.png` | 360px panel: signals, concern tiles, adaptive actions, note |
| 3 | `screens/03-companion-deep-dive.html` | `exports/03-companion-deep-dive.png` | Provenance map, conflict, CoT on demand, alternatives |
| 4 | `screens/04-calibration-modal.html` | `exports/04-calibration-modal.png` | Calibration modal + telemetry opt-in overlay |

**Gallery:** open `balsamiq/index.html` · **All at once:** `balsamiq/review-grid.html`

## Export PNGs

```bash
cd evaluation-companion/balsamiq
npm install playwright && npx playwright install chromium
node export-screenshots.mjs
```

Manual: open HTML at 1366×768 and screenshot, or export SVG from `exports/*.svg`.

---

## Element → Balsamiq widget mapping

| UI element | Balsamiq widget | Interaction annotation |
|------------|-----------------|------------------------|
| Top bar | **Browser Window** / **Rectangle** | Logo = Placeholder; search = **Text Input** |
| Answer title | **Label** (bold) in **Panel** | Max width 680px |
| Answer body | **Text Area** (read-only) | Dashed = content region |
| Edit answer link | **Link** | → inline editor + version history |
| Rail | **Vertical Button Bar** | 56×56; Eval active = blue fill |
| Companion panel | **Panel** 360px fixed | Slide 200ms ease-out; focus trap |
| Signal badge | **Button** 88×36 | Icon + label; expanded = **Sticky** rationale below |
| Strengths badge | Solid left border + ✓ | |
| Uncertainties badge | Dotted border + ? | |
| Gaps badge | Dashed border + ○ | |
| Assumptions badge | Double border + ~ | |
| Concern prompt | **Label** | “What concerns you most?” |
| Concern tile | **Button** / **Checkbox** (single-select group) | Selected = blue border |
| Adaptive action | **Button** (grid 2×2) | Deep dive, Find sources, Show alternatives, Flag for review |
| Evaluation note | **Text Area** | Autosave note in red sticky |
| Private / Team toggle | **Button Bar** | Team = consent sticky |
| Calibrate | **Button** → **Modal** | Telemetry opt-in inside modal |
| Export | **Button** | Opt-in annotation |
| Provenance row | **List Box** row | Claim, type, pill, snippet |
| Confidence pill | **Label** / small **Button** | Low / Med / High text + border |
| Skeleton row | **Progress Bar** (static) | Streaming state |
| Conflict card | **Alert** (red) | → Consensus sub-panel |
| CoT toggle | **Link** / collapsed **Panel** | “Show reasoning trace” — not default |
| Alternative card | **Card** | Divergence = yellow left bar |
| Annotation | **Sticky Note** (red) | Remove for clean export |

---

## Interaction annotations (link in Balsamiq)

| Trigger | Target | Transition |
|---------|--------|------------|
| Rail **Eval** | Overview panel | Slide in 200ms |
| **×** / Esc | Collapsed | Slide out 200ms |
| Signal badge | Rationale accordion | 150ms |
| Concern tile | Single-select | Filter/highlight signal |
| **Deep dive** | Screen 3 | In-panel navigation |
| **Find sources** | Screen 3 + skeletons | Stream rows |
| **Show alternatives** | Alt section in Screen 3 | Scroll/focus |
| **Show reasoning trace** | Expand CoT block | Progressive disclosure |
| **View consensus** | Expand consensus | Below conflict card |

## Edge-case lo-fi

`screens/edge/01–04-*.html` — see `../edge-cases/README.md`.
