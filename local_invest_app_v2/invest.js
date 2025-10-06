// Script für die Investitionsseite

function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function loadProject() {
  const container = document.getElementById('invest-container');
  const id = parseInt(getQueryParam('id'), 10);
  const project = window.projects.find((p) => p.id === id);
  if (!project) {
    container.innerHTML = '<div class="empty-state">Projekt nicht gefunden.</div>';
    return;
  }

  const redirectTarget = `${window.location.pathname.split('/').pop()}${window.location.search}`;
  const currentUser = window.LocalInvestStore.getCurrentUser();
  if (!currentUser) {
    window.LocalInvestStore.requireAuth(redirectTarget);
    return;
  }

  const returnLabelMap = {
    niedrig: 'bis 3 %',
    mittel: '3–6 %',
    hoch: 'ab 6 %',
  };

  container.innerHTML = `
    <article class="invest-card">
      <header class="invest-header">
        <h2>Investiere in: ${project.title}</h2>
        <p>${project.description}</p>
      </header>
      <dl class="invest-meta">
        <div>
          <dt>Zielsumme</dt>
          <dd>${project.target.toLocaleString('de-DE')} €</dd>
        </div>
        <div>
          <dt>Renditeerwartung</dt>
          <dd>${returnLabelMap[project.return] || project.return}</dd>
        </div>
        <div>
          <dt>Risiko</dt>
          <dd>${project.risk}</dd>
        </div>
        <div>
          <dt>Impact-Fokus</dt>
          <dd>${project.impact}</dd>
        </div>
      </dl>
      <form id="invest-form" class="invest-form">
        <div class="form-field">
          <label for="amount">Betrag (in €)</label>
          <input type="number" id="amount" min="50" step="50" value="50" required />
        </div>
        <div class="form-field">
          <label for="payment">Zahlungsart</label>
          <select id="payment" required>
            <option value="paypal">PayPal</option>
            <option value="karte">Kreditkarte</option>
            <option value="klarna">Klarna</option>
          </select>
        </div>
        <div class="form-actions">
          <button type="submit" class="btn primary">Investition abschließen</button>
          <span class="hint">Ab 50&nbsp;€ in 50er-Schritten investierbar.</span>
        </div>
      </form>
      <div id="confirmation" class="form-confirmation" hidden></div>
    </article>
  `;

  const form = document.getElementById('invest-form');
  const confirmation = document.getElementById('confirmation');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const amount = parseFloat(document.getElementById('amount').value);
    const payment = document.getElementById('payment').value;

    window.LocalInvestStore.addInvestment(currentUser.id, {
      projectId: project.id,
      amount,
      paymentMethod: payment,
    });

    confirmation.hidden = false;
    confirmation.innerHTML = `
      <p>Vielen Dank, ${currentUser.firstName}! Deine Investition von <strong>${amount.toLocaleString('de-DE')} €</strong> in <strong>${project.title}</strong> wurde gespeichert.</p>
      <p><a class="link-inline" href="profile.html">Zu meinen Invests</a></p>
    `;
    form.reset();
    document.getElementById('amount').value = '50';
  });
}

document.addEventListener('DOMContentLoaded', loadProject);
