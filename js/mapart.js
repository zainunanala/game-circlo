/* The illustrated atlas of Lumora: an ink and watercolour map painted on canvas, once per season. */
(function () {
  'use strict';
  const C = window.CIRCLO, U = C.util, TAU = Math.PI * 2, INK = '#2b2f3f', cache = {};
  const PIN = (C.atlasPins = [[250, 768], [226, 432], [640, 764], [520, 232], [1050, 190], [862, 392], [998, 742], [598, 520]]);
  const LANDS = {
    main: [[120, 330], [190, 235], [300, 160], [430, 112], [560, 92], [700, 120], [820, 175], [930, 270], [985, 380], [960, 500], [880, 560], [800, 530], [760, 460], [690, 400], [600, 372], [500, 385], [440, 432], [430, 520], [380, 590], [290, 622], [180, 590], [110, 500], [88, 410]],
    awal: [[88, 770], [140, 694], [250, 668], [365, 694], [425, 765], [385, 850], [270, 884], [150, 864]],
    ikatA: [[482, 750], [530, 706], [592, 720], [606, 786], [560, 838], [496, 818]], ikatB: [[668, 776], [716, 732], [790, 756], [800, 826], [738, 866], [674, 842]],
    akademi: [[876, 716], [950, 652], [1056, 660], [1116, 734], [1084, 822], [984, 852], [900, 806]], suaka: [[508, 528], [552, 470], [634, 464], [692, 512], [676, 582], [600, 606], [530, 586]]
  };
  function coast(ctrl, seed) { // smooth closed curve with a ragged shoreline
    const n = ctrl.length, out = []; for (let i = 0; i < n; i++) { const p = [-1, 0, 1, 2].map((k) => ctrl[(i + k + n) % n]), len = Math.hypot(p[2][0] - p[1][0], p[2][1] - p[1][1]), m = Math.max(3, Math.round(len / 9)); for (let k = 0; k < m; k++) { const t = k / m, f = (a) => 0.5 * (2 * p[1][a] + (p[2][a] - p[0][a]) * t + (2 * p[0][a] - 5 * p[1][a] + 4 * p[2][a] - p[3][a]) * t * t + (3 * p[1][a] - p[0][a] - 3 * p[2][a] + p[3][a]) * t * t * t); const x = f(0), y = f(1); out.push([x + (U.noise(x * 0.06 + seed, y * 0.06) - 0.5) * 26, y + (U.noise(x * 0.06, y * 0.06 + seed) - 0.5) * 26]); } } return out;
  }
  const inside = (p, x, y) => { let r = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) r = !r; return r; };

  // one paint box per season
  const PAL = (C.mapPalette = {
    semi: { sea: ['#4a93b0', '#3a7ba4', '#74b8b4'], land: ['#a9cf86', '#c3dd9a', '#8dbd76'], cliff: '#8a6a4c', rock: '#c3c6c0', shade: '#9aa09c', leaf: ['#7fb95e', '#a4cf74', '#f2b3c8'], pink: ['#f4a9c4', '#ffc9da', '#e59ac8'], awal: ['#ffc3d6', '#ffdbe6', '#b9dc8e'], bay: '#6fa89a', heart: '#f7bfd2', hills: '#cbbf9c', road: '#f3ead0', lake: '#6fb9d0', lakeK: 1.1, river: 5, great: '#a9dc8a' },
    panas: { sea: ['#3f86a0', '#2f6d94', '#63aaa5'], land: ['#cfc27a', '#e2d190', '#b3b368'], cliff: '#8a6242', rock: '#cfc8ba', shade: '#a99f93', leaf: ['#8fa64c', '#a9b84f', '#6f9a4a'], pink: ['#eaa3c0', '#c79be0', '#f5c0b8'], awal: ['#f1c777', '#e9b262', '#f7dfa0'], bay: '#5c8f7c', heart: '#eeb6c6', hills: '#d9a47a', road: '#f3e6b6', lake: '#74b8c8', lakeK: 0.9, river: 4, great: '#c5d684' },
    hujan: { sea: ['#2d5f86', '#1f4470', '#3d8590'], land: ['#6fb07c', '#8cc489', '#4f936c'], cliff: '#6b5444', rock: '#a9b7b9', shade: '#81929a', leaf: ['#3f8560', '#57a070', '#2f6f58'], pink: ['#b48ad0', '#8f86d6', '#d78fc0'], awal: ['#3f8560', '#57a070', '#2f6f58'], bay: '#2c4a4c', heart: '#8a7cc4', hills: '#8c9a98', road: '#d8d6a8', lake: '#3d79a8', lakeK: 1.45, river: 8, great: '#7fcfa0' },
    gugur: { sea: ['#4a7f94', '#39698a', '#7fa79a'], land: ['#d9b06a', '#e6c684', '#c4914e'], cliff: '#7f5238', rock: '#c6b8a8', shade: '#9f8e82', leaf: ['#d9702f', '#eba53a', '#b8432f'], pink: ['#e0785a', '#f0a868', '#c65a6a'], awal: ['#f0a83c', '#e07a34', '#f7cd6a'], bay: '#6a8472', heart: '#e79a86', hills: '#c98a5c', road: '#f6e2b0', lake: '#6ba3b8', lakeK: 1, river: 5, great: '#eab04a' },
    dingin: { sea: ['#5f8fb4', '#4a769f', '#9cc4d6'], land: ['#e4ecf2', '#f6f9fb', '#cfdde8'], cliff: '#7d8299', rock: '#c2ccd8', shade: '#93a0b4', leaf: ['#6f95a0', '#8fb0b8', '#56808e'], pink: ['#c9bfe6', '#dcd3f0', '#b2b5de'], awal: ['#c4d6de', '#a8c4d0', '#dde8ee'], bay: '#7c9fb4', heart: '#dccde8', hills: '#b4c0d0', road: '#fffdf4', lake: '#b9dcec', lakeK: 1.05, river: 5, great: '#cfe4ea' }
  });

  C.atlas = (season) => {
    if (!PAL[season]) season = 'panas';
    if (cache[season]) return cache[season];
    const K = 1.4, cv = document.createElement('canvas'); cv.width = 1200 * K; cv.height = 1000 * K; const c = cv.getContext('2d'); c.scale(K, K); c.lineCap = c.lineJoin = 'round'; const r = U.rng(21), P = PAL[season], wet = season === 'hujan', snow = season === 'dingin';
    const path = (p) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); };
    const blot = (x, y, rad, col, a) => { const g = c.createRadialGradient(x, y, 0, x, y, rad); g.addColorStop(0, col); g.addColorStop(0.6, col); g.addColorStop(1, col + '00'); c.globalAlpha = a; c.fillStyle = g; c.fillRect(x - rad, y - rad, rad * 2, rad * 2); c.globalAlpha = 1; };
    const line = (p, w, col) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.strokeStyle = col || INK; c.lineWidth = w || 1.6; c.stroke(); };
    const shape = (p, f, w) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fillStyle = f; c.fill(); if (w !== 0) { c.strokeStyle = INK; c.lineWidth = w || 1.6; c.stroke(); } };
    const oval = (x, y, a, b, f, s) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s !== 0) { c.strokeStyle = s || INK; c.lineWidth = 1.6; c.stroke(); } };

    // sea
    c.fillStyle = P.sea[0]; c.fillRect(0, 0, 1200, 1000); for (let i = 0; i < 90; i++) blot(r() * 1200, r() * 1000, 60 + r() * 150, P.sea[1 + (i % 2)], 0.16); blot(590, 470, 190, P.bay, 0.6);
    const lands = Object.entries(LANDS).map(([k, v], i) => [k, coast(v, i * 13 + 3)]), all = (x, y) => lands.some(([, p]) => inside(p, x, y));
    for (let i = 0; i < 150; i++) { const x = 40 + r() * 1100, y = 40 + r() * 920; if (all(x, y) || all(x + 34, y) || Math.hypot(x - 1050, y - 200) < 130) continue; c.beginPath(); for (let k = 0; k < 4; k++) { c.moveTo(x + k * 9, y); c.quadraticCurveTo(x + k * 9 + 4.5, y - 5, x + k * 9 + 9, y); } c.strokeStyle = 'rgba(240,248,255,.5)'; c.lineWidth = 1.4; c.stroke(); }

    // land with a brown cliff on its southern edge
    lands.forEach(([, p]) => {
      c.save(); c.translate(0, 13); path(p); c.fillStyle = 'rgba(20,34,60,.35)'; c.fill(); c.restore(); c.save(); c.translate(0, 9); path(p); c.fillStyle = P.cliff; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); c.restore();
      path(p); c.fillStyle = P.land[0]; c.fill(); c.save(); c.clip(); const xs = p.map((q) => q[0]), ys = p.map((q) => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys); for (let i = 0; i < ((x1 - x0) * (y1 - y0)) / 2600; i++) blot(x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 24 + r() * 50, P.land[1 + (i % 2)], 0.3); c.restore(); path(p); c.strokeStyle = INK; c.lineWidth = 2.4; c.stroke();
    });
    const main = lands[0][1];
    c.save(); path(main); c.clip(); blot(230, 440, 170, P.heart, 0.55); blot(520, 215, 190, P.hills, 0.5);
    line([300, 330, 380, 300, 460, 322, 520, 300, 600, 318, 700, 300, 790, 330, 840, 400], 7, P.road); line([790, 330, 880, 320, 930, 360], 6, P.road); line([840, 400, 830, 470, 880, 520], 6, P.road);
    const lake = P.lakeK; oval(700, 212, 34 * lake, 14 * lake, P.lake); line([700, 226, 690, 280, 710, 340, 690, 402], P.river, P.lake); c.restore();

    // small drawings
    const mountain = (x, y, s) => { const h = s * (1.1 + r() * 0.4), a = x - s * 0.8, b = x + s * 0.8, m = x + (r() - 0.5) * s * 0.3; shape([a, y, x - s * 0.35, y - h * 0.55, m, y - h, x + s * 0.3, y - h * 0.5, b, y], P.rock); shape([m, y - h, x + s * 0.3, y - h * 0.5, b, y, x + s * 0.1, y, x + s * 0.12, y - h * 0.4], P.shade, 0); shape([m, y - h, m - s * 0.16, y - h * 0.74, m, y - h * 0.8, m + s * 0.12, y - h * 0.7], '#f4f6f4', 0.8); line([m, y - h, x + s * 0.12, y - h * 0.4, x + s * 0.1, y], 1.2); line([x - s * 0.4, y - h * 0.3, x - s * 0.5, y - h * 0.06], 1); line([x - s * 0.15, y - h * 0.4, x - s * 0.2, y - h * 0.1], 1); };
    const tree = (x, y, s, l) => { line([x, y, x, y - s * 0.6], 2); const f = l[Math.floor(r() * l.length)]; [[-0.45, -0.7, 0.42], [0.45, -0.7, 0.42], [0, -1.05, 0.52]].forEach(([a, b, q]) => oval(x + a * s, y + b * s, q * s, q * s * 0.85, f)); oval(x - s * 0.1, y - s * 0.86, s * 0.42, s * 0.34, f, 0); if (snow) { oval(x, y - s * 1.24, s * 0.4, s * 0.24, '#ffffff', 0); oval(x - s * 0.5, y - s * 0.88, s * 0.26, s * 0.14, '#ffffff', 0); } };
    const pine = (x, y, s, l) => { const f = l[Math.floor(r() * l.length)]; line([x, y, x, y - s * 0.3], 2.4); for (let i = 0; i < 3; i++) shape([x - s * (0.55 - i * 0.13), y - s * (0.25 + i * 0.42), x, y - s * (0.95 + i * 0.42), x + s * (0.55 - i * 0.13), y - s * (0.25 + i * 0.42)], f, 1.3); if (snow) for (let i = 0; i < 3; i++) shape([x - s * (0.26 - i * 0.05), y - s * (0.6 + i * 0.42), x, y - s * (0.95 + i * 0.42), x + s * (0.2 - i * 0.04), y - s * (0.66 + i * 0.42)], '#ffffff', 0); };
    const house = (x, y, s) => { shape([x - s, y, x - s, y - s, x + s * 0.4, y - s, x + s * 0.4, y], '#e9d9b8'); shape([x + s * 0.4, y, x + s * 0.4, y - s, x + s, y - s * 1.2, x + s, y - s * 0.15], '#cbb48d'); shape([x - s * 1.15, y - s * 0.95, x - s * 0.7, y - s * 1.9, x + s * 0.55, y - s * 1.9, x + s * 0.5, y - s * 0.95], snow ? '#f8fbfd' : '#b5694c'); shape([x + s * 0.5, y - s * 0.95, x + s * 0.55, y - s * 1.9, x + s * 1.1, y - s * 1.15], snow ? '#c9d6e2' : '#8f4f3c'); c.fillStyle = INK; c.fillRect(x - s * 0.45, y - s * 0.6, s * 0.35, s * 0.6); };
    const tower = (x, y, s, f, roof) => { shape([x - s * 0.36, y, x - s * 0.3, y - s * 1.8, x + s * 0.3, y - s * 1.8, x + s * 0.36, y], f || '#b7a99a'); shape([x, y, x, y - s * 1.8, x + s * 0.3, y - s * 1.8, x + s * 0.36, y], 'rgba(40,40,70,.2)', 0); if (roof) shape([x - s * 0.44, y - s * 1.75, x, y - s * 2.6, x + s * 0.44, y - s * 1.75], roof); else shape([x - s * 0.44, y - s * 1.75, x - s * 0.44, y - s * 2.1, x + s * 0.44, y - s * 2.1, x + s * 0.44, y - s * 1.75], '#9c8d80'); c.fillStyle = INK; c.fillRect(x - s * 0.07, y - s * 1.35, s * 0.14, s * 0.3); };
    const crystal = (x, y, s, f) => { shape([x - s * 0.3, y, x - s * 0.36, y - s, x, y - s * 1.7, x + s * 0.34, y - s * 1.05, x + s * 0.28, y], f); line([x, y - s * 1.7, x + s * 0.04, y], 1.1); };

    // scatter, painted from back to front
    const items = [], add = (y, f) => items.push([y, f]);
    for (let y = 100; y < 900; y += 21) for (let x = 80; x < 1130; x += 27) {
      const px = x + (r() - 0.5) * 22, py = y + (r() - 0.5) * 16, l = lands.find(([, p]) => inside(p, px, py) && inside(p, px - 20, py + 4) && inside(p, px + 20, py + 4) && inside(p, px, py + 12)); if (!l) continue; if (PIN.some(([a, b]) => Math.hypot((px - a) * 0.8, py - b + 12) < 50)) continue; const k = l[0], s = 13 + r() * 6;
      if (k === 'main') {
        if (Math.hypot(px - 226, py - 450) < 158) { if (r() < 0.86) add(py, () => tree(px, py, s, P.pink)); }
        else if ((px < 745 && py < 296 && px > 300 && Math.hypot(px - 700, py - 212) > 62) || (px < 330 && py < 340)) { if (r() < 0.62) add(py, () => mountain(px, py, 25 + r() * 15)); }
        else if (px > 735) { if (r() < 0.6 && Math.abs(px - 840) + Math.abs(py - 400) > 70) add(py, () => pine(px, py, s * 1.15, P.leaf)); }
        else if (r() < 0.25 && py > 335) add(py, () => tree(px, py, s * 0.8, P.leaf));
      } else if (k === 'awal') { if (r() < 0.34) add(py, () => tree(px, py, s * 0.85, P.awal)); }
      else if (k === 'suaka') { if (r() < 0.3) add(py, () => tree(px, py, s * 0.7, P.leaf)); }
      else if (r() < 0.24) add(py, () => (k === 'akademi' ? tree : pine)(px, py, s * 0.8, P.leaf));
    }
    [[330, 750], [352, 772], [318, 786], [160, 800], [182, 818]].forEach(([x, y]) => add(y, () => house(x, y, 11))); [[545, 800], [560, 776], [735, 822], [756, 800]].forEach(([x, y]) => add(y, () => house(x, y, 11))); [[395, 352], [420, 366], [800, 512], [925, 446]].forEach(([x, y]) => add(y, () => house(x, y, 10))); [[118, 772], [402, 800], [1082, 792], [912, 300], [370, 560]].forEach(([x, y]) => add(y, () => tower(x, y, 21)));
    // world monuments
    add(770, () => { const [x, y] = PIN[0]; oval(x, y, 38, 11, '#d9cdbf'); oval(x, y - 40, 31, 36, null); c.lineWidth = 9; c.strokeStyle = INK; c.beginPath(); c.ellipse(x, y - 40, 28, 34, 0, 0, TAU); c.stroke(); c.lineWidth = 5; c.strokeStyle = '#efe0c0'; c.stroke(); oval(x, y - 40, 23, 29, '#ffe9ad'); });
    add(440, () => { const [x, y] = PIN[1]; for (let i = 0; i < 7; i++) { const a = Math.PI + (i / 6) * Math.PI; oval(x + Math.cos(a) * 30, y - 4 + Math.sin(a) * 12, 17, 11, '#ffd3df'); } line([x, y, x, y - 28], 5, '#5f9068'); c.beginPath(); c.moveTo(x, y - 20); c.bezierCurveTo(x - 54, y - 50, x - 26, y - 90, x, y - 62); c.bezierCurveTo(x + 26, y - 90, x + 54, y - 50, x, y - 20); c.fillStyle = '#f2718f'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); });
    add(790, () => { c.beginPath(); c.moveTo(596, 790); c.quadraticCurveTo(640, 742, 686, 800); c.strokeStyle = INK; c.lineWidth = 15; c.stroke(); c.strokeStyle = '#dcc79c'; c.lineWidth = 11; c.stroke(); for (let i = 0; i < 7; i++) { const t = i / 6, x = 598 + t * 86, y = 790 - Math.sin(t * 3.1) * 24 + t * 8; line([x, y - 5, x, y + 6], 1.4); } [[624, 736], [656, 738]].forEach(([x, y]) => { c.beginPath(); c.arc(x, y, 22, 0, TAU); c.strokeStyle = INK; c.lineWidth = 9; c.stroke(); c.strokeStyle = '#a9dcf5'; c.lineWidth = 5; c.stroke(); }); });
    add(240, () => { const [x, y] = PIN[3]; tower(x, y, 34, '#cbb6a0'); shape([x - 14, y - 72, x - 20, y - 90, x - 6, y - 100, x, y - 122, x + 9, y - 101, x + 19, y - 88, x + 13, y - 72], '#ff9a4a'); shape([x - 6, y - 73, x, y - 100, x + 7, y - 73], '#ffe08a', 0); });
    add(400, () => { const [x, y] = PIN[5]; [[-26, 58], [24, 50], [0, 70]].forEach(([d, h], i) => { shape([x + d - 11, y, x + d - 8, y - h, x + d + 9, y - h - 8, x + d + 11, y], i === 2 ? '#d8dccf' : '#b5c1b4'); line([x + d, y - h + 12, x + d, y - 14], 3, '#c6ffd8'); }); });
    add(750, () => { const [x, y] = PIN[6]; shape([x - 52, y, x - 52, y - 34, x + 52, y - 34, x + 52, y], '#f0e5cc'); for (let i = -4; i < 5; i++) line([x + i * 11, y - 28, x + i * 11, y - 4], 1.6); [[-46, 22], [46, 22], [-20, 27], [20, 27], [0, 37]].forEach(([d, s]) => tower(x + d, y - (Math.abs(d) > 30 ? 0 : 26), s, '#f3ead6', '#5b74b8')); });
    add(530, () => { const [x, y] = PIN[7]; shape([x - 13, y, x - 7, y - 40, x - 28, y - 58, x, y - 48, x + 28, y - 58, x + 8, y - 40, x + 14, y], '#9a7a62'); [[-34, -64, 25], [34, -64, 25], [0, -84, 31], [-16, -60, 22], [18, -60, 22]].forEach(([a, b, q]) => oval(x + a, y + b, q, q * 0.8, P.great)); [[-34, -60], [30, -70], [2, -92], [-10, -58], [16, -52]].forEach(([a, b]) => oval(x + a, y + b, 3.4, 3.4, '#fff6c0')); });
    items.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());

    // the Digital Galaxy floats above the sea
    { const [x, y] = PIN[4]; oval(x + 6, y + 96, 74, 12, 'rgba(20,30,60,.35)', 0); shape([x - 96, y, x - 66, y + 30, x - 48, y + 26, x - 30, y + 58, x - 6, y + 50, x + 12, y + 74, x + 34, y + 42, x + 58, y + 40, x + 96, y], '#5c5488'); [[-60, 8, -44, 24], [-20, 12, -14, 44], [30, 10, 22, 36], [62, 8, 52, 32]].forEach(([a, b, d, e]) => line([x + a, y + b, x + d, y + e], 1.2)); oval(x, y, 98, 24, wet ? '#5a62a8' : '#7d7cc0'); [[-62, 4, 22], [60, 4, 24], [-34, -4, 30], [36, -6, 28], [-8, -10, 18]].forEach(([a, b, s], i) => crystal(x + a, y + b, s, ['#8fdcff', '#c0a9ff', '#a5c9ff'][i % 3])); oval(x + 2, y - 50, 19, 19, '#8d95ea'); c.save(); c.translate(x + 2, y - 50); c.rotate(-0.3); oval(0, 0, 36, 9, null, '#f3ecff'); c.restore(); }
    // silent shards
    [[1120, 470, 1.4], [1088, 520, 0.9], [1142, 540, 1], [1070, 470, 0.6], [1100, 575, 0.7], [470, 900, 0.5], [440, 640, 0.6], [838, 596, 0.6]].forEach(([x, y, s]) => shape([x - 24 * s, y, x - 14 * s, y - 20 * s, x - 6 * s, y - 14 * s, x + 2 * s, y - 46 * s, x + 9 * s, y - 18 * s, x + 20 * s, y - 10 * s, x + 26 * s, y + 3 * s, x, y + 9 * s], '#4c5670'));

    // weather painted into the sky
    const cloud = (x, y, s, f) => { [[-1, 0, 0.6], [0, -0.35, 0.85], [1, 0, 0.6], [0, 0.12, 0.8]].forEach(([a, b, q]) => oval(x + a * s, y + b * s, q * s + 1.6, q * s * 0.7 + 1.6, INK, 0)); [[-1, 0, 0.6], [0, -0.35, 0.85], [1, 0, 0.6], [0, 0.12, 0.8]].forEach(([a, b, q]) => oval(x + a * s, y + b * s, q * s, q * s * 0.7, f, 0)); };
    if (wet) [[330, 100, 32], [960, 590, 26], [90, 640, 28], [860, 110, 30]].forEach(([x, y, s]) => { for (let i = 0; i < 6; i++) line([x - s + i * s * 0.42, y + s * 0.7, x - s - 6 + i * s * 0.42, y + s * 1.25], 1.8, '#cfe8ff'); cloud(x, y, s, '#c2cfdc'); });
    else if (snow) [[330, 100, 30], [960, 590, 24], [90, 640, 26], [830, 90, 28]].forEach(([x, y, s]) => { cloud(x, y, s, '#eef3f9'); for (let i = 0; i < 7; i++) oval(x - s + i * s * 0.34, y + s * (0.85 + (i % 3) * 0.26), 2.6, 2.6, '#ffffff', 0); });
    else { const x = 800, y = 70; for (let i = 0; i < 16; i++) { const a = (i / 16) * TAU; line([x + Math.cos(a) * 34, y + Math.sin(a) * 34, x + Math.cos(a) * (i % 2 ? 42 : 50), y + Math.sin(a) * (i % 2 ? 42 : 50)], 3, '#ffe7a3'); } oval(x, y, 27, 27, '#ffd777'); cloud(330, 100, 24, '#fff8ea'); cloud(90, 640, 22, '#fff8ea'); if (season === 'semi' || season === 'gugur') { const l = season === 'semi' ? ['#ffd3e0', '#ffffff', '#f7a9c4'] : ['#f0a83c', '#d9602f', '#f7d06a']; for (let i = 0; i < 70; i++) { const px = r() * 1200, py = r() * 1000; c.save(); c.translate(px, py); c.rotate(r() * 6); oval(0, 0, 5.5, 2.8, l[i % 3], 0); c.restore(); } } }

    // compass, sea names, ribbon and frame
    { const x = 112, y = 122; c.strokeStyle = '#f4f1e4'; c.lineWidth = 1.6; [44, 36].forEach((q) => { c.beginPath(); c.arc(x, y, q, 0, TAU); c.stroke(); }); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU - Math.PI / 2, q = i % 2 ? 40 : 66, w = 0.32; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a - w) * 14, y + Math.sin(a - w) * 14); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); c.closePath(); c.fillStyle = '#f4f1e4'; c.fill(); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a + w) * 14, y + Math.sin(a + w) * 14); c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); c.closePath(); c.fillStyle = '#7f95ad'; c.fill(); } }
    const say = (t, x, y, s, f, rot) => { c.save(); c.translate(x, y); c.rotate(rot || 0); c.font = `italic ${s}px Fondamento, Georgia, serif`; c.textAlign = 'center'; c.fillStyle = f; c.fillText(t, 0, 0); c.restore(); };
    say('Teluk Teduh', 778, 640, 25, '#f4f1e4', 0.05); say('Laut Sunyi', 1000, 930, 27, '#f4f1e4', 0.03); say('Gugus Bisu', 1106, 622, 22, '#f4f1e4'); say('Arus Pagi', 440, 672, 23, '#f4f1e4', 0.05);
    { const x = 600, y = 948; [-1, 1].forEach((s) => { shape([x + s * 150, y - 12, x + s * 236, y - 22, x + s * 214, y, x + s * 236, y + 22, x + s * 150, y + 28], '#cdbf9c'); shape([x + s * 150, y + 28, x + s * 172, y + 14, x + s * 172, y - 14, x + s * 150, y - 12], '#9a8a68'); }); c.beginPath(); c.moveTo(x - 172, y - 20); c.quadraticCurveTo(x, y - 44, x + 172, y - 20); c.lineTo(x + 172, y + 16); c.quadraticCurveTo(x, y - 8, x - 172, y + 16); c.closePath(); c.fillStyle = '#f6ecd0'; c.fill(); c.strokeStyle = INK; c.lineWidth = 2; c.stroke(); say('Lumora', x, y - 5, 38, INK); }
    c.strokeStyle = 'rgba(250,246,230,.85)'; c.lineWidth = 2; c.strokeRect(18, 18, 1164, 964); c.lineWidth = 1; c.strokeRect(25, 25, 1150, 950);
    // paper grain
    c.globalAlpha = 0.05; for (let i = 0; i < 2600; i++) { c.fillStyle = i % 2 ? '#ffffff' : '#000000'; c.fillRect(r() * 1200, r() * 1000, 2, 2); } c.globalAlpha = 1;
    return (cache[season] = cv);
  };

  // ---------- map of the surroundings, painted from the real shape of the world ----------
  // Covers x and z from -V to V. Up on the map is away from the awakening place (-z).
  const V = (C.localView = 82), SZ = 820;
  C.localMap = (w, season) => {
    if (!PAL[season]) season = 'panas'; const memo = w.maps || (w.maps = {}); if (memo[season]) return memo[season];
    const P = PAL[season], cv = document.createElement('canvas'); cv.width = cv.height = SZ; const c = cv.getContext('2d'), k = SZ / (V * 2), X = (x) => (x + V) * k, r = U.rng(w.def.seed), hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), snow = season === 'dingin'; c.lineCap = c.lineJoin = 'round';
    c.fillStyle = P.sea[0]; c.fillRect(0, 0, SZ, SZ); for (let i = 0; i < 60; i++) { const x = r() * SZ, y = r() * SZ, q = 50 + r() * 110, g = c.createRadialGradient(x, y, 0, x, y, q); g.addColorStop(0, P.sea[1 + (i % 2)]); g.addColorStop(1, P.sea[1 + (i % 2)] + '00'); c.globalAlpha = 0.3; c.fillStyle = g; c.fillRect(x - q, y - q, q * 2, q * 2); } c.globalAlpha = 1;
    for (let i = 0; i < 46; i++) { const x = r() * SZ, y = r() * SZ, wx = x / k - V, wz = y / k - V; if (Math.hypot(wx, wz) < 70) continue; c.beginPath(); for (let j = 0; j < 3; j++) { c.moveTo(x + j * 12, y); c.quadraticCurveTo(x + j * 12 + 6, y - 6, x + j * 12 + 12, y); } c.strokeStyle = 'rgba(240,248,255,.5)'; c.lineWidth = 1.6; c.stroke(); }
    const shore = []; for (let i = 0; i < 180; i++) { const a = (i / 180) * TAU, e = w.edge(a); shore.push([X(Math.cos(a) * e), X(Math.sin(a) * e)]); } const path = () => { c.beginPath(); shore.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.closePath(); };
    c.save(); c.translate(0, 15); path(); c.fillStyle = P.cliff; c.fill(); c.strokeStyle = INK; c.lineWidth = 3; c.stroke(); c.restore();
    // relief: height sets the colour, slope sets the shade
    const N = 168, small = document.createElement('canvas'); small.width = small.height = N; const sc = small.getContext('2d'), im = sc.createImageData(N, N), low = hex(P.land[2]), mid = hex(P.land[0]), high = hex(P.land[1]), H = new Float32Array(N * N), top = w.def.amp * 0.62 + 1;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) H[j * N + i] = w.height(((i + 0.5) / N) * V * 2 - V, ((j + 0.5) / N) * V * 2 - V);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const h = H[j * N + i], s = h - H[j * N + Math.max(0, i - 1)] + (h - H[Math.max(0, j - 1) * N + i]), t = U.clamp(h / top, 0, 1), a = t < 0.5 ? low : mid, b = t < 0.5 ? mid : high, f = (t % 0.5001) * 2, q = (Math.round((h / top) * 7) % 2 ? 5 : -5) + U.clamp(-s * 42, -46, 34); for (let n = 0; n < 3; n++) im.data[(j * N + i) * 4 + n] = U.lerp(a[n], b[n], f) + q; im.data[(j * N + i) * 4 + 3] = 255; }
    sc.putImageData(im, 0, 0); c.save(); path(); c.clip(); c.imageSmoothingEnabled = true; c.drawImage(small, 0, 0, SZ, SZ);
    const river = (wd, col) => { c.beginPath(); for (let z = -V; z <= V; z += 2) c.lineTo(X(w.riverX(z)), X(z)); c.strokeStyle = col; c.lineWidth = wd * k; c.stroke(); }; river(7.6, INK); river(6.9, P.lake); river(2.2, 'rgba(255,255,255,.28)');
    c.beginPath(); for (let i = 0; i <= 25; i++) { const t = i / 25; c.lineTo(X(U.lerp(w.spawn.x, 0, t) + Math.sin(t * 7) * 3), X(U.lerp(41, 7.4, t))); } c.strokeStyle = P.road; c.lineWidth = 7; c.setLineDash([2, 13]); c.stroke(); c.setLineDash([]); c.restore(); path(); c.strokeStyle = INK; c.lineWidth = 3.4; c.stroke();
    const oval = (x, y, a, b, f, l) => { c.beginPath(); c.ellipse(x, y, a, b, 0, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (l !== 0) { c.strokeStyle = INK; c.lineWidth = l || 2; c.stroke(); } };
    // trees by the kind that grows here
    const kind = w.def.tree, own = kind === 'crystal' ? ['#8fdcff', '#c0a9ff', '#a5c9ff'] : kind === 'blossom' && w.def.id === 2 ? P.pink : w.def.id === 1 ? P.awal : P.leaf;
    [...w.treeSpots].sort((a, b) => a[2] - b[2]).forEach((t, i) => { const x = X(t[0]), y = X(t[2]), s = 8 + t[3] * 5, f = own[i % own.length]; c.lineWidth = 2; c.strokeStyle = INK; const tri = (h, b, o) => { c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + b, y - o); c.lineTo(x - b, y - o); c.closePath(); c.fillStyle = f; c.fill(); c.stroke(); };
      if (kind === 'pine') { tri(s * 1.5, s * 0.8, 0); tri(s * 2.1, s * 0.6, s * 0.75); } else if (kind === 'crystal') { c.beginPath(); c.moveTo(x, y - s * 2); c.lineTo(x + s * 0.5, y - s * 0.7); c.lineTo(x, y); c.lineTo(x - s * 0.5, y - s * 0.7); c.closePath(); c.fillStyle = f; c.fill(); c.stroke(); } else { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - s * 0.7); c.stroke(); oval(x - s * 0.4, y - s * 0.8, s * 0.5, s * 0.42, f); oval(x + s * 0.4, y - s * 0.8, s * 0.5, s * 0.42, f); oval(x, y - s * 1.15, s * 0.6, s * 0.5, f); oval(x, y - s * 0.86, s * 0.46, s * 0.34, f, 0); } if (snow) oval(x, y - s * (kind === 'pine' ? 1.75 : 1.4), s * 0.32, s * 0.2, '#ffffff', 0); });
    // places: ruins, lakes, gazebos, and the special trees in their own colours
    { const col = { sakura: '#f7b3cb', maple: '#d9492e', agung: '#e2572a', tabebuya: '#f7c92e', jakaranda: '#9f82dc', wisteria: '#c3b2ee', dedalu: '#94c057', birch: '#c2c650', pelangi: '#63ae5c', jeruk: '#5da04a', lemon: '#76b04c' }, big = (t) => { const x = X(t.x), y = X(t.z), s = 11 * t.s; c.lineWidth = 2; c.strokeStyle = INK; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - s); c.stroke(); [[-0.6, -1], [0.6, -1], [0, -1.45]].forEach(([a, b]) => oval(x + a * s, y + b * s, s * 0.62, s * 0.5, col[t.kind])); oval(x, y - s * 1.05, s * 0.55, s * 0.36, col[t.kind], 0); };
      w.lakes.forEach((l) => { oval(X(l.x), X(l.z), l.r * k * 1.08, l.r * k * 1.04, P.lake, 2.4); [[-0.5, 0.3], [0.4, 0.5], [0.55, -0.2]].forEach(([a, b]) => oval(X(l.x + a * l.r), X(l.z + b * l.r), 5, 3.4, '#7fb45c', 1.2)); });
      const t0 = w.flats[1], stone = '#dcc7ac'; oval(X(t0.x), X(t0.z), 43, 40, stone, 3); oval(X(t0.x), X(t0.z), 28, 26, '#c7ae94', 1.6); oval(X(t0.x), X(t0.z), 9, 8, '#fff0c4', 1.6); w.gates.forEach(([x, z]) => { c.fillStyle = stone; c.fillRect(X(x) - 5, X(z) - 20, 10, 24); c.lineWidth = 2; c.strokeRect(X(x) - 5, X(z) - 20, 10, 24); });
      if (w.plan.utuh) { const x = X(20), y = X(36); c.fillStyle = stone; c.beginPath(); [[-28, 18], [-28, -20], [-16, -14], [-10, -32], [4, -38], [14, -26], [20, -34], [28, -22], [28, 18]].forEach(([a, b], i) => (i ? c.lineTo(x + a, y + b) : c.moveTo(x + a, y + b))); c.closePath(); c.fill(); c.lineWidth = 2.6; c.stroke(); [-13, 0, 13].forEach((a) => oval(x + a, y - 2, 4, 11, '#6fb6c4', 1.6)); }
      w.scTrees.forEach(big); w.plan.isi.forEach((i) => { const x = X(i.di[0]), y = X(i.di[1]); if (i.gazebo) { c.fillStyle = '#e3c08c'; c.fillRect(x - 13, y - 8, 26, 16); c.lineWidth = 2; c.strokeRect(x - 13, y - 8, 26, 16); c.beginPath(); if (i.gazebo === 'rotunda') c.arc(x, y - 8, 17, Math.PI, 0); else { c.moveTo(x - 20, y - 7); c.lineTo(x, y - 28); c.lineTo(x + 20, y - 7); } c.closePath(); c.fillStyle = i.gazebo === 'rotunda' ? '#8d7a90' : '#c0704e'; c.fill(); c.stroke(); } }); }
    // monument and the fruit houses
    { const x = X(0), y = X(0); oval(x, y, 30, 24, '#d9cdbf', 3); oval(x, y, 20, 15, '#fff0c4', 2); }
    w.homes.forEach((h) => { const x = X(h.x), y = X(h.z); oval(x, y, 15, 14, h.color, 2.6); c.beginPath(); c.moveTo(x - 9, y - 11); c.lineTo(x, y - 19); c.lineTo(x + 9, y - 11); c.lineTo(x, y - 7); c.closePath(); c.fillStyle = '#7fb14e'; c.fill(); c.lineWidth = 2; c.stroke(); oval(x, y + 6, 4, 6, '#7a4b35', 1.6); });
    // names of the places
    c.font = '700 19px Nunito, "Segoe UI", sans-serif'; c.textAlign = 'center'; c.lineJoin = 'round'; [['Reruntuhan Awal', 2, 57], ...w.plan.isi.map((i) => [i.nama, i.di[0], i.di[1] + (i.danau ? -11 : 11.5)])].forEach(([n, x, z]) => { const q = c.measureText(n).width / 2 + 16, px = U.clamp(X(x), q, SZ - q); c.lineWidth = 5; c.strokeStyle = 'rgba(255,250,236,.92)'; c.strokeText(n, px, X(z)); c.fillStyle = '#3f3a56'; c.fillText(n, px, X(z)); });
    c.strokeStyle = 'rgba(250,246,230,.85)'; c.lineWidth = 3; c.strokeRect(12, 12, SZ - 24, SZ - 24); c.globalAlpha = 0.05; for (let i = 0; i < 1500; i++) { c.fillStyle = i % 2 ? '#fff' : '#000'; c.fillRect(r() * SZ, r() * SZ, 2, 2); } c.globalAlpha = 1;
    return (memo[season] = cv);
  };
})();
