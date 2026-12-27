/* The apps that are in the App Store, from apps.json. No cookies, nothing is stored or sent. */
const $ = q => document.querySelector(q);
const el = (tag, kind, text) => { const e = document.createElement(tag); if (kind) e.className = kind; if (text) e.textContent = text; return e; };
const link = (href, text, kind) => { const a = el('a', kind, text); a.href = href; return a; };
if (!document.documentElement.dataset.sign) $('.toy').classList.add('flat');
fetch('apps.json').then(r => r.json()).then(apps => {
  if (!apps.length) return;
  for (const a of apps) {
    const s = el('section', 'app'), h = el('header'), i = el('img'), n = el('nav'), shots = el('div', 'shots'); for (const c of ['bg', 'ink', 'hot']) s.style.setProperty('--' + c, a[c]);
    i.src = a.id + '.png'; i.alt = ''; h.append(i, el('h2', '', a.name)); s.append(h, el('p', 'line', a.line), el('p', '', a.text), el('p', 'on', a.on));
    shots.tabIndex = 0; shots.setAttribute('role', 'group'); shots.setAttribute('aria-label', 'Pictures from ' + a.name); for (const p of a.pictures) { const m = el('img'); m.src = p.file; m.alt = p.what; m.loading = 'lazy'; shots.append(m); }
    if (a.pictures.length) s.append(shots); n.append(link(a.store, 'Get it in the App Store', 'get'), link(a.id + '.html', 'Support'), link(a.id + '-privacy.html', 'Privacy')); s.append(n); $('#apps').append(s);
  }
}).catch(() => {});
