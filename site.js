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
function sendMail(e) {
  e.preventDefault();
  const v = id => document.getElementById(id).value;
  location.href = `mailto:pietrocimino3@gmail.com?subject=${encodeURIComponent(v('oggetto'))}&body=${encodeURIComponent('Ciao, sono ' + v('nome') + ' ' + v('cognome') + '\n\n' + v('messaggio'))}`;
}
