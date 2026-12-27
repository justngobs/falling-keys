'use strict';
const $ = (id) => document.getElementById(id);
const COLOURS = ['#ff5a5f', '#ff9f1c', '#ffd93b', '#3ecf6e', '#38a3ff', '#a66bff'];
const LETTERS = ['A', 'S', 'D', 'F', 'G', 'H'];
const EARLY = .6;           // a key can be caught this many seconds before it lands
const LATE = .7;            // still counts as good timing this long after it lands
const HINT_AFTER = 1.5;     // seconds a landed key waits before the hand shows up
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem('fk.' + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('fk.' + k, JSON.stringify(v)); } catch {} },
};
let speed = store.get('speed', 'slow') === 'fast' ? 'fast' : 'slow';
// Best stars for each song, kept apart for the turtle and the rabbit.
let best = store.get('best', null);
if (!best || typeof best !== 'object') {
  best = { slow: {}, fast: {} };
  for (const id of Object.keys(store.get('won', {}) || {})) best.slow[id] = 1;   // from the first version
}
for (const v of ['slow', 'fast']) best[v] = best[v] || {};
const total = (v) => SONGS.reduce((n, s) => n + (best[v][s.id] || 0), 0);
const stars = (n) => [1, 2, 3].map((i) => `<span${i > n ? ' class="off"' : ''}>⭐</span>`).join('');
const PER_PAGE = 6, PAGES = Math.ceil(SONGS.length / PER_PAGE);
let page = 0;
let song = null, game = null, frame = 0, box = {};
const canvas = $('sky'), g = canvas.getContext('2d');

/* ---------- screens ---------- */
function show(id) {
  for (const s of ['home', 'play', 'done']) $(s).hidden = s !== id;
  if (document.activeElement) document.activeElement.blur();
}
function home() {
  stop();
  if (song) page = Math.floor(SONGS.indexOf(song) / PER_PAGE);
  shelf();
  show('home');
}
function shelf() {
  $('songs').replaceChildren(...SONGS.slice(page * PER_PAGE, (page + 1) * PER_PAGE).map((s) => {
    const b = document.createElement('button'), n = best[speed][s.id] || 0;
    b.className = 'song';
    b.setAttribute('aria-label', `${s.name}, ${n} of 3 stars`);
    b.innerHTML = `<span class="pic">${s.pic}</span><span class="name">${s.name}</span>
      <span class="dots">${s.keys.map((_, k) => `<i style="background:${COLOURS[k]}"></i>`).join('')}</span>
      <span class="best">${stars(n)}</span>`;
    b.onclick = () => { if (!swiped) start(SONGS.indexOf(s)); };
    return b;
  }));
  $('dots').innerHTML = Array.from({ length: PAGES }, (_, i) => `<i${i === page ? ' class="on"' : ''}></i>`).join('');
  for (const b of speeds) {
    const v = b.dataset.speed;
    b.setAttribute('aria-pressed', v === speed);
    b.setAttribute('aria-label', `${v === 'slow' ? 'Slow' : 'Faster'}, ${total(v)} stars`);
    b.querySelector('small').textContent = `⭐ ${total(v)}`;
  }
}
function turn(by) {
  page = (page + by + PAGES) % PAGES;
  shelf();
}
const speeds = [...$('speed').querySelectorAll('[data-speed]')];
function setSpeed(v) {
  speed = v;
  store.set('speed', v);
  shelf();
}

/* ---------- playing ---------- */
const FACE = '<svg viewBox="0 0 60 44"><g fill="#1d2b53"><circle cx="17" cy="14" r="6"/><circle cx="43" cy="14" r="6"/></g><g fill="#fff"><circle cx="19" cy="12" r="2"/><circle cx="45" cy="12" r="2"/></g><path d="M17 27q13 15 26 0" fill="none" stroke="#1d2b53" stroke-width="5" stroke-linecap="round"/></svg>';

function start(i) {
  stop();
  Sound.unlock();
  // So the phone's own back button goes to the songs, not out of the game.
  if (!history.state) history.pushState('play', '');
  song = SONGS[i];
  const unit = song.unit * (speed === 'fast' ? .52 : .74);
  $('keys').replaceChildren(...song.keys.map((_, k) => {
    const d = document.createElement('div');
    d.className = 'key';
    d.style.setProperty('--c', COLOURS[k]);
    d.innerHTML = `${FACE}<b>${LETTERS[k]}</b>`;
    return d;
  }));
  $('rider').textContent = song.pic;
  game = {
    index: i, unit, next: 0, waited: 0, onTime: 0, time: 0, over: false, bits: [],
    notes: song.notes.map((n) => ({ ...n, time: n.at * unit })),
  };
  Sound.prepare(song);
  show('play');
  layout();
  game.time = -box.fall;
  progress();
  last = performance.now();
  frame = requestAnimationFrame(tick);
}
function stop() {
  cancelAnimationFrame(frame);
  if (game) clearTimeout(game.timer);
  game = null;
  $('hand').className = '';
}
function progress() {
  const p = 100 * game.next / game.notes.length + '%';
  $('fill').style.width = p;
  $('rider').style.left = p;
}

