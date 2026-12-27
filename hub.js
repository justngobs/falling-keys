'use strict';
const $ = (id) => document.getElementById(id);
const PER_PAGE = 6;
const read = (k) => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
// Best stars for a game. Falling Keys keeps its own, song by song.
function starsFor(g) {
  if (g.code) return read('sg.best')[g.id] || 0;
  const b = read('fk.best');
  return Math.max(0, ...Object.values(b.slow || {}), ...Object.values(b.fast || {}));
}
let swiped = false;
// Six games picked by chance.
let lucky = [];
function mix() { lucky = [...GAMES].sort(() => Math.random() - .5).slice(0, PER_PAGE); }
mix();

// The address keeps the place, so the phone's back button works: #music/1 is Music, page 2.
function place() {
  const [id, n] = location.hash.slice(1).split('/');
  const cat = CATEGORIES.find((c) => c.id === id) || (id === 'surprise' ? { id, name: 'Surprise!' } : null);
  const games = !cat ? [] : cat.id === 'surprise' ? lucky : GAMES.filter((g) => g.cat === cat.id);
  const pages = Math.max(1, Math.ceil(games.length / PER_PAGE));
  return { cat, games, pages, page: Math.min(pages - 1, Math.max(0, parseInt(n, 10) || 0)) };
}
function tile(html, onclick, colour, extra = '') {
  const b = document.createElement('button');
  b.className = 'tile ' + extra;
  if (colour) b.style.setProperty('--c', colour);
  b.innerHTML = html;
  b.onclick = () => { if (!swiped) onclick(); };
  return b;
}
const face = (x) => `<span class="pic">${x.pic}</span><span class="name">${x.name}</span>`;

function draw() {
  const { cat, games, pages, page } = place();
  $('title').textContent = cat ? cat.name : 'Sunny Games';
  $('back').hidden = !cat;
  $('info').hidden = !!cat;
  $('pager').hidden = pages < 2;
  $('tiles').className = cat ? 'games' : 'cats';
  $('tiles').replaceChildren(...(cat
    ? games.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((g) => {
      const n = starsFor(g);
      return tile(`${face(g)}<span class="flag">${'⭐'.repeat(n)}</span>`, () => { location.href = g.url; });
    })
    : [tile(face({ pic: '🎁', name: 'Surprise!' }), () => { mix(); location.hash = 'surprise'; }, '', 'ready'),
      ...CATEGORIES.map((c) => tile(face(c), () => { location.hash = c.id; }, c.colour))]));
  $('dots').innerHTML = Array.from({ length: pages }, (_, i) => `<i${i === page ? ' class="on"' : ''}></i>`).join('');
}
function turn(by) {
  const { cat, pages, page } = place();
  if (!cat || pages < 2) return;
  history.replaceState(null, '', `#${cat.id}/${(page + by + pages) % pages}`);
  draw();
}
addEventListener('hashchange', draw);
$('back').onclick = () => { location.hash = ''; };
$('prev').onclick = () => turn(-1);
$('next').onclick = () => turn(1);
$('info').onclick = () => { $('about').hidden = false; $('clear').textContent = 'Clear all stars'; sure = false; };
let sure = false;   // clearing takes two taps, so that a child does not do it by accident
$('clear').onclick = (e) => {
  e.stopPropagation();
  if (sure) { localStorage.removeItem('sg.best'); localStorage.removeItem('fk.best'); localStorage.removeItem('fk.won'); draw(); }
  $('clear').textContent = sure ? 'Stars cleared' : 'Tap again to clear';
  sure = !sure;
};
$('count').textContent = `${GAMES.length} games to learn, play and make things. Each one talks, so nobody has to read.`;
for (const s of document.querySelectorAll('.sheet')) s.onclick = (e) => { if (e.target === s || e.target.closest('button')) s.hidden = true; };
addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') turn(1);
  if (e.key === 'ArrowLeft') turn(-1);
  if (e.key === 'Escape') {
    const open = document.querySelector('.sheet:not([hidden])');
    if (open) open.hidden = true; else if (location.hash) location.hash = '';
  }
});
// Swiping turns the page.
let from = null;
$('tiles').addEventListener('pointerdown', (e) => { from = e.clientX; swiped = false; });
$('tiles').addEventListener('pointerup', (e) => {
  if (from === null) return;
  const d = e.clientX - from;
  from = null;
  if (Math.abs(d) > 60) { swiped = true; turn(d < 0 ? 1 : -1); }
});
for (const t of ['touchmove', 'gesturestart', 'gesturechange', 'wheel']) document.addEventListener(t, (e) => e.preventDefault(), { passive: false });
for (const t of ['contextmenu', 'dblclick', 'selectstart', 'dragstart']) document.addEventListener(t, (e) => e.preventDefault());

/* ---------- install button (for the grown-up) ---------- */
// Chrome and Edge offer an install prompt. iPhones do not, so show the steps there.
const installed = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone || 'Capacitor' in window;
const iphone = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let installPrompt = null;
addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  installPrompt = e;
  $('install').hidden = false;
});
addEventListener('appinstalled', () => { $('install').hidden = true; });
if (iphone && !installed && isSecureContext) $('install').hidden = false;
$('install').onclick = async () => {
  if (!installPrompt) { $('iphone').hidden = false; return; }
  const p = installPrompt;
  installPrompt = null;   // a prompt can only be used once
  $('install').hidden = true;
  p.prompt();
};

addEventListener('pageshow', draw);
draw();
if ('serviceWorker' in navigator && !('Capacitor' in window)) navigator.serviceWorker.register('sw.js').catch(() => {});
