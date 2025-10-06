// Script für die Portfolioseite

const RETURN_FACTORS = {
  niedrig: 0.03,
  mittel: 0.045,
  hoch: 0.07,
};

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('de-DE');
}

function getProjectById(id) {
  return window.projects.find((project) => project.id === id);
}

function calculateStats(investments) {
  return investments.reduce(
    (acc, item) => {
      acc.totalInvested += item.amount;
      acc.count += 1;
      const project = getProjectById(item.projectId);
      if (project) {
        const factor = RETURN_FACTORS[project.return] || 0.04;
        acc.estimatedReturn += item.amount * factor;
        acc.categories.add(project.category);
      }
      return acc;
    },
    { totalInvested: 0, estimatedReturn: 0, count: 0, categories: new Set() }
  );
}

function renderHeader(user, stats) {
  const header = document.getElementById('portfolio-header');
  const firstName = user.firstName || 'Investor:in';
  const joinDate = new Date(user.createdAt).toLocaleDateString('de-DE', {
    year: 'numeric',
    month: 'short',
  });

  header.innerHTML = `
    <div class="portfolio-user-meta">
      <h3>Hallo ${firstName}</h3>
      <span>Mitglied seit ${joinDate}</span>
      <span>${stats.count} aktive Investments · ${stats.categories.size} Kategorien</span>
    </div>
    <div class="portfolio-actions">
      <button id="logout-button" type="button" class="btn secondary">Abmelden</button>
      <a class="btn primary" href="index.html">Weitere Projekte entdecken</a>
    </div>
  `;

  document.getElementById('logout-button').addEventListener('click', () => {
    window.LocalInvestStore.logout();
    window.location.href = 'auth.html';
  });
}

function renderStats(stats) {
  const statsContainer = document.getElementById('portfolio-stats');
  statsContainer.innerHTML = '';

  const cards = [
    {
      label: 'Gesamt investiert',
      value: `${stats.totalInvested.toLocaleString('de-DE', { minimumFractionDigits: 2 })} €`,
    },
    {
      label: 'Geschätzte Jahresrendite',
      value: `${stats.estimatedReturn.toLocaleString('de-DE', { minimumFractionDigits: 2 })} €`,
    },
    {
      label: 'Investments',
      value: stats.count.toString(),
    },
    {
      label: 'Diversifikation',
      value: `${stats.categories.size} Kategorien`,
    },
  ];

  cards.forEach((card) => {
    const statCard = document.createElement('div');
    statCard.className = 'stat-card';
    statCard.innerHTML = `
      <span class="stat-number">${card.value}</span>
      <span class="stat-label">${card.label}</span>
    `;
    statsContainer.appendChild(statCard);
  });
}

function renderEmptyState(container) {
  container.innerHTML = `
    <div class="portfolio-empty">
      <p>Du hast noch keine Investitionen getätigt.</p>
      <div class="portfolio-actions" style="margin-top:0.75rem;">
        <a class="btn primary" href="index.html">Jetzt Projekte entdecken</a>
      </div>
    </div>
  `;
}

function renderInvestments(container, investments) {
  const list = document.createElement('div');
  list.className = 'portfolio-list';

  const paymentLabels = {
    paypal: 'PayPal',
    karte: 'Kreditkarte',
    klarna: 'Klarna',
  };

  investments
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .forEach((entry) => {
      const project = getProjectById(entry.projectId);
      const item = document.createElement('div');
      item.className = 'portfolio-item';

      const title = document.createElement('div');
      title.className = 'portfolio-item-title';
      title.textContent = project ? project.title : 'Unbekanntes Projekt';

      const metaRow = document.createElement('div');
      metaRow.className = 'portfolio-item-meta';
      metaRow.textContent = `${entry.amount.toLocaleString('de-DE', {
        minimumFractionDigits: 2,
      })} € · ${formatDate(entry.createdAt)}`;

      const detailRow = document.createElement('div');
      detailRow.className = 'portfolio-item-meta';
      const impact = project ? project.impact : 'Impact unbekannt';
      const paymentMethod = paymentLabels[entry.paymentMethod] || entry.paymentMethod || 'Zahlungsmittel n/a';
      detailRow.textContent = project
        ? `${project.category.toUpperCase()} · Impact: ${impact} · ${paymentMethod}`
        : `Keine Projektdetails verfügbar · ${paymentMethod}`;

      item.append(title, metaRow, detailRow);
      list.appendChild(item);
    });

  container.appendChild(list);
}

function loadPortfolio() {
  const user = window.LocalInvestStore.requireAuth('profile.html');
  if (!user) return;
  const container = document.getElementById('portfolio-container');
  const investments = window.LocalInvestStore.getInvestmentsByUser(user.id);

  if (investments.length === 0) {
    renderHeader(user, { count: 0, categories: new Set(), totalInvested: 0, estimatedReturn: 0 });
    document.getElementById('portfolio-stats').innerHTML = '';
    renderEmptyState(container);
    return;
  }

  const stats = calculateStats(investments);
  renderHeader(user, stats);
  renderStats(stats);

  container.innerHTML = '';
  renderInvestments(container, investments);
}

document.addEventListener('DOMContentLoaded', loadPortfolio);
