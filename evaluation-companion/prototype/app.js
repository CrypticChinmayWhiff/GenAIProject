(function () {
  const BASE_SCENARIOS = {
    research: {
      title: 'Research synthesis verification',
      answer:
        'The 2024 meta-analysis (n=12 studies) suggests moderate effect sizes for intervention X on outcome Y (d=0.42, 95% CI 0.28–0.56). Heterogeneity was high (I²=68%).',
      badges: {
        strengths: ['Cites peer-reviewed sources', 'Reports confidence interval', 'Notes heterogeneity'],
        uncertainties: ['Publication bias not assessed', 'Two sources conflict on sample size'],
        gaps: ['No preregistered protocol referenced'],
        assumptions: ['Assumes studies are independent', 'Assumes English-only corpus'],
      },
      conflict: true,
      highImpact: false,
    },
    code: {
      title: 'Code explanation verification',
      answer:
        'This function implements binary search: O(log n) time by halving the sorted array each iteration. The mid index uses `Math.floor((lo + hi) / 2)` to avoid overflow.',
      badges: {
        strengths: ['Correct complexity', 'Mentions overflow guard'],
        uncertainties: ['Edge case: empty array behavior not shown'],
        gaps: ['No link to language spec for sort precondition'],
        assumptions: ['Input array is sorted ascending'],
      },
      conflict: false,
      highImpact: false,
    },
    resume: {
      title: 'Resume bullet selection and tailoring',
      answer:
        'Lead with: "Scaled payment API to 2M req/day (99.95% SLO) using async batching." De-emphasize generic "team player" bullets for this backend role.',
      badges: {
        strengths: ['Quantified impact', 'Role-aligned framing'],
        uncertainties: ['SLO figure unverified against your records'],
        gaps: ['No mention of compliance context if required'],
        assumptions: ['Assumes backend role at fintech'],
      },
      conflict: false,
      highImpact: true,
    },
  };

  const SCENARIOS = { ...BASE_SCENARIOS, ...(window.EDGE_SCENARIOS || {}) };

  const BADGE_SHORT = {
    strengths: 'Strengths',
    uncertainties: 'Uncert.',
    gaps: 'Gaps',
    assumptions: 'Assume',
  };

  const BADGE_RATIONALES = {
    strengths: 'Cites multiple studies with reported metrics.',
    uncertainties: 'No primary source cited for one sub-claim.',
    gaps: 'Intermediate reasoning step not shown.',
    assumptions: 'Scope assumed similar to cited population.',
  };

  const DEFAULT_CONCERNS = [
    'Source disagreement',
    'Missing reasoning step',
    'Sounds too definitive',
  ];

  const state = {
    scenario: 'research',
    companionOpen: false,
    view: 'overview',
    expandedBadge: null,
    searchRunning: false,
    signOff: false,
    calibrationOptIn: false,
    noteSaved: false,
    answerEdited: false,
    selectedConcern: null,
    autosaveTimer: null,
  };

  const els = {};
  const $ = (id) => document.getElementById(id);

  function cacheElements() {
    els.layout = $('layout');
    els.companion = $('companion');
    els.railEval = $('rail-eval');
    els.closeCompanion = $('close-companion');
    els.scenarioSelect = $('scenario-select');
    els.answerTitle = $('answer-title');
    els.answerBody = $('answer-body');
    els.badges = $('badges');
    els.accordion = $('accordion-panel');
    els.accordionContent = $('accordion-content');
    els.concernText = $('concern-text');
    els.overviewView = $('view-overview');
    els.deepView = $('view-deep-dive');
    els.backOverview = $('back-overview');
    els.btnDeepDive = $('btn-deep-dive');
    els.btnFindSources = $('btn-find-sources');
    els.btnShowAlternatives = $('btn-show-alternatives');
    els.btnFlagReview = $('btn-flag-review');
    els.btnExport = $('btn-export');
    els.concernTiles = $('concern-tiles');
    els.concernSection = $('concern-section');
    els.autosaveStatus = $('autosave-status');
    els.visPrivate = $('vis-private');
    els.visTeam = $('vis-team');
    els.cotToggle = $('cot-toggle');
    els.cotPanel = $('cot-panel');
    els.btnVersionHistory = $('btn-version-history');
    els.telemetryOptIn = $('telemetry-opt-in');
    els.provenanceList = $('provenance-list');
    els.searchStatus = $('search-status');
    els.conflictCard = $('conflict-card');
    els.consensusPanel = $('consensus-panel');
    els.btnConsensus = $('btn-consensus');
    els.overconfidence = $('overconfidence-banner');
    els.btnSignOff = $('btn-sign-off');
    els.evalNote = $('eval-note');
    els.unsavedDot = $('unsaved-dot');
    els.btnEditAnswer = $('btn-edit-answer');
    els.btnCalibrate = $('btn-calibrate');
    els.modalBackdrop = $('modal-backdrop');
    els.modalClose = $('modal-close');
    els.modalSubmit = $('modal-submit');
    els.toast = $('toast');
    els.companionFooter = $('companion-footer');
    els.edgeAlertSlot = $('edge-alert-slot');
    els.concernTile = document.querySelector('.concern-tile');
  }

  function isEdgeScenario(key) {
    return key && key.startsWith('edge_');
  }

  function clearEdgeExtras() {
    document.querySelectorAll('.perspectives-panel, .revised-answer').forEach((el) => el.remove());
  }

  function renderEdgeAlert(data) {
    clearEdgeExtras();
    if (!data.edgeAlert) {
      els.edgeAlertSlot.innerHTML = '';
      return;
    }
    els.edgeAlertSlot.innerHTML = window.EdgeRenderer.render(data.edgeAlert);
    window.EdgeRenderer.bind(els.edgeAlertSlot, buildEdgeHandlers(data));
  }

  function buildEdgeHandlers(data) {
    return {
      perspectives() {
        const panel = document.createElement('div');
        panel.className = 'perspectives-panel';
        panel.innerHTML = `
          <h4>Both perspectives</h4>
          <p><strong>Majority:</strong> ${data.edgeAlert.majority.claim} — weight for established reporting.</p>
          <p><strong>Minority:</strong> ${data.edgeAlert.minority.claim} — consider if decisions extend past Q1 2026.</p>`;
        els.edgeAlertSlot.after(panel);
        showToast('Showing majority and minority framings side by side.');
      },
      search_recent() {
        runAdaptiveSearch();
        showToast('Searching for sources newer than the minority publication…');
      },
      show_reasoning() {
        showView('deep-dive');
        els.searchStatus.textContent = 'Expanding reasoning chain…';
        els.provenanceList.innerHTML = `
          <article class="provenance-row"><span>1</span><div><strong>Step A</strong><p>Source data: pilot costs −8% (n=120).</p></div></article>
          <article class="provenance-row"><span>2</span><div><strong>Step B (was skipped)</strong><p>Extrapolation to full rollout assumes linear scale-up.</p></div></article>
          <article class="provenance-row"><span>3</span><div><strong>Step C</strong><p>Conclusion: ~20% reduction — depends on B holding.</p></div></article>`;
        showToast('Reasoning steps inserted between A and C.');
      },
      evaluate_anyway() {
        showToast('Marked as reviewed despite reasoning gap.');
      },
      revise() {
        const rev = document.createElement('div');
        rev.className = 'revised-answer';
        rev.innerHTML = `
          <h4>Suggested revision</h4>
          <p>The proposed regulation <strong>is expected to require</strong> covered firms to report quarterly exposure, pending final enactment.</p>`;
        els.answerBody.innerHTML = rev.outerHTML + els.answerBody.innerHTML;
        showToast('Revised draft inserted above the original answer.');
      },
      hedging() {
        showToast('Hedging phrases: "is expected to", "likely will", "draft proposes", "pending confirmation".');
      },
      default(id, label) {
        showToast(`Action: ${label}`);
      },
    };
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    setTimeout(() => {
      els.toast.hidden = true;
    }, 2800);
  }

  function trapFocus(container) {
    const focusable = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    container.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || !state.companionOpen) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  function openCompanion() {
    state.companionOpen = true;
    els.companion.classList.add('open');
    els.companion.hidden = false;
    els.layout.classList.add('companion-open');
    els.railEval.setAttribute('aria-pressed', 'true');
    els.companion.setAttribute('aria-hidden', 'false');
    $('close-companion').focus();
  }

  function closeCompanion() {
    state.companionOpen = false;
    els.companion.classList.remove('open');
    els.layout.classList.remove('companion-open');
    els.railEval.setAttribute('aria-pressed', 'false');
    els.companion.setAttribute('aria-hidden', 'true');
    els.railEval.focus();
  }

  function renderBadges(data) {
    const types = [
      { key: 'strengths', label: 'Strengths', icon: '✓' },
      { key: 'uncertainties', label: 'Uncertainties', icon: '?' },
      { key: 'gaps', label: 'Gaps', icon: '○' },
      { key: 'assumptions', label: 'Assumptions', icon: '~' },
    ];
    els.badges.innerHTML = types
      .map(({ key, label, icon }) => {
        const count = data.badges[key].length;
        const expanded = state.expandedBadge === key;
        const short = BADGE_SHORT[key] || label;
        return `<button type="button" class="badge" data-type="${key}" aria-expanded="${expanded}" aria-controls="accordion-panel" id="badge-${key}" title="${label} (${count})">
          <span class="badge-icon" aria-hidden="true">${icon}</span>
          <span>${short}</span>
        </button>`;
      })
      .join('');

    els.badges.querySelectorAll('.badge').forEach((btn) => {
      btn.addEventListener('click', () => toggleBadge(btn.dataset.type, data));
    });
  }

  function toggleBadge(type, data) {
    if (state.expandedBadge === type) {
      state.expandedBadge = null;
      els.accordion.classList.remove('open');
      els.accordionContent.innerHTML = '';
      els.badges.querySelectorAll('.badge').forEach((b) => b.setAttribute('aria-expanded', 'false'));
      return;
    }
    state.expandedBadge = type;
    els.badges.querySelectorAll('.badge').forEach((b) => {
      b.setAttribute('aria-expanded', b.dataset.type === type ? 'true' : 'false');
    });
    els.accordion.classList.add('open');
    const rationale = BADGE_RATIONALES[type] || '';
    els.accordionContent.innerHTML = `
      <p><strong>${rationale}</strong></p>
      <ul>${data.badges[type].map((i) => `<li>${i}</li>`).join('')}</ul>`;
  }

  function renderConcernTiles() {
    els.concernTiles.innerHTML = DEFAULT_CONCERNS.map((label, i) => {
      const pressed = state.selectedConcern === label;
      return `<button type="button" class="concern-tile-btn" role="radio" aria-pressed="${pressed}" data-concern="${label}">${label}</button>`;
    }).join('');
    els.concernTiles.querySelectorAll('.concern-tile-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedConcern = btn.dataset.concern;
        renderConcernTiles();
      });
    });
  }

  function scheduleAutosave() {
    els.autosaveStatus.textContent = 'Saving…';
    els.autosaveStatus.classList.remove('saved');
    clearTimeout(state.autosaveTimer);
    state.autosaveTimer = setTimeout(() => {
      els.autosaveStatus.textContent = 'Saved';
      els.autosaveStatus.classList.add('saved');
    }, 800);
  }

  function loadScenario(key) {
    const data = SCENARIOS[key];
    if (!data) return;

    state.scenario = key;
    state.view = 'overview';
    state.expandedBadge = null;
    state.searchRunning = false;
    state.signOff = false;

    els.answerTitle.textContent = data.title;
    els.answerBody.innerHTML = `<p>${data.answer}</p>`;

    const hasEdge = Boolean(data.edgeAlert);
    renderEdgeAlert(data);

    renderConcernTiles();
    if (hasEdge) {
      els.concernSection.classList.add('view-hidden');
      els.legacyConcern = document.getElementById('legacy-concern');
      if (els.legacyConcern) els.legacyConcern.classList.remove('view-hidden');
    } else {
      els.concernSection.classList.remove('view-hidden');
      const leg = document.getElementById('legacy-concern');
      if (leg) leg.classList.add('view-hidden');
      els.concernText.textContent = data.conflict
        ? 'Sources disagree on sample size. Open Uncertainties for provenance.'
        : 'No critical conflicts detected. Review badges before trusting claims.';
    }

    els.conflictCard.hidden = !data.conflict || hasEdge;
    els.consensusPanel.hidden = true;

    els.overconfidence.hidden = true;
    if (data.highImpact && !hasEdge) {
      els.overconfidence.hidden = false;
      els.overconfidence.textContent =
        'This task may have high impact. Review uncertainties and sign off before acting on the answer.';
    } else if (data.edgeType === 'domain') {
      els.overconfidence.hidden = false;
      els.overconfidence.textContent =
        'Sign-off recommended before sharing or acting on medical research summaries.';
    }

    els.overconfidence.classList.toggle('sign-off-required', data.highImpact);
    els.btnSignOff.hidden = !data.highImpact;
    els.btnSignOff.disabled = true;

    renderBadges(data);
    els.accordion.classList.remove('open');
    showView('overview');

    if (isEdgeScenario(key) && !state.companionOpen) {
      openCompanion();
    }
  }

  function showView(view) {
    state.view = view;
    els.overviewView.classList.toggle('view-hidden', view !== 'overview');
    els.deepView.classList.toggle('view-hidden', view !== 'deep-dive');
    els.companionFooter.classList.toggle('view-hidden', view === 'deep-dive');
    if (view === 'deep-dive') els.backOverview.focus();
  }

  function runAdaptiveSearch() {
    const data = SCENARIOS[state.scenario];
    state.searchRunning = true;
    showView('deep-dive');
    els.provenanceList.innerHTML = '';
    els.searchStatus.textContent = 'Adaptive Search running… ETA ~12s';
    els.conflictCard.hidden = !data.conflict || Boolean(data.edgeAlert);

    for (let i = 0; i < 3; i++) {
      const sk = document.createElement('div');
      sk.className = 'provenance-row skeleton';
      sk.setAttribute('aria-busy', 'true');
      sk.innerHTML = '<span></span><span>Loading source…</span>';
      els.provenanceList.appendChild(sk);
    }

    const rows =
      state.scenario === 'edge_conflict'
        ? [
            {
              n: 1,
              domain: 'federalregister.gov',
              rep: 'high',
              snippet: 'Effective January 2026 — final rule text.',
            },
            {
              n: 2,
              domain: 'trade-journal.example',
              rep: 'med',
              snippet: 'March 2026 effective date — cites new implementation data.',
            },
            {
              n: 3,
              domain: 'agency.gov/faq',
              rep: 'high',
              snippet: 'FAQ aligns with January 2026 (majority).',
            },
          ]
        : [
            {
              n: 1,
              domain: 'arxiv.org',
              rep: 'high',
              snippet: 'Meta-analysis reports n=12 studies (peer-reviewed).',
            },
            {
              n: 2,
              domain: 'industry-blog.example',
              rep: 'low',
              snippet: 'Claims n=8 studies — conflicts with [1].',
            },
            {
              n: 3,
              domain: 'cochrane.org',
              rep: 'high',
              snippet: 'Publication bias assessment recommended.',
            },
          ];

    let delay = 400;
    rows.forEach((row, idx) => {
      setTimeout(() => {
        const skeleton = els.provenanceList.children[idx];
        if (!skeleton) return;
        const el = document.createElement('article');
        el.className = 'provenance-row';
        const pillClass = row.rep === 'high' ? 'high' : row.rep === 'low' ? 'low' : 'med';
        const pillLabel = row.rep === 'high' ? 'High' : row.rep === 'low' ? 'Low' : 'Med';
        el.innerHTML = `
          <span aria-hidden="true">[${row.n}]</span>
          <div>
            <p class="prov-claim">Claim: ${row.snippet.slice(0, 40)}…</p>
            <p class="provenance-meta">${row.domain} · <span class="conf-pill conf-pill--${pillClass}">${pillLabel}</span></p>
            <p style="margin:4px 0 0;font-size:14px">${row.snippet}</p>
          </div>`;
        skeleton.replaceWith(el);
        if (idx === rows.length - 1) {
          state.searchRunning = false;
          els.searchStatus.textContent = 'Adaptive Search complete. Review provenance below.';
        }
      }, delay);
      delay += 900;
    });
  }

  function bindEvents() {
    els.railEval.addEventListener('click', () => {
      if (state.companionOpen) closeCompanion();
      else openCompanion();
    });

    els.closeCompanion.addEventListener('click', closeCompanion);

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && state.companionOpen) {
        if (!els.modalBackdrop.hidden) {
          els.modalBackdrop.hidden = true;
          return;
        }
        if (state.view === 'deep-dive') showView('overview');
        else closeCompanion();
      }
    });

    els.scenarioSelect.addEventListener('change', (e) => loadScenario(e.target.value));

    els.btnDeepDive.addEventListener('click', () => showView('deep-dive'));
    els.backOverview.addEventListener('click', () => showView('overview'));

    els.btnFindSources.addEventListener('click', runAdaptiveSearch);
    els.btnShowAlternatives.addEventListener('click', () => {
      showView('deep-dive');
      document.getElementById('alt-a')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      showToast('Alternatives highlighted below.');
    });
    els.btnFlagReview.addEventListener('click', () => showToast('Flagged for review. Add a note to share context with your team.'));
    els.btnExport.addEventListener('click', () => showToast('Export requires opt-in — anonymized evaluation summary only.'));

    els.btnConsensus.addEventListener('click', () => {
      els.consensusPanel.hidden = false;
      els.consensusPanel.innerHTML =
        '<h3>Consensus view</h3><p>Weight high-reputation sources ([1], [3]) over [2]. Suggested wording: "approximately 12 studies per meta-analysis; verify n=8 claim separately."</p>';
    });

    els.btnEditAnswer.addEventListener('click', () => {
      const p = els.answerBody.querySelector('p');
      const original = p.textContent;
      const edited = original.replace('moderate', 'moderate-to-large');
      p.innerHTML = `The 2024 meta-analysis suggests <span class="diff-inline">moderate-to-large</span> effect sizes…`;
      state.answerEdited = true;
      els.unsavedDot.classList.add('visible');
      showToast('Answer edited — unsaved changes indicated.');
    });

    els.evalNote.addEventListener('input', () => {
      scheduleAutosave();
    });

    els.visPrivate.addEventListener('click', () => {
      els.visPrivate.classList.add('is-active');
      els.visPrivate.setAttribute('aria-pressed', 'true');
      els.visTeam.classList.remove('is-active');
      els.visTeam.setAttribute('aria-pressed', 'false');
    });

    els.visTeam.addEventListener('click', () => {
      if (!confirm('Team-visible notes require consent. Continue?')) return;
      els.visTeam.classList.add('is-active');
      els.visTeam.setAttribute('aria-pressed', 'true');
      els.visPrivate.classList.remove('is-active');
      els.visPrivate.setAttribute('aria-pressed', 'false');
      showToast('Note will be visible to your team.');
    });

    els.cotToggle.addEventListener('click', () => {
      const open = els.cotPanel.classList.toggle('view-hidden');
      const expanded = !open;
      els.cotToggle.setAttribute('aria-expanded', String(expanded));
      els.cotToggle.textContent = expanded ? '▼ Hide reasoning trace' : '▶ Show reasoning trace';
      if (expanded) {
        els.cotPanel.innerHTML = `
          <p><strong>A.</strong> Source reports pilot −8% cost (n=120).</p>
          <p><strong>B.</strong> Scale-up assumes linear rollout (often unstated).</p>
          <p><strong>C.</strong> Conclusion ~20% reduction — depends on B.</p>`;
      }
    });

    els.btnVersionHistory.addEventListener('click', () => showToast('Version history: v1 (original), v2 (your edit) — diff available.'));

    els.btnSignOff.addEventListener('click', () => {
      state.signOff = true;
      els.btnSignOff.disabled = true;
      els.btnSignOff.textContent = 'Signed off';
      showToast('Sign-off recorded for this high-impact task.');
    });

    els.btnCalibrate.addEventListener('click', () => {
      els.modalBackdrop.hidden = false;
      $('calibration-q').focus();
    });

    els.modalClose.addEventListener('click', () => {
      els.modalBackdrop.hidden = true;
    });

    els.modalBackdrop.addEventListener('click', (e) => {
      if (e.target === els.modalBackdrop) els.modalBackdrop.hidden = true;
    });

    els.modalSubmit.addEventListener('click', () => {
      const selected = document.querySelector('input[name="cal"]:checked');
      if (!selected) {
        showToast('Select how confident you feel before submitting.');
        return;
      }
      els.modalBackdrop.hidden = true;
      const optIn = els.telemetryOptIn.checked;
      showToast(
        optIn
          ? 'Calibration recorded with anonymized telemetry (opt-in).'
          : 'Calibration recorded locally — telemetry not shared.'
      );
      if (state.scenario === 'resume' || state.scenario === 'edge_medical') els.btnSignOff.disabled = false;
    });

    trapFocus(els.companion);
  }

  function init() {
    cacheElements();
    bindEvents();
    renderConcernTiles();
    els.autosaveStatus.textContent = '';
    loadScenario('research');
    els.companion.setAttribute('aria-hidden', 'true');
    els.modalBackdrop.hidden = true;
    els.toast.hidden = true;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
