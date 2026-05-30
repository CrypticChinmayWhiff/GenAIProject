# Edge-case scenarios — wireframes & prototype

Four evaluation patterns when AI answers need extra human judgment.

| # | Scenario | Primary signal | Key actions |
|---|----------|----------------|-------------|
| 1 | **Conflicting sources** (3 say X, 1 says Y) | Uncertainty detected | Both perspectives · Search recent data |
| 2 | **Incomplete reasoning** (A→C skip B) | Reasoning gap | Show reasoning · Evaluate anyway |
| 3 | **Overconfident response** | Confidence mismatch | Revised version · Hedging language |
| 4 | **Domain expertise** (medical) | High-stakes domain | Auto enhanced checks · Professional disclaimer |

## Artifacts

| Fidelity | Path |
|----------|------|
| **Lo-fi (Balsamiq-style)** | `balsamiq/screens/edge/01–04-*.html` |
| **Hi-fi (static)** | `hifi/screens/01–04-*.html` · index: `hifi/index.html` |
| **Interactive** | `prototype/index.html` → scenario group **Edge cases** |

## Open lo-fi wireframes

```bash
open evaluation-companion/balsamiq/screens/edge/01-conflicting-sources.html
```

## Open hi-fi

```bash
open evaluation-companion/hifi/index.html
```

## Prototype

Select an edge scenario from the dropdown, click **Eval** on the rail. The primary alert renders at the top of the companion; actions show toasts or expand content.

Copy deck: `microcopy/microcopy.md` (Edge cases section).
