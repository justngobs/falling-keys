// All sounds are made here in the browser. No audio files.
const Sound = (() => {
  const CHORDS = { C: [48, 55, 64], F: [53, 57, 60], G: [43, 55, 59], Bb: [46, 53, 62] };
  let ctx, out;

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
      limiter.threshold.value = -14;
      out = ctx.createGain();
      out.gain.value = .7;
      out.connect(limiter).connect(ctx.destination);
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
  }

  function tone(freq, when, peak, decay, type = 'sine') {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(peak, when + .006);
    g.gain.exponentialRampToValueAtTime(.0001, when + decay);
    o.connect(g).connect(out);
    o.start(when);
    o.stop(when + decay + .05);
  }
  const hz = (m) => 440 * 2 ** ((m - 69) / 12);

  // A soft toy-xylophone note.
  function note(m, volume = 1, delay = 0) {
    if (!ctx) return;
    const t = ctx.currentTime + delay, f = hz(m + 12);
    tone(f, t, .42 * volume, 1.5);
    tone(f / 2, t, .2 * volume, 1.1, 'triangle');
    tone(f * 4, t, .07 * volume, .18);
  }
  function chord(name) {
    if (!ctx || !CHORDS[name]) return;
    for (const m of CHORDS[name]) tone(hz(m), ctx.currentTime, .09, 1.9, 'triangle');
  }
  function cheer() {
    [60, 64, 67, 72, 76, 79].forEach((m, i) => note(m, .7, .35 + i * .11));
  }
  return { unlock, note, chord, cheer, get state() { return ctx ? ctx.state : 'none'; } };
})();
