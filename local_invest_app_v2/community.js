// Script für die Community-Seite

function createPostEntry(post) {
  const entry = document.createElement('article');
  entry.className = 'post-entry';

  const authorEl = document.createElement('div');
  authorEl.className = 'post-author';
  authorEl.textContent = post.author || 'Anonymer Nutzer';

  const metaEl = document.createElement('div');
  metaEl.className = 'post-meta';
  metaEl.textContent = new Date(post.date).toLocaleString('de-DE');

  const textEl = document.createElement('div');
  textEl.className = 'post-text';
  textEl.textContent = post.text;

  entry.append(authorEl, metaEl, textEl);
  return entry;
}

function loadPosts() {
  const postList = document.getElementById('post-list');
  const posts = JSON.parse(localStorage.getItem('communityPosts') || '[]');
  postList.innerHTML = '';
  if (posts.length === 0) {
    postList.innerHTML = '<div class="empty-state">Noch keine Beiträge. Starte die Diskussion!</div>';
    return;
  }
  posts
    .slice()
    .reverse()
    .forEach((post) => {
      postList.appendChild(createPostEntry(post));
    });
}

function addPost(e) {
  e.preventDefault();
  const textArea = document.getElementById('post-text');
  const text = textArea.value.trim();
  if (!text) return;
  const posts = JSON.parse(localStorage.getItem('communityPosts') || '[]');
  posts.push({ text: text, date: new Date().toISOString(), author: 'Du' });
  localStorage.setItem('communityPosts', JSON.stringify(posts));
  textArea.value = '';
  loadPosts();
}

function loadRanking() {
  const regionList = document.getElementById('region-list');
  const regions = [
    { name: 'Heilbronn', score: 92 },
    { name: 'Stuttgart', score: 85 },
    { name: 'Mannheim', score: 78 },
    { name: 'Karlsruhe', score: 72 },
    { name: 'Heidelberg', score: 65 },
    { name: 'Ulm', score: 58 },
    { name: 'Freiburg', score: 54 },
    { name: 'Tübingen', score: 50 },
    { name: 'Konstanz', score: 45 },
    { name: 'Pforzheim', score: 40 },
  ];
  regionList.innerHTML = '';
  regions.forEach((region) => {
    const li = document.createElement('li');
    const nameSpan = document.createElement('span');
    nameSpan.textContent = region.name;
    const scoreSpan = document.createElement('strong');
    scoreSpan.textContent = `${region.score} Punkte`;
    li.append(nameSpan, scoreSpan);
    regionList.appendChild(li);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadPosts();
  loadRanking();
  document.getElementById('post-form').addEventListener('submit', addPost);
});
