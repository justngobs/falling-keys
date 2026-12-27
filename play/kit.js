'use strict';
// The shared kit for every game: voice, sounds, stars, rounds, dragging and drawing.
// A game file calls game(id, run, lines). "lines" is every sentence the game can say,
// so tests/voice can record them all beforehand.
const RUN = {}, LINES = {};
function game(id, run, lines = []) { RUN[id] = run; LINES[id] = lines; }

const NUM = (n) => String(n);
const PRAISE = ['Well done!', 'Super!', 'Yes!', 'You did it!', 'Great!', 'Lovely!'];
const NEARLY = ['Nearly. Try again!', 'Not that one. Have another go!'];
LINES.common = [...PRAISE, ...NEARLY, 'Hooray! You finished!', ...Array.from({ length: 101 }, (_, n) => NUM(n)),
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'plus', 'take away', 'times', 'What is'];

const K = (() => {
  const $ = (id) => document.getElementById(id);
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  function shuffle(list) {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = rand(0, i); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  const sample = (list, n) => shuffle(list).slice(0, n);
  // A right answer with wrong ones close to it: near(7, 3) might give 7, 6, 8.
  function near(n, count, low = 0) {
    const out = new Set([n]);
    for (let d = 3; out.size < count; d++) { const x = n + rand(-d, d); if (x >= low) out.add(x); }
    return shuffle([...out]);
  }

  /* ---------- things on the page ---------- */
  let stage, info, run = 0, asked = [], bot = null;
  const clean = [];
  function el(cls = '', html = '', parent = stage, onclick = null, tag = onclick ? 'button' : 'div') {
    const e = document.createElement(tag);
    e.className = cls;
    e.innerHTML = html;
    if (onclick) e.onclick = (ev) => onclick(e, ev);
    if (parent) parent.append(e);
    return e;
  }
  const clear = () => stage.replaceChildren();
  function after(ms, fn) {
    const mine = run, t = setTimeout(() => { if (mine === run) fn(); }, ms);
    clean.push(() => clearTimeout(t));
    return t;
  }
  // Waits, and never comes back if the child has left this go of the game.
  const wait = (ms) => new Promise((ok) => after(ms, ok));
  function every(ms, fn) { const t = setInterval(fn, ms); clean.push(() => clearInterval(t)); return t; }
  function on(target, type, fn, opts) { target.addEventListener(type, fn, opts); clean.push(() => target.removeEventListener(type, fn, opts)); }
  function burst(target, n = 12, what = ['⭐', '✨', '🌟']) {
    const r = target.getBoundingClientRect ? target.getBoundingClientRect() : { left: target.x, top: target.y, width: 0, height: 0 };
    for (let i = 0; i < n; i++) {
      const b = el('bit', pick(what), document.body), a = Math.random() * 7, d = 60 + Math.random() * 110;
      b.style.left = r.left + r.width / 2 - 13 + 'px';
      b.style.top = r.top + r.height / 2 - 13 + 'px';
      b.animate([{ transform: 'scale(.4)', opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d}px) scale(1.2) rotate(${rand(-180, 180)}deg)`, opacity: 0 }], { duration: 700, easing: 'ease-out' }).onfinish = () => b.remove();
    }
  }
  const redo = (e, cls) => { e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); };

  /* ---------- voice: recorded beforehand with Kokoro, an open-source voice ---------- */
  const packs = {}, clips = new Map();
  let speaking = 0, source = null;
  const missing = new Set();
  async function load(name) {
    const [index, bytes] = await Promise.all([fetch(`../voice/${name}.json`).then((r) => r.json()), fetch(`../voice/${name}.bin`).then((r) => r.arrayBuffer())]);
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
      source = Sound.ctx.createBufferSource();
      source.buffer = c;
      const g = Sound.ctx.createGain();
      g.gain.value = 1.5;
      source.connect(g).connect(Sound.ctx.destination);
      source.start();
      await new Promise((ok) => setTimeout(ok, c.duration * 1000 + 40));
      if (mine !== speaking) return;
    }
  }
  function ask(...texts) { asked = texts.flat(); return say(...asked); }

  /* ---------- sounds ---------- */
  function tone(f, len = .2, { type = 'sine', to = f, vol = .25, delay = 0 } = {}) {
    const c = Sound.ctx;
    if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + delay;
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + len);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .008);
    g.gain.exponentialRampToValueAtTime(.0001, t + len);
    o.connect(g).connect(Sound.out);
    o.start(t);
    o.stop(t + len + .02);
  }
  let hiss = null;
  function noise(len = .15, { freq = 1500, q = 1, vol = .3, delay = 0, type = 'bandpass', to = freq } = {}) {
    const c = Sound.ctx;
    if (!c) return;
    if (!hiss) {
      hiss = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
      const d = hiss.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + delay;
    s.buffer = hiss;
    s.loop = true;
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(freq, t);
    f.frequency.exponentialRampToValueAtTime(to, t + len);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(.0001, t + len);
    s.connect(f).connect(g).connect(Sound.out);
    s.start(t, Math.random());
    s.stop(t + len + .02);
  }
  const sfx = {
    pop: () => tone(500, .12, { to: 1100, vol: .3 }),
    tick: () => tone(900, .05, { vol: .12 }),
    good: () => [76, 79, 84].forEach((m, i) => Sound.note(m - 12, .55, i * .08)),
    nope: () => tone(260, .22, { to: 200, vol: .18, type: 'triangle' }),
    whoosh: () => noise(.3, { freq: 600, to: 2400, vol: .25 }),
    splash: () => noise(.35, { freq: 1800, to: 500, vol: .3 }),
    boing: () => tone(180, .3, { to: 520, vol: .3, type: 'triangle' }),
    win: () => [60, 64, 67, 72, 76].forEach((m, i) => Sound.note(m, .7, i * .1)),
  };

  /* ---------- stars and the end of a game ---------- */
  const read = () => { try { return JSON.parse(localStorage.getItem('sg.best')) || {}; } catch { return {}; } };
  function win(stars = 3) {
    const mine = run, best = read();
    best[info.id] = Math.max(stars, best[info.id] || 0);
    try { localStorage.setItem('sg.best', JSON.stringify(best)); } catch {}
    sfx.win();
    say('Hooray! You finished!');
    setTimeout(() => {
      if (mine !== run) return;
      stop();
      const e = $('end');
      e.querySelector('.stars').innerHTML = [1, 2, 3].map((i) => `<span${i > stars ? ' class="off"' : ''}>⭐</span>`).join('');
      e.hidden = false;
      burst({ x: innerWidth / 2, y: innerHeight / 3 }, 26, ['🎉', '⭐', '🎈', '✨']);
    }, 900);
  }
  function steps(n) { $('steps').innerHTML = '<i></i>'.repeat(n); }
  function step(i, good) { const s = $('steps').children[i]; if (s) s.className = good ? 'ok' : 'done'; }
  // Plays n rounds. Each round says whether it was right first time.
  async function rounds(n, make) {
    steps(n);
    let good = 0;
    for (let i = 0; i < n; i++) {
      clear();
      const ok = await make(i, n);
      if (ok) good++;
      step(i, ok);
      await wait(350);
    }
    win(good >= n * .8 ? 3 : good >= n * .5 ? 2 : 1);
  }
  const praise = () => { sfx.good(); return say(pick(PRAISE)); };

  // One question with cards to choose from. Resolves true if right first time.
  function choose({ say: words, text, pic = '', options, cols, answer, tell, small }) {
    return new Promise((done) => {
      const box = el('col');
      if (text) el(/[a-z0-9]/i.test(text) ? 'text' : 'text big', text, box);
      const top = pic ? el('ask', '', box) : null;
      if (top) { if (typeof pic === 'string') top.innerHTML = pic; else top.append(pic); }
      const opts = el('opts', '', box), wide = stage.clientWidth > stage.clientHeight;
      const n = options.length, across = cols || (wide ? (n > 4 ? Math.ceil(n / 2) : n) : n === 4 || n > 3 ? 2 : n === 3 && !pic ? 1 : n);
      opts.style.gridTemplateColumns = `repeat(${across}, minmax(0, 1fr))`;
      const lines = Math.ceil(n / across), wordy = options.some((o) => /^[a-z0-9]{2}/i.test(o.html ?? String(o)));
      opts.style.setProperty('--z', `min(${(wordy ? 34 : 52) / across}cqw, ${(pic ? 25 : 42) / lines}cqh, 230px)`);
      if (small) opts.style.flexGrow = .6;
      let first = true, over = false;
      const cards = options.map((o) => el('card', o.html ?? String(o), opts, async (c) => {
        if (over || c.classList.contains('no')) return;
        if (o.ok ?? o === answer) {
          over = true;
          c.classList.add('yes');
          burst(c);
          sfx.good();
          await say(tell || pick(PRAISE));
          await wait(200);
          done(first);
        } else {
          first = false;
          c.classList.add('no');
          sfx.nope();
          say(pick(NEARLY));
        }
      }));
      bot = () => cards[options.findIndex((o) => o.ok ?? o === answer)].click();
      if (words) ask(words);
    });
  }

  // "🐮 cow" becomes a big picture with a small word under it.
  function card(text) {
    const at = text.indexOf(' ');
    return at < 0 ? text : `${text.slice(0, at)}<small>${text.slice(at + 1)}</small>`;
  }

  /* ---------- dragging ---------- */
  const over = (target, x, y, pad = 12) => { const r = target.getBoundingClientRect(); return x > r.left - pad && x < r.right + pad && y > r.top - pad && y < r.bottom + pad; };
  // drop(x, y) returns true to keep the thing where it is. A tap calls tap().
  function drag(e, { drop = () => false, tap, move, lift } = {}) {
    let id = null, sx, sy, moved;
    e.style.touchAction = 'none';
    e.onpointerdown = (ev) => {
      if (id !== null || e.dataset.stuck) return;
      ev.preventDefault();
      id = ev.pointerId; sx = ev.clientX; sy = ev.clientY; moved = false;
      e.setPointerCapture(id);
      e.classList.add('held');
      e.style.transition = '';
      if (lift) lift();
    };
    e.onpointermove = (ev) => {
      if (ev.pointerId !== id) return;
      if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 8) moved = true;
      e.style.transform = `translate(${ev.clientX - sx}px, ${ev.clientY - sy}px)`;
      if (move) move(ev.clientX, ev.clientY);
    };
    e.onpointerup = e.onpointercancel = (ev) => {
      if (ev.pointerId !== id) return;
      id = null;
      e.classList.remove('held');
      if (!moved) { e.style.transform = ''; if (tap) tap(); return; }
      if (ev.type === 'pointercancel' || !drop(ev.clientX, ev.clientY)) {
        e.style.transition = 'transform .25s';
        e.style.transform = '';
      }
    };
  }
  // Things to put in the right places, by dragging, or by tapping the thing and then the place.
  // items: [{ html, to }]  bins: [{ html, id }]
  function sortInto({ say: words, text, items, bins, size = 15, onput, keep = true, binSize = 22 }) {
    return new Promise((done) => {
      const box = el('col');
      if (text) el('text', text, box);
      const area = el('ask', '', box), rowOfBins = el('opts', '', box);
      area.style.position = 'relative';
      rowOfBins.style.flexGrow = .8;
      const wide = stage.clientWidth > stage.clientHeight, n = bins.length;
      rowOfBins.style.gridTemplateColumns = `repeat(${wide || n < 4 ? n : Math.ceil(n / 2)}, minmax(0, 1fr))`;
      let first = true, left = items.length, held = null;
      const places = bins.map((b) => {
        const e = el('bin', b.html, rowOfBins, () => { if (held) put(held, e); });
        e.style.fontSize = `min(${binSize}cqw, ${binSize * .75}cqh)`;
        e.dataset.id = b.id;
        return e;
      });
      const things = shuffle(items).map((it) => {
        const e = el('item', it.html, area);
        e.style.position = 'relative';
        e.style.fontSize = `min(${size}cqw, ${size}cqh)`;
        e.dataset.to = it.to;
        drag(e, {
          tap: () => { if (held) held.classList.remove('picked'); held = held === e ? null : e; if (held) held.classList.add('picked'); sfx.tick(); },
          drop: (x, y) => { const p = places.find((q) => over(q, x, y)); return p ? put(e, p) : false; },
        });
        return e;
      });
      function put(e, p) {
        e.classList.remove('picked');
        held = null;
        if (e.dataset.to !== p.dataset.id) {
          first = false;
          sfx.nope();
          redo(p, 'wobble');
          say(pick(NEARLY));
          return false;
        }
        e.dataset.stuck = 1;
        e.style.visibility = 'hidden';
        burst(p, 6);
        sfx.pop();
        redo(p, 'pop');
        if (onput) onput(e, p);
        else if (keep) { const s = el('', e.innerHTML, p); s.style.cssText = `position:absolute;font-size:min(8cqw,8cqh);left:${rand(4, 74)}%;bottom:${rand(2, 14)}%`; }
        if (!--left) praise().then(() => wait(200)).then(() => done(first));
        return true;
      }
      bot = () => { const e = things.find((t) => !t.dataset.stuck); if (e) put(e, places.find((p) => p.dataset.id === e.dataset.to)); };
      if (words) ask(words);
    });
  }

  /* ---------- drawing and moving games ---------- */
  function canvas({ step: tick, draw, down, move, up, size }) {
    const c = el('', '', stage, null, 'canvas'), g = c.getContext('2d'), v = { c, g, w: 0, h: 0, t: 0, still: false };
    const fit = () => {
      const d = Math.min(devicePixelRatio || 1, 2);
      v.w = stage.clientWidth; v.h = stage.clientHeight;
      c.width = v.w * d; c.height = v.h * d;
      g.setTransform(d, 0, 0, d, 0, 0);
      if (size) size(v.w, v.h);
    };
    fit();
    on(window, 'resize', fit);
    const at = (fn) => fn && ((e) => { const r = c.getBoundingClientRect(); e.preventDefault(); fn(e.clientX - r.left, e.clientY - r.top, e.pointerId); });
    if (down) c.addEventListener('pointerdown', (e) => { try { c.setPointerCapture(e.pointerId); } catch {} at(down)(e); });
    if (move) c.addEventListener('pointermove', at(move));
    if (up) for (const t of ['pointerup', 'pointercancel']) c.addEventListener(t, at(up));
    const mine = run;
    let last = performance.now();
    if (tick || draw) requestAnimationFrame(function loop(now) {
      if (mine !== run || !c.isConnected) return;
      const dt = Math.min(.04, Math.max(0, (now - last) / 1000));
      last = now;
      if (!v.still) { v.t += dt; if (tick) tick(dt, v); }
      if (draw) { g.clearRect(0, 0, v.w, v.h); draw(g, v); }
      requestAnimationFrame(loop);
    });
    return v;
  }
  function emoji(g, ch, x, y, size, turn = 0) {
    g.save();
    g.translate(x, y);
    if (turn) g.rotate(turn);
    g.font = `${size}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#1d2b53';
    g.fillText(ch, 0, size * .06);
    g.restore();
  }
  function word(g, s, x, y, size, colour = '#1d2b53') {
    g.font = `800 ${size}px "Arial Rounded MT Bold", "Segoe UI", system-ui, sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = colour;
    g.fillText(s, x, y + size * .04);
  }
  const disc = (g, x, y, r, colour) => { g.fillStyle = colour; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  function box(g, x, y, w, h, r, colour) { g.fillStyle = colour; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }

  const SHAPES = {
    circle: '<circle cx="50" cy="50" r="42"/>', square: '<rect x="12" y="12" width="76" height="76" rx="4"/>', triangle: '<path d="M50 8 94 88H6Z"/>',
    star: '<path d="M50 5 61 38H96L68 58 78 92 50 71 22 92 32 58 4 38H39Z"/>', heart: '<path d="M50 90C-20 40 20-6 50 26 80-6 120 40 50 90Z"/>',
    rectangle: '<rect x="4" y="26" width="92" height="48" rx="4"/>', oval: '<ellipse cx="50" cy="50" rx="46" ry="29"/>', diamond: '<path d="M50 4 90 50 50 96 10 50Z"/>',
  };
  const shape = (name, colour, extra = '') => `<svg viewBox="0 0 100 100" style="width:1em;height:1em;display:block" fill="${colour}" ${extra}>${SHAPES[name]}</svg>`;

  /* ---------- opening and closing a game ---------- */
  function stop() {
    run++;
    for (const f of clean.splice(0)) f();
    hush();
    bot = null;
  }
  function begin() {
    stop();
    $('start').hidden = true;
    $('start').style.display = 'none';
    $('end').hidden = true;
    steps(0);
    asked = [];
    clear();
    Promise.resolve(RUN[info.id](K)).catch((e) => setTimeout(() => { throw e; }));
  }
  async function open() {
    stage = $('stage');
    info = GAMES.find((x) => x.id === location.search.slice(1).split('&')[0] && x.code);
    if (!info) { location.replace('../'); return; }
    document.title = info.name;
    $('start').querySelector('.big').textContent = $('end').querySelector('.big').textContent = info.pic;
    $('start').querySelector('h1').textContent = info.name;
    const s = document.createElement('script');
    s.src = info.code + '.js';
    const voice = Promise.all(['common', info.code].map((v) => load(v).catch(() => {})));
    const ready = new Promise((ok, no) => { s.onload = ok; s.onerror = no; });
    ready.catch(() => {});
    document.body.append(s);
    let going = false;
    $('start').onclick = async () => {
      if (going) return;
      going = true;
      Sound.unlock();
      sfx.pop();
      $('start').classList.add('wait');
      // On a slow first visit the game does not wait long for its voice. It joins in when it arrives.
      try { await ready; await Promise.race([voice, new Promise((ok) => setTimeout(ok, 3000))]); } catch { location.reload(); return; }   // the game's file did not arrive: try again
      begin();
    };
    $('end').querySelector('.more').onclick = begin;
    $('exit').onclick = $('end').querySelector('.home').onclick = () => { location.href = `../#${info.cat}`; };
    $('again').onclick = () => { if (asked.length) say(...asked); };
    for (const t of ['pointerup', 'touchend', 'click', 'keydown']) addEventListener(t, () => Sound.unlock(), { passive: true });
    for (const t of ['touchmove', 'gesturestart', 'gesturechange', 'wheel']) document.addEventListener(t, (e) => e.preventDefault(), { passive: false });
    for (const t of ['contextmenu', 'dblclick', 'selectstart', 'dragstart']) document.addEventListener(t, (e) => e.preventDefault());
    addEventListener('keydown', (e) => { if (e.key === 'Escape') $('exit').click(); if (!going && (e.key === 'Enter' || e.key === ' ')) $('start').click(); });
    if ('serviceWorker' in navigator && !('Capacitor' in window)) navigator.serviceWorker.register('../sw.js').catch(() => {});
  }

  return { rand, pick, shuffle, sample, near, el, clear, after, wait, every, on, burst, redo, say, ask, hush, tone, noise, sfx, win, steps, step, rounds, praise, choose, card, over, drag, sortInto, canvas, emoji, word, disc, box, shape, open,
    note: (m, v = .8, d = 0) => Sound.note(m, v, d), get stage() { return stage; }, get bot() { return bot; }, set bot(f) { bot = f; }, get missing() { return [...missing]; }, get running() { return run; } };
})();
if (typeof document !== 'undefined' && document.getElementById) K.open();
