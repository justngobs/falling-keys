'use strict';
// Thinking games.
{
  const PICS = ['🐶', '🐱', '🦊', '🐸', '🐵', '🦁', '🐼', '🐷', '🐙', '🦋', '🍎', '🍓', '🚗', '🚀', '🎈', '⚽', '🌻', '🍦', '🎁', '⛵'];
  const isWide = (k) => k.stage.clientWidth > k.stage.clientHeight;

  game('memory-pairs', (k) => k.rounds(k.level < 5 ? 3 : k.level < 12 ? 2 : 1, (i) => new Promise((done) => {
    const pairs = Math.min(k.by([2, 3, 4, 5, 6, 6, 7, 8, 8, 9, 10, 10, 11, 12, 12, 13, 14, 15]), i ? 15 : k.level < 3 ? 2 : 15), n = pairs * 2, { cols, rows } = k.lay(n);
    const g = k.el('grid'); g.style.cssText = `position:absolute;inset:0;grid-template:repeat(${rows},minmax(0,1fr))/repeat(${cols},minmax(0,1fr))`;
    const set = k.sample(PICS, pairs); let open = [], left = pairs, misses = 0;
    const cards = k.shuffle([...set, ...set]).map((p) => { const c = k.el('card', '', g, () => {
      if (open.length === 2 || c.dataset.up) return;
      c.dataset.up = 1; c.textContent = p; c.style.background = '#fff'; k.redo(c, 'pop'); k.sfx.tick(); open.push(c);
      if (open.length < 2) return;
      if (open[0].textContent === open[1].textContent) { open.forEach((x) => { x.classList.add('yes'); k.burst(x, 6); }); k.sfx.good(); open = []; if (!--left) k.praise().then(() => done(misses <= pairs * 2)); } else { misses++; k.after(k.ramp(1100, 600), () => { open.forEach((x) => { x.textContent = ''; x.style.background = '#8a5cf6'; delete x.dataset.up; }); open = []; }); }
    }); c.style.cssText = `background:#8a5cf6;font-size:min(${60 / cols}cqw,${62 / rows}cqh)`; c.dataset.p = p; return c; });
    k.bot = () => { if (open.length === 2) return; const c = open.length ? cards.find((x) => !x.dataset.up && x.dataset.p === open[0].dataset.p) : cards.find((x) => !x.dataset.up); if (c) c.click(); };
    k.ask('Find the pairs that are the same.');
  })), ['Find the pairs that are the same.']);

  // Little scenes, painted once and cut into pieces.
  const SCENES = [['#8fdcff', '#7ccf5f', '🐄', '🌳', '🏠', '☀️'], ['#2f6fd0', '#e8cf8a', '🐙', '🐠', '🐚', '🐢'], ['#1b1f4b', '#5a5f8f', '🚀', '🪐', '🌙', '⭐'], ['#ffd9a0', '#7ccf5f', '🦁', '🦒', '🐘', '🌴']];
  const MORE = [['#cbb8ff', '#7ccf5f', '🏰', '🐉', '👑', '🌈'], ['#bfe9ff', '#ffffff', '⛄', '🐧', '🌲', '❄️'], ['#8fdcff', '#f3d998', '⛵', '🌴', '🦀', '☀️'], ['#ffd1e3', '#a5e08c', '🦄', '🌸', '🦋', '🌈'], ['#a9e2ff', '#8b93a3', '🚒', '🏠', '🚦', '☁️'], ['#ffe9a8', '#7ccf5f', '🐝', '🌻', '🍓', '🌞'], ['#9fd8ff', '#c98f50', '🚂', '🌳', '🎈', '☁️'], ['#24305e', '#3c7a4a', '🦉', '🌲', '🦊', '🌙']]; SCENES.push(...MORE);
  function scene(k, i) {
    const [sky, land, ...p] = SCENES[i % SCENES.length], c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 480; const s = Math.random() < .5 ? -1 : 1, X = (x) => 240 + s * (x - 240) + k.rand(-14, 14);
    g.fillStyle = sky; g.fillRect(0, 0, 480, 480); g.fillStyle = land; g.beginPath(); g.ellipse(240, 480, 420, 190, 0, 0, 7); g.fill();
    k.emoji(g, p[0], X(165), 325, 200); k.emoji(g, p[1], X(370), 250, 170); k.emoji(g, p[2], X(110), 110, 130); k.emoji(g, p[3], X(340), 80, 110); k.emoji(g, p[1], X(420), 420, 90);
    return c;
  }
  const cut = (pic, n, j) => { const c = document.createElement('canvas'), s = 480 / n; c.width = c.height = s; c.getContext('2d').drawImage(pic, j % n * s, Math.floor(j / n) * s, s, s, 0, 0, s, s); c.style.cssText = 'width:100%;height:100%;display:block;border-radius:6%;pointer-events:none'; return c; };

  game('jigsaw', (k) => { const from = k.rand(0, 11); return k.rounds(k.level < 4 ? 3 : k.level < 8 ? 2 : 1, (i) => new Promise((done) => {
    const n = Math.max(2, k.by([2, 3, 3, 3, 4, 4, 4, 4, 5]) - (i ? 0 : k.level === 2 ? 1 : 0)), pic = scene(k, from + i), w = isWide(k), box = k.el('col'); box.style.flexDirection = w ? 'row' : 'column';
    const side = w ? 'min(88cqh,50cqw)' : 'min(92cqw,54cqh)', board = k.el('grid plain', '', box); board.style.cssText = `width:${side};height:${side};margin:0;gap:3px;padding:3px;grid-template:repeat(${n},minmax(0,1fr))/repeat(${n},minmax(0,1fr))`;
    const slots = Array.from({ length: n * n }, (_, j) => { const s = k.el('', '', board); s.append(cut(pic, n, j)); s.firstChild.style.opacity = k.ramp(.26, .04, 20); return s; });
    const tray = k.el('row', '', box); tray.style.cssText = w ? 'width:44cqw;height:90cqh;align-content:center' : 'width:96cqw;height:38cqh;align-content:center';
    const sw = k.stage.clientWidth, sh = k.stage.clientHeight, gap = Math.min(sw, sh) * .02 + 1, tw = sw * (w ? .44 : .96), th = sh * (w ? .9 : .38); let z = Math.min(sw, sh) * .36; while (Math.floor((tw + gap) / (z + gap)) * Math.floor((th + gap) / (z + gap)) < n * n) z -= 1; z = z - 1 + 'px'; let left = n * n, good = true;
    const put = (e, j) => { if (+e.dataset.j !== j) { good = false; k.sfx.nope(); return false; } e.dataset.stuck = 1; e.style.visibility = 'hidden'; slots[j].firstChild.style.opacity = 1; k.redo(slots[j], 'pop'); k.sfx.pop(); if (!--left) { k.burst(board, 20); k.praise().then(() => k.wait(500)).then(() => done(good)); } return true; };
    const all = k.shuffle(slots.map((_, j) => j)).map((j) => { const e = k.el('item', '', tray); e.style.cssText = `position:relative;width:${z};height:${z};box-shadow:0 3px 6px #0004;border-radius:6%`; e.append(cut(pic, n, j)); e.dataset.j = j; k.drag(e, { drop: (x, y) => { const t = slots.findIndex((s) => k.over(s, x, y, 0)); return t >= 0 && put(e, t); } }); return e; });
    k.bot = () => { const e = all.find((x) => !x.dataset.stuck); if (e) put(e, +e.dataset.j); };
    k.ask('Put the picture back together.');
  })); }, ['Put the picture back together.']);

  game('maze-mouse', (k) => k.rounds(k.level < 6 ? 3 : k.level < 14 ? 2 : 1, (i) => new Promise((done) => {
    const w = isWide(k), room = Math.floor(Math.min(k.stage.clientWidth, k.stage.clientHeight * (w ? 1.1 : .9)) / 26), n = Math.min(Math.max(5, room), 3 + Math.floor((k.level + i) / 2)), cols = w ? n + 2 : n, rows = w ? n - 1 : n + 1, open = Array.from({ length: cols * rows }, () => new Set()), seen = new Set([0]), stack = [0];
    const nb = (c) => { const x = c % cols, y = Math.floor(c / cols), o = []; if (x) o.push(c - 1); if (x < cols - 1) o.push(c + 1); if (y) o.push(c - cols); if (y < rows - 1) o.push(c + cols); return o; };
    while (stack.length) { const c = stack.at(-1), o = nb(c).filter((x) => !seen.has(x)); if (!o.length) { stack.pop(); continue; } const d = k.pick(o); open[c].add(d); open[d].add(c); seen.add(d); stack.push(d); }
    // Big mazes hide more pieces of cheese, at the ends of paths.
    const last = cols * rows - 1, ends = open.map((o, c) => (o.size === 1 && c && c !== last ? c : -1)).filter((c) => c > 0), cheese = new Set([last, ...k.sample(ends, k.up(0, 8, 3, 7))]); let me = 0, trail = [0], end = false, press = false;
    const path = (a, b) => { const prev = { [a]: a }, q = [a]; while (q.length) { const c = q.shift(); if (c === b) { const p = []; for (let x = b; x !== a; x = prev[x]) p.unshift(x); return p; } for (const d of open[c]) if (!(d in prev)) { prev[d] = c; q.push(d); } } return []; };
    const walk = (p) => { for (const c of p) { me = c; trail.push(c); if (cheese.delete(c)) { k.sfx.pop(); if (cheese.size) k.burst(k.stage, 5, ['🧀', '✨']); } } if (p.length) k.sfx.tick(); if (!cheese.size && !end) { end = true; k.bot = null; k.praise().then(() => done(true)); } };
    const v = k.canvas({ draw: (g, s) => {
      const z = Math.min((s.w - 12) / cols, (s.h - 12) / rows), ox = (s.w - z * cols) / 2, oy = (s.h - z * rows) / 2; Object.assign(v, { z, ox, oy });
      k.box(g, ox - 5, oy - 5, z * cols + 10, z * rows + 10, 12, '#fffbe8'); const mid = (c) => [ox + (c % cols + .5) * z, oy + (Math.floor(c / cols) + .5) * z];
      g.strokeStyle = '#ffd21f'; g.lineWidth = z * .28; g.lineCap = g.lineJoin = 'round'; g.beginPath(); trail.slice(-60).forEach((c) => g.lineTo(...mid(c))); g.stroke();
      g.strokeStyle = '#2f9a4c'; g.lineWidth = Math.max(4, z * .12); g.beginPath(); for (let c = 0; c < cols * rows; c++) { const x = ox + c % cols * z, y = oy + Math.floor(c / cols) * z; if (c % cols < cols - 1 && !open[c].has(c + 1)) { g.moveTo(x + z, y); g.lineTo(x + z, y + z); } if (c + cols < cols * rows && !open[c].has(c + cols)) { g.moveTo(x, y + z); g.lineTo(x + z, y + z); } } g.rect(ox, oy, z * cols, z * rows); g.stroke();
      for (const c of cheese) k.emoji(g, '🧀', ...mid(c), z * .66); k.emoji(g, '🐭', ...mid(me), z * .7);
    }, down: (x, y) => { press = true; to(x, y); }, move: (x, y) => { if (press) to(x, y); }, up: () => { press = false; } });
    const to = (x, y) => { if (end || !v.z) return; const cx = Math.floor((x - v.ox) / v.z), cy = Math.floor((y - v.oy) / v.z); if (cx < 0 || cy < 0 || cx >= cols || cy >= rows) return; const p = path(me, cy * cols + cx); if (p.length && p.length <= 4) walk(p); };
    k.on(window, 'keydown', (e) => { const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key]; if (d && !end && v.c.isConnected && open[me].has(me + d)) walk([me + d]); });
    k.bot = () => { const c = [...cheese].map((x) => path(me, x)).sort((a, b) => a.length - b.length)[0]; if (c) walk(c.slice(0, 4)); };
    k.ask('Help the mouse find the cheese. Slide your finger along the path.');
  })), ['Help the mouse find the cheese. Slide your finger along the path.']);

  game('robot-path', (k) => k.rounds(k.level < 8 ? 4 : 3, (i) => new Promise((done) => {
    const n = k.up(3, 7, 3), least = k.up(2, 9, 2), rough = Math.min(n * n / 3, 1 + k.level / 2 + i / 2) | 0, DIR = { '⬆️': -n, '⬇️': n, '⬅️': -1, '➡️': 1 }; let start, goal, rocks, plan, tries = 0, need = least;
    const ok = (c, d) => { const t = c + d; if (t < 0 || t >= n * n || (Math.abs(d) === 1 && Math.floor(t / n) !== Math.floor(c / n)) || rocks.has(t)) return null; return t; };
    const solve = () => { const q = [[start, []]], seen = new Set([start]); while (q.length) { const [c, p] = q.shift(); if (c === goal) return p; for (const [a, d] of Object.entries(DIR)) { const t = ok(c, d); if (t !== null && !seen.has(t)) { seen.add(t); q.push([t, [...p, a]]); } } } return null; };
    do { const s = k.sample(Array.from({ length: n * n }, (_, j) => j), 2 + rough); [start, goal] = s; rocks = new Set(s.slice(2)); plan = solve(); if (++tries > 400) { tries = 0; need--; } } while (!plan || plan.length < need || plan.length > need + 3);
    const w = isWide(k), box = k.el('col'); box.style.flexDirection = w ? 'row' : 'column';
    const side = w ? 'min(92cqh,48cqw)' : 'min(92cqw,54cqh)', g = k.el('grid plain', '', box); g.style.cssText = `width:${side};height:${side};margin:0;gap:4px;padding:6px;grid-template:repeat(${n},minmax(0,1fr))/repeat(${n},minmax(0,1fr))`;
    const cells = Array.from({ length: n * n }, (_, j) => { const c = k.el('', '', g); c.style.cssText = `display:grid;place-items:center;border-radius:12%;background:#dff3ff;font-size:calc(${side} / ${n} * .6);line-height:1`; return c; });
    let me = start, prog = [], busy = false, good = true; const draw = () => cells.forEach((c, j) => { c.textContent = j === me ? '🤖' : j === goal ? '🚩' : rocks.has(j) ? '🪨' : ''; });
    const right = k.el('', '', box); right.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:1.6cqh;max-width:100%';
    const strip = k.el('plain', '', right), S = `font-size:min(${plan.length > 8 ? 5 : 8}cqmin,34px)`; strip.style.cssText = `${S};min-height:1.5em;width:${w ? '44cqw' : '92cqw'};padding:4px 8px;display:flex;flex-wrap:wrap;gap:2px;justify-content:center`;
    const show = () => { strip.innerHTML = prog.map((p) => `<span>${p}</span>`).join('') || '<span style="opacity:.3">➡️ ➡️ ⬇️</span>'; };
    const pad = k.el('row', '', right); const btns = {}; for (const a of Object.keys(DIR)) { btns[a] = k.el('btn', a, pad, () => { if (!busy && prog.length < 14) { prog.push(a); show(); k.sfx.tick(); } }); btns[a].style.cssText = 'padding:0;width:min(17cqmin,80px);height:min(17cqmin,80px)'; }
    const act = k.el('row', '', right); k.el('btn', '🗑️', act, () => { if (!busy) { prog = []; show(); } });
    const run = k.el('btn', '▶', act, async () => { if (busy || !prog.length) return; busy = true; me = start; draw(); for (const [j, a] of prog.entries()) { strip.children[j].style.background = '#ffd21f'; await k.wait(420); const t = ok(me, DIR[a]); if (t === null) { good = false; k.redo(cells[me], 'wobble'); k.sfx.nope(); break; } me = t; draw(); k.sfx.tick(); if (me === goal) break; } if (me === goal) { k.bot = null; k.burst(cells[me]); k.praise().then(() => done(good)); return; } good = false; await k.wait(500); k.say('Not at the flag yet. Change the arrows and try again.'); me = start; draw(); show(); prog = []; await k.wait(300); show(); busy = false; });
    run.style.background = '#7be495';
    k.bot = () => { if (!busy) { if (prog.length < plan.length) btns[plan[prog.length]].click(); else run.click(); } };
    draw(); show(); k.ask('Give the robot arrows to reach the flag. Then press play.');
  })), ['Give the robot arrows to reach the flag. Then press play.', 'Not at the flag yet. Change the arrows and try again.']);

  game('what-comes-next', (k) => k.rounds(6, (i) => {
    const s = k.sample(['🔴', '🔵', '🟡', '🟢', '⭐', '🌸', '🍎', '🐟', '🐞', '🍋'], 4), pats = ['ab', 'abc', 'aab', 'abb', 'aabb', 'abac', 'abcb', 'aabc', 'abcd', 'abbc', 'aabab', 'abcab', 'aabbc', 'abcba', 'abcdb', 'aabcbd', 'abacad'], top = Math.min(pats.length, k.level), p = [...(k.level > 16 ? k.pick(pats) : pats[k.rand(Math.max(0, top - 4), top - 1)])].map((x) => s['abcd'.indexOf(x)]), len = p.length === 2 ? k.rand(4, 5) : k.rand(p.length + 2, p.length * 2), seq = Array.from({ length: len }, (_, j) => p[j % p.length]), next = p[len % p.length];
    return k.choose({ say: 'What comes next?', pic: `<span style="display:flex;flex-wrap:wrap;justify-content:center;font-size:min(11cqw,${len > 8 ? 12 : 16}cqh);gap:.8cqw">${seq.map((x) => `<span>${x}</span>`).join('')}<span class="plain" style="width:1.25em;text-align:center">?</span></span>`, options: k.shuffle([...new Set([...p, ...s.slice(0, 3)])]), answer: next, cols: 4 });
  }), ['What comes next?']);

  const SETS = [['fruit', '🍎', '🍌', '🍇', '🍓', '🍊', '🍐'], ['animals', '🐶', '🐱', '🐮', '🐷', '🦁', '🐸'], ['things with wheels', '🚗', '🚌', '🚲', '🚚', '🚜', '🏎️'], ['clothes', '👕', '👖', '🧦', '👗', '🧥', '🧢'], ['flowers', '🌻', '🌷', '🌹', '🌸', '🌼', '💐'], ['balls', '⚽', '🏀', '🏈', '🎾', '🏐', '🎱'], ['weather', '☀️', '🌧️', '⛅', '❄️', '⚡', '🌈'], ['music', '🎸', '🎹', '🥁', '🎺', '🎻', '🎷'], ['vegetables', '🥕', '🥦', '🌽', '🥔', '🧅', '🥬'], ['sea animals', '🐟', '🐙', '🦀', '🐬', '🦈', '🐋'], ['birds', '🦆', '🦉', '🐧', '🦅', '🐔', '🦜'], ['things that fly', '✈️', '🚁', '🎈', '🪁', '🚀', '🛸'], ['tools', '🔨', '🪛', '🔧', '🪚', '🪓', '⛏️'], ['sweet things to eat', '🍰', '🍩', '🍪', '🧁', '🍫', '🍬'], ['insects', '🐝', '🐞', '🦋', '🐜', '🦗', '🪲'], ['things in space', '🪐', '🌙', '⭐', '☄️', '🌍', '🌞']];
  // Two sets that share something are never asked together: a duck is an animal too.
  const ALIKE = [['animals', 'sea animals', 'birds', 'insects'], ['fruit', 'vegetables', 'sweet things to eat'], ['weather', 'things in space', 'things that fly'], ['birds', 'insects', 'things that fly']];
  game('odd-one-out', (k) => k.rounds(6, () => { let a, b; do [a, b] = k.sample(SETS.slice(0, k.up(4, SETS.length, 1)), 2); while (ALIKE.some((g) => g.includes(a[0]) && g.includes(b[0]))); const odd = k.pick(b.slice(1)); return k.choose({ say: 'Which one does not belong?', text: '🤔', options: k.shuffle([odd, ...k.sample(a.slice(1), k.up(2, 5, 3))]), answer: odd, tell: `Yes! The others are all ${a[0]}.` }); }), ['Which one does not belong?', ...SETS.map((s) => `Yes! The others are all ${s[0]}.`)]);

  game('shadow-match', (k) => { const set = k.sample(PICS, 6); return k.rounds(6, (i) => k.choose({ say: 'Whose shadow is this?', pic: `<span style="filter:brightness(0) opacity(.75);font-size:min(${k.ramp(44, 15, 24)}cqmin,40cqh);line-height:1.15;transform:rotate(${k.level > 7 ? k.rand(-1, 1) * k.ramp(0, 180, 24) : 0}deg)">${set[i]}</span>`, options: k.shuffle([set[i], ...k.sample(PICS.filter((p) => p !== set[i]), k.up(1, 7, 2))]), answer: set[i], cols: k.level < 7 ? 4 : 0 })); }, ['Whose shadow is this?']);

  game('spot-the-difference', (k) => k.rounds(k.level < 8 ? 3 : 2, (i) => new Promise((done) => {
    const w = isWide(k), box = k.el('col'); box.style.flexDirection = w ? 'row' : 'column'; const N = k.by([6, 6, 8, 9, 9, 12, 12, 12, 12, 16, 16, 16, 20, 20, 20, 20, 24]), need = Math.min(k.up(1, 8, 2), N / 2 | 0), PW = k.stage.clientWidth * (w ? .48 : .96), PH = k.stage.clientHeight * (w ? .94 : .46), L = k.lay(N, PW, PH), things = k.sample([...PICS, '🌳', '🏠', '🌵', '🍄', '🐢', '🦆'], N), cols = L.cols, spots = Array.from({ length: N }, (_, j) => [j % cols, Math.floor(j / cols), k.rand(-14, 14)]), diff = new Set(k.sample(spots.map((_, j) => j), need)), spare = k.shuffle(['🐧', '🦄', '🍩', '🚲', '🎀', '🍕', '🐝', '👑']); let left = need, miss = 0;
    const row = L.rows, panels = [0, 1].map((p) => { const e = k.el('plain', '', box); e.style.cssText = `position:relative;display:grid;${w ? 'width:48cqw;height:94cqh' : 'width:96cqw;height:46cqh'};background:linear-gradient(#c5ecff 60%,#a5e08c 60%);grid-template:repeat(${row},minmax(0,1fr))/repeat(${cols},minmax(0,1fr))`; return e; });
    const kinds = {}; const pairs = spots.map(([, , tilt], j) => { kinds[j] = k.rand(0, 1); return panels.map((e, p) => { const d = diff.has(j) && p, b = k.el('', d ? (kinds[j] ? spare[j % 8] : '') : things[j], e, () => tap(j)); b.style.cssText = `background:none;place-self:center;width:${L.z * .88}px;height:${L.z * .88}px;padding:0;font-size:${L.z * .54}px;line-height:1;transform:rotate(${tilt}deg)`; return b; }); });
    const found = new Set(); const tap = (j) => { if (found.has(j)) return; if (!diff.has(j)) { miss++; pairs[j].forEach((b) => k.redo(b, 'wobble')); k.sfx.nope(); return; } found.add(j); pairs[j].forEach((b) => { b.style.boxShadow = 'inset 0 0 0 5px #ff5a5f'; b.style.borderRadius = '50%'; k.burst(b, 5); }); k.sfx.good(); if (!--left) k.praise().then(() => done(miss < 5)); };
    k.bot = () => { const j = [...diff].find((x) => !found.has(x)); if (j !== undefined) tap(j); };
    k.ask('Find what is different. How many can you find?', NUM(need));
  })), ['Find what is different. How many can you find?']);

  game('sliding-tiles', (k) => { const from = k.rand(0, 11); return k.rounds(k.level < 3 ? 2 : 1, (i) => new Promise((done) => {
    const n = k.level < 2 ? 2 : k.level === 2 ? 2 + i : k.level < 14 ? 3 : 4, turns = n === 2 ? 4 + k.level : n === 3 ? 2 * k.level : Math.min(150, 6 + (k.level - 14) * 3), pic = scene(k, from + i), side = 'min(94cqw,82cqh)', box = k.el('col'), g = k.el('plain', '', box); g.style.cssText = `position:relative;width:${side};height:${side}`; const small = k.el('', '', box); small.style.cssText = 'width:14cqh;height:14cqh'; small.append(cut(pic, 1, 0));
    let at = Array.from({ length: n * n }, (_, j) => j), hole = n * n - 1, undo = [], moves = 0, end = false;
    const near = (p) => (Math.abs(p % n - hole % n) + Math.abs(Math.floor(p / n) - Math.floor(hole / n))) === 1;
    const swap = (p) => { [at[p], at[hole]] = [at[hole], at[p]]; hole = p; };
    const tiles = at.map((j) => { if (j === n * n - 1) return null; const e = k.el('', '', g, () => slide(at.indexOf(j))); e.append(cut(pic, n, j)); const b = k.el('', j + 1, e); b.style.cssText = 'position:absolute;left:6%;top:4%;background:#fffc;border-radius:50%;width:1.5em;font-weight:800;font-size:min(4cqw,3.6cqh)'; e.style.cssText = `position:absolute;width:${98 / n}%;height:${98 / n}%;transition:left .15s,top .15s;background:none`; return e; });
    const draw = () => at.forEach((j, p) => { if (tiles[j]) { tiles[j].style.left = `${p % n * 100 / n + 1 / n}%`; tiles[j].style.top = `${Math.floor(p / n) * 100 / n + 1 / n}%`; } });
    const slide = (p) => { if (end || !near(p)) return; const h = hole; swap(p); if (undo.at(-1) === p) undo.pop(); else undo.push(h); moves++; draw(); k.sfx.tick(); if (at.every((j, q) => j === q)) { end = true; k.bot = null; k.burst(g, 18); k.praise().then(() => done(true)); } };
    let last = -1; for (let m = 0; m < turns || at.every((j, q) => j === q); m++) { const p = k.pick(at.map((_, q) => q).filter((q) => near(q) && q !== last)); last = hole; undo.push(hole); swap(p); }
    k.bot = () => slide(undo.at(-1));
    draw(); k.ask('Slide the pieces to make the picture.');
  })); }, ['Slide the pieces to make the picture.']);

  game('picture-sudoku', (k) => k.rounds(k.level < 8 ? 3 : k.level < 14 ? 2 : 1, () => new Promise((done) => {
    // Four fruits in boxes of 2 by 2. From level 12 six fruits in boxes of 3 by 2.
    const n = k.level < 12 ? 4 : 6, bw = n / 2, N = n * n, want = n === 4 ? k.up(2, 11) : k.up(8, 22, 1, 12), F = k.sample(['🍓', '🍌', '🍇', '🍊', '🥝', '🍒', '🫐', '🍐'], n), box3 = (p) => Math.floor(p % n / bw) + 9 * Math.floor(p / n / 2);
    const m = k.shuffle(Array.from({ length: n }, (_, j) => j)), rows = k.shuffle(Array.from({ length: n / 2 }, (_, j) => j)).flatMap((r) => k.shuffle([r * 2, r * 2 + 1])), cols = k.shuffle([0, 1]).flatMap((c) => k.shuffle(Array.from({ length: bw }, (_, j) => c * bw + j)));
    const sol = Array.from({ length: N }, (_, p) => { const r = rows[Math.floor(p / n)], c = cols[p % n]; return m[(bw * (r % 2) + (r >> 1) + c) % n]; }), grid = [...sol], fits = (gr, p, v) => { for (let q = 0; q < N; q++) if (q !== p && gr[q] === v && (q % n === p % n || Math.floor(q / n) === Math.floor(p / n) || box3(q) === box3(p))) return false; return true; };
    const count = (gr) => { let p = -1, can = null; for (let q = 0; q < N; q++) if (gr[q] < 0) { const o = m.filter((v) => fits(gr, q, v)); if (!can || o.length < can.length) { p = q; can = o; if (!o.length) return 0; } } if (p < 0) return 1; let c = 0; for (const v of can) { gr[p] = v; c += count(gr); gr[p] = -1; if (c > 1) break; } return c; };
    let holes = 0; for (const p of k.shuffle(sol.map((_, j) => j))) { if (holes === want) break; const old = grid[p]; grid[p] = -1; if (count([...grid]) === 1) holes++; else grid[p] = old; }
    const box = k.el('col'), side = 'min(94cqw,70cqh)', g = k.el('grid plain', '', box); g.style.cssText = `width:${side};height:${side};margin:0;padding:6px;gap:${n === 4 ? 5 : 3}px;grid-template:repeat(${n},minmax(0,1fr))/repeat(${n},minmax(0,1fr))`; let sel = grid.indexOf(-1), good = true;
    const cells = grid.map((v, p) => { const c = k.el('', '', g, () => { if (grid[p] < 0) { sel = p; draw(); } }); c.style.cssText = `border-radius:14%;font-size:calc(${side} * ${.6 / n});line-height:1;min-width:0;min-height:0`; return c; });
    const draw = () => cells.forEach((c, p) => { c.textContent = grid[p] < 0 ? '' : F[grid[p]]; c.style.background = p === sel ? '#ffd21f' : (Math.floor(p % n / bw) + Math.floor(p / n / 2)) % 2 ? '#e3f4ff' : '#fff0d6'; });
    const row = k.el('row', '', box), btn = F.map((f, v) => k.el('btn', f, row, () => { if (sel < 0) return; if (v !== sol[sel]) { good = false; k.redo(cells[sel], 'wobble'); k.sfx.nope(); return; } grid[sel] = v; k.redo(cells[sel], 'pop'); k.sfx.pop(); sel = grid.indexOf(-1); draw(); if (sel < 0) { k.bot = null; k.praise().then(() => done(good)); } })), z = n === 4 ? 19 : 13.5; row.style.flexWrap = 'nowrap'; btn.forEach((b) => { b.style.cssText = `padding:0;min-width:0;min-height:0;width:min(${z}cqw,17cqh,96px);height:min(${z}cqw,17cqh,96px);font-size:min(${z * .63}cqw,11cqh,60px);background:#fff`; });
    k.bot = () => btn[sol[sel]].click(); draw(); k.ask('Each fruit can be in every row and every column only once.');
  })), ['Each fruit can be in every row and every column only once.']);

  game('pipe-fixer', (k) => k.rounds(3, (i) => new Promise((done) => {
    const n = k.by([2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 5, 6, 6, 6, 6, 6, 7]), least = Math.min(n * n * .55, 2 * n - 1 + Math.floor(k.level / 3) * 2), N = n * n, D = [-n, 1, n, -1]; let path;
    do { path = [0]; const seen = new Set(path); while (path.at(-1) !== N - 1) { const c = path.at(-1), o = [0, 1, 2, 3].filter((d) => { const t = c + D[d]; return t >= 0 && t < N && !seen.has(t) && !(d === 1 && c % n === n - 1) && !(d === 3 && c % n === 0); }); if (!o.length) break; const t = c + D[k.pick(o)]; seen.add(t); path.push(t); } } while (path.at(-1) !== N - 1 || path.length < least);
    const dir = (a, b) => D.indexOf(b - a), want = {}; path.forEach((c, j) => { want[c] = [j ? dir(c, path[j - 1]) : 3, j < path.length - 1 ? dir(c, path[j + 1]) : 1]; });
    const base = Array.from({ length: N }, (_, c) => want[c] ? ((want[c][0] + 2) % 4 === want[c][1] ? [0, 2] : [0, 1]) : k.pick([[0, 2], [0, 1]])), turn = base.map(() => k.rand(0, 3)), ends = (c) => base[c].map((d) => (d + turn[c]) % 4);
    const flow = () => { const wet = new Set(); let c = 0, from = 3; while (true) { const e = ends(c); if (!e.includes(from) || wet.has(c)) return [wet, false]; wet.add(c); const out = e.find((d) => d !== from); if (c === N - 1 && out === 1) return [wet, true]; const t = c + D[out]; if (t < 0 || t >= N || (out === 1 && c % n === n - 1) || (out === 3 && c % n === 0)) return [wet, false]; c = t; from = (out + 2) % 4; } };
    if (flow()[1]) turn[0]++;
    const box = k.el('col'); const line = k.el('row', '', box); line.style.cssText = 'flex-wrap:nowrap;gap:0;height:100%'; const s = 'min(70cqw,90cqh)', tap = k.el('', '🚰', line); tap.style.cssText = `align-self:flex-start;font-size:calc(${s} / ${n} * .55);margin-top:calc(${s} / ${n} * .3 + (100cqh - ${s}) / 2);width:13cqw;text-align:right;overflow:hidden`;
    const g = k.el('grid', '', line); g.style.cssText = `width:${s};height:${s};margin:auto 0;gap:3px;grid-template:repeat(${n},minmax(0,1fr))/repeat(${n},minmax(0,1fr))`; const pot = k.el('', '🪴', line); pot.style.cssText = `align-self:flex-end;font-size:calc(${s} / ${n} * .55);margin-bottom:calc(${s} / ${n} * .2 + (100cqh - ${s}) / 2);width:13cqw;overflow:hidden`;
    let end = false; const cells = base.map((b, c) => { const e = k.el('', '', g, () => { if (end) return; turn[c] = (turn[c] + 1) % 4; k.sfx.tick(); draw(); const [, ok] = flow(); if (ok) { end = true; k.bot = null; pot.textContent = '🌻'; k.burst(pot); k.sfx.splash(); k.praise().then(() => done(true)); } }); e.style.cssText = 'background:#ffffffd0;border-radius:10%;min-width:0;min-height:0;padding:0'; return e; });
    const draw = () => { const wet = flow()[0]; cells.forEach((e, c) => { const col = wet.has(c) ? '#38a3ff' : '#9aa5b8', d = base[c][1] === 2 ? 'M50 0V100' : 'M50 0V50H100'; e.innerHTML = `<svg viewBox="0 0 100 100" style="display:block;width:100%;height:100%;transform:rotate(${turn[c] * 90}deg)"><path d="${d}" fill="none" stroke="#5a6478" stroke-width="40" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="26" stroke-linejoin="round"/></svg>`; }); };
    const match = (c) => ends(c).slice().sort().join() === want[c].slice().sort().join(); k.bot = () => { const c = path.find((x) => !match(x)); if (c !== undefined) cells[c].click(); };
    draw(); k.ask('Turn the pipes to bring water to the flower.');
  })), ['Turn the pipes to bring water to the flower.']);

  game('block-fit', (k) => k.rounds(k.level < 6 ? 3 : 2, (i) => new Promise((done) => {
    const n = k.up(3, 6, 4), most = k.up(3, 8, 2), C = ['#ff5a5f', '#ffb52e', '#3ecf6e', '#38a3ff', '#a66bff', '#8d5a3b', '#ff7ac0', '#19b5c9']; let tries = 0; let owner, pieces;
    do { owner = Array(n * n).fill(-1); pieces = []; while (owner.includes(-1)) { const s = owner.indexOf(-1), cells = [s], want = k.rand(2 + (n > 4), n + 1 + (n > 4 ? 1 : 0)); owner[s] = pieces.length; while (cells.length < want) { const o = cells.flatMap((c) => [c % n ? c - 1 : -1, c % n < n - 1 ? c + 1 : -1, c - n, c + n]).filter((c) => c >= 0 && c < n * n && owner[c] < 0); if (!o.length) break; const c = k.pick(o); owner[c] = pieces.length; cells.push(c); } pieces.push(cells); } } while (pieces.some((p) => p.length < 2) || pieces.length > Math.max(most, n) + (++tries > 300 ? 2 : 0));
    const w = isWide(k), box = k.el('col'); box.style.flexDirection = w ? 'row' : 'column'; const u = w ? Math.min(k.stage.clientHeight * .86 / n, k.stage.clientWidth * .44 / n) : Math.min(k.stage.clientWidth * .8 / n, k.stage.clientHeight * .46 / n), small = u * .52, board = k.el('grid plain', '', box);
    board.style.cssText = `width:${u * n}px;height:${u * n}px;margin:0;gap:0;grid-template:repeat(${n},1fr)/repeat(${n},1fr)`; const slots = owner.map(() => { const s = k.el('', '', board); s.style.cssText = 'border:2px dashed #1d2b5340;border-radius:12%'; return s; });
    const full = Array(n * n).fill(-1), tray = k.el('row', '', box); tray.style.cssText = w ? 'width:50cqw;height:92cqh;align-content:center;gap:14px' : 'width:96cqw;height:46cqh;align-content:center;gap:12px'; let good = true;
    const all = pieces.map((cells, id) => { const x0 = Math.min(...cells.map((c) => c % n)), y0 = Math.min(...cells.map((c) => Math.floor(c / n))), at = cells.map((c) => [c % n - x0, Math.floor(c / n) - y0]), W = Math.max(...at.map((a) => a[0])) + 1, H = Math.max(...at.map((a) => a[1])) + 1, e = k.el('item', '', tray); e.style.cssText = `position:relative;width:${W * small}px;height:${H * small}px`; at.forEach(([x, y]) => { k.el('', '', e).style.cssText = `position:absolute;left:${x * 100 / W}%;top:${y * 100 / H}%;width:${100 / W}%;height:${100 / H}%;background:${C[id % 8]};border-radius:14%;box-shadow:inset 0 0 0 2px #fff8`; });
      const place = (cx, cy) => { const t = at.map(([x, y]) => [cx + x, cy + y]); if (t.some(([x, y]) => x < 0 || y < 0 || x >= n || y >= n || full[y * n + x] >= 0)) { k.sfx.nope(); good = good && true; return false; } t.forEach(([x, y]) => { const c = y * n + x; full[c] = id; slots[c].style.background = C[id % 8]; }); e.style.visibility = 'hidden'; e.style.transform = ''; e.dataset.stuck = 1; k.sfx.pop(); if (!full.includes(-1)) { k.bot = null; k.burst(board, 16); k.praise().then(() => done(good)); } return true; };
      k.drag(e, { drop: () => { const r = e.getBoundingClientRect(), b = board.getBoundingClientRect(), off = (u - small) / 2; return place(Math.round((r.left + r.width / 2 - b.left) / u - W / 2), Math.round((r.top + r.height / 2 - b.top) / u - H / 2)); } }); return { e, home: () => place(x0, y0) }; });
    slots.forEach((s, c) => { s.onclick = () => { const id = full[c]; if (id < 0 || !full.includes(-1)) return; full.forEach((v, j) => { if (v === id) { full[j] = -1; slots[j].style.background = ''; } }); all[id].e.style.visibility = ''; delete all[id].e.dataset.stuck; k.sfx.tick(); }; });
    k.bot = () => { const p = all.find((x) => !x.e.dataset.stuck); if (p) p.home(); }; k.ask('Fit all the blocks in the box. Tap a block to take it out again.');
  })), ['Fit all the blocks in the box. Tap a block to take it out again.']);

  game('light-switches', (k) => k.rounds(4, (i) => new Promise((done) => {
    const n = k.up(2, 6, 3), wires = k.up(1, 4, 4, -1), W = Math.min(21, 86 / n), C = ['#ff5a5f', '#38a3ff', '#3ecf6e', '#ffb52e', '#a66bff', '#ff7ac0'], sw = Array.from({ length: n }, (_, j) => k.level === 1 && !i ? [j] : k.shuffle([...new Set([j, ...Array.from({ length: wires }, () => k.rand(0, n - 1))])])), lit = Array(n).fill(true), key = new Set();
    do { for (let j = 0; j < n; j++) if (Math.random() < .5) { key.has(j) ? key.delete(j) : key.add(j); sw[j].forEach((b) => { lit[b] = !lit[b]; }); } } while (lit.every(Boolean));
    const box = k.el('col'), top = k.el('ask', '', box), low = k.el('row', '', box); top.style.gap = '2cqw'; top.style.flexWrap = low.style.flexWrap = 'nowrap'; let end = false, taps = 0; const bulbs = lit.map((_, j) => { const b = k.el('', '💡', top); b.style.cssText = `width:${W}cqw;max-width:190px;height:min(40cqh,30cqw);display:grid;place-items:center;border-radius:20%;border:6px solid ${C[j]};font-size:min(${W * .7}cqw,26cqh);transition:.2s`; return b; });
    const draw = () => bulbs.forEach((b, j) => { b.style.background = lit[j] ? '#fff3a0' : '#2b3557'; b.style.filter = lit[j] ? 'none' : 'grayscale(1) brightness(.6)'; });
    const btn = sw.map((s, j) => k.el('btn', `🔘<span style="display:flex;justify-content:center;gap:.1em">${s.map((b) => `<i style="width:.36em;height:.36em;border-radius:50%;background:${C[b]}"></i>`).join('')}</span>`, low, () => { if (end) return; taps++; key.has(j) ? key.delete(j) : key.add(j); s.forEach((b) => { lit[b] = !lit[b]; k.redo(bulbs[b], 'pop'); }); draw(); k.sfx.tick(); if (lit.every(Boolean)) { end = true; k.bot = null; k.praise().then(() => done(taps <= n * 2)); } })); btn.forEach((b) => { b.style.cssText = `width:${W}cqw;min-width:0;max-width:170px;height:26cqh;padding:0;font-size:min(${W * .46}cqw,11cqh,54px);background:#fff`; });
    k.bot = () => { const j = [...key][0]; if (j !== undefined) btn[j].click(); }; draw(); k.ask('Turn on all the lights. The dots show which lights each switch changes.');
  })), ['Turn on all the lights. The dots show which lights each switch changes.']);

  game('sort-the-colours', (k) => k.rounds(k.level < 6 ? 3 : k.level < 12 ? 2 : 1, (i) => new Promise((done) => {
    const c = k.up(2, 7, 3), H = k.level === 1 ? 3 : 4, C = ['#ff5a5f', '#38a3ff', '#ffd21f', '#3ecf6e', '#a66bff', '#ff9ec4', '#8d5a3b']; const pourable = (t, a, b) => { if (a === b || !t[a].length || t[b].length === H) return 0; const x = t[a].at(-1); if (t[b].length && t[b].at(-1) !== x) return 0; let m = 0; while (m < t[a].length && t[a][t[a].length - 1 - m] === x) m++; return Math.min(m, H - t[b].length); };
    const pour = (t, a, b) => { const m = pourable(t, a, b), u = t.map((x) => [...x]); for (let j = 0; j < m; j++) u[b].push(u[a].pop()); return u; }, won = (t) => t.every((x) => !x.length || (x.length === H && x.every((y) => y === x[0])));
    const solve = (t) => { const seen = new Set(), stack = [[t, []]]; let tries = 0; while (stack.length && tries++ < 6000) { const [s, p] = stack.pop(); if (won(s)) return p; const id = s.map((x) => x.join('')).sort().join('|'); if (seen.has(id)) continue; seen.add(id); for (let a = 0; a < s.length; a++) for (let b = 0; b < s.length; b++) if (pourable(s, a, b) && !(s[a].every((y) => y === s[a][0]) && !s[b].length)) stack.push([pour(s, a, b), [...p, [a, b]]]); } return null; };
    let tubes; do { const all = k.shuffle(Array.from({ length: c * H }, (_, j) => j % c)); tubes = [...Array.from({ length: c }, (_, j) => all.slice(j * H, j * H + H)), [], []]; } while (won(tubes) || !solve(tubes));
    const start = tubes, box = k.el('col'), row = k.el('row', '', box); row.style.cssText = 'flex-wrap:nowrap;gap:2.4cqw;height:66cqh;align-items:flex-end'; let sel = -1, end = false;
    const es = tubes.map((_, j) => { const e = k.el('', '', row, () => tap(j)); e.style.cssText = `width:min(${98 / tubes.length - 2.6}cqw,100px);height:58cqh;display:flex;flex-direction:column-reverse;border:5px solid #fff;border-top:none;border-radius:0 0 40px 40px;background:#ffffff70;overflow:hidden;padding:0;transition:transform .15s`; return e; });
    const draw = () => es.forEach((e, j) => { e.innerHTML = tubes[j].map((x) => `<i style="flex:none;height:${96 / H}%;background:${C[x]};border-top:2px solid #fff6"></i>`).join(''); e.style.transform = j === sel ? 'translateY(-5cqh)' : ''; });
    const tap = (j) => { if (end) return; if (sel < 0) { if (tubes[j].length) sel = j; } else { if (pourable(tubes, sel, j)) { tubes = pour(tubes, sel, j); k.sfx.splash(); } else if (sel !== j) k.sfx.nope(); sel = -1; } draw(); if (won(tubes)) { end = true; k.bot = null; k.praise().then(() => done(true)); } };
    k.el('btn', '↩️', box, () => { if (!end) { tubes = start; sel = -1; draw(); } }); let plan = null; k.bot = () => { sel = -1; if (!plan) { tubes = start; plan = solve(tubes); } const m = plan.shift(); if (m) { tap(m[0]); tap(m[1]); } };
    draw(); k.ask('Pour until each tube has only one colour.');
  })), ['Pour until each tube has only one colour.']);
}
