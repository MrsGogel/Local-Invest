// Script für die Startseite (index.html)
// Wir nutzen die global definierte projects-Variable aus data.js.

function renderProjects() {
  const listEl = document.getElementById('project-list');
  listEl.innerHTML = '';
  const themeFilter = document.getElementById('filter-theme').value;
  const returnFilter = document.getElementById('filter-return').value;
  window.projects
    .filter((p) => {
      const matchTheme =
        themeFilter === 'alle' || p.category === themeFilter;
      let matchReturn = true;
      if (returnFilter === 'niedrig') matchReturn = p.return === 'niedrig';
      if (returnFilter === 'mittel') matchReturn = p.return === 'mittel';
      if (returnFilter === 'hoch') matchReturn = p.return === 'hoch';
      return matchTheme && matchReturn;
    })
    .forEach((project) => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        <img src="${project.image}" alt="${project.title}" />
        <div class="content">
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="meta">
            <div><strong>Ziel:</strong> ${project.target.toLocaleString()} €</div>
            <div class="progress"><div class="progress-bar" style="width: ${
              project.progress * 100
            }%"></div></div>
            <div><strong>Risiko:</strong> ${project.risk}</div>
            <div><strong>Impact:</strong> ${project.impact}</div>
          </div>
          <button onclick="openProject(${project.id})">Details &amp; Investieren</button>
        </div>
      `;
      listEl.appendChild(card);
    });
}

function openProject(id) {
  window.location.href = `project.html?id=${id}`;
}

document.addEventListener('DOMContentLoaded', () => {
  renderProjects();
  document
    .getElementById('filter-theme')
    .addEventListener('change', renderProjects);
  document
    .getElementById('filter-return')
    .addEventListener('change', renderProjects);
});