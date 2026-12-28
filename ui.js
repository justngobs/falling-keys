'use strict';
// Shared by every page: the child's stars, the grown-up's choices, the voice, the icons and Sunny the sun.
const UI = (() => {
  const BASE = new URL('.', document.currentScript.src).href;
  const read = (k, d = {}) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  // Small phones keep their strength for the games: no drifting clouds or turning rays.
  if (navigator.deviceMemory <= 2) document.documentElement.classList.add('calm');

  /* ---------- the grown-up's choices ---------- */
  const set = { voice: true, sounds: true, age: 'all', ...read('sg.set') };
  const AGES = { all: ['All ages', () => true], small: ['3 to 4', (g) => g.age <= 4], middle: ['5 to 6', (g) => g.age >= 4 && g.age <= 6], big: ['7 to 9', (g) => g.age >= 5] };
  if (!AGES[set.age]) set.age = 'all';
  function choose(name, value) { set[name] = value; save('sg.set', set); quiet(); if (name === 'voice' && !value) hush(); }
  const games = (cat) => GAMES.filter((g) => (!cat || g.cat === cat) && AGES[set.age][1](g));
  function quiet() { if (Sound.out) Sound.out.gain.value = set.sounds ? .8 : 0; }
  function unlock() { Sound.unlock(); quiet(); }

  /* ---------- stars and stickers: a game played to the end once gives its sticker ---------- */
  // Best stars for a game. Falling Keys keeps its own, song by song.
  function stars(g) {
    if (g.code) return read('sg.best')[g.id] || 0;
    const b = read('fk.best');
    return Math.max(0, ...Object.values(b.slow || {}), ...Object.values(b.fast || {}), ...Object.values(b.zoom || {}));
  }
  // Saves the stars. True when this is the first time, so a new sticker.
  function earn(id, n) {
    const best = read('sg.best'), first = !best[id];
    best[id] = Math.max(n, best[id] || 0);
    save('sg.best', best);
    return first;
  }
  // Levels: the highest one open in each game, and the stars of each level, one digit a level.
  const level = (id) => (read('sg.levels')[id] || '').length + 1;
  function passed(id, l, n) {
    const all = read('sg.levels'), s = [...(all[id] || '')];
    if (n && l <= s.length + 1) { s[l - 1] = Math.max(n, s[l - 1] || 0); all[id] = s.join(''); save('sg.levels', all); }
    return +s[l - 1] || 0;
  }
  const stickers = () => GAMES.filter((g) => stars(g)).length;
  const last = () => GAMES.find((g) => g.id === read('sg.last', '')) || null;

  /* ---------- the voice: recorded beforehand with Kokoro, an open-source voice ---------- */
  const packs = {}, clips = new Map(), missing = new Set();
  let speaking = 0, source = null;
  async function load(name) {
    const get = (end) => fetch(`${BASE}voice/${name}.${end}`);
    const [index, bytes] = await Promise.all([get('json').then((r) => r.json()), get('bin').then((r) => r.arrayBuffer())]);
    packs[name] = { index, bytes };
  }
  async function clip(text) {
    if (clips.has(text)) return clips.get(text);
    for (const { index, bytes } of Object.values(packs)) {
      const at = index[text];
      if (at) {
        const c = await Sound.ctx.decodeAudioData(bytes.slice(at[0], at[0] + at[1]));
        clips.set(text, c);
        return c;
      }
    }
    missing.add(text);
    return null;
  }
  function hush() { speaking++; if (source) { try { source.stop(); } catch {} source = null; } }
  async function say(...texts) {
    hush();
    const mine = speaking;
    for (const t of texts.flat()) {
      const c = Sound.ctx ? await clip(String(t)).catch(() => null) : null;
      if (mine !== speaking) return;
      if (!c) continue;
      if (set.voice) {
        source = Sound.ctx.createBufferSource();
        source.buffer = c;
        const g = Sound.ctx.createGain();
        g.gain.value = 1.5;
        source.connect(g).connect(Sound.ctx.destination);
        source.start();
      }
      // With the voice off, a game still leaves a short pause to look at the answer.
      await new Promise((ok) => setTimeout(ok, set.voice ? c.duration * 1000 + 40 : Math.min(700, c.duration * 1000)));
      if (mine !== speaking) return;
    }
  }

  /* ---------- pictures drawn in code ---------- */
  const line = (d) => `<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const full = (d) => `<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="${d}" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;
  const ICONS = {
    home: full('M12 4 3.5 11.5H6V20h4.5v-5h3v5H18v-8.500h2.500Z'), play: full('M8 5v14l11-7Z'), left: line('M15 5l-7 7 7 7'), right: line('M9 5l7 7-7 7'),
    again: line('M5 12a7.200 7.200 0 1 0 2.400-5.300M7.600 2.800v4.200h4.200'), sound: '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18.300 6.300a8.500 8.500 0 0 1 0 11.400" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/></svg>',
    grown: '<svg viewBox="0 0 24 24" class="icon" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"><path d="M4 7h7M17 7h3M4 17h3M13 17h7"/><circle cx="14" cy="7" r="2.600"/><circle cx="10" cy="17" r="2.600"/></g></svg>',
  };
  const sunny = () => {
    const rays = Array.from({ length: 12 }, (_, i) => `<path d="M100 6 111 34H89Z" transform="rotate(${i * 30} 100 100)"/>`).join('');
    // Two pictures on top of each other: the phone can then turn the rays without drawing them again.
    return `<span class="sunny" aria-hidden="true"><svg viewBox="0 0 200 200" class="rays" fill="#ffb01f" stroke="#ffb01f" stroke-width="6" stroke-linejoin="round">${rays}</svg>
      <svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="62" fill="#ffd93b"/><path d="M52 82a52 52 0 0 1 60-32" fill="none" stroke="#fff3b0" stroke-width="8" stroke-linecap="round"/>
      <g class="eyes" fill="#1d2b53"><ellipse cx="78" cy="94" rx="8.500" ry="11"/><ellipse cx="122" cy="94" rx="8.500" ry="11"/><g fill="#fff"><circle cx="81" cy="89.500" r="3.200"/><circle cx="125" cy="89.500" r="3.200"/></g></g>
      <g fill="#ff8f6b" opacity=".75"><ellipse cx="62" cy="114" rx="10" ry="7"/><ellipse cx="138" cy="114" rx="10" ry="7"/></g>
      <path class="mouth" d="M78 114q22 34 44 0Z" fill="#a8323e" stroke="#1d2b53" stroke-width="5" stroke-linejoin="round"/></svg></span>`;
  };
  for (const e of document.querySelectorAll('[data-icon]')) e.innerHTML = ICONS[e.dataset.icon] + e.innerHTML;
  for (const e of document.querySelectorAll('[data-sunny]')) {
    e.innerHTML = sunny();
    setInterval(() => { if (document.hidden || !e.offsetParent) return; e.classList.add('blinks'); setTimeout(() => e.classList.remove('blinks'), 160); }, 4200);
  }

  /* ---------- going back to the shelf that the child came from ---------- */
  function leave(cat) {
    let from = false;
    try { from = sessionStorage.getItem('sg.shelf') === '1' && history.length > 1; } catch {}
    if (from) history.back(); else location.replace(`${BASE}#${cat}`);
  }
  for (const t of ['touchmove', 'gesturestart', 'gesturechange', 'wheel']) document.addEventListener(t, (e) => { if (!e.target.closest?.('.scrolls')) e.preventDefault(); }, { passive: false });
  for (const t of ['contextmenu', 'dblclick', 'selectstart', 'dragstart']) document.addEventListener(t, (e) => e.preventDefault());
  for (const t of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(t, unlock, { passive: true });
  if ('serviceWorker' in navigator && !IN_APP) navigator.serviceWorker.register(BASE + 'sw.js').catch(() => {});

  return { BASE, AGES, ICONS, set, choose, games, stars, earn, level, passed, stickers, last, read, save, load, say, hush, unlock, sunny, leave, get missing() { return [...missing]; } };
})();
