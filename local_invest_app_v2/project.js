// Script für die Projektseite (project.html)

function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function renderProject() {
  const container = document.getElementById('project-detail');
  const id = parseInt(getQueryParam('id'), 10);
  const project = window.projects.find((p) => p.id === id);
  if (!project) {
    container.innerHTML = '<div class="empty-state">Projekt nicht gefunden.</div>';
    return;
  }
  const returnLabelMap = {
    niedrig: 'bis 3 %',
    mittel: '3–6 %',
    hoch: 'ab 6 %',
  };
  const categoryLabel = project.category.charAt(0).toUpperCase() + project.category.slice(1);
  const progressPercent = Math.round(project.progress * 100);

  container.innerHTML = `
    <article class="project-sheet">
      <div class="project-hero">
        <img class="project-cover" src="${project.image}" alt="${project.title}" />
        <div class="project-overview">
          <div class="project-tags">
            <span class="tag">${categoryLabel}</span>
            <span class="tag tag-return">${returnLabelMap[project.return] || project.return}</span>
            <span class="tag">${project.risk}</span>
          </div>
          <h2>${project.title}</h2>
          <p>${project.description}</p>
          <dl class="project-meta">
            <div>
              <dt>Zielsumme</dt>
              <dd>${project.target.toLocaleString('de-DE')} €</dd>
            </div>
            <div>
              <dt>Finanzierungsstand</dt>
              <dd>${progressPercent}%</dd>
            </div>
            <div>
              <dt>Impact-Fokus</dt>
              <dd>${project.impact}</dd>
            </div>
          </dl>
          <div class="progress-large">
            <div class="progress-bar" style="width: ${progressPercent}%"></div>
          </div>
          <div class="project-actions">
            <button class="btn primary" data-invest-id="${project.id}">Jetzt investieren</button>
            <a class="btn secondary" href="community.html">Community Updates</a>
          </div>
        </div>
      </div>
      <div class="project-body">
        <p><strong>Risikoprofil:</strong> ${project.risk} – wir begleiten Reporting, Sicherheiten und Kommunikationsplan.</p>
        <p>Nach erfolgreicher Platzierung erhältst du regelmäßige Fortschrittsupdates und Impact-Reports direkt in deinem Portfolio.</p>
      </div>
    </article>
  `;

  const investButton = container.querySelector('[data-invest-id]');
  investButton.addEventListener('click', () => investInProject(project.id));
}

function investInProject(id) {
  const target = `invest.html?id=${id}`;
  const user = window.LocalInvestStore.getCurrentUser();
  if (!user) {
    window.LocalInvestStore.requireAuth(target);
    return;
  }
  window.location.href = target;
}

document.addEventListener('DOMContentLoaded', renderProject);
