'use strict';
// The shared kit for every game: voice, sounds, stars, rounds, dragging and drawing.
// A game file calls game(id, run, lines). "lines" is every sentence the game can say,
// so tests/voice can record them all beforehand.
const RUN = {}, LINES = {};
function game(id, run, lines = []) { RUN[id] = run; LINES[id] = lines; }

// What the start screen of a game says.
const intro = (g) => `${g.name.replace(/[?!]$/, '')}. ${g.about}`;
const NUM = (n) => String(n);
const PRAISE = ['Well done!', 'Super!', 'Yes!', 'You did it!', 'Great!', 'Lovely!'];
const NEARLY = ['Nearly. Try again!', 'Not that one. Have another go!'];
LINES.common = [...PRAISE, ...NEARLY, 'Hooray! You finished!', 'You got a new sticker!', ...Array.from({ length: 101 }, (_, n) => NUM(n)),
  ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ', 'Level', 'plus', 'take away', 'times', 'What is'];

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

  /* ---------- levels: every game starts easy and never runs out ---------- */
  // level counts from 1 and has no end. Games ask these helpers how hard to be.
  let level = 1;
  const up = (a, b, every = 1, from = 1) => { const n = Math.max(0, Math.floor((level - from) / every)); return a < b ? Math.min(b, a + n) : Math.max(b, a - n); };   // whole steps: 3, 4, 5...
  const ramp = (a, b, last = 30) => a + (b - a) * Math.min(1, (level - 1) / (last - 1));   // smoothly, for speeds and sizes
  const by = (list) => list[Math.min(level, list.length) - 1];   // one value for each level, then the last one
  // A window that slides along a list which goes from easy to hard. After the end everything is mixed.
  function reach(list, n, step = 2, first = Math.max(n + 1, 6)) {
    const end = first + (level - 1) * step;
    return shuffle(end >= list.length + step * 2 ? list : list.slice(Math.max(0, Math.min(end, list.length) - first - step), end)).slice(0, n);
  }
  // The number of columns that gives n things the biggest square places in w by h.
  function lay(n, w = stage.clientWidth, h = stage.clientHeight) {
    let best = [1, n, 0];
    for (let c = 1; c <= n; c++) { const r = Math.ceil(n / c), z = Math.min(w / c, h / r) * (c * r === n ? 1.12 : 1); if (z > best[2]) best = [c, r, z]; }
    return { cols: best[0], rows: best[1], z: Math.min(w / best[0], h / best[1]) };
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

  /* ---------- voice and help ---------- */
  const say = (...t) => UI.say(...t), hush = () => UI.hush();
  function ask(...texts) { asked = texts.flat(); return say(...asked); }
  // When nobody has touched the screen for a while, the question is asked again. After that a hand shows what to do.
  let touched = 0, nudges = 0, show = null, hands = null;
  function rest() { touched = performance.now(); nudges = 0; if (hands) { hands.cancel(); hands = null; } $('hand').hidden = true; }
  function nudge() {
    if (performance.now() - touched < (nudges ? 9000 : 11000) || document.hidden || !$('end').hidden) return;
    touched = performance.now();
    nudges++;
    if (nudges < 4 && asked.length) say(...asked);
    if (nudges > (asked.length ? 1 : 0) && show) show();
  }
  // Moves a pointing hand from one thing to another, or taps on one thing.
  function point(from, to = from) {
    if (!from || !from.isConnected || !to.isConnected) return;
    const at = (e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2 - 20, r.top + r.height / 2]; }, [x, y] = at(from), [u, v] = at(to), h = $('hand');
    h.hidden = false;
    if (hands) hands.cancel();
    hands = h.animate(from === to
      ? [{ transform: `translate(${x}px, ${y + 24}px)` }, { transform: `translate(${x}px, ${y}px)` }, { transform: `translate(${x}px, ${y + 24}px)` }]
      : [{ transform: `translate(${x}px, ${y}px)`, opacity: 0 }, { transform: `translate(${x}px, ${y}px)`, opacity: 1, offset: .2 }, { transform: `translate(${u}px, ${v}px)`, opacity: 1, offset: .8 }, { transform: `translate(${u}px, ${v}px)`, opacity: 0 }], { duration: from === to ? 900 : 1900, iterations: from === to ? 4 : 2, easing: 'ease-in-out', fill: 'forwards' });
    hands.onfinish = () => { h.hidden = true; };
  }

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
  function win(stars = 3) {
    const mine = run, fresh = UI.earn(info.id, stars);
    UI.passed(info.id, level, stars);
    sfx.win();
    say('Hooray! You finished!', ...(fresh ? ['You got a new sticker!'] : []));
    setTimeout(() => {
      if (mine !== run) return;
      stop(true);
      const e = $('end');
      e.querySelector('.stars').innerHTML = [1, 2, 3].map((i) => `<span${i > stars ? ' class="off"' : ''}>⭐</span>`).join('');
      e.querySelector('.new').hidden = !fresh;
      e.querySelector('.now').textContent = `Level ${level}`;
      e.querySelector('.on b').textContent = level + 1;
      e.hidden = false;
      burst({ x: innerWidth / 2, y: innerHeight / 3 }, 26, ['🎉', '⭐', '🎈', '✨']);
    }, 900);
  }
  // Drawing and other free play has no end, so a minute of it earns the sticker.
  function freely() {
    if (!UI.earn(info.id, 3)) return;
    sfx.win();
    say('You got a new sticker!');
    const t = el('sticker-news', `${info.pic} <b>New sticker!</b>`, document.body);
    setTimeout(() => t.remove(), 3500);
  }
  function steps(n) { $('steps').className = n > 12 ? 'many' : ''; $('steps').innerHTML = '<i></i>'.repeat(n); }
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
      const n = options.length, across = cols ? Math.min(cols, n) : (wide ? (n > 4 ? Math.ceil(n / 2) : n) : n === 4 || n > 3 ? 2 : n === 3 && !pic ? 1 : n);
      opts.style.gridTemplateColumns = `repeat(${across}, minmax(0, 1fr))`;
      const lines = Math.ceil(n / across), wordy = options.some((o) => /^[a-z0-9]{2}/i.test(o.html ?? String(o)));
      opts.style.setProperty('--z', `min(${(wordy ? 38 : 64) / across}cqw, ${(pic ? 27 : 46) / lines}cqh, ${across > 2 ? 185 : 230}px)`);
      if (small) opts.style.flexGrow = .6;
      let first = true, over = false, wrong = 0;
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
          if (++wrong > 1) cards[right].classList.add('hint');
        }
      }));
      const right = options.findIndex((o) => o.ok ?? o === answer);
      show = () => point(cards[right]);
      bot = () => cards[right].click();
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
      rowOfBins.style.gridTemplateColumns = `repeat(${wide && n < 7 || n < 4 ? n : Math.ceil(n / 2)}, minmax(0, 1fr))`;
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
      show = () => { const e = things.find((t) => !t.dataset.stuck); if (e) point(e, places.find((p) => p.dataset.id === e.dataset.to)); };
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
    g.font = `${size}px "Sunny Emoji", "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillStyle = '#1d2b53';
    g.fillText(ch, 0, size * .06);
    g.restore();
  }
  function word(g, s, x, y, size, colour = '#1d2b53') {
    g.font = `700 ${size}px "Sunny Text", "Arial Rounded MT Bold", "Segoe UI", system-ui, sans-serif`;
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
    pentagon: '<path d="M50 6 94 40 77 92H23L6 40Z"/>', hexagon: '<path d="M27 10H73L96 50 73 90H27L4 50Z"/>', cross: '<path d="M34 6H66V34H94V66H66V94H34V66H6V34H34Z"/>', arrow: '<path d="M50 6 92 50H68V94H32V50H8Z"/>',
    rectangle: '<rect x="4" y="26" width="92" height="48" rx="4"/>', oval: '<ellipse cx="50" cy="50" rx="46" ry="29"/>', diamond: '<path d="M50 4 90 50 50 96 10 50Z"/>',
  };
  const shape = (name, colour, extra = '') => `<svg viewBox="0 0 100 100" style="width:1em;height:1em;display:block" fill="${colour}" ${extra}>${SHAPES[name]}</svg>`;

  /* ---------- opening and closing a game ---------- */
  function stop(talking) {
    run++;
    for (const f of clean.splice(0)) f();
    if (!talking) hush();
    bot = show = null;
    rest();
  }
  function begin(l) {
    if (l > 0) level = l;
    stop();
    $('start').hidden = true;
    $('start').style.display = 'none';
    $('end').hidden = true;
    steps(0);
    $('level').textContent = FREE.includes(info.id) ? '' : `Level ${level}`;
    asked = [];
    clear();
    UI.save('sg.last', info.id);
    every(1000, nudge);
    if (FREE.includes(info.id)) after(60000, freely);
    Promise.resolve(RUN[info.id](K)).catch((e) => setTimeout(() => { throw e; }));
  }
  async function open() {
    stage = $('stage');
    info = GAMES.find((x) => x.id === location.search.slice(1).split('&')[0] && x.code);
    if (!info) { location.replace('../'); return; }
    document.title = info.name;
    document.body.style.setProperty('--c', CATEGORIES.find((c) => c.id === info.cat).colour);
    $('start').querySelector('.big').textContent = $('end').querySelector('.big').textContent = info.pic;
    $('start').querySelector('h1').textContent = info.name;
    $('start').querySelector('p').textContent = info.about;
    // The level to play: the next new one, or an older one again.
    const top = UI.level(info.id), free = FREE.includes(info.id), l = $('pick');
    level = Math.max(1, parseInt(new URLSearchParams(location.search).get('level'), 10) || top);
    const show = () => { l.querySelector('b').textContent = `Level ${level}`; const s = UI.passed(info.id, level); l.querySelector('i').innerHTML = [1, 2, 3].map((n) => `<span${n > s ? ' class="off"' : ''}>⭐</span>`).join(''); l.querySelector('.less').disabled = level < 2; l.querySelector('.more').disabled = level >= UI.level(info.id); };
    l.hidden = free;
    show();
    for (const [c, d] of [['less', -1], ['more', 1]]) l.querySelector('.' + c).onclick = () => { level += d; show(); UI.unlock(); sfx.tick(); say('Level', NUM(level)); };
    // The next game on the same shelf, back to the first after the last.
    const shelf = UI.games(info.cat), next = shelf[(shelf.indexOf(info) + 1) % shelf.length] || info;
    $('end').querySelector('.pic').textContent = next.pic;
    $('end').querySelector('.next').setAttribute('aria-label', `Next game: ${next.name}`);
    $('end').querySelector('.next').onclick = () => location.replace(UI.BASE + next.url);
    const s = document.createElement('script');
    s.src = info.code + '.js';
    const ready = new Promise((ok, no) => { s.onload = ok; s.onerror = no; });
    ready.catch(() => {});
    document.body.append(s);
    // The game itself comes first, so that a slow first visit can start before the voice has arrived.
    const voice = ready.catch(() => {}).then(() => Promise.all(['common', info.code].map((v) => UI.load(v).catch(() => {}))));
    let going = false;
    const leave = () => UI.leave(info.cat);
    $('start').onclick = async (e) => {
      if (going || e.target.closest('.home, #pick')) return;
      going = true;
      UI.unlock();
      sfx.pop();
      $('start').classList.add('wait');
      // On a slow first visit the game does not wait long for its voice. It joins in when it arrives.
      try { await ready; await Promise.race([voice, new Promise((ok) => setTimeout(ok, 3000))]); } catch { location.reload(); return; }   // the game's file did not arrive: try again
      begin();
    };
    // Says what the game is, when the browser allows sound before a tap. It does after a tap on the home screen.
    voice.then(() => { UI.unlock(); setTimeout(() => { if (!going && Sound.state === 'running') say(intro(info), ...(level > 1 ? ['Level', NUM(level)] : [])); }, 250); });
    $('end').querySelector('.more').onclick = () => begin();
    $('end').querySelector('.on').onclick = () => begin(level + 1);
    $('exit').onclick = $('start').querySelector('.home').onclick = $('end').querySelector('.home').onclick = leave;
    $('again').onclick = () => { rest(); if (asked.length) say(...asked); else say(intro(info)); };
    addEventListener('pointerdown', rest, true);
    addEventListener('keydown', (e) => { rest(); if (e.key === 'Escape') leave(); if (!going && (e.key === 'Enter' || e.key === ' ')) $('start').click(); });
    window.goBack = () => { leave(); return true; };
    if (document.fonts) document.fonts.load('40px "Sunny Emoji"', info.pic).catch(() => {});   // canvas games need it ready
  }

  return { get level() { return level; }, up, ramp, by, reach, lay, rand, pick, shuffle, sample, near, el, clear, after, wait, every, on, burst, redo, say, ask, hush, tone, noise, sfx, win, steps, step, rounds, praise, choose, card, over, drag, sortInto, canvas, emoji, word, disc, box, shape, open,
    note: (m, v = .8, d = 0) => Sound.note(m, v, d), get stage() { return stage; }, get bot() { return bot; }, set bot(f) { bot = f; }, get missing() { return UI.missing; }, get idle() { return () => { touched = -1e9; nudge(); }; }, point, get show() { return show; }, set show(f) { show = f; }, get running() { return run; } };
})();
if (typeof document !== 'undefined' && document.getElementById) K.open();
