'use strict';
// Letters, sounds and words.
{
  const ABC = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
  const WORDS = { cat: '🐱', dog: '🐶', sun: '☀️', bus: '🚌', hat: '🎩', pig: '🐷', bed: '🛏️', cup: '☕', fox: '🦊', bee: '🐝', cow: '🐮', egg: '🥚', key: '🔑', car: '🚗', ant: '🐜', owl: '🦉', hen: '🐔', box: '📦', fish: '🐟', frog: '🐸', star: '⭐', moon: '🌙', tree: '🌳', ball: '⚽', cake: '🎂', duck: '🦆', boat: '⛵', book: '📕', lion: '🦁', bear: '🐻', milk: '🥛', shoe: '👟', drum: '🥁', kite: '🪁', apple: '🍎', robot: '🤖', train: '🚂', snake: '🐍', house: '🏠', tiger: '🐯' };
  const list = Object.keys(WORDS), short = list.filter((w) => w.length === 3), mid = list.filter((w) => w.length === 4), long = list.filter((w) => w.length === 5);
  const FIRST = { A: '🍎 apple', B: '⚽ ball', C: '🐱 cat', D: '🐶 dog', E: '🥚 egg', F: '🐟 fish', G: '🐐 goat', H: '🎩 hat', I: '🍦 ice cream', J: '🫙 jar', K: '🔑 key', L: '🦁 lion', M: '🌙 moon', N: '👃 nose', O: '🐙 octopus', P: '🐷 pig', Q: '👑 queen', R: '🤖 robot', S: '☀️ sun', T: '🐯 tiger', U: '☂️ umbrella', V: '🎻 violin', W: '🐋 whale', Y: '🧶 yarn', Z: '🦓 zebra' };
  FIRST.J = '👖 jeans';
  const others = (k, l, n = 3) => k.sample(ABC.filter((x) => x !== l), n);

  game('letter-balloons', (k) => k.rounds(8, (i) => {
    const l = k.pick(ABC), c = k.shuffle(['#ff5a5f', '#ffb52e', '#3ecf6e', '#38a3ff']);
    return k.choose({ say: ['Pop the balloon with the letter', l], text: '🎈 🔊', options: k.shuffle([l, ...others(k, l)]).map((x, j) => ({ ok: x === l, html: `<span style="display:grid;place-items:center;width:min(34cqw,32cqh);height:min(38cqw,36cqh);border-radius:50% 50% 50% 50%/45% 45% 55% 55%;background:${c[j]};color:#fff;font-size:min(20cqw,19cqh)">${x}</span>` })) });
  }), ['Pop the balloon with the letter']);

  game('first-sound', (k) => {
    const set = k.sample(Object.keys(FIRST), 8);
    return k.rounds(8, (i) => { const l = set[i], w = FIRST[l].split(' ').slice(1).join(' '); return k.choose({ say: ['Which letter does this start with?', w], pic: `<span>${FIRST[l].split(' ')[0]}</span>`, options: k.shuffle([l, ...others(k, l)]), answer: l, tell: `${l} is for ${w}.`, cols: 4, small: true }); });
  }, ['Which letter does this start with?', ...Object.entries(FIRST).flatMap(([l, x]) => { const w = x.split(' ').slice(1).join(' '); return [w, `${l} is for ${w}.`]; })]);

  game('big-and-small', (k) => k.rounds(8, () => { const l = k.pick(ABC); return k.choose({ say: ['Find the small letter', l], pic: `<span class="plain" style="padding:0 7cqmin">${l}</span>`, options: k.shuffle([l, ...others(k, l)]).map((x) => x.toLowerCase()), answer: l.toLowerCase(), cols: 4, small: true }); }), ['Find the small letter']);

  // Empty boxes to fill by tapping letters in order.
  const spell = (k, w, pic, tray, words) => new Promise((done) => {
    const box = k.el('col'), up = w.toUpperCase();
    k.el('ask', pic, box);
    const row = k.el('row', '', box), cell = 'display:grid;place-items:center;width:min(15cqw,14cqh,90px);height:min(15cqw,14cqh,90px);border-radius:14px;font-weight:800;font-size:min(10cqw,10cqh,58px)';
    row.style.flexWrap = 'nowrap';
    const slots = [...up].map(() => { const s = k.el('', '', row); s.style.cssText = cell + ';background:#ffffffb0;border:3px dashed #1d2b5360'; return s; });
    const keys = k.el('row', '', box); keys.style.minHeight = '20cqh';
    let at = 0, good = true;
    const all = k.shuffle([...up, ...tray]).map((l) => {
      const b = k.el('', l, keys, () => {
        if (at >= up.length || b.style.visibility === 'hidden') return;
        if (l !== up[at]) { good = false; k.redo(b, 'wobble'); k.sfx.nope(); return; }
        slots[at].textContent = l; slots[at].style.background = '#c9f7c5'; k.redo(slots[at], 'pop'); b.style.visibility = 'hidden'; at++; k.sfx.pop();
        if (at === up.length) { k.burst(row); k.sfx.good(); k.say(w, k.pick(PRAISE)).then(() => done(good)); } else k.say(l);
      });
      b.style.cssText = cell + ';background:#ffd21f;box-shadow:0 5px 0 #1d2b5333';
      return b;
    });
    k.bot = () => { const b = all.find((x) => x.textContent === up[at] && x.style.visibility !== 'hidden'); if (b) b.click(); };
    k.ask(words, w);
  });
  game('build-a-word', (k) => { const set = [...k.sample(short, 3), ...k.sample(mid, 2), ...k.sample(long, 1)]; return k.rounds(6, (i) => spell(k, set[i], WORDS[set[i]], i > 1 ? others(k, '', 2).filter((l) => !set[i].toUpperCase().includes(l)) : [], 'Can you build the word')); }, ['Can you build the word', ...list]);

  const RHYMES = [['cat', '🐱', '🎩 hat', '🐶 dog', '🚌 bus'], ['bee', '🐝', '🌳 tree', '🐮 cow', '📦 box'], ['fox', '🦊', '📦 box', '🐟 fish', '🌙 moon'], ['star', '⭐', '🚗 car', '🥚 egg', '🐷 pig'], ['moon', '🌙', '🥄 spoon', '🐱 cat', '🎂 cake'], ['cake', '🎂', '🐍 snake', '🐸 frog', '⚽ ball'], ['house', '🏠', '🐭 mouse', '🐻 bear', '🔑 key'], ['bear', '🐻', '🪑 chair', '🦆 duck', '☀️ sun'], ['goat', '🐐', '⛵ boat', '🐯 tiger', '🍎 apple'], ['dog', '🐶', '🐸 frog', '⭐ star', '🌳 tree'], ['ring', '💍', '👑 king', '🐟 fish', '🐱 cat'], ['truck', '🚚', '🦆 duck', '🐝 bee', '🌙 moon']];
  game('rhyme-time', (k) => { const set = k.sample(RHYMES, 8); return k.rounds(8, (i) => { const [w, p, ...o] = set[i]; return k.choose({ say: ['What rhymes with', w], pic: `<span>${p}</span>`, options: k.shuffle(o.map((x, j) => ({ html: k.card(x), ok: j === 0 }))), cols: 3, tell: `${w}, ${o[0].split(' ')[1]}. They rhyme!` }); }); }, ['What rhymes with', ...RHYMES.flatMap((r) => [r[0], `${r[0]}, ${r[2].split(' ')[1]}. They rhyme!`])]);

  game('missing-letter', (k) => { const set = [...k.sample(short, 5), ...k.sample(mid, 3)]; return k.rounds(8, (i) => { const w = set[i].toUpperCase(), g = k.rand(0, w.length - 1), l = w[g]; return k.choose({ say: ['Which letter is missing?', set[i]], pic: `<span style="width:100%;font-size:26cqmin">${WORDS[set[i]]}</span><span class="plain" style="padding:0 5cqmin;letter-spacing:.12em;font-size:19cqmin">${[...w].map((x, j) => j === g ? '_' : x).join('')}</span>`, options: k.shuffle([l, ...others(k, l)]), answer: l, tell: set[i], cols: 4, small: true }); }); }, ['Which letter is missing?', ...list]);

  const OPP = [['big', '🐘', '🐭 small', '🦁 loud', '🔴 red'], ['hot', '🔥', '🧊 cold', '🎈 light', '🐢 slow'], ['day', '☀️', '🌙 night', '🌧️ wet', '🎂 sweet'], ['happy', '😀', '😢 sad', '😴 sleepy', '🤒 ill'], ['fast', '🐆', '🐢 slow', '🐘 big', '🐝 small'], ['up', '⬆️', '⬇️ down', '➡️ right', '🔄 round'], ['open', '📖', '📕 closed', '🖍️ red', '🧸 soft'], ['wet', '🌧️', '🏜️ dry', '❄️ cold', '🌙 dark'], ['loud', '📣', '🤫 quiet', '😀 happy', '⬆️ up'], ['old', '👵', '👶 young', '🏃 fast', '😴 sleepy'], ['heavy', '🪨', '🪶 light', '🔥 hot', '🌧️ wet'], ['asleep', '😴', '😃 awake', '😢 sad', '🤢 ill']];
  game('opposites', (k) => { const set = k.sample(OPP, 8); return k.rounds(8, (i) => { const [w, p, ...o] = set[i]; return k.choose({ say: ['What is the opposite of', w], pic: `<span style="display:flex;flex-direction:column;align-items:center">${p}<b class="text">${w}</b></span>`, options: k.shuffle(o.map((x, j) => ({ html: k.card(x), ok: j === 0 }))), cols: 3 }); }); }, ['What is the opposite of', ...OPP.map((o) => o[0])]);

  game('alphabet-train', (k) => k.rounds(5, (i) => new Promise((done) => {
    const n = i < 2 ? 4 : 5, s = k.rand(0, 26 - n), right = ABC.slice(s, s + n), box = k.el('col'), row = k.el('row', '<span style="font-size:min(16cqw,18cqh)">🚂</span>', box);
    row.style.cssText = 'flex-wrap:nowrap;width:100%;gap:1cqw';
    const cars = right.map((_, j) => { const c = k.el('', '', row); c.style.cssText = `display:grid;place-items:center;width:15cqw;height:min(17cqw,22cqh);max-width:130px;border-radius:12px 12px 5px 5px;border-bottom:8px dotted #1d2b53;background:${['#ff5a5f', '#ff9f1c', '#3ecf6e', '#38a3ff', '#a66bff'][j]};color:#fff;font-weight:800;font-size:min(9cqw,12cqh,64px)`; return c; });
    const keys = k.el('row', '', box); let at = 0, good = true;
    const all = k.shuffle(right).map((l) => { const b = k.el('btn', l, keys, () => { if (l !== right[at]) { good = false; k.redo(b, 'wobble'); k.sfx.nope(); return; } cars[at].textContent = l; b.style.visibility = 'hidden'; at++; k.say(l); k.redo(cars[at - 1], 'pop'); if (at === n) { k.sfx.whoosh(); row.animate([{ transform: 'none' }, { transform: 'translateX(-120%)' }], { duration: 1200, delay: 500, easing: 'ease-in' }); k.after(1500, () => k.praise().then(() => done(good))); } }); b.style.cssText = 'font-size:min(12cqw,13cqh,64px);width:min(17cqw,17cqh,100px);height:min(17cqw,17cqh,100px);padding:0'; return b; });
    k.bot = () => { const b = all.find((x) => x.textContent === right[at]); if (b) b.click(); };
    k.ask('Put the letters in A B C order. Start with', right[0]);
  })), ['Put the letters in A B C order. Start with']);

  const PATHS = { A: ['M50 12 20 88', 'M50 12 80 88', 'M32 60H68'], B: ['M28 12V88', 'M28 12H50A19 19 0 0 1 50 50H28', 'M28 50H54A19 19 0 0 1 54 88H28'], C: ['M78 28A36 38 0 1 0 78 72'], D: ['M28 12V88', 'M28 12H42A38 38 0 0 1 42 88H28'], E: ['M28 12V88', 'M28 12H74', 'M28 50H66', 'M28 88H74'], F: ['M28 12V88', 'M28 12H74', 'M28 50H64'], G: ['M78 28A36 38 0 1 0 80 58H56'], H: ['M24 12V88', 'M76 12V88', 'M24 50H76'], I: ['M50 12V88'], J: ['M64 12V66A20 21 0 0 1 24 66'], K: ['M28 12V88', 'M74 12 28 52', 'M40 42 76 88'], L: ['M30 12V88H74'], M: ['M18 88V12', 'M18 12 50 62 82 12', 'M82 12V88'], N: ['M24 88V12', 'M24 12 76 88', 'M76 88V12'], O: ['M50 12A36 38 0 1 0 50.1 12'], P: ['M28 12V88', 'M28 12H52A21 21 0 0 1 52 54H28'], Q: ['M50 12A36 38 0 1 0 50.1 12', 'M60 66 82 90'], R: ['M28 12V88', 'M28 12H52A21 21 0 0 1 52 54H28', 'M46 54 76 88'], S: ['M74 26A24 20 0 0 0 28 32C28 52 76 46 76 68A26 20 0 0 1 24 74'], T: ['M20 12H80', 'M50 12V88'], U: ['M24 12V60A26 28 0 0 0 76 60V12'], V: ['M20 12 50 88 80 12'], W: ['M12 12 32 88 50 36 68 88 88 12'], X: ['M22 12 78 88', 'M78 12 22 88'], Y: ['M20 12 50 50', 'M80 12 50 50V88'], Z: ['M22 12H78L22 88H78'] };
  game('trace-letters', (k) => {
    const set = k.sample(ABC, 5);
    return k.rounds(5, (i) => new Promise((done) => {
      const l = set[i], strokes = PATHS[l].map((d) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); const len = p.getTotalLength(), n = Math.max(3, Math.round(len / 9)); return { p: new Path2D(d), pts: Array.from({ length: n + 1 }, (_, j) => p.getPointAtLength(len * j / n)) }; });
      let s = 0, at = 0, on = false, end = false;
      const v = k.canvas({ draw: (g, w) => {
        const z = Math.min(w.w, w.h) / 108, ox = (w.w - 100 * z) / 2, oy = (w.h - 100 * z) / 2; w.z = z; w.ox = ox; w.oy = oy;
        k.box(g, ox - 3 * z, oy - 3 * z, 106 * z, 106 * z, 8 * z, '#fff');
        g.save(); g.translate(ox, oy); g.scale(z, z); g.lineCap = g.lineJoin = 'round';
        g.lineWidth = 15; g.strokeStyle = '#dfe7f3'; for (const t of strokes) g.stroke(t.p);
        g.strokeStyle = '#3ecf6e'; for (const t of strokes.slice(0, s)) g.stroke(t.p);
        const t = strokes[s];
        if (t) {
          g.beginPath(); t.pts.slice(0, at + 1).forEach((q) => g.lineTo(q.x, q.y)); if (at) g.stroke();
          g.setLineDash([.1, 5]); g.lineWidth = 2; g.strokeStyle = '#8793ab'; g.stroke(t.p); g.setLineDash([]);
          const q = t.pts[at]; k.disc(g, q.x, q.y, 7 + Math.sin(w.t * 5), '#ffd21f'); k.emoji(g, '👆', q.x + 2, q.y + 9, 11);
        }
        g.restore();
      },
        down: (x, y) => { on = true; go(x, y); }, move: (x, y) => { if (on) go(x, y); }, up: () => { on = false; } });
      const go = (x, y) => {
        if (end || !v.z) return;
        const px = (x - v.ox) / v.z, py = (y - v.oy) / v.z, t = strokes[s];
        while (t && at < t.pts.length && Math.hypot(t.pts[at].x - px, t.pts[at].y - py) < 13) { at++; if (at % 3 === 0) k.sfx.tick(); if (at === t.pts.length) { s++; at = 0; k.sfx.pop(); if (s === strokes.length) { end = true; k.sfx.good(); k.say(l, k.pick(PRAISE)).then(() => done(true)); } break; } }
      };
      k.bot = () => { const q = strokes[s] && strokes[s].pts[at]; if (q) go(q.x * v.z + v.ox, q.y * v.z + v.oy); };
      k.ask('Trace the letter', l);
    }));
  }, ['Trace the letter']);

  game('typing-stars', (k) => {
    let got = 0, missed = 0, next = .3, over = false; const stars = [], goal = 15;
    k.steps(goal);
    const hit = (s) => { if (!s || s.gone || over) return; s.gone = 1; k.sfx.pop(); k.say(s.l); const r = k.stage.getBoundingClientRect(); k.burst({ x: r.left + s.x, y: r.top + s.y }, 7); k.step(got, true); if (++got === goal) { over = true; k.win(missed < 4 ? 3 : missed < 10 ? 2 : 1); } };
    const v = k.canvas({
      step: (dt, w) => {
        next -= dt;
        if (next < 0 && !over) { next = 1.5; const used = stars.filter((s) => !s.gone).map((s) => s.l); stars.push({ l: k.pick(ABC.filter((x) => !used.includes(x))), x: w.w * (.1 + Math.random() * .8), y: -30 }); }
        for (const s of stars) { s.y += dt * w.h * .13; if (!s.gone && s.y > w.h + 40) { s.gone = 1; missed++; } }
      },
      draw: (g, w) => { const z = Math.min(w.w, w.h) * .2; for (const s of stars) if (!s.gone) { k.emoji(g, '⭐', s.x, s.y, z); k.word(g, s.l, s.x, s.y + z * .03, z * .42); } },
      down: (x, y) => hit(stars.filter((s) => !s.gone).sort((a, b) => Math.hypot(a.x - x, a.y - y) - Math.hypot(b.x - x, b.y - y)).find((s) => Math.hypot(s.x - x, s.y - y) < Math.min(v.w, v.h) * .15)),
    });
    k.on(window, 'keydown', (e) => hit(stars.find((s) => !s.gone && s.l === e.key.toUpperCase())));
    k.bot = () => hit(stars.find((s) => !s.gone && s.y > 0));
    k.ask('Catch the stars! Type the letter, or tap the star.');
  }, ['Catch the stars! Type the letter, or tap the star.']);

  game('word-search', (k) => k.rounds(3, (i) => new Promise((done) => {
    const n = 6, words = [...k.sample(short, 2), ...k.sample(mid, i ? 2 : 1)].map((w) => w.toUpperCase());
    let grid, spots;
    do {
      grid = Array(n * n).fill(''); spots = [];
      for (const w of [...words].sort((a, b) => b.length - a.length)) {
        for (let t = 0; t < 80; t++) {
          const down = Math.random() < .5, x = k.rand(0, n - (down ? 1 : w.length)), y = k.rand(0, n - (down ? w.length : 1)), cells = [...w].map((_, j) => down ? (y + j) * n + x : y * n + x + j);
          if (cells.every((c, j) => !grid[c] || grid[c] === w[j])) { cells.forEach((c, j) => { grid[c] = w[j]; }); spots.push([w, cells]); break; }
        }
      }
    } while (spots.length < words.length);
    grid = grid.map((l) => l || k.pick(ABC));
    const box = k.el('col'), hints = k.el('row', '', box), chips = words.map((w) => { const c = k.el('plain', `${WORDS[w.toLowerCase()]} ${w}`, hints); c.style.cssText = 'padding:.5cqmin 2cqmin;font-weight:800;font-size:min(4.6cqw,4.4cqh,26px)'; return c; });
    const g = k.el('grid plain', '', box); g.style.cssText = `width:min(94cqw,76cqh);height:min(94cqw,76cqh);margin:0;padding:1.5cqmin;gap:.6cqmin;grid-template:repeat(${n},minmax(0,1fr))/repeat(${n},minmax(0,1fr));touch-action:none`;
    const cells = grid.map((l) => { const c = k.el('', l, g); c.style.cssText = 'display:grid;place-items:center;border-radius:20%;font-weight:800;font-size:min(9cqw,7.5cqh)'; return c; });
    let from = -1, now = []; const found = new Set();
    const at = (e) => cells.findIndex((c) => k.over(c, e.clientX, e.clientY, 0));
    const paint = () => cells.forEach((c, j) => { c.style.background = now.includes(j) ? '#ffd21f' : c.dataset.ok ? '#c9f7c5' : ''; });
    const line = (a, b) => { const ax = a % n, ay = Math.floor(a / n), bx = b % n, by = Math.floor(b / n); if (Math.abs(bx - ax) >= Math.abs(by - ay)) return Array.from({ length: Math.abs(bx - ax) + 1 }, (_, j) => ay * n + Math.min(ax, bx) + j); return Array.from({ length: Math.abs(by - ay) + 1 }, (_, j) => (Math.min(ay, by) + j) * n + ax); };
    const check = () => { const s = spots.find(([w, c]) => !found.has(w) && c.length === now.length && c.every((x) => now.includes(x))); if (s) { found.add(s[0]); s[1].forEach((x) => { cells[x].dataset.ok = 1; }); chips[words.indexOf(s[0])].style.opacity = .35; k.sfx.good(); k.say(s[0].toLowerCase()); if (found.size === words.length) k.after(700, () => k.praise().then(() => done(true))); } now = []; paint(); };
    g.onpointerdown = (e) => { from = at(e); if (from >= 0) { now = [from]; paint(); g.setPointerCapture(e.pointerId); } };
    g.onpointermove = (e) => { if (from < 0) return; const t = at(e); if (t >= 0) { now = line(from, t); paint(); } };
    g.onpointerup = g.onpointercancel = () => { if (from >= 0) { from = -1; check(); } };
    k.bot = () => { const s = spots.find(([w]) => !found.has(w)); if (s) { now = s[1]; check(); } };
    k.ask('Find the hidden words. Slide your finger over the letters.');
  })), ['Find the hidden words. Slide your finger over the letters.', ...list]);

  game('word-garden', (k) => { const set = [...k.sample(short, 2), ...k.sample(mid, 2)]; return k.rounds(4, (i) => new Promise((done) => {
    const w = set[i].toUpperCase(), box = k.el('col'), top = k.el('ask', '', box), pic = k.el('', '🌱', top), hint = k.el('', '❔', top); let miss = 0; const got = new Set();
    const row = k.el('row', '', box), slots = [...w].map(() => { const s = k.el('plain', '', row); s.style.cssText = 'display:grid;place-items:center;width:min(14cqw,11cqh,80px);height:min(14cqw,11cqh,80px);font-weight:800;font-size:min(9cqw,8cqh,50px)'; return s; });
    const keys = k.el('grid', '', box), wide = k.stage.clientWidth > k.stage.clientHeight; keys.style.cssText = `width:min(98cqw,900px);height:${wide ? 38 : 40}cqh;margin:0;gap:5px;grid-template:repeat(${wide ? 2 : 4},minmax(0,1fr))/repeat(${wide ? 13 : 7},minmax(0,1fr))`;
    const all = ABC.map((l) => { const b = k.el('', l, keys, () => {
      if (b.disabled) return; b.disabled = true; k.say(l);
      if (w.includes(l)) { got.add(l); b.style.background = '#c9f7c5'; k.sfx.pop(); [...w].forEach((x, j) => { if (x === l) { slots[j].textContent = l; k.redo(slots[j], 'pop'); } }); const f = [...w].filter((x) => got.has(x)).length / w.length; pic.textContent = f === 1 ? '🌻' : f > .5 ? '🌷' : '🌿'; if (f === 1) { k.bot = null; k.burst(pic); hint.textContent = WORDS[set[i]]; k.sfx.good(); k.say(set[i], k.pick(PRAISE)).then(() => done(miss < 6)); } } else { miss++; b.style.opacity = .3; k.sfx.nope(); if (miss > 1) hint.textContent = WORDS[set[i]]; }
    }); b.style.cssText = 'border-radius:10px;background:#fff;font-weight:800;font-size:min(7cqw,6cqh,30px)'; return b; });
    k.bot = () => { const b = all.find((x) => w.includes(x.textContent) && !x.disabled); if (b) b.click(); };
    k.ask('Guess the letters and help the flower grow.');
  })); }, ['Guess the letters and help the flower grow.', ...list]);

  game('picture-crossword', (k) => k.rounds(4, (i) => new Promise((done) => {
    const pool = i < 2 ? short : [...mid, ...short]; let a, b, x, y;
    do { [a, b] = k.sample(pool, 2); x = [...a].findIndex((l) => b.includes(l)); } while (x < 0);
    y = b.indexOf(a[x]);
    const wide = k.stage.clientWidth > k.stage.clientHeight, n = Math.max(a.length + 1, b.length + 1), z = `min(${80 / n}cqw,${54 / n}cqh)`;
    const box = k.el('col'), g = k.el('grid', '', box); g.style.cssText = `margin:0;gap:4px;grid-template:repeat(${b.length + 1},${z})/repeat(${a.length + 1},${z})`;
    const put = (c, r, html, css) => { const e = k.el('', html, g); e.style.cssText = `grid-area:${r + 1}/${c + 1};display:grid;place-items:center;font-weight:800;font-size:calc(${z} * .66);border-radius:8px;${css}`; return e; };
    put(0, y + 1, WORDS[a], ''); put(x + 1, 0, WORDS[b], '');
    const cell = {}; const cellAt = (c, r) => cell[c + ',' + r] ||= put(c, r, '', 'background:#fff;border:2px solid #1d2b5340');
    const seq = []; [...a].forEach((l, j) => seq.push([cellAt(j + 1, y + 1), l, j === a.length - 1 ? a : ''])); [...b].forEach((l, j) => { const e = cellAt(x + 1, j + 1); if (j !== y) seq.push([e, l, '']); }); seq[seq.length - 1][2] ||= b;
    const keys = k.el('row', '', box); let at = 0, good = true; const mark = () => seq.forEach(([e], j) => { e.style.outline = j === at ? '4px solid #ffd21f' : ''; });
    const letters = k.shuffle([...new Set([...a, ...b, ...others(k, '', 2).map((l) => l.toLowerCase())])]);
    const all = letters.map((l) => { const e = k.el('btn', l.toUpperCase(), keys, () => { if (!seq[at]) return; if (l !== seq[at][1]) { good = false; k.redo(e, 'wobble'); k.sfx.nope(); return; } seq[at][0].textContent = l.toUpperCase(); k.sfx.pop(); const w = seq[at][2]; at++; mark(); if (at === seq.length) { k.sfx.good(); k.say(w, k.pick(PRAISE)).then(() => done(good)); } else k.say(w || l.toUpperCase()); }); e.style.cssText = 'min-width:44px;min-height:44px;width:min(13cqw,13cqh,70px);height:min(13cqw,13cqh,70px);padding:0;font-size:min(8cqw,8cqh,38px)'; e.dataset.l = l; return e; });
    mark();
    k.bot = () => { if (seq[at]) all.find((e) => e.dataset.l === seq[at][1]).click(); };
    k.ask('Fill in the words. Tap the letters for each picture.');
  })), ['Fill in the words. Tap the letters for each picture.', ...list]);
}
