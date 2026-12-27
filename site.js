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
const altri = document.getElementById('altri');
if (altri) {
  const shown = [...document.querySelectorAll('.project a')].map(a => a.href.toLowerCase());
  fetch('https://api.github.com/users/piecimino/repos?sort=pushed&per_page=30')
    .then(r => r.ok ? r.json() : [])
    .then(list => list.filter(r => !r.fork && !shown.includes(r.html_url.toLowerCase())).forEach(r => {
      const li = el('li', '', altri.querySelector('ul'));
      el('a', r.name, li).href = r.html_url;
      el('span', [r.description, r.language].filter(Boolean).join(', '), li);
      altri.hidden = false;
    }))
    .catch(() => {});
}
function sendMail(e) {
  e.preventDefault();
  const v = id => document.getElementById(id).value;
  location.href = `mailto:pietrocimino3@gmail.com?subject=${encodeURIComponent(v('oggetto'))}&body=${encodeURIComponent('Ciao, sono ' + v('nome') + ' ' + v('cognome') + '\n\n' + v('messaggio'))}`;
}
