/** Renders edge-case alert cards into the companion panel */
window.EdgeRenderer = {
  render(alert) {
    if (!alert) return '';

    const mod = `edge-alert--${alert.type}`;
    let body = '';

    if (alert.type === 'uncertainty') {
      body = `
        <div class="breakdown">
          <h4 class="breakdown-heading">Breakdown</h4>
          <div class="breakdown-block majority">
            <strong>Majority view (${alert.majority.count} sources)</strong>
            <p>${alert.majority.claim}</p>
            <div class="source-chips">${alert.majority.sources.map((s) => `<span class="source-chip">${s}</span>`).join('')}</div>
          </div>
          <div class="breakdown-block minority">
            <strong>Minority view (${alert.minority.count} source)</strong>
            <p>${alert.minority.claim}</p>
            <div class="source-chips">${alert.minority.sources.map((s) => `<span class="source-chip">${s}</span>`).join('')}</div>
            ${alert.minority.note ? `<p class="source-note">${alert.minority.note}</p>` : ''}
          </div>
        </div>`;
    }

    if (alert.type === 'reasoning') {
      body = `
        <div class="breakdown">
          <h4 class="breakdown-heading">What's missing</h4>
          <ul class="edge-list">${alert.missing.map((m) => `<li>${m}</li>`).join('')}</ul>
        </div>
        <p class="impact-line"><strong>Impact:</strong> ${alert.impact}</p>`;
    }

    if (alert.type === 'confidence') {
      body = `
        <div class="breakdown">
          <h4 class="breakdown-heading">Evidence</h4>
          ${alert.evidence
            .map(
              (e) => `
            <div class="evidence-row">
              <span class="evidence-label">${e.label}</span>
              <span>${e.text}</span>
            </div>`
            )
            .join('')}
        </div>`;
    }

    if (alert.type === 'domain') {
      body = `
        <div class="breakdown">
          <h4 class="breakdown-heading">Enhanced checks automatically enabled</h4>
          <ul class="edge-checklist">${alert.checks.map((c) => `<li>${c}</li>`).join('')}</ul>
        </div>`;
    }

    const guidance = alert.guidance
      ? `<p class="guidance-block">${alert.type === 'confidence' ? '<strong>Recommendation:</strong> ' : ''}${alert.guidance}</p>`
      : '';

    const actions =
      alert.actions && alert.actions.length
        ? `<div class="edge-actions">${alert.actions
            .map(
              (a) =>
                `<button type="button" class="btn ${a.primary ? 'btn-primary' : ''}" data-edge-action="${a.id}">${a.label}</button>`
            )
            .join('')}</div>`
        : '';

    return `
      <article class="edge-alert ${mod}" role="alert" aria-labelledby="edge-alert-title">
        <div class="edge-alert__head">
          <span class="edge-alert__icon" aria-hidden="true">${alert.icon}</span>
          <div>
            <h3 class="edge-alert__title" id="edge-alert-title">${alert.title}</h3>
            <p class="edge-alert__claim">${alert.claim}</p>
          </div>
        </div>
        ${body}
        ${guidance}
        ${actions}
      </article>`;
  },

  bind(container, handlers) {
    if (!container) return;
    container.querySelectorAll('[data-edge-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.edgeAction;
        if (handlers[id]) handlers[id]();
        else if (handlers.default) handlers.default(id, btn.textContent);
      });
    });
  },
};
