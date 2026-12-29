/* Music, sound effects and the sounds of nature. Everything is synthesised here: no audio files and no samples from other games. */
(function () {
  'use strict';
  const C = window.CIRCLO, U = C.util;
  // I – vi – IV – V flavoured progressions as semitone offsets from the world's root note.
  const CHORDS = [[0, 7, 12, 16, 19], [-3, 4, 9, 12, 16], [-7, 0, 5, 9, 16], [-5, 2, 7, 11, 14], [0, 7, 11, 16, 19], [-8, -1, 4, 7, 11], [-7, 0, 5, 9, 12], [-5, 2, 7, 12, 14]];
  const PENTA = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
  // How the time of day colours the music: harp density, flute phrases (bars out of 4), brightness, strings, music box
  const MOOD = {
    pagi: { harp: 0.55, flute: 3, cut: 1.1, pad: 0.9, box: 0 }, siang: { harp: 0.5, flute: 2, cut: 1, pad: 1, box: 0 },
    sore: { harp: 0.4, flute: 2, cut: 0.85, pad: 1.05, box: 0 }, malam: { harp: 0.2, flute: 1, cut: 0.62, pad: 0.85, box: 0.34 }
  };
  const A = (C.audio = { ready: false, root: 220, bar: 0, timer: 0 });
  const hz = (semi) => A.root * Math.pow(2, semi / 12), rnd = (a, b) => a + Math.random() * (b - a);

  A.start = () => {
    if (A.ready) { if (A.ctx.state === 'suspended') A.ctx.resume(); return; }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = (A.ctx = new Ctx());
    A.master = ctx.createDynamicsCompressor(); A.master.connect(ctx.destination);
    A.music = ctx.createGain(); A.sfx = ctx.createGain(); A.foley = ctx.createGain(); // foley: steps, wind, rain. No hall reverb.
    // Hall reverb from decaying noise
    const len = ctx.sampleRate * 3.2, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = ir.getChannelData(ch); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    const rev = ctx.createConvolver(); rev.buffer = ir;
    const wet = ctx.createGain(); wet.gain.value = 0.55;
    A.music.connect(A.master); A.sfx.connect(A.master); A.foley.connect(A.master);
    A.music.connect(rev); A.sfx.connect(rev); rev.connect(wet); wet.connect(A.master);
    A.ready = true; A.volumes(); A.next = ctx.currentTime + 0.2;
    A.timer = setInterval(tick, 400);
    document.addEventListener('visibilitychange', () => { document.hidden ? ctx.suspend() : ctx.resume(); });
  };
  A.volumes = () => {
    if (!A.ready) return; const t = A.ctx.currentTime;
    A.music.gain.setTargetAtTime(C.settings.music * 0.5, t, 0.1);
    A.sfx.gain.setTargetAtTime(C.settings.sfx * 0.6, t, 0.1);
    A.foley.gain.setTargetAtTime(C.settings.sfx * 0.6, t, 0.1);
  };
  A.setRoot = (r) => { A.root = r; };

  // ---------- building blocks ----------
  function voice(out, type, f, t, a, hold, r, vol, cutoff, detune) {
    const o = A.ctx.createOscillator(), g = A.ctx.createGain();
    o.type = type; o.frequency.value = f; if (detune) o.detune.value = detune;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + a);
    g.gain.setValueAtTime(vol, t + a + hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + r);
    if (cutoff) { const l = A.ctx.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = cutoff; o.connect(l); l.connect(g); } else o.connect(g);
    g.connect(out); o.start(t); o.stop(t + a + hold + r + 0.05);
    return o;
  }
  const noise = () => { if (A.noise) return A.noise; const n = 88200, b = (A.noise = A.ctx.createBuffer(1, n, 44100)), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return b; };
  // a breath of filtered noise whose colour slides from f1 to f2
  function air(out, t, a, r, vol, type, f1, f2, q) {
    const s = A.ctx.createBufferSource(), f = A.ctx.createBiquadFilter(), g = A.ctx.createGain(); s.buffer = noise(); s.loop = true;
    f.type = type; f.Q.value = q || 0.8; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + a + r);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + r);
    s.connect(f); f.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + a + r + 0.05);
  }
  // glassy bell: a few inharmonic partials, the high ones fading first
  const bell = (n, t, vol, rel) => { const f = hz(n); [[1, 1, 1], [2.01, 0.34, 0.6], [3.9, 0.16, 0.3], [6.7, 0.06, 0.14]].forEach(([k, v, d]) => { if (f * k < 12000) voice(A.sfx, 'sine', f * k, t, 0.004, 0, rel * d, vol * v); }); };
  const harp = (n, t, vol, rel) => { voice(A.sfx, 'triangle', hz(n), t, 0.005, 0, rel, vol, 3400); voice(A.sfx, 'sine', hz(n + 12), t, 0.004, 0, rel * 0.5, vol * 0.3); };
  const wood = (n, t, vol) => { voice(A.sfx, 'sine', hz(n), t, 0.004, 0.01, 0.34, vol); voice(A.sfx, 'triangle', hz(n) * 3.9, t, 0.002, 0, 0.07, vol * 0.22, 2600); };
  const horn = (n, t, hold, vol) => [-6, 6].forEach((d) => voice(A.sfx, 'sawtooth', hz(n), t, 0.09, hold, 0.9, vol, 1300, d));

  // ---------- music ----------
  const BAR = 6.4;
  function tick() {
    if (!A.ready || A.ctx.state !== 'running') return;
    if (A.next < A.ctx.currentTime) A.next = A.ctx.currentTime + 0.1;
    if (A.next > A.ctx.currentTime + 1.2) return;
    const t = A.next, chord = CHORDS[A.bar % CHORDS.length], m = A.music, w = MOOD[C.timeNow().id];
    chord.forEach((s, i) => { // strings
      voice(m, 'sawtooth', hz(s - 12), t + i * 0.05, 2.2, BAR - 3, 2.6, 0.028 * w.pad, (620 + i * 90) * w.cut, -7);
      voice(m, 'sawtooth', hz(s - 12), t + i * 0.05, 2.4, BAR - 3, 2.6, 0.028 * w.pad, (620 + i * 90) * w.cut, 7);
    });
    voice(m, 'sine', hz(chord[0] - 24), t, 1.2, BAR - 2.4, 2, 0.13); // basses
    const step = BAR / 16;
    for (let i = 0; i < 16; i++) { // harp, and a music box after dark
      const s = chord[(i * 2 + A.bar) % chord.length] + (i % 5 === 0 ? 12 : 0), at = t + i * step + Math.random() * 0.02;
      if (w.box && i % 2 === 0 && Math.random() < w.box) { voice(m, 'sine', hz(s + 12), at, 0.005, 0, 2.2, 0.05); voice(m, 'sine', hz(s + 12) * 3, at, 0.004, 0, 0.5, 0.012); }
      if (Math.random() < (i % 4 === 0 ? w.harp + 0.3 : w.harp)) voice(m, 'triangle', hz(s), at, 0.008, 0, 1.6, 0.06, 2400 * w.cut);
    }
    if (A.bar % 4 >= 4 - w.flute) { // flute phrase
      let k = 3 + Math.floor(Math.random() * 4), at = t + 0.4;
      for (let i = 0; i < 4; i++) {
        const d = [0.8, 1.2, 1.6][Math.floor(Math.random() * 3)];
        const o = voice(m, 'sine', hz(PENTA[k] + 12), at, 0.22, d * 0.6, 0.7, 0.05);
        const v = A.ctx.createOscillator(), vg = A.ctx.createGain(); v.frequency.value = 4.8; vg.gain.value = 5;
        v.connect(vg); vg.connect(o.frequency); v.start(at + 0.3); v.stop(at + 2.6);
        k = U.clamp(k + Math.floor(Math.random() * 5) - 2, 0, PENTA.length - 1); at += d;
      }
    }
    A.bar++; A.next += BAR;
  }

  // ---------- sound effects ----------
  let run = 0, last = 0;
  const S = {
    // menus
    click(t) { bell(24, t, 0.075, 0.3); air(A.sfx, t, 0.002, 0.03, 0.03, 'highpass', 5000, 7000); },
    open(t) { air(A.sfx, t, 0.12, 0.3, 0.06, 'bandpass', 700, 5200, 0.9); [12, 19, 24].forEach((n, i) => bell(n, t + i * 0.055, 0.07, 0.8)); },
    close(t) { air(A.sfx, t, 0.03, 0.28, 0.05, 'bandpass', 3800, 600, 0.9); [19, 12].forEach((n, i) => bell(n, t + i * 0.06, 0.06, 0.5)); },
    talk(t) { harp(12 + PENTA[Math.floor(Math.random() * 5)], t, 0.07, 0.5); },
    // answers: "benar" climbs and sparkles, "salah" is two low wooden notes going down
    benar(t) { [12, 16, 19, 24].forEach((n, i) => { harp(n, t + i * 0.075, 0.15, 1); bell(n + 12, t + i * 0.075, 0.06, 0.9); }); bell(28, t + 0.33, 0.13, 1.9); bell(31, t + 0.4, 0.1, 2.1); [36, 40, 43].forEach((n, i) => bell(n, t + 0.52 + i * 0.07, 0.028, 0.7)); air(A.sfx, t + 0.25, 0.1, 0.6, 0.025, 'highpass', 5000, 9000); },
    salah(t) { wood(3, t, 0.24); wood(-3, t + 0.17, 0.26); voice(A.sfx, 'triangle', hz(-15), t + 0.17, 0.01, 0.03, 0.4, 0.1, 500); },
    // rewards
    collect(t) { const n = performance.now(); run = n - last < 2500 ? run + 1 : 0; last = n; const s = PENTA[3 + (run % 7)]; harp(s + 12, t, 0.14, 0.9); bell(s + 19, t + 0.07, 0.12, 1.1); },
    good(t) { [12, 16, 19, 24].forEach((n, i) => harp(n, t + i * 0.09, 0.14, 1.1)); bell(24, t + 0.27, 0.09, 1.4); },
    misi(t) { [0, 7, 12].forEach((n) => horn(n, t, 0.35, 0.03)); [12, 19, 24, 28].forEach((n, i) => bell(n, t + 0.08 + i * 0.1, 0.09, 1.5)); air(A.sfx, t, 0.3, 0.5, 0.03, 'bandpass', 900, 4200, 0.8); },
    secret(t) { air(A.sfx, t, 0.6, 0.8, 0.05, 'bandpass', 500, 6000, 0.7); [12, 14, 19, 21, 26].forEach((n, i) => { harp(n, t + i * 0.12, 0.12, 1.4); bell(n + 12, t + i * 0.12, 0.05, 1.2); }); },
    triumph(t) { [[0, 0, 0.16], [7, 0.18, 0.1], [12, 0.36, 1.5]].forEach(([n, d, h]) => [0, 7].forEach((k) => horn(n + k - 12, t + d, h, 0.034))); [0, 7, 12, 16].forEach((n) => horn(n, t + 0.36, 1.6, 0.022)); [12, 16, 19, 24, 28, 31, 36].forEach((n, i) => { harp(n, t + 0.4 + i * 0.075, 0.1, 1.8); bell(n, t + 0.4 + i * 0.075, 0.05, 2); }); voice(A.sfx, 'sine', hz(-24), t + 0.36, 0.01, 0.1, 1.4, 0.24); },
    // moving
    jump(t) { air(A.foley, t, 0.03, 0.2, 0.24, 'bandpass', 500, 1700, 0.7); voice(A.sfx, 'sine', hz(7), t, 0.01, 0, 0.16, 0.035); },
    land(t) { voice(A.foley, 'sine', 95, t, 0.004, 0.01, 0.16, 0.34); air(A.foley, t, 0.004, 0.16, 0.2, 'lowpass', 1300, 300); },
    fly(t) { air(A.foley, t, 0.09, 0.55, 0.22, 'bandpass', 380, 1900, 0.8); [12, 19, 24].forEach((n, i) => bell(n, t + i * 0.07, 0.04, 1.1)); },
    flap(t) { air(A.foley, t, 0.07, 0.24, 0.36, 'bandpass', 720, 260, 0.9); },
    // the world turning
    musim(t) { air(A.sfx, t, 0.7, 1.2, 0.07, 'bandpass', 420, 2600, 0.6); [7, 12, 14, 19, 24].forEach((n, i) => bell(n, t + i * 0.14, 0.055, 1.8)); },
    pagi(t) { [0, 4, 7, 12, 16].forEach((n, i) => harp(n + 12, t + i * 0.16, 0.1, 1.6)); [0.5, 0.95, 1.2].forEach((d) => chirp(t + d)); },
    siang(t) { [12, 19, 16, 24].forEach((n, i) => bell(n, t + i * 0.14, 0.085, 1.5)); },
    sore(t) { [19, 16, 12, 7, 4].forEach((n, i) => harp(n, t + i * 0.19, 0.11, 2)); },
    malam(t) { [24, 19, 21, 16, 12].forEach((n, i) => bell(n, t + i * 0.24, 0.07, 2.2)); }
  };
  A.sounds = Object.keys(S);
  A.play = (name) => { A.last = name; if (A.ready && S[name]) S[name](A.ctx.currentTime + 0.005); };

  // Footsteps follow the ground: rumput, batu, pasir, air, salju
  const STEP = { rumput: ['bandpass', 1500, 700, 0.09, 0.07], batu: ['bandpass', 2300, 1500, 0.045, 0.1], pasir: ['bandpass', 900, 480, 0.11, 0.1], air: ['bandpass', 600, 1900, 0.16, 0.13], salju: ['highpass', 1700, 900, 0.1, 0.06] };
  A.step = (kind, hard) => { A.lastStep = kind; if (!A.ready) return; const [type, a, b, r, v] = STEP[kind] || STEP.rumput, t = A.ctx.currentTime, k = rnd(0.85, 1.15), h = hard ? 1.35 : 1; air(A.foley, t, 0.006, r, v * h * 1.7, type, a * k, b * k, 0.8); voice(A.foley, 'sine', (kind === 'batu' ? 150 : 85) * k, t, 0.003, 0, 0.07, 0.15 * h); };

  // ---------- sounds of nature ----------
  const chirp = (t) => { // small bird: two to four quick sliding whistles
    const f = rnd(2300, 3700), n = 2 + Math.floor(Math.random() * 3), v = rnd(0.012, 0.03); for (let i = 0; i < n; i++) { const o = voice(A.sfx, 'sine', f, t + i * 0.11, 0.015, 0.015, 0.06, v), q = f * rnd(0.9, 1.2); o.frequency.setValueAtTime(q, t + i * 0.11); o.frequency.exponentialRampToValueAtTime(q * rnd(1.15, 1.4), t + i * 0.11 + 0.08); }
  };
  const cricket = (t) => { const f = rnd(3900, 4500), v = rnd(0.006, 0.014); for (let i = 0; i < 9; i++) voice(A.foley, 'sine', f, t + i * 0.055 + Math.floor(i / 3) * 0.14, 0.008, 0.012, 0.025, v); };
  const owl = (t) => [0, 0.42].forEach((d, i) => { const o = voice(A.sfx, 'sine', 392, t + d, 0.05, 0.12 + i * 0.12, 0.2, 0.03); o.frequency.setValueAtTime(410, t + d); o.frequency.linearRampToValueAtTime(355, t + d + 0.4); });
  const beds = {}; // endless loops: rain, wind, sea
  const bed = (name, v, type, f, q) => {
    let b = beds[name]; if (!b) { if (v < 0.004) return; const s = A.ctx.createBufferSource(), l = A.ctx.createBiquadFilter(), g = A.ctx.createGain(); s.buffer = noise(); s.loop = true; l.type = type; l.Q.value = q; g.gain.value = 0; s.connect(l); l.connect(g); g.connect(A.foley); s.start(0, Math.random()); b = beds[name] = { l, g }; }
    b.g.gain.setTargetAtTime(v, A.ctx.currentTime, 0.4); b.l.frequency.setTargetAtTime(f, A.ctx.currentTime, 0.5);
  };
  let birdT = 1.5, bugT = 1, owlT = 14, bedT = 0, clock = 0;
  /* Called every frame. o: rain 0..1, snow 0..1, shore 0..1 (how near the sea is), rush 0..1 (wind from flying), k overall level */
  A.nature = (dt, o) => {
    if (!A.ready || A.ctx.state !== 'running') return; clock += dt; const t = A.ctx.currentTime, id = C.timeNow().id, calm = o.rain < 0.3, cold = o.snow > 0.3, gust = 0.5 + 0.5 * Math.sin(clock * 0.31) * Math.sin(clock * 0.13 + 1);
    if ((bedT -= dt) < 0) { bedT = 0.1; bed('rain', o.rain * 0.16 * o.k, 'bandpass', 1500, 0.35); bed('wind', ((id === 'malam' ? 0.014 : 0.022) + gust * 0.026 + (cold ? 0.02 : 0) + o.rush * 0.13) * o.k, 'bandpass', 330 + gust * 260 + o.rush * 700, 0.7); bed('sea', o.shore * (0.045 + 0.05 * (0.5 + 0.5 * Math.sin(clock * 0.75))) * o.k, 'lowpass', 620 + 260 * Math.sin(clock * 0.75), 0.4); }
    if (calm && !cold && id !== 'malam' && (birdT -= dt) < 0) { birdT = id === 'pagi' ? rnd(0.8, 3) : id === 'siang' ? rnd(4, 9) : rnd(5, 12); chirp(t); }
    if (calm && !cold && (id === 'malam' || id === 'sore') && (bugT -= dt) < 0) { bugT = id === 'malam' ? rnd(0.7, 1.7) : rnd(2.5, 6); cricket(t); }
    if (calm && id === 'malam' && (owlT -= dt) < 0) { owlT = rnd(18, 40); owl(t); }
  };
})();