function layout() {
  if (!game) return;
  const w = $('play').clientWidth, h = $('play').clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  const floor = $('keys').getBoundingClientRect().top;
  const lanes = [...$('keys').children].map((k) => {
    const r = k.getBoundingClientRect();
    return { x: r.left, w: r.width, mid: r.left + r.width / 2 };
  });
  // Tall screens get a longer fall, so the keys move at a similar gentle pace.
  const fall = Math.min(3.1, Math.max(1.9, floor / 190));
  const shortest = Math.min(...game.notes.slice(1).map((n, i) => n.time - game.notes[i].time));
  const pace = floor / fall;
  box = { w, h, floor, lanes, fall, pace, tile: Math.min(lanes[0].w * .95, 120, pace * shortest * .9) };
}

function press(lane) {
  if (!game || lane < 0 || lane >= song.keys.length) return;
  const el = $('keys').children[lane];
  el.classList.add('down');
  setTimeout(() => el.classList.remove('down'), 140);
  if (game.over) return Sound.note(song.keys[lane], .5);
  const n = game.notes[game.next];
  if (n.lane === lane && n.time - game.time <= EARLY) {
    Sound.note(n.midi);
    if (n.chord) Sound.chord(n.chord, game.unit * song.after);
    burst(lane, box.floor - (n.time - game.time) * box.pace - box.tile / 2);
    if (game.waited <= LATE) game.onTime++;
    game.next++;
    game.waited = 0;
    progress();
    if (game.next === game.notes.length) finish();
  } else {
    // Not this one yet: a quiet note, and nothing bad happens.
    Sound.note(song.keys[lane], .3);
  }
}
function finish() {
  game.over = true;
  // Finishing always earns a star. Good timing earns the second and third.
  const share = game.onTime / game.notes.length, n = share >= .85 ? 3 : share >= .5 ? 2 : 1;
  best[speed][song.id] = Math.max(n, best[speed][song.id] || 0);
  store.set('best', best);
  $('earned').innerHTML = stars(n);
  $('earned').setAttribute('aria-label', `${n} of 3 stars`);
  Sound.cheer();
  $('trophy').textContent = song.pic;
  // A short wait, so a tap meant for the last key cannot hit a button.
  game.timer = setTimeout(() => {
    const i = game.index;
    stop();
    $('next').onclick = () => start((i + 1) % SONGS.length);
    $('again').onclick = () => start(i);
    show('done');
  }, 1500);
}

function burst(lane, y) {
  const n = calm ? 4 : 14;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, v = 90 + Math.random() * 230;
    game.bits.push({ x: box.lanes[lane].mid, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 130, r: 7 + Math.random() * 11, life: 1, c: i % 3 ? COLOURS[lane] : '#fff' });
  }
}

let last = 0;
function tick(now) {
  if (!game) return;
  const dt = Math.min(.05, (now - last) / 1000);
  last = now;
  const n = game.notes[game.next];
  // The song waits for the child: time never passes a key that has landed.
  game.time = n ? Math.min(game.time + dt, n.time) : game.time + dt;
  game.waited = n && game.time === n.time ? game.waited + dt : 0;

  const near = n && n.time - game.time <= EARLY ? n.lane : -1;
  [...$('keys').children].forEach((k, i) => k.classList.toggle('ready', i === near));
  const hand = $('hand'), hint = game.waited > HINT_AFTER;
  if (hint) {
    hand.style.left = box.lanes[n.lane].mid + 'px';
    hand.style.top = box.floor + (box.h - box.floor) * .4 + 'px';
  }
  hand.classList.toggle('show', hint);
  draw(dt, now);
  frame = requestAnimationFrame(tick);
}

