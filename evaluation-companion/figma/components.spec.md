# Figma component library — Evaluation Companion

Import `tokens.json` as variables. Reference hi-fi: `hifi/screens/core-*.html`.

## Layout primitives

| Component | Size | Notes |
|-----------|------|-------|
| `Layout/AnswerColumn` | fluid, max 680px | 16px body |
| `Layout/Rail` | 56×full | Icon buttons 40×40 |
| `Layout/CompanionPanel` | 360×full | Shadow `elevation.panel` |

---

## 1. Companion toggle (rail)

States: default, hover, pressed (`aria-pressed="true"`), focus.  
Icon + “Eval” micro label optional at 56px width.

---

## 2. Quality signal badge

**Frame:** 88×36 fixed. Auto-layout vertical center.

| Property | Values |
|----------|--------|
| Type | strengths \| uncertainties \| gaps \| assumptions |
| State | default \| hover \| expanded \| focus |

| Type | Left border 3px | Icon |
|------|-----------------|------|
| Strengths | `#0D7A4D` | ✓ |
| Uncertainties | `#B45309` | ? |
| Gaps | `#C41E3A` | ○ |
| Assumptions | `#5B4FCF` | ~ |

**Expanded:** Below badge row — rationale text 14px + bullet list (max 3 items). Accordion 150ms.

---

## 3. Concern tile

Full-width in 328px content area. Min height 40px.  
States: default, selected (`aria-pressed="true"`), focus.  
Single-select group under “What concerns you most?”

---

## 4. Adaptive action button

2×2 grid, 8px gap, min height 44px (touch).  
Variants: primary (Deep dive only), secondary.  
Labels: Deep dive · Find sources · Show alternatives · Flag for review

---

## 5. Provenance map row

| Slot | Content |
|------|---------|
| Claim | Semibold lead |
| Meta | Source type + confidence pill |
| Snippet | 2–3 lines, expandable |

**Confidence pill:** Low / Med / High — always text + background (color-blind safe).

---

## 6. Alternative card

Title + status + body. Variant `diverge` = 3px left accent `#FFB020` + “Diverges on …” micro label.

---

## 7. Evaluation note

Textarea min 80px. Header: label + autosave status (Saving… / Saved).  
**Visibility toggle:** Private | Team — Team triggers consent pattern.

---

## 8. Calibration modal

400px width. Radio group (3). Checkbox telemetry opt-in. Cancel + Record.

---

## 9. Conflict card + Consensus panel

Conflict: 2px error border. CTA “View consensus”.  
Consensus: info surface, expands inline.

---

## 10. Chain-of-thought toggle

Collapsed by default. Button “Show reasoning trace” → expands step list A/B/C.

---

## 11. Edge alert cards

See end of prior spec — uncertainty, reasoning, confidence, domain variants.

---

## Prototype connections

Documented in `interactions.md`. Link frames: Collapsed → Overview → Deep dive.

---

## Handoff

- [ ] Variables from `tokens.json` + `tokens.css`
- [ ] 88×36 badge component with 4 variants
- [ ] Export @1x PNG 1366×768 for 3 core screens
- [ ] No confidence % component in library
