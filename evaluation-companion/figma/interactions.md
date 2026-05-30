# Interaction specifications

## Global

| Interaction | Trigger | Behavior | Duration | A11y |
|-------------|---------|----------|----------|------|
| Open companion | Click Eval on rail | Panel slides in from right; focus → Close | 200ms ease-out | `role="dialog"` `aria-modal="true"` focus trap |
| Close companion | Close, Esc | Panel slides out; focus → Eval | 200ms | Restore focus |
| Reduced motion | `prefers-reduced-motion` | Instant show/hide | 0ms | Same semantics |

## Screen 1 — Collapsed

- Only 56px rail visible; Eval shows default state (`aria-pressed="false"`).
- Answer column uses full width minus rail.

## Screen 2 — Overview

| Element | Interaction | Result |
|---------|-------------|--------|
| Signal badge (88×36) | Click / Enter | Accordion expands 150ms; shows short rationale (one line) |
| Signal badge | Click again | Collapse |
| Concern tile | Click | `aria-pressed="true"`; filters/highlight related badge |
| Adaptive: Deep dive | Click | Navigate to Screen 3 (in-panel, no full page) |
| Adaptive: Find sources | Click | Skeleton provenance + stream (see loading) |
| Adaptive: Show alternatives | Click | Scroll/focus alternatives section in deep dive |
| Adaptive: Flag for review | Click | Toast + optional team tag prompt (consent if team) |
| Eval note | Input | Autosave debounced; visibility toggle Private/Team |
| Calibrate | Click | Open calibration modal; focus first radio |
| Telemetry opt-in | Checkbox in modal | Required before “Record” sends data |

## Screen 3 — Deep dive

| Element | Interaction | Result |
|---------|-------------|--------|
| Back | Click / Esc | Return to overview |
| Provenance row | Click | Expand inline snippet preview (max 3 lines) |
| Confidence pill | — | Read-only; Low/Med/High + text label |
| Show reasoning trace | Click | Expand chain-of-thought block (progressive disclosure) |
| Conflict card | Visible when conflict | “View consensus” expands consensus panel |
| Alternative card | Click | Highlight divergence vs current answer |
| Edit answer (main column) | Click | Inline editor; diff highlight; version history link |

## Loading & latency

| State | UI |
|-------|-----|
| Initial load | 3 skeleton provenance rows |
| Streaming | Rows replace skeleton top-down; status “ETA ~Ns” |
| Background | User may close panel; toast when complete (optional) |
| Error | Inline retry on failed row + banner |

## Keyboard

| Key | Context | Action |
|-----|---------|--------|
| Tab / Shift+Tab | Panel open | Cycle focus within trap |
| Esc | Modal open | Close modal |
| Esc | Deep dive | Back to overview |
| Esc | Panel open | Close panel |
| Enter/Space | Badge, tile, button | Activate |

## Consent touchpoints

1. Calibration modal — telemetry opt-in checkbox.
2. Evaluation note “Team” visibility — confirm once per session.
3. Export evaluation — anonymized export opt-in (footer).
