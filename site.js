function el(tag, text, parent) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  parent.appendChild(e);
  return e;
}
const box = document.getElementById('posts');
if (box && typeof POST !== 'undefined' && POST.length) {
  box.textContent = '';
  POST.forEach(p => {
    const a = el('article', '', box);
    el('h2', p.titolo, a);
    el('p', p.data, a).className = 'tech';
    if (p.immagine) { const i = el('img', '', a); i.src = p.immagine; i.alt = p.titolo; }
    el('p', p.testo, a).className = 'text';
    if (p.link) el('a', 'Apri il link', a).href = p.link;
  });
}
// PROGETTI AUTOMATICI: ogni repository pubblico diventa una scheda.
const UTENTE = 'piecimino';
const ESCLUDI = ['piecimino', 'pietro-cimino', 'piecimino.github.io', 'prova'];
const lista = document.getElementById('lista-progetti');
if (lista) {
  const nome = url => url.replace(/\/$/, '').split('/').pop().toLowerCase();
  const presenti = [...lista.querySelectorAll('.project a')].map(a => nome(a.href));
  fetch(`https://api.github.com/users/${UTENTE}/repos?sort=pushed&per_page=100`)
    .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(repos => repos
      .filter(r => !r.fork && !presenti.includes(r.name.toLowerCase()) && !ESCLUDI.includes(r.name.toLowerCase()))
      .forEach(r => {
        const card = el('article', '', lista);
        card.className = 'project';
        const img = el('img', '', card);
        img.alt = 'Anteprima di ' + r.name;
        img.loading = 'lazy';
        img.onerror = () => { img.onerror = null; img.src = `https://opengraph.githubassets.com/1/${r.full_name}`; };
        img.src = `https://raw.githubusercontent.com/${r.full_name}/${r.default_branch}/screenshot.png`;
        const testo = el('div', '', card);
        el('h2', r.name.replace(/[-_]/g, ' '), testo);
        el('p', r.description || 'Il codice e i dettagli del progetto sono su GitHub.', testo);
        el('p', [r.language, ...(r.topics || [])].filter(Boolean).join(', '), testo).className = 'tech';
        const p = el('p', '', testo);
        p.className = 'links';
        el('a', 'Codice su GitHub', p).href = r.html_url;
      }))
    .catch(() => {
      el('a', 'Vedi tutti i progetti su GitHub', el('p', '', lista)).href = `https://github.com/${UTENTE}?tab=repositories`;
    });
}
function sendMail(e) {
  e.preventDefault();
  const v = id => document.getElementById(id).value;
  location.href = `mailto:pietrocimino3@gmail.com?subject=${encodeURIComponent(v('oggetto'))}&body=${encodeURIComponent('Ciao, sono ' + v('nome') + ' ' + v('cognome') + '\n\n' + v('messaggio'))}`;
}
