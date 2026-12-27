'use strict';
// Numbers, counting, money, time and shapes.
{
  const many = (n, what, size) => Array.from({ length: n }, () => `<span style="font-size:${size}cqmin">${what}</span>`).join('');
  const sized = (n) => n <= 3 ? 24 : n <= 6 ? 17 : 12.5;

  game('count-the-ducks', (k) => k.rounds(8, (i) => {
    const n = k.rand(i < 3 ? 1 : 3, i < 3 ? 4 : i < 6 ? 7 : 10), pond = k.el('ask plain', '', null);
    pond.style.cssText = 'background:#7fd0ff;max-width:900px;border-radius:5cqmin';
    let said = 0;
    for (let j = 0; j < n; j++) k.el('', '🦆', pond, (e) => { if (!e.dataset.n) { e.dataset.n = ++said; k.say(NUM(said)); k.redo(e, 'pop'); e.style.filter = 'drop-shadow(0 0 8px #ffd21f)'; } }).style.cssText = `font-size:${sized(n)}cqmin;background:none;line-height:1.15`;
    return k.choose({ say: 'How many ducks are on the pond?', pic: pond, options: k.near(n, 4, 1), answer: n, tell: NUM(n), cols: 4, small: true });
  }), ['How many ducks are on the pond?']);

  game('number-bubbles', (k) => k.rounds(4, (i) => new Promise((done) => {
    const n = [5, 7, 10, 10][i], from = i === 3 ? 11 : 1, area = k.el('col'), spots = k.shuffle(Array.from({ length: 12 }, (_, j) => j)).slice(0, n);
    const g = k.el('grid', '', area);
    const wide = k.stage.clientWidth > k.stage.clientHeight;
    g.style.cssText = `width:100%;height:100%;grid-template:repeat(${wide ? 3 : 4},minmax(0,1fr))/repeat(${wide ? 4 : 3},minmax(0,1fr))`;
    const cells = Array.from({ length: 12 }, () => k.el('', '', g));
    cells.forEach((c) => { c.style.cssText = 'display:grid;place-items:center;min-width:0;min-height:0'; });
    let next = from, good = true;
    const all = spots.map((s, j) => {
      const v = from + j, b = k.el('', v, cells[s], () => {
        if (v === next) { k.burst(b, 6, ['💧', '✨']); k.sfx.pop(); k.say(NUM(v)); b.style.visibility = 'hidden'; next++; if (next === from + n) k.praise().then(() => done(good)); } else { good = false; k.redo(b, 'wobble'); k.sfx.nope(); }
      });
      b.style.cssText = 'width:min(24cqw,20cqh,120px);height:min(24cqw,20cqh,120px);border-radius:50%;font-weight:800;font-size:min(11cqw,10cqh,54px);background:radial-gradient(circle at 32% 28%,#fff,#bfe8ff 45%,#6fc4f5);border:3px solid #fff';
      return b;
    });
    k.bot = () => all[next - from] && all[next - from].click();
    k.ask('Pop the bubbles in order. Start with', NUM(from));
  })), ['Pop the bubbles in order. Start with']);

  const sum = (k, a, op, b, ans, words, opts) => k.choose({ say: ['What is', NUM(a), words, NUM(b)], pic: `<span class="plain" style="padding:2cqmin 6cqmin">${a} ${op} ${b}</span>`, options: opts || k.near(ans, 4), answer: ans, tell: NUM(ans), cols: 2 });
  game('fast-sums', (k) => k.rounds(10, (i) => {
    const top = i < 4 ? 5 : i < 7 ? 10 : 20;
    if (i % 2) { const a = k.rand(2, top), b = k.rand(1, a); return sum(k, a, '−', b, a - b, 'take away'); }
    const a = k.rand(1, top - 1), b = k.rand(1, top - a);
    return sum(k, a, '+', b, a + b, 'plus');
  }));
  game('times-tables', (k) => {
    let up = 0;
    return k.rounds(10, async (i) => {
      const a = k.pick(i < 4 ? [2, 5, 10] : i < 7 ? [2, 3, 4, 5] : [3, 4, 6, 7, 8, 9]), b = k.rand(1, 10), top = k.el('ask', '', null);
      top.innerHTML = `<span class="plain" style="padding:2cqmin 5cqmin;font-size:24cqmin">${a} × ${b}</span>`;
      const r = k.el('', '🚀', top);
      r.style.cssText = `position:absolute;right:3cqw;top:${34 - up * 3.2}cqh;font-size:12cqmin;transform:rotate(-45deg);transition:top .6s`;
      const ok = await k.choose({ say: ['What is', NUM(a), 'times', NUM(b)], pic: top, options: k.shuffle([...new Set([a * b, a * (b + 1), a * b + 1, a * (b + 2)])]), answer: a * b, tell: NUM(a * b), cols: 2 });
      up++;
      r.style.top = `${34 - up * 3.2}cqh`;
      k.sfx.whoosh();
      await k.wait(400);
      return ok;
    });
  });
  game('add-the-dots', (k) => k.rounds(8, (i) => {
    const a = k.rand(1, i < 4 ? 3 : 6), b = k.rand(1, i < 4 ? 3 : 6), P = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8]];
    const half = (n) => `<span style="display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);width:34cqmin;height:34cqmin;padding:3cqmin">${Array.from({ length: 9 }, (_, j) => `<i style="margin:12%;border-radius:50%;background:${P[n].includes(j) ? '#1d2b53' : 'none'}"></i>`).join('')}</span>`;
    return k.choose({ say: 'How many dots are there altogether?', pic: `<span class="plain" style="display:flex">${half(a)}<i style="width:5px;background:#1d2b53;margin:3cqmin 0"></i>${half(b)}</span>`, options: k.near(a + b, 4, 1), answer: a + b, tell: NUM(a + b), cols: 4, small: true });
  }), ['How many dots are there altogether?']);

  const SNACK = [['🍪', 'cookies'], ['🍎', 'apples'], ['🍌', 'bananas'], ['🍓', 'strawberries'], ['🥕', 'carrots'], ['🧁', 'cupcakes']];
  game('feed-the-monster', (k) => k.rounds(6, (i) => new Promise((done) => {
    const [pic, name] = k.pick(SNACK), want = k.rand(i < 2 ? 1 : 2, i < 2 ? 3 : i < 4 ? 6 : 10), box = k.el('col');
    k.el('text', `${want} ${pic}`, box).style.fontSize = '10cqmin';
    const m = k.el('', '👾', box); m.style.cssText = 'font-size:min(30cqmin,24cqh);line-height:1.1';
    const tummy = k.el('text', '0', box); tummy.style.fontSize = '9cqmin';
    const plate = k.el('row plain', '', box); plate.style.cssText = 'padding:1.5cqmin;max-width:96%';
    let n = 0, good = true;
    const bits = Array.from({ length: want + 3 }, () => k.el('', pic, plate, (e) => {
      if (e.style.visibility === 'hidden') return;
      e.style.visibility = 'hidden'; n++; tummy.textContent = n; k.sfx.pop(); k.redo(m, 'pop'); k.say(NUM(n));
    }));
    bits.forEach((b) => { b.style.cssText = `background:none;font-size:min(${want > 6 ? 9 : 12}cqw,${want > 6 ? 9 : 11}cqh)`; });
    const check = () => {
      if (n === want) { k.burst(m); return k.praise().then(() => done(good)); }
      good = false; k.sfx.nope(); k.redo(m, 'wobble');
      k.say(n > want ? 'Oops, too many! Let us start again.' : 'I am still hungry!');
      if (n > want) { n = 0; tummy.textContent = 0; bits.forEach((b) => { b.style.visibility = ''; }); }
    };
    const ok = k.el('btn', '😋 ✔', box, check);
    k.bot = () => { if (n < want) bits.find((b) => b.style.visibility !== 'hidden').click(); else ok.click(); };
    k.ask(`Please may I have some ${name}? I want`, NUM(want));
  })), ['Oops, too many! Let us start again.', 'I am still hungry!', ...SNACK.map((s) => `Please may I have some ${s[1]}? I want`)]);

  game('more-or-less', (k) => k.rounds(8, (i) => {
    const more = i < 4 || Math.random() < .5, pic = k.sample(['🍎', '⭐', '🐟', '🌸', '🎈', '🐞'], 2), a = k.rand(1, i < 4 ? 5 : 9);
    let b = k.rand(1, i < 4 ? 5 : 9); if (b === a) b = a > 1 ? a - 1 : a + 2;
    const big = more ? Math.max(a, b) : Math.min(a, b), q = more ? 'Which one has more?' : 'Which one has fewer?';
    const pile = (n, p) => `<span style="display:flex;flex-wrap:wrap;justify-content:center;max-width:94%">${many(n, p, n > 6 ? 9.5 : n > 4 ? 11 : 14)}</span>`;
    return k.choose({ say: q, text: q, options: [{ html: pile(a, pic[0]), ok: a === big }, { html: pile(b, pic[1]), ok: b === big }], tell: NUM(big) });
  }), ['Which one has more?', 'Which one has fewer?']);

  game('number-train', (k) => k.rounds(8, (i) => {
    const by = i < 5 ? 1 : k.pick([2, 5, 10]), from = i < 3 ? k.rand(1, 5) : by * k.rand(1, 5), gap = k.rand(1, 3), seq = [0, 1, 2, 3].map((j) => from + j * by), n = seq[gap];
    const cars = seq.map((v, j) => `<span style="display:inline-grid;place-items:center;width:19cqw;height:min(20cqw,24cqh);max-width:150px;font-size:min(9cqw,11cqh,60px);border-radius:14px 14px 6px 6px;color:#fff;background:${['#ff5a5f', '#ff9f1c', '#3ecf6e', '#38a3ff'][j]};border-bottom:8px dotted #1d2b53">${j === gap ? '?' : v}</span>`).join('');
    const opts = new Set([n]); for (let d = 1; opts.size < 4; d++) { opts.add(n + d * (by > 1 ? by : 1) * (d % 2 ? 1 : -1) || n + 7); }
    return k.choose({ say: 'Which number is missing from the train?', pic: `<span style="font-size:min(15cqw,18cqh)">🚂</span>${cars}`, options: k.shuffle([...opts].map((x) => Math.abs(x)).filter((x, j, a) => a.indexOf(x) === j)), answer: n, tell: NUM(n), cols: 4, small: true });
  }), ['Which number is missing from the train?']);

  game('shape-sorter', (k) => k.rounds(4, (i) => {
    const names = k.sample(Object.keys({ circle: 1, square: 1, triangle: 1, star: 1, heart: 1, diamond: 1, rectangle: 1, oval: 1 }), i < 2 ? 3 : 4), c = ['#ff5a5f', '#ffb52e', '#3ecf6e', '#38a3ff'];
    return k.sortInto({ say: 'Put each shape in its hole.', items: names.map((n, j) => ({ html: k.shape(n, c[j]), to: n })), bins: names.map((n) => ({ html: k.shape(n, '#1d2b5355'), id: n })), size: 19, binSize: 22, onput: (e, p) => { p.innerHTML = e.innerHTML; k.say(p.dataset.id); } });
  }), ['Put each shape in its hole.', 'circle', 'square', 'triangle', 'star', 'heart', 'diamond', 'rectangle', 'oval']);

  const GOODS = ['🧸', '🍎', '🚗', '🎈', '📕', '⚽', '🍦', '🪁'];
  game('little-shop', (k) => k.rounds(6, (i) => new Promise((done) => {
    const price = k.rand(i < 2 ? 1 : 3, i < 2 ? 5 : i < 4 ? 10 : 20), box = k.el('col');
    let paid = 0, good = true;
    k.el('', `${k.pick(GOODS)}<span class="plain" style="font-size:.5em;padding:0 3cqmin;font-weight:800">🪙 ${price}</span>`, box).style.cssText = 'font-size:min(30cqmin,28cqh);display:flex;align-items:center;gap:3cqmin';
    const tray = k.el('row plain', '', box); tray.style.cssText = 'width:min(94%,640px);height:20cqh;overflow:hidden;gap:1cqmin';
    const total = k.el('text', '0', box); total.style.fontSize = '10cqmin';
    const coin = (v) => `<span style="display:grid;place-items:center;width:min(17cqw,14cqh,90px);height:min(17cqw,14cqh,90px);border-radius:50%;font-weight:800;font-size:min(8cqw,7cqh,42px);background:${{ 1: '#e0a070', 2: '#d9dee5', 5: '#ffd21f', 10: '#ffb52e' }[v]};border:4px solid #0002">${v}</span>`;
    const pay = (v) => {
      paid += v; total.textContent = paid; k.sfx.tick(); k.say(NUM(paid));
      const c = k.el('', v, tray); c.style.cssText = `width:min(9cqw,8cqh,48px);height:min(9cqw,8cqh,48px);border-radius:50%;background:#ffd21f;display:grid;place-items:center;font-weight:800;font-size:min(5cqw,4cqh,24px)`;
      if (paid === price) { k.bot = null; k.burst(total); k.praise().then(() => done(good)); }
      if (paid > price) { good = false; k.sfx.nope(); k.say('That is too much. Try again!'); paid = 0; k.after(700, () => { tray.replaceChildren(); total.textContent = 0; }); }
    };
    const purse = k.el('row', '', box), coins = (price > 10 ? [1, 2, 5, 10] : [1, 2, 5]).map((v) => [v, k.el('', coin(v), purse, () => { if (paid < price) pay(v); })]);
    coins.forEach((c) => { c[1].style.background = 'none'; });
    k.bot = () => [...coins].reverse().find(([v]) => v <= price - paid)[1].click();
    k.ask('Can you pay the right money? It costs', NUM(price));
  })), ['Can you pay the right money? It costs', 'That is too much. Try again!']);

  game('what-time', (k) => k.rounds(6, (i) => new Promise((done) => {
    const hour = k.rand(1, 12), half = i > 2 && Math.random() < .6, target = (hour % 12) * 60 + (half ? 30 : 0), box = k.el('col');
    let t = ((hour + k.rand(2, 6)) % 12) * 60, good = true;
    k.el('text', half ? `half past ${hour}` : `${hour} o'clock`, box).style.fontSize = '9cqmin';
    const face = k.el('', '', box);
    const draw = () => {
      const nums = Array.from({ length: 12 }, (_, j) => { const a = (j + 1) * Math.PI / 6; return `<text x="${100 + Math.sin(a) * 74}" y="${107 - Math.cos(a) * 74}" font-size="20" font-weight="800" text-anchor="middle">${j + 1}</text>`; }).join('');
      face.innerHTML = `<svg viewBox="0 0 200 200" style="width:min(80cqw,56cqh);display:block" fill="#1d2b53"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#ff5a5f" stroke-width="8"/>${nums}<g stroke-linecap="round"><path d="M100 100V60" stroke="#ff5a5f" stroke-width="11" transform="rotate(${t / 2} 100 100)"/><path d="M100 100V38" stroke="#1d2b53" stroke-width="7" transform="rotate(${t % 60 * 6} 100 100)"/></g><circle cx="100" cy="100" r="8"/></svg>`;
    };
    draw();
    const move = (d) => { t = (t + d + 720) % 720; draw(); k.sfx.tick(); };
    const row = k.el('row', '', box), size = 'font-size:min(11cqw,9cqh,52px)';
    const back = k.el('btn', '⏪', row, () => move(i > 2 ? -30 : -60));
    const ok = k.el('btn', '✔', row, () => { if (t === target) { k.bot = null; k.burst(face); k.praise().then(() => done(good)); } else { good = false; k.redo(face, 'wobble'); k.sfx.nope(); k.say('Nearly. Try again!'); } });
    const fwd = k.el('btn', '⏩', row, () => move(i > 2 ? 30 : 60));
    for (const b of [back, ok, fwd]) b.style.cssText = size;
    k.bot = () => (t === target ? ok : fwd).click();
    k.ask(half ? `Make the clock say half past ${hour}.` : `Make the clock say ${hour} o'clock.`);
  })), Array.from({ length: 12 }, (_, h) => [`Make the clock say half past ${h + 1}.`, `Make the clock say ${h + 1} o'clock.`]).flat());

  const PIE = [[1, 2, 'one half'], [1, 4, 'one quarter'], [3, 4, 'three quarters'], [1, 3, 'one third'], [2, 3, 'two thirds'], [1, 1, 'a whole'], [1, 8, 'one eighth']];
  game('share-the-pizza', (k) => {
    const pie = ([a, b]) => {
      const p = (f) => `${50 + 44 * Math.sin(f * 2 * Math.PI)} ${50 - 44 * Math.cos(f * 2 * Math.PI)}`;
      let s = '<circle cx="50" cy="50" r="46" fill="#fff" stroke="#c9b08a" stroke-width="2" stroke-dasharray="4 3"/>';
      if (a === b) s += '<circle cx="50" cy="50" r="44" fill="#ffc94d" stroke="#c8773a" stroke-width="5"/>';
      else for (let i = 0; i < a; i++) s += `<path d="M50 50 L${p(i / b)} A44 44 0 0 1 ${p((i + 1) / b)}Z" fill="#ffc94d" stroke="#c8773a" stroke-width="3"/>`;
      for (let i = 0; i < Math.max(4, a * 8 / b) && a / b > .1; i++) { const f = (i + .5) / Math.max(4, a * 8 / b) * a / b, r = i % 2 ? 32 : 24; s += `<circle cx="${50 + r * Math.sin(f * 2 * Math.PI)}" cy="${50 - r * Math.cos(f * 2 * Math.PI)}" r="4" fill="#e0483e"/>`; }
      return `<svg viewBox="0 0 100 100" style="width:min(88%,38cqh)">${s}</svg>`;
    };
    return k.rounds(8, (i) => { const it = k.pick(PIE.slice(0, i < 3 ? 3 : 7)), q = `Which pizza shows ${it[2]}?`; return k.choose({ say: q, text: q, options: k.shuffle([it, ...k.sample(PIE.filter((x) => x !== it), 3)]).map((x) => ({ html: pie(x), ok: x === it })) }); });
  }, PIE.map((p) => `Which pizza shows ${p[2]}?`));

  game('skip-count-frog', (k) => k.rounds(3, (i) => new Promise((done) => {
    const by = [2, 5, 10][i], g = k.el('grid', ''), n = 6, right = Array.from({ length: n }, (_, j) => (j + 1) * by), wide = k.stage.clientWidth > k.stage.clientHeight;
    const wrong = new Set(); while (wrong.size < 6) { const x = k.rand(1, by * n); if (x % by) wrong.add(x); }
    g.style.cssText = `position:absolute;inset:0;grid-template:repeat(${wide ? 3 : 4},minmax(0,1fr))/repeat(${wide ? 4 : 3},minmax(0,1fr))`;
    let at = 0, good = true;
    const pads = k.shuffle([...right, ...wrong]).map((v) => {
      const b = k.el('', v, g, () => {
        if (v === right[at]) { k.stage.querySelectorAll('.frog').forEach((f) => f.remove()); k.el('frog', '🐸', b).style.cssText = 'position:absolute;top:-6%;font-size:.8em'; at++; k.sfx.boing(); k.say(NUM(v)); b.style.background = '#ffd21f'; if (at === n) k.praise().then(() => done(good)); } else if (!right.slice(0, at).includes(v)) { good = false; k.redo(b, 'wobble'); k.sfx.splash(); }
      });
      b.style.cssText = 'position:relative;display:grid;place-items:center;border-radius:50%;background:#4cc26a;border:4px solid #2f9a4c;color:#fff;font-weight:800;font-size:min(10cqw,10cqh,54px)';
      b.dataset.v = v;
      return b;
    });
    k.bot = () => { const b = pads.find((p) => +p.dataset.v === right[at]); if (b) b.click(); };
    k.ask('Help the frog hop. Count in', NUM(by));
  })), ['Help the frog hop. Count in']);
}
