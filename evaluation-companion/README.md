# Perplexity Evaluation Companion — Design handoff

Right-sidebar companion for evaluating AI answers: multi-dimensional quality signals, progressive disclosure, human judgment first — **no single opaque confidence score**.

## Deliverables index

| Deliverable | Location |
|-------------|----------|
| **Balsamiq wireframes (3)** + widget README | `balsamiq/screens/`, `balsamiq/README.md` |
| **PNG export script** | `balsamiq/export-screenshots.mjs` → `balsamiq/exports/` |
| **Figma tokens (JSON + CSS)** | `figma/tokens.json`, `figma/tokens.css` |
| **Component & interaction spec** | `figma/components.spec.md`, `figma/interactions.md` |
| **Responsive notes** | `figma/responsive-notes.md` |
| **Hi-fi screens (3 core + 4 edge)** | `hifi/index.html` |
| **Interactive prototype** | `prototype/index.html` |
| **Usability test script (5 flows, 3 tasks)** | `prototype/PROTOTYPE-TEST-SCRIPT.md` |
| **Microcopy pack** | `microcopy/microcopy.md` |
| **Accessibility checklist** | `accessibility/checklist.md` |
| **Handoff checklist** | `handoff/HANDOFF-CHECKLIST.md` |
| **Edge-case scenarios** | `edge-cases/README.md` |

## Quick start

```bash
# Hi-fi gallery (core + edge)
open evaluation-companion/hifi/index.html

# Interactive prototype + usability testing
open evaluation-companion/prototype/index.html
```

## Constraints (implemented)

| Constraint | Spec |
|------------|------|
| Desktop first | Yes; tablet/phone in `figma/responsive-notes.md` |
| Companion | 360px open · 56px rail collapsed |
| Answer column | Max 680px |
| Web body type | Min 16px |
| Slides / PPT | Min 14pt (documented in tokens) |
| WCAG AA | Text contrast on tokens; checklist in `accessibility/` |
| Progressive disclosure | Summaries in overview; provenance, CoT, alts on demand |
| Privacy | Telemetry + team notes = opt-in (microcopy + modals) |

## Acceptance criteria

- [x] Wireframes map to Balsamiq elements with interaction annotations
- [x] Figma spec: tokens (JSON/CSS), components, 3 hi-fi core screens
- [x] Prototype script: 5 flows + 3 task scenarios
- [x] Microcopy pack (neutral, factual tone)
- [x] Handoff checklist with dev notes
- [x] Accessibility checklist completed (QA sign-off pending)

## Native tool files

`.bmpr` and `.fig` are not in-repo. Recreate from HTML hi-fi + `tokens.json` variable import.
