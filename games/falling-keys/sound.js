// A piano, made here in the browser. No audio files.
const Sound = (() => {
  // Left hand: a low note, then the rest of the chord on the next beat.
  const CHORDS = { C: [48, 64, 67], F: [53, 65, 69], G: [43, 62, 67], Bb: [46, 62, 65] };
  let ctx, out;
  const strings = new Map();   // one recorded-style buffer for each piano note
  let ringing = [];

  // Must be called from a tap or key press. Safe to call again and again:
  // iPhones suspend audio after a phone call or when the app is hidden.
  function unlock() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!ctx) {
      // Lets iPhones play even with the side switch on silent (iOS 17+).
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch {}
      ctx = new AC({ latencyHint: 'interactive' });
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -10;
      out = ctx.createGain();
      out.gain.value = .8;
      out.connect(limiter).connect(ctx.destination);
      // A little room around the piano.
      const room = ctx.createConvolver(), wet = ctx.createGain(), n = Math.floor(ctx.sampleRate * .9);
      const echo = ctx.createBuffer(2, n, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = echo.getChannelData(c);
        for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-6 * i / n);
      }
      room.buffer = echo;
      wet.gain.value = .16;
      out.connect(room).connect(wet).connect(limiter);
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  }

  const hz = (m) => 440 * 2 ** ((m - 69) / 12);

  // Works out how one struck piano string sounds: many overtones, slightly
  // stretched, the high ones fading first, plus the soft knock of the hammer.
  function render(m, rate) {
    const len = Math.floor(rate * 2.6), d = new Float32Array(len), f = hz(m);
    const stretch = .00035 * 2 ** ((m - 60) / 12), long = 1.5 * 2 ** ((60 - m) / 24);
    for (let n = 1; n <= 24; n++) {
      const fn = f * n * Math.sqrt(1 + stretch * n * n);
      if (fn > Math.min(9000, rate * .45)) break;
      const loud = (Math.abs(Math.sin(n * Math.PI / 8)) + .08) / n ** .9 * Math.exp(-fn / 3200);
      const fade = long / (1 + .32 * (n - 1));
      // Two strings very slightly out of tune, as in a real piano.
      for (const cents of [-.6, .7]) {
        const w = 2 * Math.PI * fn * 2 ** (cents / 1200) / rate, k = 2 * Math.cos(w);
        const quick = Math.exp(-1 / (rate * fade * .28)), slow = Math.exp(-1 / (rate * fade));
        let a = 0, b = -Math.sin(w), q = .65 * loud, s = .35 * loud;
        for (let i = 0; i < len; i++) {
          d[i] += a * (q + s);
          const c = k * a - b;
          b = a; a = c; q *= quick; s *= slow;
        }
      }
    }
    let peak = 0, knock = 0;
    for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(d[i]));
    for (let i = 0; i < len; i++) {
      d[i] /= peak;
      if (i < rate * .04) { knock += .12 * (Math.random() * 2 - 1 - knock); d[i] += knock * .35 * Math.exp(-i / (rate * .008)); }
      d[i] *= Math.min(1, i / (rate * .002)) * Math.min(1, (len - i) / (rate * .2));
    }
    return d;
  }
  function string(m) {
    if (!strings.has(m)) {
      const d = render(m, ctx.sampleRate), b = ctx.createBuffer(1, d.length, ctx.sampleRate);
      b.getChannelData(0).set(d);
      strings.set(m, b);
    }
    return strings.get(m);
  }
  function strike(m, volume, delay = 0) {
    const src = ctx.createBufferSource(), g = ctx.createGain(), at = ctx.currentTime + delay;
    src.buffer = string(m);
    g.gain.value = volume;
    src.connect(g).connect(out);
    src.start(at);
    return { g, at };
  }
  // Like lifting the fingers: earlier notes fade as the tune moves on.
  function lift() {
    const now = ctx.currentTime;
    ringing = ringing.filter((v) => {
      if (now - v.at < .12) return true;
      v.g.gain.setTargetAtTime(0, now, .16);
      return false;
    });
  }

  function note(m, volume = 1, delay = 0) {
    if (!ctx) return;
    if (!delay) lift();
    ringing.push(strike(m + 12, .62 * volume, delay));
  }
  let left = [];
  function chord(name, beat) {
    if (!ctx || !CHORDS[name]) return;
    for (const v of left) v.g.gain.setTargetAtTime(0, ctx.currentTime, .1);
    const [low, ...rest] = CHORDS[name];
    left = [strike(low, .42), ...rest.map((m) => strike(m, .2, beat))];
  }
  function cheer() {
    [60, 64, 67, 72, 76].forEach((m, i) => note(m, .7, .45 + i * .1));
  }
  // Get every note of a song ready before the first key lands.
  function prepare(song) {
    if (!ctx) return;
    for (const m of new Set([...song.keys.map((k) => k + 12), ...song.chords.flatMap((c) => CHORDS[c])])) string(m);
  }
  return { unlock, note, chord, cheer, prepare, render, get ctx() { return ctx; }, get out() { return out; }, get state() { return ctx ? ctx.state : 'none'; } };
})();