function draw(dt, now) {
  g.clearRect(0, 0, box.w, box.h);
  for (let i = game.notes.length - 1; i >= game.next; i--) {
    const n = game.notes[i], left = n.time - game.time;
    let bottom = box.floor - left * box.pace;
    if (bottom < 0) continue;
    if (left === 0 && !calm) bottom -= Math.abs(Math.sin(now / 160)) * 10;
    tile(box.lanes[n.lane], bottom - box.tile, box.tile, n.lane);
  }
  for (const b of game.bits) {
    b.life -= dt * 1.5;
    b.vy += 500 * dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    if (b.life > 0) star(b);
  }
  game.bits = game.bits.filter((b) => b.life > 0);
}
function rounded(x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}
function tile(lane, y, h, k) {
  const w = lane.w * .94, x = lane.mid - w / 2, r = Math.min(h * .28, 22);
  rounded(x, y, w, h, r);
  g.fillStyle = COLOURS[k];
  g.fill();
  g.lineWidth = 4;
  g.strokeStyle = '#fff';
  g.stroke();
  const s = Math.min(w, h * 1.25) / 60, cy = y + h / 2;
  if (document.body.classList.contains('letters')) {
    const side = Math.min(w, h) * .72;
    rounded(lane.mid - side / 2, cy - side / 2, side, side, side * .25);
    g.fillStyle = '#fff';
    g.fill();
    g.fillStyle = '#1d2b53';
    g.font = `800 ${side * .8}px "Arial Rounded MT Bold", "Segoe UI", system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(LETTERS[k], lane.mid, cy + side * .05);
    return;
  }
  g.fillStyle = '#1d2b53';
  for (const e of [-1, 1]) { g.beginPath(); g.arc(lane.mid + e * 12 * s, cy - 7 * s, 5 * s, 0, 7); g.fill(); }
  g.beginPath();
  g.arc(lane.mid, cy + 2 * s, 11 * s, .15 * Math.PI, .85 * Math.PI);
  g.lineWidth = 4 * s;
  g.lineCap = 'round';
  g.strokeStyle = '#1d2b53';
  g.stroke();
}
function star(b) {
  g.globalAlpha = Math.min(1, b.life * 2);
  g.fillStyle = b.c;
  g.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = i * Math.PI / 5 - Math.PI / 2 + b.life * 3, r = i % 2 ? b.r * .45 : b.r;
    g.lineTo(b.x + Math.cos(a) * r, b.y + Math.sin(a) * r);
  }
  g.fill();
  g.globalAlpha = 1;
}

/* ---------- touch, mouse and keyboard ---------- */
// The whole column counts, so tapping the falling key works as well as the big key.
$('play').addEventListener('pointerdown', (e) => {
  if (!game || e.target.closest('button') || e.button > 0) return;
  e.preventDefault();
  Sound.unlock();
  let best = 0;
  box.lanes.forEach((l, i) => { if (Math.abs(e.clientX - l.mid) < Math.abs(e.clientX - box.lanes[best].mid)) best = i; });
  press(best);
});
const letters = (on) => document.body.classList.toggle('letters', on);
letters(matchMedia('(hover: hover) and (pointer: fine)').matches);
addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  Sound.unlock();
  if (!game) {
    if (!$('home').hidden && e.key === 'ArrowRight') turn(1);
    if (!$('home').hidden && e.key === 'ArrowLeft') turn(-1);
    return;
  }
  if (e.key === 'Escape') return goHome();
  let lane = LETTERS.indexOf(e.key.toUpperCase());
  if (lane < 0 && /^[1-6]$/.test(e.key)) lane = e.key - 1;
  if (lane >= 0) {
    letters(true);
    if (!e.repeat) press(lane);
  }
  if (e.key.length === 1 || e.key.startsWith('Arrow')) e.preventDefault();
});
// iPhones only allow sound from the end of a tap.
for (const t of ['pointerup', 'touchend', 'click']) addEventListener(t, () => Sound.unlock(), { passive: true });
// No scrolling, pinching, double-tap zoom or long-press menus.
for (const t of ['touchmove', 'gesturestart', 'gesturechange', 'wheel']) document.addEventListener(t, (e) => e.preventDefault(), { passive: false });
for (const t of ['contextmenu', 'dblclick', 'selectstart', 'dragstart']) document.addEventListener(t, (e) => e.preventDefault());

const goHome = () => { if (history.state) history.back(); else home(); };
addEventListener('popstate', home);
$('back').onclick = goHome;
$('homeBtn').onclick = goHome;
$('pageBack').onclick = () => turn(-1);
$('pageNext').onclick = () => turn(1);
// Swiping turns the page too.
let from = null, swiped = false;
$('home').addEventListener('pointerdown', (e) => { from = e.clientX; swiped = false; });
$('home').addEventListener('pointerup', (e) => {
  if (from === null) return;
  const d = e.clientX - from;
  from = null;
  if (Math.abs(d) > 60) { swiped = true; turn(d < 0 ? 1 : -1); }
});
$('info').onclick = () => { $('clear').textContent = 'Clear stars'; $('about').hidden = false; };
$('aboutOk').onclick = () => { $('about').hidden = true; };
$('clear').onclick = () => {
  if ($('clear').textContent !== 'Sure? Tap again') { $('clear').textContent = 'Sure? Tap again'; return; }
  best = { slow: {}, fast: {} };
  store.set('best', best);
  shelf();
  $('clear').textContent = 'Cleared';
};
for (const b of speeds) b.onclick = () => setSpeed(b.dataset.speed);
addEventListener('resize', layout);
if (history.state) history.replaceState(null, '');
home();

$('exit').onclick = () => { location.href = '../../'; };
if ('serviceWorker' in navigator && !('Capacitor' in window) && !/ SunnyGamesApp\//.test(navigator.userAgent)) navigator.serviceWorker.register('../../sw.js').catch(() => {});
