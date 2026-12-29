/* Four hand-made loading screens that follow the time in the game: a pixel-art river in the morning, at noon and in the afternoon, and a painted blue tree at night. */
(function () {
  'use strict';
  const C = window.CIRCLO, U = C.util, P = C.paint, TAU = Math.PI * 2, L = (C.loading = {});
  const TIPS = [(C.isTouch ? 'Tahan tombol sayap' : 'Tahan Spasi di udara') + ' untuk terbang.', 'Kelip dan Pucuk membawa materi untuk setiap dunia. Panggil mereka kapan saja.', 'Tanda panah emas menunjukkan tujuanmu berikutnya.', 'Setiap musim mengubah wajah Lumora. Coba kembali ke tempat yang sama nanti.', 'Pagi, siang, sore, dan malam punya suasana sendiri. Ketuk jam di bawah peta kecil untuk mengganti waktu.', 'Kisah setiap negeri bisa dibaca di Collection.', 'Tidak ada jawaban yang membuatmu kalah. Kamu selalu boleh mencoba lagi.', 'Peri buah senang disapa. Mereka punya cerita kecil sendiri.'];
  L.mode = () => { const q = new URLSearchParams(location.search).get('loading'); return C.times.some((t) => t.id === q) ? q : C.timeNow().id; };
  // colours of the river picture. sun: [height above the horizon as a share of the sky, ring, core]
  const LIGHT = {
    pagi: { sky: ['#86aee0', '#a5c3e6', '#c6d3e6', '#e6d6de', '#f9dccd', '#ffebc6'], sun: [0.1, '#ffe9b4', '#fffbe2'], far: '#a9a0b4', haze: ['#eec9d2', '#d9c3cf', '#c3c6cd', '#a9bcc0'], bark: ['#5a4350', '#8d6b74', '#8b7480', '#b0959c'],
      a: ['#fff0f3', '#fbcbd8', '#f0a6bc', '#d3819f', '#a8627f'], b: ['#e0f2ac', '#bade84', '#8fc06e', '#66995f', '#486f54'], ground: '#7fa268', moss: ['#c8dd8c', '#9cc274', '#74a063', '#557f58', '#40624c'], river: ['#fff0cf', '#f3d5d0', '#b9cfe2', '#86b0d4'], glint: ['#ffffff', '#ffe6d0', '#9fc4e2'], bank: '#577a56',
      blade: ['#4c7a50', '#6fa25c', '#9cc873', '#cfe59a'], bloom: ['#ffb3c8', '#fff3b8', '#ffffff', '#c9b6f4'], drift: ['#fbcbd8', '#fff0f3', '#ffffff'], mist: '#fff4ea', birds: '#6d6480' },
    siang: { sky: ['#2f86dc', '#4b9ae6', '#6eb1ee', '#93c9f4', '#b7def8', '#daf0fb'], sun: [0.62, '#fff3b0', '#fffef0'], far: '#5f8f80', haze: ['#a5d6a0', '#8dc795', '#79b68c', '#69a585'], bark: ['#5b3d2e', '#8f6446', '#7a5a45', '#a98465'],
      a: ['#d2ee7c', '#a4d65c', '#74b84a', '#4b9443', '#33703d'], b: ['#bfe987', '#8ccf68', '#5bae55', '#3a8a4c', '#2a6842'], ground: '#62a648', moss: ['#b8e06a', '#86c455', '#5ba148', '#40803f', '#2f6338'], river: ['#e2f7fd', '#93d6f2', '#58b4e2', '#3489c8'], glint: ['#ffffff', '#c9f0fc', '#2f7dbd'], bank: '#3f7a3c',
      blade: ['#2f7038', '#4f9a42', '#86c855', '#c0e573'], bloom: ['#ff6f7d', '#ffe25a', '#ffffff', '#ff9fd0'], drift: ['#ffffff', '#ffe25a', '#d2ee7c'], clouds: true, birds: '#ffffff' },
    sore: { sky: ['#c4683f', '#cf7445', '#db854e', '#e59a5b', '#efb46d', '#f6cd84'], sun: [0, '#fbdc93', '#fff0b8'], far: '#a2583c', haze: ['#e8a05a', '#d98a4e', '#c97546', '#b9653f'], bark: ['#4a2c31', '#7b4840', '#6d3d37', '#95584a'],
      a: ['#ef8d4a', '#dd6538', '#c74a33', '#a8372f', '#7e2b2d'], b: ['#f8cb62', '#eba945', '#d5853a', '#ab6233', '#7c4530'], ground: '#59603a', moss: ['#b6a552', '#8f8c46', '#6c7440', '#4e5a38', '#38432f'], river: ['#f8d488', '#e9a45c', '#c9794c', '#9c5a48'], glint: ['#fff1bd', '#f7c779', '#b5684a'], bank: '#3f4430',
      blade: ['#3a4530', '#59663c', '#8c8a48', '#b7a454'], bloom: ['#e2503a', '#ffd878', '#f3a04c', '#fff1c4'], drift: ['#f8cb62', '#ef8d4a', '#fff1bd'] }
  };

  // ---------- by day: small canvas, enlarged without smoothing ----------
  function day(w, h, kind) {
    const K = LIGHT[kind], W = w >= h ? 256 : 144, H = Math.round((W * h) / w), k = P.cv(W, H), c = k.getContext('2d'), r = U.rng(14), px = (x, y, a, b, f) => { c.fillStyle = f; c.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(a)), Math.max(1, Math.round(b))); }, hz = Math.round(H * 0.62), cx = W / 2;
    K.sky.forEach((f, i, l) => { const y = (hz / l.length) * i; px(0, y, W, hz / l.length + 1, f); for (let x = 0; x < W; x += 2) if (i) px(x + (i % 2), y - 1, 1, 1, f); }); // dithered sky
    const disc = (x, y, q, f) => { for (let j = -q; j <= q; j++) { const v = Math.round(Math.sqrt(q * q - j * j)); px(x - v, y + j, v * 2 + 1, 1, f); } };
    { const y = Math.round(hz * (1 - K.sun[0]) - 11 + (K.sun[0] > 0.5 ? 16 : 0)), x = kind === 'siang' ? W * 0.58 : cx; disc(x, y, 15, K.sun[1]); disc(x, y, 11, K.sun[2]); }
    const clump = (x, y, q, l, n) => { for (let i = 0; i < n; i++) { const a = r() * TAU, d = Math.sqrt(r()) * q, u = x + Math.cos(a) * d * 1.25, v = y + Math.sin(a) * d * 0.8, t = (v - y) / q; px(u, v, 2 + r() * 4, 1 + r() * 2.4, l[U.clamp(Math.floor((t + 1) * 0.5 * l.length + (r() - 0.5) * 1.6), 0, l.length - 1)]); } };
    const red = K.a, gold = K.b, moss = K.moss;
    if (K.clouds) [[0.45, 0.42, 1], [0.6, 0.62, 0.7], [0.36, 0.62, 0.6], [0.52, 0.72, 0.5]].forEach(([u, v, s]) => { for (let j = 0; j < 7 * s; j++) { const l = (30 - Math.abs(j - 5 * s) * 4) * s + r() * 5; px(u * W - l / 2 + r() * 4, v * hz + j * 1.5, l, 2, j > 4 * s ? '#cfe6f6' : '#ffffff'); } });
    if (K.birds) [[0.42, 0.42], [0.46, 0.38], [0.57, 0.45], [0.6, 0.4]].forEach(([u, v]) => { const x = u * W, y = v * hz; px(x - 2, y - 1, 2, 1, K.birds); px(x, y, 1, 1, K.birds); px(x + 1, y - 1, 2, 1, K.birds); });
    for (let i = 0; i < 16; i++) { const x = (i / 15) * W, d = Math.abs(x - cx) / cx; px(x - 1, hz - 26 - d * 12, 2, 28 + d * 12, K.far); clump(x, hz - 26 - d * 16, 11, K.haze, 90); } // far trees in haze
    const trunk = (x, w0, y0, f, g) => { for (let y = y0; y < hz + 14; y++) { const s = 1 + Math.pow((y - y0) / (hz + 14 - y0), 5) * 1.3, v = w0 * s, o = Math.sin(y * 0.07 + x) * 1.6; px(x - v / 2 + o, y, v, 1, f); px(x - v / 2 + o, y, Math.max(1, v * 0.26), 1, g); } };
    [[0.07, 9, 0], [0.93, 10, 1], [0.2, 6, 1], [0.8, 6, 0], [0.3, 4, 0], [0.71, 4, 1]].forEach(([u, v, g], i) => { const x = u * W, top = hz * (i < 2 ? 0.1 : i < 4 ? 0.26 : 0.4), s = i < 2 ? 1.5 : i < 4 ? 1.05 : 0.7; trunk(x, v, top, K.bark[i < 4 ? 0 : 2], K.bark[i < 4 ? 1 : 3]); [[-1, 0.2], [1, 0.32]].forEach(([d, q]) => { for (let j = 0; j < 14 * s; j++) px(x + d * j, top + (hz - top) * q - j * 0.8, 2, 2, K.bark[0]); }); const l = g ? gold : red; clump(x, top + 4, 27 * s, l, 760 * s); clump(x - 19 * s, top + 17 * s, 18 * s, l, 360 * s); clump(x + 20 * s, top + 14 * s, 19 * s, l, 380 * s); });
    px(0, hz, W, H - hz, K.ground); for (let x = 0; x < W; x += 3) clump(x, hz + 1, 5, moss, 9);
    for (let y = hz; y < H; y++) { const t = (y - hz) / (H - hz), v = 9 + Math.pow(t, 1.25) * W * 0.3, x = cx + Math.sin(t * 3.4) * W * 0.055; px(x - v, y, v * 2, 1, K.river[t < 0.12 ? 0 : t < 0.34 ? 1 : t < 0.66 ? 2 : 3]); for (let i = 0; i < 3; i++) if (r() < 0.75) px(x + (r() - 0.5) * v * 1.7, y, 2 + r() * (4 + t * 16), 1, K.glint[Math.floor(r() * 3)]); px(x - v - 1, y, 3, 1, K.bank); px(x + v - 2, y, 3, 1, K.bank); } // the river
    if (K.mist) for (let i = 0; i < 46; i++) { const y = hz - 12 + r() * 26, l = 14 + r() * 46; c.globalAlpha = 0.16 + r() * 0.2; px(r() * (W + 30) - 30, y, l, 1 + r() * 2, K.mist); } c.globalAlpha = 1;
    for (let i = 0; i < 9; i++) { const a = r() < 0.5 ? 0.06 + r() * 0.2 : 0.74 + r() * 0.2; clump(a * W, hz + 6 + r() * (H - hz) * 0.6, 8 + r() * 9, moss, 200); }
    for (let i = 0; i < W * 1.3; i++) { const x = r() * W, d = Math.abs(x - cx) / cx, y = H - r() * r() * (H - hz) * (0.3 + d * 0.8), l = 3 + r() * 8; if (d < 0.38 && y < H - 9) continue; px(x, y - l, 1, l, K.blade[Math.floor(r() * 4)]); if (r() < 0.24) { const f = K.bloom[Math.floor(r() * 4)]; px(x - 1, y - l - 1, 3, 2, f); px(x, y - l - 2, 1, 1, f); } }
    for (let i = 0; i < 34; i++) px(r() * W, r() * H * 0.9, 1 + r() * 2, 1, K.drift[i % 3]); // drifting petals or leaves
    // Pucuk waits on the left bank
    { const x = Math.round(W * (w >= h ? 0.335 : 0.24)), y = Math.round(H * 0.86), b = (a, d, e, g, f) => px(x + a, y + d, e, g, f); b(-3, -3, 3, 4, '#5f9440'); b(1, -3, 3, 4, '#5f9440'); b(-3, -7, 7, 5, '#fdeccd'); b(-6, -16, 13, 10, '#fdeccd'); b(-7, -14, 15, 6, '#fdeccd'); b(-6, -18, 13, 4, '#8fbf5a'); b(-7, -15, 2, 2, '#8fbf5a'); b(-2, -15, 3, 2, '#8fbf5a'); b(4, -15, 3, 2, '#8fbf5a'); b(-3, -12, 2, 3, '#3d5a2c'); b(3, -12, 2, 3, '#3d5a2c'); b(-5, -9, 2, 1, '#f2a48c'); b(5, -9, 2, 1, '#f2a48c'); b(-6, -21, 5, 2, '#6fa548'); b(2, -21, 5, 2, '#6fa548'); b(-3, -23, 2, 4, '#86b84e'); b(2, -23, 2, 4, '#86b84e'); b(0, -26, 1, 7, '#5f7f34'); b(1, -27, 4, 1, '#5f7f34'); b(4, -26, 3, 3, '#ffc08a'); }
    return k;
  }

  // ---------- night: layered brush dabs ----------
  function night(w, h) {
    const wide = w >= h, W = wide ? 1280 : 760, H = Math.round((W * h) / w), k = P.cv(W, H), c = k.getContext('2d'), r = U.rng(31), hz = H * 0.66; c.lineCap = 'round';
    const g = c.createLinearGradient(0, 0, 0, hz); [[0, '#0a0d26'], [0.45, '#151d4c'], [0.8, '#22397a'], [1, '#2f6490']].forEach(([o, f]) => g.addColorStop(o, f)); c.fillStyle = g; c.fillRect(0, 0, W, hz + 4);
    for (let i = 0; i < 170; i++) { const y = r() * hz; c.globalAlpha = 0.05 + r() * 0.05; P.qd(c, [r() * W - 200, y, r() * W, y + (r() - 0.5) * 50, r() * W + 200, y + (r() - 0.5) * 24], ['#3c57a8', '#0d1030', '#4a78b4'][i % 3], 14 + r() * 36); } c.globalAlpha = 1;
    for (let i = 0; i < 150; i++) { const x = r() * W, y = r() * hz * 0.9, s = r(); c.globalAlpha = 0.35 + s * 0.6; P.el(c, x, y, 0.7 + s * 1.3, 0.7 + s * 1.3, '#e6edff'); } c.globalAlpha = 1;
    [[0.9, 0.1, 13], [0.06, 0.1, 10], [0.3, 0.07, 8]].forEach(([x, y, s]) => P.star(c, x * W, y * H, s, '#cfe0ff', null, 0, 4, 0.24));
    // meadow
    const m = c.createLinearGradient(0, hz, 0, H); m.addColorStop(0, '#5d80b4'); m.addColorStop(0.4, '#6f83c2'); m.addColorStop(1, '#4c549c'); c.fillStyle = m; c.beginPath(); c.moveTo(0, hz + 12); for (let x = 0; x <= W; x += 20) c.lineTo(x, hz + Math.sin(x * 0.006) * 14 + Math.sin(x * 0.021) * 5); c.lineTo(W, H); c.lineTo(0, H); c.fill(); const gy = (x) => hz + Math.sin(x * 0.006) * 14 + Math.sin(x * 0.021) * 5;
    for (let i = 0; i < 520; i++) { const t = r(), y = hz + 8 + t * (H - hz), x = r() * W, s = 14 + t * 46; c.globalAlpha = 0.2 + r() * 0.24; P.el(c, x, y, s, s * 0.24, ['#87a4dc', '#a5b6ea', '#5a64ae', '#7c70bc', '#4a5a9e'][Math.floor(r() * 5)], (r() - 0.5) * 0.3); } c.globalAlpha = 1;
    for (let i = 0; i < 900; i++) { const t = Math.pow(r(), 1.4), x = r() * W, y = gy(x) + t * (H - hz), l = 7 + t * 24; P.qd(c, [x, y + 2, x + (r() - 0.5) * 5, y - l * 0.6, x + (r() - 0.3) * l * 0.6, y - l], ['#9db6e8', '#6d86c6', '#4c5ea4', '#c0cdf4', '#7a6cb6'][Math.floor(r() * 5)], 1 + t * 1.5); }
    // rocks and little bushes
    const rock = (x, y, s) => { P.ln(c, [x - s, y, x - s * 0.8, y - s * 0.55, x - s * 0.2, y - s * 0.95, x + s * 0.45, y - s * 0.7, x + s, y - s * 0.1, x + s * 0.7, y + s * 0.14, x - s * 0.7, y + s * 0.16], '#20264c', 2.5, '#6f7da2'); P.ln(c, [x - s * 0.8, y - s * 0.55, x - s * 0.2, y - s * 0.95, x + s * 0.45, y - s * 0.7, x + s * 0.05, y - s * 0.5], null, 0, '#a9bad6'); P.ln(c, [x + s * 0.05, y - s * 0.5, x + s * 0.45, y - s * 0.7, x + s, y - s * 0.1, x + s * 0.3, y + s * 0.02], null, 0, '#4d5a84'); };
    const bush = (x, y, s, n) => { for (let i = 0; i < n; i++) { const a = r() * TAU, d = Math.sqrt(r()) * s; P.el(c, x + Math.cos(a) * d * 1.6, y + Math.sin(a) * d * 0.6, 6, 3.4, ['#28337a', '#3b4a9c', '#5668bc', '#1f285f'][i % 4], r() * 3); } };
    const tx = W * (wide ? 0.79 : 0.7), ty = H * (wide ? 0.82 : 0.75), S = wide ? H * 0.27 : W * 0.31, rx = W * (wide ? 0.13 : 0.16), ry = H * 0.84; bush(rx, ry + 14, 46, 170); rock(rx, ry + 8, 52); rock(rx + 48, ry + 20, 24);
    // the tree
    bush(tx, ty + 8, S * 0.42, 260); const limb = (a, wd) => { c.beginPath(); c.moveTo(a[0], a[1]); c.bezierCurveTo(...a.slice(2)); c.strokeStyle = '#1b1a38'; c.lineWidth = wd + 4; c.stroke(); c.strokeStyle = '#3b3560'; c.lineWidth = wd; c.stroke(); c.strokeStyle = 'rgba(140,150,214,.4)'; c.lineWidth = wd * 0.22; c.stroke(); };
    limb([tx, ty, tx + S * 0.05, ty - S * 0.3, tx - S * 0.04, ty - S * 0.5, tx + S * 0.02, ty - S * 1.05], S * 0.085); limb([tx, ty - S * 0.34, tx - S * 0.2, ty - S * 0.5, tx - S * 0.36, ty - S * 0.58, tx - S * 0.52, ty - S * 0.92], S * 0.05); limb([tx, ty - S * 0.42, tx + S * 0.2, ty - S * 0.52, tx + S * 0.3, ty - S * 0.7, tx + S * 0.42, ty - S * 1.02], S * 0.045);
    const blobs = [[-0.52, -1.0, 0.42], [0.46, -1.02, 0.4], [0, -1.24, 0.5], [-0.24, -1.5, 0.38], [0.24, -1.56, 0.36], [0.04, -1.86, 0.28], [-0.72, -0.8, 0.22], [0.68, -0.84, 0.23]], dab = (n, l, dy, a) => { for (let i = 0; i < n; i++) { const [x, y, q] = blobs[Math.floor(r() * blobs.length)], t = r() * TAU, d = Math.sqrt(r()) * q; c.globalAlpha = a; P.el(c, tx + (x + Math.cos(t) * d) * S, ty + (y + Math.sin(t) * d * 0.82 + dy) * S, S * (0.018 + r() * 0.024), S * (0.011 + r() * 0.011), l[Math.floor(r() * l.length)], r() * 3); } c.globalAlpha = 1; };
    dab(2600, ['#1f3578', '#28478f', '#1a2a63'], 0.05, 0.9); dab(2400, ['#3a68b8', '#4a7dcc', '#2f559f'], 0, 0.85); dab(1300, ['#6fa3e4', '#8fbcf0'], -0.05, 0.85); dab(480, ['#c2dcfb', '#e4f0ff', '#a9cdf6'], -0.09, 0.9); for (let i = 0; i < 26; i++) { const x = tx + (r() - 0.6) * S * 3, y = ty - r() * S * 1.1; P.el(c, x, y, 4, 2.4, '#9cc4f4', r() * 3); }
    rock(tx + S * 0.06, ty + 14, S * 0.17);
    for (let i = 0; i < 60; i++) P.star(c, r() * W, hz + 24 + r() * (H - hz), 2 + r() * 3.5, '#eef3ff', null, 0, 4, 0.34);
    // Kelip sits by the rock
    { const x = rx + 96, y = ry + 14, s = wide ? 0.62 : 0.7; c.save(); c.translate(x, y); c.scale(s, s); P.ln(c, [-46, 0, -26, -40, 26, -40, 46, 0, 24, -8, 8, 3, -8, -7, -24, 3], null, 0, '#7468d2'); c.beginPath(); c.moveTo(-34, -58); c.bezierCurveTo(-34, -86, -10, -84, -8, -104); c.bezierCurveTo(-8, -114, 10, -116, 4, -128); c.bezierCurveTo(28, -120, 20, -98, 14, -92); c.bezierCurveTo(32, -82, 36, -70, 36, -58); c.bezierCurveTo(36, -14, -34, -14, -34, -58); c.fillStyle = '#0d0c18'; c.fill(); P.el(c, -11, -56, 9, 12, '#fff'); P.el(c, 17, -56, 9, 12, '#fff'); P.el(c, 1, -20, 5, 5, '#ffd47a'); c.restore(); }
    return k;
  }

  // ---------- on screen ----------
  let el = null, shownAt = 0, timer = 0, key = '';
  L.canvas = (mode, w, h) => (mode === 'malam' ? night(w, h) : day(w, h, LIGHT[mode] ? mode : 'siang'));
  const paint = () => { const m = L.mode(), w = innerWidth, h = innerHeight, k = m + (w / h).toFixed(2); if (k === key) return; key = k; const a = L.canvas(m, w, h); a.className = 'art'; const old = el.querySelector('.art'); if (old) old.remove(); el.prepend(a); };
  // Called by UI.veil. Keeps the picture up long enough to be seen, then lets the game in.
  L.show = (label) => {
    el = el || document.getElementById('veil'); if (!el.querySelector('.load')) el.insertAdjacentHTML('beforeend', '<div class="load"><h2>CIRCLO<span>' + C.tagline + '</span></h2><p class="now"></p><div class="track" role="progressbar" aria-label="Memuat"><i></i></div><p class="tip"></p></div>');
    paint(); el.className = 'on ' + L.mode(); el.querySelector('.now').textContent = label || 'Memuat Lumora'; el.querySelector('.tip').textContent = TIPS[Math.floor(Math.random() * TIPS.length)]; shownAt = performance.now(); L.to(0.12); clearInterval(timer); let v = 0.12; timer = setInterval(() => { v += (0.86 - v) * 0.16; L.to(v); }, 130);
  };
  L.to = (v) => { const i = el && el.querySelector('.track i'); if (i) i.style.transform = `scaleX(${v})`; };
  L.finish = async () => { clearInterval(timer); const left = (C.reducedMotion || new URLSearchParams(location.search).get('dev') === '1' ? 250 : 1500) - (performance.now() - shownAt); if (left > 0) await new Promise((r) => setTimeout(r, left)); L.to(1); };
})();
