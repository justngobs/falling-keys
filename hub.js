'use strict';
const $ = (id) => document.getElementById(id);
let swiped = false;
// Six games picked by chance.
let lucky = [];
function mix() { lucky = UI.games().sort(() => Math.random() - .5).slice(0, 6); }
mix();

// The address keeps the place, so the phone's back button works: #music/1 is Music, page 2.
const SPECIAL = { surprise: { id: 'surprise', name: 'Surprise!', colour: '#ff6fae' }, stickers: { id: 'stickers', name: 'My stickers', colour: '#7a5cf0' } };
function place() {
  const [id, n] = location.hash.slice(1).split('/');
  const cat = CATEGORIES.find((c) => c.id === id) || SPECIAL[id] || null, book = id === 'stickers';
  const games = !cat ? [] : book ? GAMES : id === 'surprise' ? lucky : UI.games(cat.id), size = book ? 20 : 6;
  const pages = Math.max(1, Math.ceil(games.length / size));
  const page = Math.min(pages - 1, Math.max(0, parseInt(n, 10) || 0));
  return { cat, book, pages, page, games: games.slice(page * size, (page + 1) * size) };
}
function button(cls, html, onclick, label) {
  const b = document.createElement('button');
  b.className = cls;
  b.innerHTML = html;
  if (label) b.setAttribute('aria-label', label);
  b.onclick = () => { if (!swiped) onclick(); };
  return b;
}
const face = (x) => `<span class="pic">${x.pic}</span><span class="name">${x.name}</span>`;
function play(g) {
  try { sessionStorage.setItem('sg.shelf', '1'); } catch {}
  location.href = g.url;
}
// What Sunny suggests: the last game again, or a new one each time.
let idea = null;
function suggest() {
  const last = UI.last();
  const fresh = UI.games().filter((g) => !UI.stars(g) && g !== last);
  const again = last && !idea && UI.games().includes(last);
  const g = again ? last : (fresh.length ? fresh : UI.games())[Math.floor(Math.random() * (fresh.length || UI.games().length))];
  idea = g;
  $('now').querySelector('.pic').textContent = g.pic;
  $('now').querySelector('small').textContent = again ? 'Play again' : 'Try this one';
  $('now').querySelector('b').textContent = g.name;
  $('now').setAttribute('aria-label', `Play ${g.name}`);
  $('now').onclick = () => play(g);
}
function draw(slide = 0) {
  const { cat, book, games, pages, page } = place();
  document.body.className = cat ? 'shelf' : 'front';
  document.body.style.setProperty('--c', cat ? cat.colour : '#38a3ff');
  $('title').textContent = cat ? cat.name : 'Sunny Games';
  $('back').hidden = !cat;
  $('info').hidden = $('hello').hidden = !!cat;
  $('have').textContent = book ? `${UI.stickers()} / ${GAMES.length}` : UI.stickers();
  $('pager').hidden = pages < 2;
  const t = $('tiles');
  t.className = book ? 'stickers' : cat ? 'games' : 'cats';
  t.replaceChildren(...(book
    ? games.map((g) => button('sticker' + (UI.stars(g) ? ' got' : ''), `<span class="pic">${g.pic}</span>`, () => play(g), `${g.name}, ${UI.stars(g) ? 'sticker earned' : 'not yet'}`))
    : cat
    ? games.map((g) => {
      const n = UI.stars(g);
      const l = g.code ? UI.level(g.id) : 1;
      return button('tile', `${face(g)}${l > 1 ? `<span class="lv">${l}</span>` : ''}<span class="flag">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}">⭐</i>`).join('')}</span>`, () => play(g), `${g.name}, ${l > 1 ? `level ${l}, ` : ''}${n} of 3 stars`);
    })
    : [button('tile gift', face({ pic: '🎁', name: 'Surprise!' }), () => { mix(); go('surprise', 'Surprise!'); }),
      ...CATEGORIES.map((c) => { const b = button('tile', face(c), () => go(c.id, c.name)); b.style.setProperty('--c', c.colour); return b; })]));
  $('dots').innerHTML = Array.from({ length: pages }, (_, i) => `<i${i === page ? ' class="on"' : ''}></i>`).join('');
  if (slide && t.animate) t.animate([{ transform: `translateX(${slide * 40}%)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 220, easing: 'ease-out' });
}
function tick() { if (Sound.ctx) Sound.note(72, .35); }
function go(id, words) { tick(); if (words) UI.say(words); location.hash = id; }
function turn(by) {
  const { cat, pages, page } = place();
  if (!cat || pages < 2) return;
  tick();
  history.replaceState(null, '', `#${cat.id}/${(page + by + pages) % pages}`);
  draw(by);
}
addEventListener('hashchange', () => draw());
$('back').onclick = () => { tick(); location.hash = ''; };
$('book').onclick = () => { if (place().book) { location.hash = ''; return; } go('stickers', 'Here are your stickers!'); };
$('prev').onclick = () => turn(-1);
$('next').onclick = () => turn(1);

/* ---------- Sunny ---------- */
const HELLO = ['Hello! I am Sunny. What shall we play?', 'Tap a picture to play!', 'How about this one?', 'You can do it!', 'That tickles!'];
let greeted = 0;
const voice = UI.load('home').catch(() => {});
$('sunny').onclick = async () => {
  UI.unlock();
  const n = greeted++ % HELLO.length;
  $('sunny').classList.remove('hop'); void $('sunny').offsetWidth; $('sunny').classList.add('hop');
  if (n === 2) suggest();
  await voice;
  $('sunny').classList.add('talks');
  await UI.say(HELLO[n]);
  $('sunny').classList.remove('talks');
};
// In the app Sunny may speak at once. A web page has to wait for the first tap.
if (IN_APP && !location.hash) setTimeout(() => { let been; try { been = sessionStorage.getItem('sg.hello'); sessionStorage.setItem('sg.hello', '1'); } catch {} if (!been) $('sunny').click(); }, 700);

/* ---------- for grown-ups ---------- */
// A sum keeps small children out of the settings.
$('info').onclick = () => {
  tick();
  const a = 6 + Math.floor(Math.random() * 4), b = 3 + Math.floor(Math.random() * 6), right = a * b, all = new Set([right]);
  while (all.size < 6) all.add(right + Math.floor(Math.random() * 25) - 12 || 1);
  $('sum').textContent = `What is ${a} × ${b}?`;
  $('answers').replaceChildren(...[...all].filter((x) => x > 0).sort((x, y) => x - y).map((x) => { const e = document.createElement('button'); e.textContent = x; e.onclick = () => { $('gate').hidden = true; if (x === right) settings(); }; return e; }));
  $('gate').hidden = false;
};
let sure = false;   // clearing takes two taps, so that nobody does it by accident
function settings() {
  sure = false;
  $('about').hidden = false;
  $('clear').textContent = 'Clear all stars';
  counts();
}
function counts() {
  const n = UI.games().length;
  $('count').innerHTML = `<b>${UI.stickers()}</b> of ${GAMES.length} stickers earned. ${n === GAMES.length ? `Showing all ${n} games.` : `Showing ${n} of ${GAMES.length} games.`}`;
  $('ages').replaceChildren(...Object.entries(UI.AGES).map(([id, [name]]) => { const b = document.createElement('button'); b.textContent = name; b.setAttribute('aria-pressed', UI.set.age === id); b.onclick = () => { UI.choose('age', id); mix(); idea = null; suggest(); counts(); draw(); }; return b; }));
  for (const id of ['voice', 'sounds']) { $(id).setAttribute('aria-checked', UI.set[id]); $(id).onclick = () => { UI.choose(id, !UI.set[id]); counts(); tick(); }; }
}
$('clear').onclick = () => {
  if (sure) { for (const k of ['sg.best', 'sg.levels', 'fk.best', 'fk.won', 'sg.last']) localStorage.removeItem(k); draw(); counts(); }
  $('clear').textContent = sure ? 'Stars cleared' : 'Tap again to clear';
  sure = !sure;
};
for (const s of document.querySelectorAll('.sheet')) s.onclick = (e) => { if (e.target === s || e.target.closest('.shut')) s.hidden = true; };

// The phone's back button. False means: nothing left to close, so leave the app.
function goBack() {
  const open = document.querySelector('.sheet:not([hidden])');
  if (open) { open.hidden = true; return true; }
  if (location.hash) { location.hash = ''; return true; }
  return false;
}
addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight') turn(1);
  if (e.key === 'ArrowLeft') turn(-1);
  if (e.key === 'Escape') goBack();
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

/* ---------- install button (for the grown-up) ---------- */
// Chrome and Edge offer an install prompt. iPhones do not, so show the steps there.
const installed = matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches || navigator.standalone || IN_APP;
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

addEventListener('pageshow', (e) => { if (e.persisted) { suggest(); draw(); } });
suggest();
draw();
