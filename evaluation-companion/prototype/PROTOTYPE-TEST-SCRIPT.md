# Prototype usability test script

**Product:** Perplexity Evaluation Companion (right sidebar)  
**Prototype:** `prototype/index.html` (local, no login)  
**Duration:** ~35–45 minutes per participant  
**Facilitator:** Read neutral prompts; avoid leading on quality of the AI answer.

---

## Intro (2 min)

> “You’ll review an AI-generated answer as you might at work. A panel on the right helps you evaluate it — it does not replace your judgment. Think aloud. There are no wrong answers.”

**Consent:** Note that calibration telemetry and team-visible notes are opt-in in the real product (shown in prototype modals).

---

## Five interaction flows (moderator paths)

Use these between tasks or as dedicated walkthroughs.

### Flow 1 — Open companion and inspect signals

1. Start on any **Test task** scenario (default: Research).
2. “Open the evaluation tools.” → Expect: click **Eval** on rail; panel slides in.
3. “What stands out about the answer’s quality?” → Expect: expand **Strengths** badge (88×36); read rationale.
4. “Close the panel when you’re done.” → Expect: Close or Esc; focus returns to rail.

**Success:** Participant finds multi-dimensional badges without asking for a single score.

---

### Flow 2 — Concern tiles and deep dive

1. Scenario: **Research synthesis**.
2. “What concerns you most about this answer?” → Expect: select a **concern tile**.
3. “Dig deeper into sources.” → Expect: **Find sources** or **Deep dive** → provenance map with pills (Low/Med/High).
4. Optional: “Was anything missing from the reasoning?” → **Show reasoning trace** (collapsed by default).

**Success:** Progressive disclosure — overview first, detail on demand.

---

### Flow 3 — Evaluation note and visibility

1. “Leave yourself a note about what you verified.” → Type in **Evaluation note**.
2. Wait 2s → Expect: **Saved** autosave indicator.
3. “Share with your team.” → Click **Team** → Expect: consent/toast (prototype simulates).
4. Switch back to **Private**.

**Success:** Participant understands private vs team and consent.

---

### Flow 4 — Calibration (opt-in telemetry)

1. Click **Calibrate**.
2. “How confident are you in your judgment?” → Select one radio option.
3. “Submit.” → If opt-in unchecked, still records locally in prototype; discuss telemetry preference.

**Success:** Participant reads anonymized/opt-in copy before submitting.

---

### Flow 5 — Conflict and consensus

1. Scenario: **Conflicting sources** (edge) or Research with conflict.
2. Read **Uncertainty detected** / conflict card.
3. “Compare both perspectives.” → **Show me both perspectives** or **View consensus**.
4. Optional: **Search for more recent data** → streaming skeleton rows.

**Success:** Participant weighs majority vs minority without accepting a single score.

---

## Three task scenarios (timed tasks)

### Task A — Research synthesis (8 min)

**Scenario:** Research synthesis verification  

**Prompt:**  
> “You’re writing a brief for your team on intervention X. Use the companion to decide whether this answer is complete enough to cite. Add an evaluation note with what you’d still verify.”

**Observe:** Badge use, concern tile, note autosave, whether they open provenance.

**Post-task:**  
- “What would you need before citing this in a deck?”  
- “Did anything feel like it was telling you what to believe?”

---

### Task B — Code explanation (8 min)

**Scenario:** Code explanation verification  

**Prompt:**  
> “You’re reviewing this explanation before a PR. Trace whether the logic holds and check where the claims come from.”

**Observe:** Deep dive, reasoning trace, provenance rows.

**Post-task:**  
- “Where would you still ask the author a question?”

---

### Task C — Resume advice (8 min)

**Scenario:** Resume bullet selection  

**Prompt:**  
> “You’re tailoring bullets for a backend role. Find gaps in the advice and see if there’s a better alternative framing.”

**Observe:** Gaps badge, **Show alternatives**, high-impact/sign-off if shown.

**Post-task:**  
- “Would you act on this advice as-is?”

---

## Debrief (5 min)

1. Which signals were most useful? Least?
2. Was progressive disclosure enough, or overwhelming?
3. Trust in conflict/consensus presentation?
4. Comfort with calibration and telemetry opt-in?

---

## Metrics (optional)

| Metric | Definition |
|--------|------------|
| Time to first badge expand | Seconds from panel open |
| Deep dive rate | % who open provenance |
| Note completion | Wrote ≥20 characters |
| Calibration completion | Submitted modal |
| SUS / SEQ | Standard post-test |

---

## Prototype limitations (disclose if asked)

- No live Perplexity backend; actions show toasts or simulated streams.
- Team share and export are simulated consent flows.
- Edge scenarios available under **Edge cases** in scenario dropdown.
