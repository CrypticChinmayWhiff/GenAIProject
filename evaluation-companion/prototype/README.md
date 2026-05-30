# Interactive prototype

Desktop-first HTML prototype implementing core companion flows plus edge-case scenarios. Aligns with hi-fi spec: 88×36 signal badges, concern tiles, adaptive actions, provenance map, CoT on demand, autosave notes.

**Usability testing:** see `PROTOTYPE-TEST-SCRIPT.md` (5 flows, 3 tasks).

## Run locally

```bash
open evaluation-companion/prototype/index.html
# or
python3 -m http.server 8765 --directory evaluation-companion/prototype
```

## Flows (acceptance mapping)

| # | Flow | Steps in prototype |
|---|------|-------------------|
| 1 | Open companion → inspect Strengths | Rail **Eval** → click **Strengths** badge → accordion lists items |
| 2 | Uncertainties → Adaptive Search → provenance | **Adaptive Search** or deep dive → skeleton rows stream → conflict if research scenario |
| 3 | Edit answer + evaluation note | **Edit answer** (diff highlight + unsaved dot) → type note → **Save note** |
| 4 | Calibration micro-quiz | **Calibrate confidence** → select radio → **Record** |
| 5 | Conflicting sources → Consensus | Research scenario → deep dive → **View consensus** |

## Test tasks

Use the scenario dropdown:

**Test tasks**

1. **Research synthesis verification** — conflict + provenance
2. **Code explanation verification** — no conflict; technical badges
3. **Resume bullet selection** — high-impact banner; sign-off enabled after calibration

**Edge cases** (companion auto-opens)

4. **Conflicting sources** — majority/minority breakdown; both perspectives; adaptive search
5. **Incomplete reasoning** — missing steps; show reasoning chain in deep dive
6. **Overconfident AI** — evidence table; generate revised answer
7. **Domain expertise (medical)** — enhanced checks list; sign-off after calibration

## Interaction timings

- Panel slide: 200ms ease-out (`styles.css` `--motion-panel`)
- Badge accordion: 150ms (`--motion-accordion`)
- Adaptive Search: ~400ms + 900ms stagger per row (simulated ETA)
