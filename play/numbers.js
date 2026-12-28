'use strict';
// Numbers, counting, money, time and shapes.
{
  const many = (n, what, size) => Array.from({ length: n }, () => `<span style="font-size:${size}cqmin">${what}</span>`).join('');
  const sized = (n) => n <= 3 ? 24 : n <= 6 ? 17 : n <= 10 ? 12.5 : 10;

  game('count-the-ducks', (k) => k.rounds(6, (i) => {
    const most = k.by([3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20]), n = k.rand(Math.max(1, most - 5), most), pond = k.el('ask plain', '', null);
    pond.style.cssText = 'background:#7fd0ff;max-width:900px;border-radius:5cqmin';
    let said = 0;
    for (let j = 0; j < n; j++) k.el('', '🦆', pond, (e) => { if (!e.dataset.n) { e.dataset.n = ++said; k.say(NUM(said)); k.redo(e, 'pop'); e.style.filter = 'drop-shadow(0 0 8px #ffd21f)'; } }).style.cssText = `font-size:${sized(n)}cqmin;background:none;line-height:1.15`;
    return k.choose({ say: 'How many ducks are on the pond?', pic: pond, options: k.near(n, k.up(2, 4, 2), 1), answer: n, tell: NUM(n), cols: 4, small: true });
  }), ['How many ducks are on the pond?']);

  game('number-bubbles', (k) => k.rounds(k.level < 8 ? 3 : 2, (i) => new Promise((done) => {
    const n = k.by([3, 4, 5, 6, 7, 8, 9, 10, 10, 10, 10, 12, 12, 12, 14, 14, 15, 16, 18, 20]), jump = k.level < 9 ? 1 : k.level < 17 ? k.by([1, 1, 1, 1, 1, 1, 1, 1, 2, 10, 5, 2, 1, 3, 4, 2]) : k.pick([1, 2, 3, 4, 5]), back = k.level > 12 && Math.random() < .5, low = jump > 1 ? jump : k.level < 5 ? 1 : k.rand(1, Math.min(80, k.level * 4)), list = Array.from({ length: Math.min(n, Math.floor((100 - low) / jump) + 1) }, (_, j) => low + j * jump), area = k.el('col'), L = k.lay(Math.max(6, Math.ceil(list.length * 1.15))), total = L.cols * L.rows, spots = k.shuffle(Array.from({ length: total }, (_, j) => j)); if (back) list.reverse();
    const g = k.el('grid', '', area);
    g.style.cssText = `width:100%;height:100%;grid-template:repeat(${L.rows},minmax(0,1fr))/repeat(${L.cols},minmax(0,1fr))`;
    const cells = Array.from({ length: total }, () => k.el('', '', g));
    cells.forEach((c) => { c.style.cssText = 'display:grid;place-items:center;min-width:0;min-height:0'; });
    let at = 0, good = true;
    const Z = Math.min(120, L.z * .84), all = list.map((v, j) => {
      const b = k.el('', v, cells[spots[j]], () => {
        if (j === at) { k.burst(b, 6, ['💧', '✨']); k.sfx.pop(); k.say(NUM(v)); b.style.visibility = 'hidden'; at++; if (at === list.length) k.praise().then(() => done(good)); } else { good = false; k.redo(b, 'wobble'); k.sfx.nope(); }
      });
      b.style.cssText = `width:${Z}px;height:${Z}px;border-radius:50%;font-weight:800;font-size:${Z * .44}px;background:radial-gradient(circle at 32% 28%,#fff,#bfe8ff 45%,#6fc4f5);border:3px solid #fff`;
      return b;
    });
    k.bot = () => all[at] && all[at].click();
    k.ask(...(back ? ['Count backwards. Start with'] : jump > 1 ? ['Pop the bubbles. Count in', NUM(jump), 'Start with'] : ['Pop the bubbles in order. Start with']), NUM(list[0]));
  })), ['Pop the bubbles in order. Start with', 'Count backwards. Start with', 'Pop the bubbles. Count in', 'Start with']);

  const sum = (k, a, op, b, ans, words, opts) => k.choose({ say: ['What is', NUM(a), words, NUM(b)], pic: `<span class="plain" style="padding:2cqmin 6cqmin">${a} ${op} ${b}</span>`, options: opts || k.near(ans, 4), answer: ans, tell: NUM(ans), cols: 2 });
  game('fast-sums', (k) => k.rounds(k.up(6, 10, 5), (i) => {
    const top = k.by([3, 4, 5, 6, 8, 10, 10, 12, 14, 16, 18, 20, 20, 25, 30, 35, 40, 50, 50, 60, 70, 80, 90, 100]);
    if (k.level > 1 && i % 2) { const a = k.rand(Math.max(2, top >> 1), top), b = k.rand(1, a); return sum(k, a, '−', b, a - b, 'take away'); }
    const a = k.rand(Math.max(1, top >> 2), top - 1), b = k.rand(1, top - a);
    return sum(k, a, '+', b, a + b, 'plus');
  }));
  game('times-tables', (k) => {
    let up = 0;
    const T = k.by([[2], [10], [5], [2, 5, 10], [3], [4], [2, 3, 4, 5], [6], [3, 4, 6], [9], [7], [8], [6, 7, 8, 9], [3, 4, 6, 7, 8, 9]]), rounds = k.level > 14 ? Math.min(12, k.level - 6) : 6;
    return k.rounds(rounds, async (i) => {
      const a = k.pick(T), b = k.rand(k.level > 13 ? 3 : 1, k.level < 2 ? 5 : 10), top = k.el('ask', '', null);
      top.innerHTML = `<span class="plain" style="padding:2cqmin 5cqmin;font-size:24cqmin">${a} × ${b}</span>`;
      const r = k.el('', '🚀', top);
      r.style.cssText = `position:absolute;right:3cqw;top:${34 - up * 32 / rounds}cqh;font-size:12cqmin;transform:rotate(-45deg);transition:top .6s`;
      const ok = await k.choose({ say: ['What is', NUM(a), 'times', NUM(b)], pic: top, options: k.shuffle([...new Set([a * b, a * (b + 1), a * b + 1, a * (b + 2)])]), answer: a * b, tell: NUM(a * b), cols: 2 });
      up++;
      r.style.top = `${34 - up * 32 / rounds}cqh`;
      k.sfx.whoosh();
      await k.wait(400);
      return ok;
    });
  });
  game('add-the-dots', (k) => k.rounds(6, (i) => {
    const most = k.up(2, 9), low = Math.max(1, most - 5), three = k.level > 9, z = three ? 26 : 34, a = k.rand(low, most), b = k.rand(low, most), c = three ? k.rand(1, k.up(2, 9, 1, 10)) : 0, all = a + b + c, P = [[], [4], [0, 8], [0, 4, 8], [0, 2, 6, 8], [0, 2, 4, 6, 8], [0, 2, 3, 5, 6, 8], [0, 2, 3, 4, 5, 6, 8], [0, 1, 2, 3, 5, 6, 7, 8], [0, 1, 2, 3, 4, 5, 6, 7, 8]], line = '<i style="width:5px;background:#1d2b53;margin:3cqmin 0"></i>';
    const half = (n) => `<span style="display:grid;grid-template:repeat(3,1fr)/repeat(3,1fr);width:${z}cqmin;height:${z}cqmin;padding:3cqmin">${Array.from({ length: 9 }, (_, j) => `<i style="margin:12%;border-radius:50%;background:${P[n].includes(j) ? '#1d2b53' : 'none'}"></i>`).join('')}</span>`;
    return k.choose({ say: 'How many dots are there altogether?', pic: `<span class="plain" style="display:flex">${half(a)}${line}${half(b)}${three ? line + half(c) : ''}</span>`, options: k.near(all, k.up(2, 4, 2), 1), answer: all, tell: NUM(all), cols: 4, small: true });
  }), ['How many dots are there altogether?']);

  const SNACK = [['🍪', 'cookies'], ['🍎', 'apples'], ['🍌', 'bananas'], ['🍓', 'strawberries'], ['🥕', 'carrots'], ['🧁', 'cupcakes']];
  game('feed-the-monster', (k) => k.rounds(4, (i) => new Promise((done) => {
    const [pic, name] = k.pick(SNACK), most = k.up(3, 20), want = k.rand(Math.max(1, most - 4), most), Z = want > 14 ? 6.6 : want > 9 ? 7.6 : want > 6 ? 9 : 12, box = k.el('col');
    k.el('text', `${want} ${pic}`, box).style.fontSize = '10cqmin';
    const m = k.el('', '👾', box); m.style.cssText = 'font-size:min(30cqmin,19cqh);line-height:1.1';
    const tummy = k.el('text', '0', box); tummy.style.fontSize = '9cqmin';
    const plate = k.el('row plain', '', box); plate.style.cssText = 'padding:1.5cqmin;max-width:96%';
    let n = 0, good = true;
    const bits = Array.from({ length: want + 3 }, () => k.el('', pic, plate, (e) => {
      if (e.style.visibility === 'hidden') return;
      e.style.visibility = 'hidden'; n++; tummy.textContent = n; k.sfx.pop(); k.redo(m, 'pop'); k.say(NUM(n));
    }));
    bits.forEach((b) => { b.style.cssText = `background:none;font-size:max(25px,min(${Z}cqw,${Z * .9}cqh));line-height:1`; });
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

  game('more-or-less', (k) => k.rounds(6, (i) => {
    const more = k.level < 3 || Math.random() < .5, piles = k.level > 7 ? 3 : 2, pic = k.sample(['🍎', '⭐', '🐟', '🌸', '🎈', '🐞'], piles), most = k.up(4, 15), gap = Math.round(k.ramp(3, 1, 8)), low = Math.max(1, most - 7);
    let ns; do ns = pic.map(() => k.rand(low, most)); while (ns.some((x, j) => ns.some((y, l) => j !== l && Math.abs(x - y) < Math.min(gap, Math.floor((most - low) / piles)) || (j !== l && x === y))));
    const big = more ? Math.max(...ns) : Math.min(...ns), q = more ? 'Which one has more?' : 'Which one has fewer?';
    const pile = (n, p) => `<span style="display:flex;flex-wrap:wrap;justify-content:center;max-width:94%">${many(n, p, (piles > 2 ? .62 : 1) * (n > 9 ? 8 : n > 6 ? 9.5 : n > 4 ? 11 : 14))}</span>`;
    return k.choose({ say: q, text: q, options: ns.map((n, j) => ({ html: pile(n, pic[j]), ok: n === big })), tell: NUM(big) });
  }), ['Which one has more?', 'Which one has fewer?']);

  game('number-train', (k) => k.rounds(6, (i) => {
    const by = k.pick(k.by([[1], [1], [1], [2], [10], [5], [1, 2], [2, 5, 10], [3], [3, 4], [2, 3, 4], [6], [3, 6, 9], [4, 7, 8]])), from = by > 1 && k.level < 12 ? by * k.rand(1, 5) : k.rand(1, Math.min(100 - 3 * by, k.up(3, 70, 1) + (k.level > 2 ? 6 : 0) + (k.level > 6 ? k.level * 2 : 0))), gap = k.rand(k.level < 4 ? 1 : 0, 3), seq = [0, 1, 2, 3].map((j) => from + j * by); if (k.level > 9 && Math.random() < .5) seq.reverse(); const n = seq[gap];
    const cars = seq.map((v, j) => `<span style="display:inline-grid;place-items:center;width:19cqw;height:min(20cqw,24cqh);max-width:150px;font-size:min(9cqw,11cqh,60px);border-radius:14px 14px 6px 6px;color:#fff;background:${['#ff5a5f', '#ff9f1c', '#3ecf6e', '#38a3ff'][j]};border-bottom:8px dotted #1d2b53">${j === gap ? '?' : v}</span>`).join('');
    const opts = new Set([n]); for (let d = 1; opts.size < 4; d++) { opts.add(n + d * (by > 1 ? by : 1) * (d % 2 ? 1 : -1) || n + 7); }
    return k.choose({ say: 'Which number is missing from the train?', pic: `<span style="font-size:min(15cqw,18cqh)">🚂</span>${cars}`, options: k.shuffle([...opts].map((x) => Math.abs(x)).filter((x, j, a) => a.indexOf(x) === j)), answer: n, tell: NUM(n), cols: 4, small: true });
  }), ['Which number is missing from the train?']);

  game('shape-sorter', (k) => k.rounds(3, (i) => {
    const names = k.sample(Object.keys({ circle: 1, square: 1, triangle: 1, star: 1, heart: 1, diamond: 1, rectangle: 1, oval: 1, pentagon: 1, hexagon: 1, cross: 1, arrow: 1 }).slice(0, k.up(4, 12)), k.up(2, 8, 2)), c = ['#ff5a5f', '#ffb52e', '#3ecf6e', '#38a3ff', '#a66bff', '#ff7ac0', '#19b5c9', '#8d5a3b'], two = k.up(0, 4, 2, 13), n = names.length;
    return k.sortInto({ say: 'Put each shape in its hole.', items: [...names, ...names.slice(0, two)].map((n) => ({ html: k.shape(n, k.pick(c)), to: n })), bins: names.map((n) => ({ html: k.shape(n, '#1d2b5355'), id: n })), size: n < 5 ? 19 : 13.5, binSize: n < 5 ? 22 : 15, onput: (e, p) => { p.innerHTML = e.innerHTML; k.say(p.dataset.id); } });
  }), ['Put each shape in its hole.', 'circle', 'square', 'triangle', 'star', 'heart', 'diamond', 'rectangle', 'oval', 'pentagon', 'hexagon', 'cross', 'arrow']);

  const GOODS = ['🧸', '🍎', '🚗', '🎈', '📕', '⚽', '🍦', '🪁'];
  game('little-shop', (k) => k.rounds(4, (i) => new Promise((done) => {
    const most = k.by([3, 4, 5, 7, 9, 10, 12, 15, 18, 20, 25, 30, 35, 40, 50, 60, 70, 80, 90, 100]), price = k.rand(Math.max(1, most >> 1), most), kinds = price > 50 ? [1, 2, 5, 10, 20, 50] : price > 20 ? [1, 2, 5, 10, 20] : price > 10 ? [1, 2, 5, 10] : price > 3 ? [1, 2, 5] : [1, 2], Z = kinds.length > 4 ? 13 : 17, box = k.el('col');
    let paid = 0, good = true;
    k.el('', `${k.pick(GOODS)}<span class="plain" style="font-size:.5em;padding:0 3cqmin;font-weight:800">🪙 ${price}</span>`, box).style.cssText = 'font-size:min(30cqmin,28cqh);display:flex;align-items:center;gap:3cqmin';
    const tray = k.el('row plain', '', box); tray.style.cssText = 'width:min(94%,640px);height:20cqh;overflow:hidden;gap:1cqmin';
    const total = k.el('text', '0', box); total.style.fontSize = '10cqmin';
    const coin = (v) => `<span style="display:grid;place-items:center;width:min(${Z}cqw,14cqh,90px);height:min(${Z}cqw,14cqh,90px);border-radius:50%;font-weight:800;font-size:min(${Z * .45}cqw,7cqh,42px);background:${{ 20: '#8fd3ff', 50: '#ff9ec4', 1: '#e0a070', 2: '#d9dee5', 5: '#ffd21f', 10: '#ffb52e' }[v]};border:4px solid #0002">${v}</span>`;
    const pay = (v) => {
      paid += v; total.textContent = paid; k.sfx.tick(); k.say(NUM(paid));
      const c = k.el('', v, tray); c.style.cssText = `width:min(9cqw,8cqh,48px);height:min(9cqw,8cqh,48px);border-radius:50%;background:#ffd21f;display:grid;place-items:center;font-weight:800;font-size:min(5cqw,4cqh,24px)`;
      if (paid === price) { k.bot = null; k.burst(total); k.praise().then(() => done(good)); }
      if (paid > price) { good = false; k.sfx.nope(); k.say('That is too much. Try again!'); paid = 0; k.after(700, () => { tray.replaceChildren(); total.textContent = 0; }); }
    };
    const purse = k.el('row', '', box), coins = kinds.map((v) => [v, k.el('', coin(v), purse, () => { if (paid < price) pay(v); })]);
    coins.forEach((c) => { c[1].style.background = 'none'; });
    k.bot = () => [...coins].reverse().find(([v]) => v <= price - paid)[1].click();
    k.ask('Can you pay the right money? It costs', NUM(price));
  })), ['Can you pay the right money? It costs', 'That is too much. Try again!']);

  game('what-time', (k) => k.rounds(4, (i) => new Promise((done) => {
    const hour = k.rand(1, 12), hard = k.level < 3 ? 0 : k.level < 6 ? 1 : k.level < 10 ? 2 : 3, min = k.pick([[0], [0, 30, 30], [15, 30, 45, 0], [10, 20, 25, 35, 40, 50, 55]][hard]), jump = [60, 30, 15, 5][hard], half = min === 30, next = hour % 12 + 1, target = (hour % 12) * 60 + min, name = min === 0 ? `${hour} o'clock` : half ? `half past ${hour}` : min === 15 ? `quarter past ${hour}` : min === 45 ? `quarter to ${next}` : `${hour}:${min}`, box = k.el('col');
    let t = ((hour + (k.level < 2 ? k.pick([1, 2, 11]) : k.rand(2, 10))) % 12) * 60, good = true;
    k.el('text', name, box).style.fontSize = '9cqmin';
    const face = k.el('', '', box);
    const draw = () => {
      const nums = Array.from({ length: 12 }, (_, j) => { const a = (j + 1) * Math.PI / 6; return `<text x="${100 + Math.sin(a) * 74}" y="${107 - Math.cos(a) * 74}" font-size="20" font-weight="800" text-anchor="middle">${j + 1}</text>`; }).join('');
      face.innerHTML = `<svg viewBox="0 0 200 200" style="width:min(80cqw,56cqh);display:block" fill="#1d2b53"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#ff5a5f" stroke-width="8"/>${nums}<g stroke-linecap="round"><path d="M100 100V60" stroke="#ff5a5f" stroke-width="11" transform="rotate(${t / 2} 100 100)"/><path d="M100 100V38" stroke="#1d2b53" stroke-width="7" transform="rotate(${t % 60 * 6} 100 100)"/></g><circle cx="100" cy="100" r="8"/></svg>`;
    };
    draw();
    const move = (d) => { t = (t + d + 720) % 720; draw(); k.sfx.tick(); };
    const row = k.el('row', '', box), size = 'font-size:min(8cqw,8cqh,44px);padding:0;min-width:0;width:min(17cqw,100px)';
    const far = hard > 1 ? k.el('btn', '⏪', row, () => move(-60)) : null, back = k.el('btn', far ? '◀️' : '⏪', row, () => move(-jump));
    const ok = k.el('btn', '✔', row, () => { if (t === target) { k.bot = null; k.burst(face); k.praise().then(() => done(good)); } else { good = false; k.redo(face, 'wobble'); k.sfx.nope(); k.say('Nearly. Try again!'); } });
    const fwd = k.el('btn', far ? '▶️' : '⏩', row, () => move(jump)), fast = far && k.el('btn', '⏩', row, () => move(60));
    for (const b of [far, back, ok, fwd, fast]) if (b) b.style.cssText = size;
    k.bot = () => (t === target ? ok : fast && (target - t + 720) % 720 >= 60 ? fast : fwd).click();
    if (hard === 3) k.ask('Make the clock say', NUM(hour), NUM(min)); else k.ask(`Make the clock say ${name}.`);
  })), Array.from({ length: 12 }, (_, h) => ['Make the clock say', `Make the clock say quarter past ${h + 1}.`, `Make the clock say quarter to ${h + 1}.`, `Make the clock say half past ${h + 1}.`, `Make the clock say ${h + 1} o'clock.`]).flat());

  const PIE = [[1, 1, 'a whole'], [1, 2, 'one half'], [1, 4, 'one quarter'], [3, 4, 'three quarters'], [1, 3, 'one third'], [2, 3, 'two thirds'], [1, 8, 'one eighth'], [1, 5, 'one fifth'], [4, 5, 'four fifths'], [1, 6, 'one sixth'], [5, 6, 'five sixths'], [2, 5, 'two fifths'], [3, 5, 'three fifths'], [3, 8, 'three eighths'], [5, 8, 'five eighths'], [7, 8, 'seven eighths']];
  game('share-the-pizza', (k) => {
    const pie = ([a, b]) => {
      const p = (f) => `${50 + 44 * Math.sin(f * 2 * Math.PI)} ${50 - 44 * Math.cos(f * 2 * Math.PI)}`;
      let s = '<circle cx="50" cy="50" r="46" fill="#fff" stroke="#c9b08a" stroke-width="2" stroke-dasharray="4 3"/>';
      if (a === b) s += '<circle cx="50" cy="50" r="44" fill="#ffc94d" stroke="#c8773a" stroke-width="5"/>';
      else for (let i = 0; i < a; i++) s += `<path d="M50 50 L${p(i / b)} A44 44 0 0 1 ${p((i + 1) / b)}Z" fill="#ffc94d" stroke="#c8773a" stroke-width="3"/>`;
      for (let i = 0; i < Math.max(4, a * 8 / b) && a / b > .15; i++) { const f = (i + .5) / Math.max(4, a * 8 / b) * a / b, r = i % 2 ? 32 : 24; s += `<circle cx="${50 + r * Math.sin(f * 2 * Math.PI)}" cy="${50 - r * Math.cos(f * 2 * Math.PI)}" r="4" fill="#e0483e"/>`; }
      return `<svg viewBox="0 0 100 100" style="width:min(88%,38cqh)">${s}</svg>`;
    };
    return k.rounds(6, () => { const it = k.pick(PIE.slice(k.level > 14 ? 3 : 0, k.up(3, PIE.length))), wrong = k.up(1, 3, 2), q = `Which pizza shows ${it[2]}?`; return k.choose({ say: q, text: q, options: k.shuffle([it, ...k.sample(PIE.slice(0, k.up(4, PIE.length)).filter((x) => x !== it), wrong)]).map((x) => ({ html: pie(x), ok: x === it })) }); });
  }, PIE.map((p) => `Which pizza shows ${p[2]}?`));

  game('skip-count-frog', (k) => k.rounds(k.level < 8 ? 3 : 2, (i) => new Promise((done) => {
    const by = k.pick(k.by([[2], [10], [5], [2, 5, 10], [3], [4], [3, 4, 5], [6], [2, 3, 4, 6], [9], [7], [8], [6, 7, 8, 9], [3, 4, 6, 7, 8, 9]])), g = k.el('grid', ''), n = k.up(4, 10, 2), wet = k.up(3, 10, 2), right = Array.from({ length: n }, (_, j) => (j + 1) * by), L = k.lay(n + wet);
    const wrong = new Set(); while (wrong.size < wet) { const x = k.rand(1, Math.min(99, by * n + 9)); if (x % by) wrong.add(x); }
    g.style.cssText = `position:absolute;inset:0;grid-template:repeat(${L.rows},minmax(0,1fr))/repeat(${L.cols},minmax(0,1fr))`;
    let at = 0, good = true;
    const pads = k.shuffle([...right, ...wrong]).map((v) => {
      const b = k.el('', v, g, () => {
        if (v === right[at]) { k.stage.querySelectorAll('.frog').forEach((f) => f.remove()); k.el('frog', '🐸', b).style.cssText = 'position:absolute;top:-6%;font-size:.8em'; at++; k.sfx.boing(); k.say(NUM(v)); b.style.background = '#ffd21f'; if (at === n) k.praise().then(() => done(good)); } else if (!right.slice(0, at).includes(v)) { good = false; k.redo(b, 'wobble'); k.sfx.splash(); }
      });
      b.style.cssText = 'position:relative;display:grid;place-items:center;border-radius:50%;background:#4cc26a;border:4px solid #2f9a4c;color:#fff;font-weight:800;font-size:' + Math.min(54, L.z * .4) + 'px';
      b.dataset.v = v;
      return b;
    });
    k.bot = () => { const b = pads.find((p) => +p.dataset.v === right[at]); if (b) b.click(); };
    k.ask('Help the frog hop. Count in', NUM(by));
  })), ['Help the frog hop. Count in']);
}
