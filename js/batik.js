/* Batik: motif kain, potongan depan, dan bentuk khusus busana Jawa. Semuanya digambar dengan kode dari motif tradisional,
   tanpa menyalin kain, merek, atau logo siapa pun. Datanya di content/batik.js. */
(function () {
  'use strict';
  const C = window.CIRCLO, T = window.THREE, U = C.util, M = C.models, G = M.geo, P = C.paint, Gear = C.gear, { INK, TAU, cv, shade, el, ln, qd, star, blade } = P, W = P.weaves, D = P.motifs, F = P.fabric;
  const each = (n, s, f) => { for (let x = -s, i = 0; x < n + s; x += s, i++) f(x, i); };

  // ---------- kain: [dasar, warna 1, warna 2, warna 3], k = ukuran motif ----------
  Object.assign(W, {
    // barisan lengkung miring, dipisah garis dan belah ketupat kecil
    parang(c, w, h, [base, a, b], k) {
      const s = 62 * k, p = 27 * k, L = w + h; b = b || shade(a, -0.35); c.translate(w / 2, h / 2); c.rotate(-0.72);
      for (let y = -L / 2, j = 0; y < L / 2; y += s, j++) {
        c.fillStyle = a; c.fillRect(-L / 2, y, L, 2.6 * k); c.fillRect(-L / 2, y + 13 * k, L, 2.6 * k); for (let x = -L / 2; x < L / 2; x += p) ln(c, [x, y + 7.8 * k, x + 7 * k, y + 3.6 * k, x + 14 * k, y + 7.8 * k, x + 7 * k, y + 12 * k], null, 0, b);
        for (let x = -L / 2; x < L / 2; x += p) { c.beginPath(); c.moveTo(x + 3 * k, y + 19 * k); c.bezierCurveTo(x + 27 * k, y + 20 * k, x + 2 * k, y + 41 * k, x + 24 * k, y + 57 * k); c.bezierCurveTo(x + 6 * k, y + 58 * k, x - 6 * k, y + 38 * k, x + 3 * k, y + 19 * k); c.fillStyle = a; c.fill(); el(c, x + 21 * k, y + 27 * k, 4.4 * k, 3 * k, b, 0.7); qd(c, [x + 9 * k, y + 25 * k, x + 5 * k, y + 40 * k, x + 15 * k, y + 52 * k], base, 1.8 * k); }
      }
    },
    // empat bulatan lonjong yang bertemu di tengah
    kawung(c, w, h, [base, a, b], k) { const s = 54 * k; b = b || shade(a, -0.4); each(h, s, (y) => each(w, s, (x) => { [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([p, q]) => { const X = x + s / 2 + p * s * 0.25, Y = y + s / 2 + q * s * 0.25, r = (p * q * Math.PI) / 4; el(c, X, Y, s * 0.29, s * 0.155, a, r); el(c, X, Y, s * 0.17, s * 0.06, null, r, base, 1.8 * k); }); star(c, x + s / 2, y + s / 2, 6 * k, b, null, 0, 4, 0.4); el(c, x, y, 3 * k, 3 * k, b); })); },
    // taburan bintang kecil
    truntum(c, w, h, [, a, b], k) { const s = 44 * k; each(h, s * 0.8, (y, j) => each(w, s, (x) => { const u = x + (j % 2) * s * 0.5, v = y + s * 0.4; for (let i = 0; i < 8; i++) { const t = (i / 8) * TAU, r = i % 2 ? 9 : 12; blade(c, u, v, u + Math.cos(t) * r * k, v + Math.sin(t) * r * k, 0, 2.6 * k, a); } el(c, u, v, 3.2 * k, 3.2 * k, b || '#fff6e0'); [[0.5, 0], [0.42, 0.14], [0.58, 0.14]].forEach(([p, q]) => el(c, u + s * p, v + s * q - 3 * k, 1.8 * k, 1.8 * k, a)); })); },
    // bunga delapan kelopak di dalam belah ketupat
    ceplok(c, w, h, [base, a, b], k) { const s = 78 * k; b = b || shade(a, -0.3); each(h, s, (y) => each(w, s, (x) => { ln(c, [x, y + s / 2, x + s / 2, y, x + s, y + s / 2, x + s / 2, y + s, x, y + s / 2], a, 4 * k); [[0.5, 0.5, 1], [0, 0, 0.72]].forEach(([p, q, z]) => { const u = x + s * p, v = y + s * q; for (let i = 0; i < 8; i++) { const t = (i / 8) * TAU; el(c, u + Math.cos(t) * 13 * z * k, v + Math.sin(t) * 13 * z * k, (i % 2 ? 6 : 8.5) * z * k, 3.8 * z * k, i % 2 ? b : a, t); } el(c, u, v, 5 * z * k, 5 * z * k, b, 0, base, 1.6 * k); }); })); },
    // sulur, daun, dan bunga ; w3 = bunga kedua
    lung(c, w, h, [base, a, b, d], k) {
      const r = U.rng(21), s = 128 * k; d = d || b;
      each(w, s, (x, i) => { for (let y = h + 40 * k, j = 0; y > -70 * k; y -= 84 * k, j++) {
        const q = (i + j) % 2 ? 1 : -1, X = x + s * 0.5 + (r() - 0.5) * 22 * k, Y = y; qd(c, [X, Y, X + q * 38 * k, Y - 40 * k, X + q * 4 * k, Y - 88 * k], a, 3 * k); qd(c, [X + q * 16 * k, Y - 34 * k, X + q * 44 * k, Y - 44 * k, X + q * 52 * k, Y - 70 * k], a, 2.4 * k);
        for (let n = 0; n < 5; n++) { const t = 0.14 + n * 0.18, z = n % 2 ? 1 : -1, px = X + q * 38 * k * 2 * t * (1 - t), py = Y - 84 * k * t; blade(c, px, py, px + z * 27 * k, py - 14 * k, z * 5 * k, 6.5 * k, n === 2 ? d : a); ln(c, [px + z * 5 * k, py - 2 * k, px + z * 20 * k, py - 10 * k], base, 1.3 * k); }
        const fx = X + q * 53 * k, fy = Y - 76 * k, f = j % 2 ? d : b; for (let n = 0; n < 6; n++) { const t = (n / 6) * TAU; el(c, fx + Math.cos(t) * 11 * k, fy + Math.sin(t) * 11 * k, 9 * k, 6 * k, f, t); el(c, fx + Math.cos(t) * 13 * k, fy + Math.sin(t) * 13 * k, 4 * k, 1.4 * k, base, t); } el(c, fx, fy, 5 * k, 5 * k, a, 0, base, 1.5 * k);
      } });
    },
    // burung di antara sulur bunga
    manuk(c, w, h, [base, a, b, d], k) {
      W.lung(c, w, h, [base, d || '#7d9bb8', a, b], k * 0.8); const s = 214 * k;
      each(h, s * 0.62, (y, j) => each(w, s, (x) => { c.save(); c.translate(x + (j % 2) * s * 0.5 + 60 * k, y + 58 * k); c.scale(((j % 2) * 2 - 1) * k, k); el(c, 4, 0, 62, 42, base); for (let i = 0; i < 5; i++) blade(c, -8, 4, -62 + i * 5, -22 + i * 17, 8 - i * 4, 6, i % 2 ? b : a); el(c, 6, 0, 24, 15, a, -0.3); blade(c, -6, -2, 18, -34, -10, 10, b); blade(c, 2, 0, 32, -26, -8, 7, '#ffe2a8'); el(c, 28, -13, 10, 9, a); ln(c, [36, -16, 49, -12, 36, -8], null, 0, '#e0a13a'); el(c, 30, -15, 2.4, 2.4, base); [-6, 0, 6].forEach((q, i) => qd(c, [26, -21, 26 + q, -30, 24 + q * 1.6, -36 + i], b, 2)); c.restore(); }));
    },
    // pulau-pulau kecil dengan motif berbeda (sekar jagad)
    jagad(c, w, h, l, k) {
      const [base, a, b, d] = l, s = 112 * k, at = (i, j) => { const r = U.rng(i * 31 + j * 57 + 9); return [i * s + (r() - 0.5) * s * 0.56, j * s + (r() - 0.5) * s * 0.56]; }, kinds = [`kawung ${base} ${a} ${b}`, `truntum ${d} ${a} #fff6e0`, `lung ${a} ${base} ${d} ${b}`, `ceplok ${b} ${a} ${base}`, `parang ${base} ${a} ${d}`];
      for (let i = -1; i < w / s + 1; i++) for (let j = -1; j < h / s + 1; j++) { const p = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)], m = (n) => [(p[n][0] + p[(n + 1) % 4][0]) / 2, (p[n][1] + p[(n + 1) % 4][1]) / 2], path = () => { c.beginPath(); c.moveTo(...m(3)); for (let n = 0; n < 4; n++) c.quadraticCurveTo(...p[n], ...m(n)); c.closePath(); }; c.save(); path(); c.clip(); c.translate(i * s - s * 0.4, j * s - s * 0.4); F(c, s * 2, s * 2, kinds[(i * 2 + j * 3 + 10) % 5], k * 0.62); c.restore(); path(); c.strokeStyle = a; c.lineWidth = 5 * k; c.stroke(); c.strokeStyle = base; c.lineWidth = 1.6 * k; c.stroke(); }
    },
    // garis tenun halus
    lurik(c, w, h, [base, a, b], k) { each(w, 46 * k, (x) => { [[4, 5, a], [13, 2, b || a], [18, 2, b || a], [27, 9, shade(base, -0.25)], [29, 1.6, a], [33, 1.6, a], [41, 2, b || a]].forEach(([q, z, f]) => { c.fillStyle = f; c.fillRect(x + q * k, 0, z * k, h); }); }); }
  });

  // ---------- potongan depan baju, digambar di atas kain (kotak kira-kira +-90, leher di atas) ----------
  const panel = (c, pts, spec, k, edge, w) => { c.save(); c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.clip(); const X = Math.min(...pts.map((p) => p[0])), Y = Math.min(...pts.map((p) => p[1])); c.translate(X, Y); F(c, Math.max(...pts.map((p) => p[0])) - X, Math.max(...pts.map((p) => p[1])) - Y, spec, k); c.restore(); if (edge) { c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); c.strokeStyle = edge; c.lineWidth = w || 5; c.stroke(); } };
  const knob = (c, x, y, r, f) => { el(c, x, y, r, r, f, 0, INK, 2.5); el(c, x - r * 0.3, y - r * 0.3, r * 0.3, r * 0.3, '#fff8e2'); };
  const brooch = (c, x, y, r) => { for (let i = 0; i < 8; i++) { const t = (i / 8) * TAU; el(c, x + Math.cos(t) * r, y + Math.sin(t) * r, r * 0.42, r * 0.42, '#e9b94e', 0, INK, 1.8); } el(c, x, y, r * 0.8, r * 0.8, '#f6d67c', 0, INK, 2); el(c, x, y, r * 0.36, r * 0.36, '#b03a48'); };
  const kutu = (inner, edge, gem) => (c) => { panel(c, [[-40, -175], [40, -175], [27, 250], [-27, 250]], inner, 0.6); [-1, 1].forEach((s) => { ln(c, [s * 40, -175, s * 27, 250], edge, 9); ln(c, [s * 44, -175, s * 31, 250], '#f1cf7c', 2.5); }); [-92, -52, -12].forEach((y) => brooch(c, 0, y, gem ? 9 : 7)); };
  Object.assign(D, {
    'batik-miring'(c) { const v = [[-52, -175], [470, -175], [470, 330], [96, 330]]; panel(c, v, 'solid #26335f', 1); for (let i = 0; i < 9; i++) ln(c, [70 + i * 30, 40, 96 + i * 38, 330], i % 2 ? 'rgba(10,14,46,.45)' : 'rgba(150,168,220,.3)', 4); ln(c, [-52, -175, 96, 330], '#f0e3c4', 8); ln(c, [-45, -175, 103, 330], '#1a2347', 3); for (let i = 0; i < 6; i++) knob(c, -37 + i * 14, -124 + i * 48, 6.5, '#e3bb62'); },
    'batik-daun'(c) { [-1, 1].forEach((s) => ln(c, [s * 13, -175, s * 13, 260], '#a55f3c', 6)); c.fillStyle = '#f3ecd8'; c.fillRect(-10, -175, 20, 440); [-96, -46, 4].forEach((y) => knob(c, 0, y, 10, '#a55f3c')); [-1, 1].forEach((s) => ln(c, [s * 70, -175, s * 92, -60, s * 86, 250], 'rgba(96,108,84,.4)', 3)); },
    'batik-merak'(c) { panel(c, [[-86, -175], [34, -175], [48, -40], [22, 90], [40, 260], [-44, 260], [-62, 70]], 'manuk #f4ead2 #b23a44 #3f62a8 #8d9d92', 0.62, '#d9aa4c', 6); [[34, -110], [46, -46], [30, 26]].forEach(([x, y]) => brooch(c, x, y, 9)); },
    'batik-kutu-merah': kutu('kawung #f3e4c2 #8d5a34 #6b2a2c', '#5d1420', 1), 'batik-kutu-hijau': kutu('truntum #f4ecd6 #a5743c #6d3b22', '#123c34', 1), 'batik-kutu-biru': kutu('ceplok #f3ead6 #7a5636 #33507a', '#1d2d5c'),
    'batik-surjan'(c) { ln(c, [0, -175, 4, -70, 52, -20, 58, 260], 'rgba(24,14,10,.75)', 5); ln(c, [6, -175, 10, -74, 58, -24], 'rgba(255,232,190,.35)', 2.5); [[4, -138], [5, -108], [10, -76], [32, -44], [53, -8]].forEach(([x, y]) => knob(c, x, y, 5.5, '#d9a94e')); },
    'batik-beskap'(c) { ln(c, [-30, -175, 2, -80, 64, 10, 78, 260], '#d9a94e', 9); ln(c, [-30, -175, 2, -80, 64, 10, 78, 260], '#7d4a22', 2); [[-16, -132], [4, -84], [32, -42], [60, 2]].forEach(([x, y]) => brooch(c, x, y, 6.5)); [-1, 1].forEach((s) => { for (let i = 0; i < 3; i++) { qd(c, [s * 92, -40 + i * 34, s * 116, -62 + i * 34, s * 136, -34 + i * 34], '#d9a94e', 4); el(c, s * 92, -40 + i * 34, 4, 4, '#f1cf7c'); } }); qd(c, [-60, 24, -14, 74, 62, 24], '#e3bb62', 4); star(c, -60, 24, 10, '#e3bb62', INK, 2, 8, 0.6); },
    'batik-saku'(c) { c.strokeStyle = 'rgba(40,20,16,.55)'; c.lineWidth = 3.5; c.strokeRect(36, -66, 46, 50); ln(c, [36, -52, 82, -52], 'rgba(40,20,16,.55)', 3); }
  });

  // ---------- bentuk 3D ----------
  const front = (a) => Math.atan2(Math.sin(a), Math.cos(a)); // sudut dari depan, -pi..pi
  // peplum: bagian baju di bawah pinggang. miring: satu sisi lebih panjang ; belah: terbuka di depan ; lancip: runcing dengan manik
  const DROP = { miring: (a) => 0.17 * Math.pow(Math.max(0, Math.cos(front(a + 0.75))), 3), belah: (a) => 0.07 * Math.pow(Math.max(0, Math.cos(a / 1.05)), 4), lancip: (a) => 0.15 * Math.max(0, 1 - Math.abs(front(a)) / 0.85) + 0.12 * Math.max(0, 1 - (Math.PI - Math.abs(front(a))) / 0.8), rata: () => 0 };
  Gear.pep = (k, t) => {
    const o = t.pep, len = o.len || 0.19, y0 = 0.52 - len, r = 0.262 + len * (o.lebar || 0.46), gap = o.jenis === 'belah' ? 0.26 : 0, f = DROP[o.jenis] || DROP.rata, seg = 72, g = new T.LatheGeometry([[r, 0], [r - 0.012, 0.3], [0.262 + len * 0.16, 0.72], [0.252, 1]].map((p) => new T.Vector2(p[0], p[1])), seg, gap || Math.PI, gap ? TAU - gap * 2 : TAU), p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) { const v = p.getY(i), a = Math.atan2(p.getX(i), p.getZ(i)), w = 1 + Math.sin(a * 9) * 0.03 * (1 - v); uv.setY(i, v); p.setXYZ(i, p.getX(i) * w, U.lerp(y0 - f(a), 0.52, v), p.getZ(i) * w); } g.computeVertexNormals();
    const c = cv(1024, 256), x = c.getContext('2d'); x.lineCap = x.lineJoin = 'round'; F(x, 1024, 256, o.f, 0.72); if (o.sisi) { x.fillStyle = o.sisi; x.fillRect(560, 0, 464, 256); x.fillStyle = 'rgba(12,16,50,.32)'; for (let i = 0; i < 14; i++) x.fillRect(566 + i * 34, 0, 9, 256); x.fillStyle = '#f0e3c4'; x.fillRect(552, 0, 8, 256); }
    x.fillStyle = o.tepi; x.fillRect(0, 236, 1024, 20); if (gap) { x.fillRect(0, 0, 18, 256); x.fillRect(1006, 0, 18, 256); } x.fillStyle = 'rgba(255,255,255,.35)'; x.fillRect(0, 230, 1024, 3);
    const m = k.mat(null, k.tex(c)); m.side = T.DoubleSide; k.put(k.B, g, m);
    if (o.manik) { const q = new M.Prop(); for (let i = 0; i < 14; i++) { const a = ((i + 0.5) / 14) * TAU, y = y0 - f(a), s = Math.sin(a) * r, z = Math.cos(a) * r; q.add(G.low, '#f0c766', [s, y - 0.012, z], null, 0.015).add(G.cyl, '#d9a94e', [s, y - 0.04, z], null, [0.004, 0.045, 0.004]).add(G.low, o.manik, [s, y - 0.07, z], null, [0.013, 0.021, 0.013]); } k.prop(k.B, q, null, null, true); }
  };
  // lengan balon dengan manset ; dipanggil dari Gear.top
  Gear.balon = (k, g, m, cuff) => { k.put(g, new T.LatheGeometry([[0.07, -0.265], [0.103, -0.225], [0.112, -0.165], [0.098, -0.08], [0.074, -0.005], [0.05, 0.035]].map((p) => new T.Vector2(...p)), 18), m); k.put(g, new T.CylinderGeometry(0.076, 0.073, 0.05, 16), cuff, [0, -0.272, 0]); };
  Gear.kerah = (k, m, edge) => { k.put(k.B, new T.CylinderGeometry(0.137, 0.162, 0.085, 26, 1, true), Object.assign(m, { side: T.DoubleSide }), [0, 0.812, 0.004]); k.put(k.B, new T.TorusGeometry(0.139, 0.009, 6, 28), edge, [0, 0.854, 0.004], [Math.PI / 2, 0, 0], true); };
  // rok: jarik (kain lilit dengan wiru di depan) dan rok balon
  Gear.jarikPaint = (c, w, h, d) => { const x0 = w * 0.44, n = 6, s = 17; for (let i = 0; i < n; i++) { const g = c.createLinearGradient(x0 + i * s, 0, x0 + (i + 1) * s, 0); g.addColorStop(0, 'rgba(255,246,220,.3)'); g.addColorStop(0.6, 'rgba(30,14,8,0)'); g.addColorStop(1, 'rgba(30,14,8,.6)'); c.fillStyle = g; c.fillRect(x0 + i * s, 0, s, h); } c.fillStyle = d.tepi || '#f1e2bd'; c.fillRect(x0 + n * s, 0, 9, h); c.fillRect(0, h - 16, w, 5); };
  Gear.rokBalon = (y) => { const pts = [[0.2, y], [0.305, y + 0.025], [0.355, y + 0.085], [0.345, y + 0.16], [0.29, y + 0.25], [0.232, 0.5]]; return pts; };
  // penutup kepala
  const hat0 = Gear.hat;
  Gear.hat = (k, d) => {
    if (d && d.type === 'blangkon') {
      const H = new T.Group(), c = cv(512, 128), x = c.getContext('2d'); k.H.add(H); F(x, 512, 128, d.f, 0.5); const m = k.mat(null, k.tex(c)), e = k.mat(shade(d.base, -0.2)), gold = k.mat('#d9a94e');
      k.put(H, new T.SphereGeometry(1, 34, 14, 0, TAU, 0, 1.26).scale(0.487, 0.42, 0.455), m, [0, 0.03, -0.03], [-0.2, 0, 0]); k.put(H, new T.TorusGeometry(1, 0.062, 8, 40).rotateX(Math.PI / 2).scale(0.468, 0.95, 0.44), m, [0, 0.165, -0.045], [-0.2, 0, 0]);
      [-1, 1].forEach((s) => k.put(H, k.ball(0.2, 0.048, 0.03), m, [s * 0.12, 0.3, 0.345], [-0.5, s * 0.3, s * -0.42])); k.put(H, k.ball(0.03, 0.03, 0.018), gold, [0, 0.25, 0.405]);
      k.put(H, k.ball(0.105, 0.1, 0.09), m, [0, 0.02, -0.485]); [-1, 1].forEach((s) => k.put(H, k.ball(0.04, 0.13, 0.016), e, [s * 0.075, -0.13, -0.475], [0.12, 0, s * 0.3])); return;
    }
    if (d && d.type === 'melati') { const q = new M.Prop(), bud = (x, y, z, s) => q.add(G.low, '#fffdf2', [x, y, z], null, [s, s * 1.25, s]).add(G.low, '#dfe7b0', [x, y + s * 0.9, z], null, s * 0.55); for (let i = 0; i < 17; i++) { const a = 1.75 + i * 0.155; bud(Math.sin(a) * 0.462, 0.2 - Math.sin((i / 16) * Math.PI) * 0.03, Math.cos(a) * 0.435 - 0.01, 0.03); } for (let j = 0; j < 2; j++) for (let i = 0; i < 8; i++) bud(0.47 - j * 0.012 + i * 0.006, 0.16 - i * 0.068, 0.12 - j * 0.07, 0.027 - i * 0.0008); [[0.44, 0.23, 0.13, 0.1, '#c9384c']].forEach(([x, y, z, s, f]) => { for (let i = 0; i < 6; i++) { const t = (i / 6) * TAU; q.add(G.low, f, [x + Math.cos(t) * s * 0.2, y + Math.sin(t) * s * 0.6, z + Math.cos(t) * s * 0.55], [t, 0.4, 0], [s * 0.35, s * 0.42, s * 0.42]); } q.add(G.low, '#f6d67c', [x + 0.03, y, z + 0.02], null, 0.028); }); k.prop(k.H, q); return; }
    hat0(k, d);
  };

  // ---------- gambar datar untuk tombol lemari ----------
  const pathFill = (c, d, spec, s) => { const p = new Path2D(d); c.save(); c.clip(p); F(c, 120, 120, spec, s || 0.4); c.restore(); c.strokeStyle = INK; c.lineWidth = 3.5; c.stroke(p); };
  const top0 = Gear.draw.top, bot0 = Gear.draw.bottom, hatDraw = Gear.draw.hat;
  Gear.draw.top = (c, t) => {
    if (!t.gratis) return top0(c, t); const f = t.sleeve ? 'solid ' + t.sleeve : t.f, o = t.pep, body = 'M46 16Q60 24 74 16L86 24L83 78L37 78L34 24z';
    if (o) pathFill(c, { miring: 'M36 74L84 74L96 98L70 100L26 114z', belah: 'M36 74L54 74L50 102L24 108z M84 74L66 74L70 102L96 108z', lancip: 'M36 74L84 74L98 96L60 116L22 96z' }[o.jenis] || 'M36 74L84 74L94 100L26 100z', o.f); if (o && o.sisi) pathFill(c, 'M72 74L84 74L96 98L76 100z', 'solid ' + o.sisi);
    if (t.arm === 'balon') pathFill(c, 'M36 22Q8 40 13 78L28 84Q42 66 42 46z M84 22Q112 40 107 78L92 84Q78 66 78 46z', f); else pathFill(c, t.arm === 'long' ? 'M36 22L12 84L27 90L42 54z M84 22L108 84L93 90L78 54z' : 'M36 22L16 48L30 58L42 46z M84 22L104 48L90 58L78 46z', f);
    const long = o ? body : 'M46 16Q60 24 74 16L86 24L87 98L33 98L34 24z'; pathFill(c, long, t.f); c.save(); c.clip(new Path2D(long)); c.translate(60, 54); c.scale(0.24, 0.24); (t.deco || []).forEach((d) => P.deco(c, d)); c.restore(); c.strokeStyle = INK; c.lineWidth = 3.5; c.stroke(new Path2D(long)); if (o && o.manik) [30, 45, 60, 75, 90].forEach((x) => el(c, x, 118 - Math.abs(x - 60) * 0.55, 2.6, 3.4, '#f0c766'));
    if (t.neck === 'mandarin') pathFill(c, 'M47 10Q60 16 73 10L74 20Q60 27 46 20z', 'solid ' + (t.trim || t.base)); if (t.neck === 'shirt') { const q = t.trim || shade(t.base, 0.12); ln(c, [47, 13, 60, 24, 50, 33], INK, 2.5, q); ln(c, [73, 13, 60, 24, 70, 33], INK, 2.5, q); }
  };
  Gear.draw.bottom = (c, d) => { if (d.jarik) { pathFill(c, 'M40 14L80 14L88 60L84 112L36 112L32 60z', d.f, 0.42); for (let i = 0; i < 4; i++) ln(c, [54 + i * 5, 18, 50 + i * 5, 110], 'rgba(30,14,8,.5)', 2); ln(c, [73, 18, 70, 110], d.tepi || '#f1e2bd', 3); return; } if (d.balon) { pathFill(c, 'M42 14L78 14Q112 62 98 94Q80 108 60 108Q40 108 22 94Q8 62 42 14z', d.f, 0.42); pathFill(c, 'M28 98Q60 114 92 98L90 107Q60 120 30 107z', 'solid ' + (d.tepi || d.base)); return; } bot0(c, d); };
  Gear.draw.hat = (c, d) => { if (d.type === 'blangkon') { pathFill(c, 'M16 78Q18 26 60 26Q102 26 104 78Q60 58 16 78z', d.f, 0.42); pathFill(c, 'M14 76Q60 54 106 76L106 92Q60 70 14 92z', d.f, 0.42); ln(c, [38, 64, 60, 42, 82, 64], INK, 3); el(c, 60, 58, 5, 5, '#d9a94e', 0, INK, 2); return; } if (d.type === 'melati') { for (let i = 0; i < 9; i++) el(c, 24 + i * 9, 40 - Math.sin(i / 2.6) * 12, 6, 7, '#fffdf2', 0, INK, 2); [0, 1].forEach((j) => { for (let i = 0; i < 6; i++) el(c, 84 + j * 13, 52 + i * 11, 5.5, 6.5, '#fffdf2', 0, INK, 2); }); star(c, 90, 40, 17, '#c9384c', INK, 2.5, 6, 0.7); el(c, 90, 40, 5, 5, '#f6d67c'); return; } hatDraw(c, d); };
  void TAU;
})();
