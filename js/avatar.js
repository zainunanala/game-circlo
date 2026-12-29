/* The player avatar: inked chibi body, hair, clothes painted on canvas, twenty expressions. */
(function () {
  'use strict';
  const C = window.CIRCLO, T = window.THREE, U = C.util, M = C.models, W = C.wardrobe, G = M.geo, TAU = Math.PI * 2;
  const A = (C.avatar = {}), Gear = C.gear, { INK, cv, shade, mix, el, ln, qd, star, text, blade } = C.paint;
  const byId = (l, id) => l.find((x) => x.id === id) || l[0];

  // ---------- shirt prints, drawn in a box of roughly +-90 ----------
  const ART = {
    patch(c) { c.save(); c.translate(-58, -48); c.rotate(0.08); [['#8fd8f5'], ['#f7a9c8'], ['#ffffff'], ['#f7a9c8'], ['#8fd8f5']].forEach(([f], i) => { c.fillStyle = f; c.fillRect(-20, -25 + i * 10, 40, 10.5); }); c.strokeStyle = '#8f7fb8'; c.lineWidth = 3; c.strokeRect(-20, -25, 40, 50); for (let i = -1; i < 2; i++) { ln(c, [i * 14, -31, i * 14, -19], '#8f7fb8', 3); ln(c, [i * 14, 19, i * 14, 31], '#8f7fb8', 3); ln(c, [-26, i * 16, -14, i * 16], '#8f7fb8', 3); ln(c, [14, i * 16, 26, i * 16], '#8f7fb8', 3); } c.restore(); },
    gecko(c) { star(c, 0, 0, 86, '#f6c52a', INK, 4, 12, 0.62); el(c, 0, 0, 50, 50, '#fff4d6', 0, INK, 4); ln(c, [-46, 14, -20, -22, 26, -24, 52, 0, 40, 14, 4, 14, -10, 34, -40, 40], INK, 4, '#5fa83a'); el(c, 14, -10, 9, 9, '#e8442e', 0, INK, 3); for (let i = 0; i < 4; i++) ln(c, [8 + i * 9, 14, 12 + i * 9, 22, 16 + i * 9, 14], INK, 2, '#ffffff'); ln(c, [-30, -10, -36, -30, -20, -22], INK, 3, '#e8442e'); },
    flowerpot(c) { ln(c, [0, 70, 0, 0], '#3b8f4d', 8); for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; el(c, Math.cos(a) * 34, -26 + Math.sin(a) * 34, 15, 11, '#f7f3e3', a, INK, 4); } el(c, 0, -26, 25, 25, '#ffd24a', 0, INK, 4); el(c, -8, -31, 3, 5, INK); el(c, 8, -31, 3, 5, INK); qd(c, [-11, -20, 0, -8, 11, -20], INK, 4); ln(c, [-26, 46, 26, 46, 19, 84, -19, 84], INK, 4, '#cf7a4a'); },
    critter(c) { star(c, 0, 4, 74, null, '#e9fff7', 7, 5, 0.62); el(c, -14, 0, 6, 9, '#e9fff7'); el(c, 14, 0, 6, 9, '#e9fff7'); qd(c, [-12, 20, 0, 31, 12, 20], '#e9fff7', 5); star(c, 60, 52, 20, '#ffd86b', INK, 3); star(c, -62, -46, 12, '#ffd86b', INK, 3); },
    cat(c) { el(c, 0, 22, 74, 34, '#e8935a', 0, INK, 5); el(c, -44, -8, 34, 29, '#e8935a', 0, INK, 5); ln(c, [-70, -24, -68, -50, -50, -36], INK, 5, '#e8935a'); ln(c, [-40, -36, -22, -52, -20, -26], INK, 5, '#e8935a'); qd(c, [-62, -8, -56, -2, -50, -8], INK, 4); qd(c, [-38, -8, -32, -2, -26, -8], INK, 4); el(c, -44, 2, 4, 3, INK); for (let i = 0; i < 3; i++) qd(c, [4 + i * 20, -8, 12 + i * 20, 8, 6 + i * 20, 22], '#a85f35', 6); qd(c, [70, 26, 98, 4, 72, -22], '#e8935a', 13); },
    dragonfly(c) { [[-1, -20, 0.12], [1, -20, -0.12], [-1, 4, -0.16], [1, 4, 0.16]].forEach(([s, y, r]) => el(c, s * 48, y, 46, 10, 'rgba(236,246,255,.92)', r, '#8fa6c8', 3)); el(c, 0, 30, 6, 48, '#4c9b52', 0, INK, 3); el(c, 0, -18, 12, 18, '#63b659', 0, INK, 3); el(c, 0, -42, 12, 9, '#a9d84e', 0, INK, 3); },
    burst(c) { star(c, 0, 0, 90, '#ffd84a', INK, 5, 14, 0.7); el(c, 0, 2, 42, 42, '#2f2a5e', 0, INK, 4); star(c, 0, 2, 34, '#ffffff', null, 0, 4, 0.3); text(c, 'HA!', -64, -64, 30, '#8ff0ff'); },
    bookworm(c) { ln(c, [-70, 46, -6, 34, 60, 46, 60, 76, -6, 64, -70, 76], INK, 4, '#fdf8ea'); ln(c, [-6, 34, -6, 64], INK, 4); for (let i = 0; i < 4; i++) el(c, 44 - i * 24, 20 - Math.sin(i * 0.9) * 26, 21, 20, i % 2 ? '#4fae62' : '#3c9450', 0, INK, 4); el(c, -48, -16, 27, 25, '#58ba6b', 0, INK, 4); el(c, -58, -20, 9, 9, '#fff', 0, INK, 3); el(c, -38, -20, 9, 9, '#fff', 0, INK, 3); el(c, -57, -19, 3, 3, INK); el(c, -37, -19, 3, 3, INK); qd(c, [-56, -4, -48, 3, -40, -4], INK, 3); ln(c, [-60, -40, -68, -58], INK, 4); ln(c, [-38, -40, -32, -58], INK, 4); },
    mustache(c) { [-1, 1].forEach((s) => { c.beginPath(); c.moveTo(0, -6); c.bezierCurveTo(s * 20, -34, s * 56, -24, s * 90, -30); c.bezierCurveTo(s * 86, 20, s * 30, 34, 0, 10); c.fillStyle = '#1f1518'; c.fill(); }); },
    bigface(c) { [-1, 1].forEach((s) => { el(c, s * 52, -34, 34, 38, '#ffffff', 0, INK, 6); el(c, s * 46, -30, 13, 15, INK); }); el(c, 0, 16, 18, 12, INK); c.beginPath(); c.moveTo(-34, 38); c.quadraticCurveTo(0, 100, 34, 38); c.closePath(); c.fillStyle = '#8b2433'; c.fill(); c.strokeStyle = INK; c.lineWidth = 6; c.stroke(); el(c, 0, 64, 13, 9, '#ff8d9a'); ln(c, [-10, 40, -10, 50, 10, 50, 10, 40], INK, 3, '#fff'); },
    frog(c) { [[-50, 26, -96, 44], [-30, 34, -60, 62], [44, 24, 84, 56], [58, 14, 108, 24]].forEach(([a, b, x, y]) => { ln(c, [a, b, x, y], '#7fd04e', 11); [-1, 0, 1].forEach((k) => el(c, x + k * 8, y + 7, 5, 5, '#ff9a4a')); }); el(c, 0, 14, 70, 25, '#8fe04f', -0.1); el(c, -6, 24, 56, 12, '#f3f7d0', -0.1); el(c, 62, -4, 30, 23, '#8fe04f', -0.1); el(c, 66, -22, 13, 13, '#e2433a', 0, '#4c9b2f', 4); el(c, 67, -22, 4, 9, INK); qd(c, [58, 8, 76, 14, 90, 2], '#4c9b2f', 4); for (let i = 0; i < 4; i++) ln(c, [-44 + i * 18, 4, -40 + i * 18, 18], '#4f7fd0', 5); },
    cloud(c) { [[-36, 12, 32], [0, -10, 40], [38, 12, 32], [0, 20, 38]].forEach(([x, y, r]) => el(c, x, y, r, r, INK)); [[-36, 12, 27], [0, -10, 35], [38, 12, 27], [0, 20, 33]].forEach(([x, y, r]) => el(c, x, y, r, r, '#c9dbe8')); ln(c, [-28, -8, -10, 0], INK, 6); ln(c, [28, -8, 10, 0], INK, 6); el(c, -18, 8, 5, 6, INK); el(c, 18, 8, 5, 6, INK); qd(c, [-12, 30, 0, 18, 12, 30], INK, 5); [-30, 0, 30].forEach((x) => ln(c, [x, 58, x - 6, 74], '#7fc4ee', 6)); },
    sun(c) { star(c, 0, 0, 82, '#ff9a2b', INK, 4, 12, 0.72); el(c, 0, 0, 50, 48, '#ffc52e', 0, INK, 4); el(c, -17, -10, 7, 10, INK); el(c, 17, -10, 7, 10, INK); c.beginPath(); c.moveTo(-28, 10); c.quadraticCurveTo(0, 48, 28, 10); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(); },
    oval(c) { el(c, 0, 0, 88, 40, null, 0, '#7a5568', 5); el(c, 0, 0, 78, 31, null, 0, '#7a5568', 3); },
    penguin(c) { el(c, 4, 40, 86, 15, '#fff6e0', -0.12, INK, 4); for (let i = 0; i < 5; i++) el(c, -52 + i * 28, 44 - i * 4, 6, 5, '#5a8fd0'); el(c, 0, -14, 29, 44, '#2c3050', 0.1, INK, 3); el(c, 4, -6, 18, 31, '#fff', 0.1); el(c, -6, -38, 4, 4, '#fff'); el(c, 10, -38, 4, 4, '#fff'); ln(c, [-4, -30, 14, -30, 6, -20], INK, 2, '#ffb23e'); ln(c, [-26, -20, -58, -36], '#2c3050', 12); ln(c, [28, -18, 60, -30], '#2c3050', 12); },
    dog(c) { el(c, 0, 14, 58, 24, '#fffaf0', 0, INK, 4); [-42, -24, 28, 46].forEach((x) => { c.fillStyle = '#fffaf0'; c.fillRect(x - 7, 26, 13, 48); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(x - 7, 30, 13, 44); }); el(c, -58, -26, 28, 23, '#fffaf0', 0, INK, 4); el(c, -40, -24, 10, 22, INK, 0.2); el(c, -66, -30, 4, 5, INK); el(c, -84, -22, 6, 5, INK); qd(c, [56, 6, 86, -14, 78, -42], '#fffaf0', 9); [[-20, 8, 7], [4, 20, 6], [18, 4, 8], [40, 16, 6], [-4, 2, 5], [-60, -44, 5], [-36, 24, 5]].forEach(([x, y, r]) => el(c, x, y, r, r * 0.8, INK)); },
    shield(c) { const p = (k) => { c.beginPath(); c.moveTo(-78 * k, -48 * k); c.quadraticCurveTo(0, -78 * k, 78 * k, -48 * k); c.quadraticCurveTo(80 * k, 34 * k, 0, 84 * k); c.quadraticCurveTo(-80 * k, 34 * k, -78 * k, -48 * k); }; p(1); c.fillStyle = '#ffd34a'; c.fill(); p(0.84); c.fillStyle = '#e2453c'; c.fill(); star(c, 0, -2, 46, '#fff3c4', '#ffd34a', 5, 4, 0.34); },
    bear(c) { [-1, 1].forEach((s) => { el(c, s * 58, -44, 25, 25, '#8a5a3c', 0, INK, 6); el(c, s * 58, -44, 12, 12, '#f0c79f'); }); el(c, 0, 4, 76, 66, '#8a5a3c', 0, INK, 6); el(c, 0, 26, 44, 33, '#f6d9b4'); el(c, 0, 12, 14, 9, INK); el(c, -32, -12, 8, 10, INK); el(c, 32, -12, 8, 10, INK); qd(c, [-20, 34, 0, 52, 20, 34], '#c2333c', 7); },
    line(c) { qd(c, [-96, -44, 0, -26, 96, -44], '#dfe6ff', 4); [[-60, '#ffd27a'], [-20, '#ff9ab8'], [22, '#9fe0c4'], [60, '#cbb8ff']].forEach(([x, f]) => { ln(c, [x - 9, -34, x + 9, -34, x + 9, 12, x + 27, 18, x + 25, 34, x - 9, 32], '#101a40', 3, f); ln(c, [x - 9, -22, x + 9, -22], '#ffffff', 5); }); star(c, 70, 58, 9, '#fff'); star(c, -70, 52, 7, '#fff'); },
    grin(c) { [-42, 44].forEach((y) => { el(c, 0, y, 86, 36, '#3a3a40', 0, INK, 5); el(c, 0, y, 68, 22, '#17171b'); for (let i = 0; i < 6; i++) { c.fillStyle = i === 1 || i === 4 ? '#e8c65a' : '#fbfaf5'; c.fillRect(-51 + i * 17, y - 17, 15, 15); c.fillRect(-51 + i * 17, y + 2, 15, 14); } }); },
    owl(c) { el(c, -14, 8, 48, 60, '#3a4f8f', 0, INK, 5); ln(c, [-54, -34, -52, -64, -30, -48], INK, 5, '#3a4f8f'); ln(c, [2, -48, 24, -64, 26, -34], INK, 5, '#3a4f8f'); el(c, -14, 28, 28, 32, '#7f97d6'); [-34, 6].forEach((x) => { el(c, x, -18, 18, 18, '#ffe07a', 0, INK, 4); el(c, x, -12, 6, 7, INK); ln(c, [x - 17, -24, x + 17, -24], INK, 6); }); ln(c, [-20, -4, -8, -4, -14, 8], INK, 2, '#ff9d3e'); c.fillStyle = '#fff'; c.fillRect(42, 14, 34, 32); c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(42, 14, 34, 32); el(c, 80, 30, 9, 10, null, 0, INK, 5); [50, 66].forEach((x) => qd(c, [x, 4, x + 9, -8, x, -20], '#fff', 4)); }
  };

  // ---------- fabric painting ----------
  const SW = 1024, SH = 384, cache = new Map();
  const memo = (k, f) => { if (!cache.has(k)) cache.set(k, f()); return cache.get(k); };
  const bands = (c, list, w, h, vert) => { let y = 0; while (y < (vert ? w : h)) for (const [f, s] of list) { c.fillStyle = f; vert ? c.fillRect(y, 0, s + 1, h) : c.fillRect(0, y, w, s + 1); y += s; } };
  A.topCanvas = (id) => memo('t' + id, () => {
    const t = byId(W.tops, id), k = cv(SW, SH), c = k.getContext('2d'); c.lineCap = c.lineJoin = 'round'; c.fillStyle = t.base; c.fillRect(0, 0, SW, SH); if (t.stripes) bands(c, t.stripes, SW, SH);
    c.fillStyle = 'rgba(40,20,80,.13)'; c.fillRect(0, SH - 14, SW, 5);
    if (t.cut === 'polo' || t.cut === 'rugby') { c.fillStyle = t.trim; c.fillRect(496, 0, 32, 104); el(c, 512, 40, 5, 5, '#fff', 0, INK, 2); el(c, 512, 78, 5, 5, '#fff', 0, INK, 2); star(c, 592, 118, 19, '#ffe6a0', INK, 3); }
    if (t.cut === 'hoodie') { ln(c, [420, 384, 440, 290, 584, 290, 604, 384], shade(t.base, -0.3), 5); ln(c, [486, 0, 482, 84], '#eafff8', 6); ln(c, [538, 0, 542, 84], '#eafff8', 6); }
    c.save(); c.translate(512, t.text && !t.big ? (t.art === 'oval' ? 190 : 172) : 190); const a = t.cut === 'hoodie' ? 1 : 1.18;
    if (t.art) { c.save(); c.scale(a, a); ART[t.art](c); c.restore(); }
    if (t.text) { if (t.big) { const l = t.text.split('|'); l.forEach((s, i) => text(c, s, 0, (i - (l.length - 1) / 2) * 58, l.length > 2 ? 52 : 68, t.ink, 280)); } else text(c, t.text, 0, t.art === 'oval' ? 2 : 142, t.art === 'oval' ? 46 : 40, t.ink, t.art === 'oval' ? 150 : 270); }
    c.restore(); return k;
  });
  const LEG = {
    tribal(c, f) { for (let i = 0; i < 5; i++) { const y = 40 + i * 92, s = i % 2 ? -1 : 1; blade(c, 336 + s * 8, y + 92, 336 - s * 62, y - 30, s * 36, 13, f); blade(c, 336 - s * 4, y + 66, 336 + s * 70, y - 8, -s * 32, 11, f); blade(c, 336, y + 40, 336 + s * 34, y - 46, s * 22, 8, f); } },
    lantern(c, f) { c.strokeStyle = f; c.lineWidth = 6; el(c, 336, 300, 46, 58, null, 0, f, 6); el(c, 336, 300, 22, 58, null, 0, f, 5); star(c, 336, 300, 26, f, null, 0, 4, 0.3); ln(c, [336, 242, 336, 170], f, 6); [-1, 1].forEach((s) => { blade(c, 336, 250, 336 + s * 76, 200, s * 24, 9, f); blade(c, 336, 352, 336 + s * 46, 450, s * -24, 9, f); }); star(c, 60, 110, 26, null, f, 5); },
    clouds(c, f) { const r = U.rng(5); for (let i = 0; i < 26; i++) { const x = r() * 512, y = r() * 512, s = 16 + r() * 20; [-1, 0, 1].forEach((o) => { c.save(); c.translate(x + o * 512, y); c.beginPath(); for (let a = 0; a < 9; a += 0.3) c.lineTo(Math.cos(a) * s * (1 - a / 10), Math.sin(a) * s * (1 - a / 10)); c.strokeStyle = f; c.lineWidth = 4; c.stroke(); blade(c, s, 0, s + 42, -14, 12, 5, f); c.restore(); }); } },
    feather(c, f) { for (let i = 0; i < 9; i++) { blade(c, 330, 440 - i * 34, 390 + i * 4, 330 - i * 34, -26, 8, f); blade(c, 330, 440 - i * 34, 262 + i * 5, 360 - i * 34, 22, 6, f); } qd(c, [330, 470, 316, 250, 350, 60], f, 7); ln(c, [250, 330, 420, 330], '#5b5d63', 5); },
    scroll(c, f, d) { for (let i = 0; i < 5; i++) { const y = 60 + i * 98, s = i % 2 ? 1 : -1, k = i % 2 && d.ink2 ? d.ink2 : f; c.save(); c.translate(336 + s * 24, y); c.beginPath(); for (let a = 0; a < 10; a += 0.25) c.lineTo(Math.cos(a) * s * 38 * (1 - a / 11), Math.sin(a) * 38 * (1 - a / 11)); c.strokeStyle = k; c.lineWidth = 7; c.stroke(); c.restore(); blade(c, 336 + s * 60, y, 336 - s * 40, y + 90, s * 30, 9, k); blade(c, 336, y + 30, 336 + s * 84, y + 60, -s * 18, 8, k); blade(c, 336, y + 20, 336 - s * 66, y - 20, s * 16, 7, k); } if (d.star) star(c, 336, 80, 34, '#eef4ff', f, 5, 4, 0.36); },
    wings(c, f) { [0, 512].forEach((o) => { for (let i = 0; i < 10; i++) { const x = o + 70 - i * 13; blade(c, o - 60, 20 + i * 5, x + 30 - i * 4, 90 + i * 34, 16, 8, f); for (let k = 0; k < 7; k++) el(c, U.lerp(o - 40, x + 24 - i * 4, k / 7), U.lerp(34 + i * 5, 84 + i * 32, k / 7), 2.6, 2.6, '#8f95a8'); } }); }
  };
  A.legCanvas = (id, mirror) => memo('l' + id + mirror, () => {
    const d = byId(W.bottoms, id), k = cv(512, 512), c = k.getContext('2d'); c.lineCap = c.lineJoin = 'round'; if (mirror) { c.translate(512, 0); c.scale(-1, 1); }
    c.fillStyle = d.base; c.fillRect(0, 0, 512, 512); if (d.stripes) bands(c, d.stripes.map(([a, b]) => [a, b * 1.6]), 512, 512); if (d.vertical) bands(c, d.vertical.map(([a, b]) => [a, b * 1.35]), 512, 512, true);
    if (d.art) {
      if (d.fade) { const g = c.createRadialGradient(256, 170, 10, 256, 190, 210); g.addColorStop(0, d.fade); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, 512, 512); }
      const r = U.rng(9); c.globalAlpha = 0.16; for (let i = 0; i < 150; i++) { const x = r() * 512, y = r() * 512; ln(c, [x, y, x, y + 26], r() > 0.5 ? '#ffffff' : '#000000', 1.6); } c.globalAlpha = 1;
      ln(c, [384, 0, 384, 512], d.stitch || shade(d.fade || d.base, -0.25), 3); c.fillStyle = 'rgba(0,0,0,.28)'; c.fillRect(0, 488, 512, 6);
      if (d.rips) [[236, 150, 34], [280, 236, 26]].forEach(([x, y, w]) => { el(c, x, y, w, 9, '#ece7da', 0.05); for (let i = -2; i < 3; i++) ln(c, [x + i * 9, y - 9, x + i * 9 + 3, y + 9], '#a8a294', 2); });
      LEG[d.art](c, d.ink, d);
    }
    return k;
  });
  A.hipCanvas = (id) => memo('h' + id, () => {
    const d = byId(W.bottoms, id), k = cv(512, 96), c = k.getContext('2d'); c.lineCap = 'round'; c.fillStyle = d.band || d.base; c.fillRect(0, 0, 512, 96); c.fillStyle = 'rgba(30,20,60,.18)'; c.fillRect(0, 30, 512, 4);
    if (d.cut === 'jeans') { for (let i = 0; i < 8; i++) { c.fillStyle = shade(d.base, 0.16); c.fillRect(30 + i * 64, 0, 9, 34); } el(c, 256, 18, 7, 7, '#d9c98f', 0, INK, 2); ln(c, [256, 34, 256, 96], shade(d.base, -0.4), 4); }
    if (d.lace) for (let i = 0; i < 22; i++) { el(c, 12 + i * 24, 22, 8, 8, null, 0, '#b99a62', 3); el(c, 24 + i * 24, 42, 6, 6, null, 0, '#b99a62', 3); }
    if (d.tie) { ln(c, [256, 24, 244, 92], d.tie, 6); ln(c, [256, 24, 274, 86], d.tie, 6); el(c, 244, 22, 13, 8, null, 0.3, d.tie, 5); el(c, 268, 22, 13, 8, null, -0.3, d.tie, 5); }
    return k;
  });

  // ---------- faces ----------
  const FW = 640, FH = 350, EX = 94, EY = 178;
  const open = { awal: 1, melongo: 1, berkaca: 1, malu: 1, kaget: 1, panik: 1, kesal: 1, curiga: 1, lembut: 1, melas: 1, sebal: 1, binar: 1, semangat: 1, mikir: 1, takjub: 1, lelah: 1 };
  const eyeOf = (id) => ((W.eyes || []).find((x) => x[0] === id) || [0, 0, [INK, INK, INK, '#ffffff']])[2];
  A.drawFace = (c, id, skin, blink, eye, lash) => {
    const L = FW / 2, S = INK, w = 9, dark = mix(skin, '#b8283c', 0.5), warm = mix(skin, '#ff5a62', 0.55), iris = eyeOf(eye), tint = eye && eye !== 'tinta', e = (f) => [-1, 1].forEach((s) => { c.save(); c.translate(L + s * EX, EY); f(s); c.restore(); });
    const arcUp = (r) => qd(c, [-r, 10, 0, -r * 0.9, r, 10], S, w), dash = (r) => ln(c, [-r, 0, r, 0], S, w), brow = (s, y0, y1) => ln(c, [-26, s < 0 ? y0 : y1, 26, s < 0 ? y1 : y0], S, 7);
    const ring = (r, p) => { el(c, 0, 0, r, r * 1.1, '#ffffff', 0, S, w); if (p) el(c, 0, 2, p, p, S); };
    const mouth = (pts, k) => qd(c, pts.map((v, i) => v + (i % 2 ? 268 : L)), S, k || 8);
    const bowl = (r, h, tongue) => { c.beginPath(); c.moveTo(L - r, 244); c.lineTo(L + r, 244); c.quadraticCurveTo(L + r * 0.8, 244 + h * 1.5, L, 244 + h * 1.5 > 338 ? 338 : 244 + h * 1.5); c.quadraticCurveTo(L - r * 0.8, 244 + h * 1.5, L - r, 244); c.closePath(); c.fillStyle = '#7d2437'; c.fill(); c.save(); c.clip(); el(c, L, 244 + h * 1.4, r * 0.62, h * 0.6, '#ff8f9c'); if (tongue) { c.fillStyle = '#fff'; c.fillRect(L - r, 244, r * 2, 13); } c.restore(); c.strokeStyle = S; c.lineWidth = 8; c.stroke(); };
    const box = (hw, h) => { c.beginPath(); c.moveTo(L - hw + 6, 244); c.lineTo(L + hw - 6, 244); c.lineTo(L + hw, 244 + h); c.lineTo(L - hw, 244 + h); c.closePath(); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = S; c.lineWidth = 8; c.stroke(); ln(c, [L - hw + 3, 244 + h / 2, L + hw - 3, 244 + h / 2], S, 4); };
    const blush = () => e((s) => { el(c, s * 26, 58, 42, 26, warm + '88'); [0, 1, 2].forEach((i) => ln(c, [s * 14 + i * 13 - 8, 70, s * 14 + i * 13, 48], dark, 5)); });
    // big eye: ink rim, tinted iris that lightens downward, pupil and two glints; lid (0..1) closes it from above
    const big = (s, rx, ry, o = {}) => {
      const lid = o.lid || 0, dx = o.dx || 0, dy = o.dy || 0; c.save(); c.beginPath(); c.rect(-90, -ry + ry * 2 * lid, 180, ry * 2 + 20); if (lid) c.clip();
      if (o.white) { el(c, 0, 0, rx, ry, '#ffffff', 0, S, w); rx *= 0.72; ry *= 0.74; } else el(c, dx, dy, rx, ry, S);
      if (tint) { const g = c.createLinearGradient(0, -ry, 0, ry); g.addColorStop(0, iris[0]); g.addColorStop(0.45, iris[1]); g.addColorStop(1, iris[2]); el(c, dx, dy + 1, rx - (o.white ? 1 : 7), ry - (o.white ? 1 : 7), g); el(c, dx, dy - 2, rx * 0.38, ry * 0.4, iris[0]); el(c, dx + 2, dy + ry * 0.56, rx * 0.42, ry * 0.17, iris[3] + 'b0'); } else if (o.white) el(c, dx, dy, rx, ry, S);
      el(c, dx - rx * 0.34, dy - ry * 0.42, rx * 0.3, ry * 0.22, '#ffffff', -0.3); el(c, dx + rx * 0.36, dy + ry * 0.3, rx * 0.14, ry * 0.1, '#ffffff'); if (o.gem) star(c, dx + rx * 0.2, dy - ry * 0.1, rx * 0.42, '#ffffff', null, 0, 4, 0.3); c.restore();
      if (lid) ln(c, [-rx - 6, -ry + ry * 2 * lid, rx + 6, -ry + ry * 2 * lid + (o.tilt || 0) * s], S, 10); else if (lash === 'lentik') qd(c, [s * -rx * 0.8, -ry * 0.72, s * rx * 0.2, -ry * 1.22, s * (rx + 6), -ry * 0.5], S, 9);
      if (lash === 'lentik') { const y = lid ? -ry + ry * 2 * lid : -ry * 0.5; ln(c, [s * (rx + 2), y, s * (rx + 19), y - 13], S, 7); ln(c, [s * (rx + 2), y + 9, s * (rx + 19), y + 3], S, 6); }
    };
    const heart = (x, y, r, f) => { c.beginPath(); c.moveTo(x, y + r); c.bezierCurveTo(x - r * 1.9, y - r * 0.2, x - r * 0.9, y - r * 1.5, x, y - r * 0.45); c.bezierCurveTo(x + r * 0.9, y - r * 1.5, x + r * 1.9, y - r * 0.2, x, y + r); c.fillStyle = f; c.fill(); };
    c.clearRect(0, 0, FW, FH); c.lineCap = c.lineJoin = 'round'; if (id !== 'marah' && id !== 'kesal') blush(); if (blink && open[id]) { e(() => dash(26)); mouth([-12, 4, 0, -4, 12, 4]); return; }
    switch (id) {
      case 'senyum': e(() => arcUp(27)); mouth([-20, 0, 0, 20, 20, 0]); break;
      case 'tertawa': e(() => arcUp(28)); bowl(40, 40); break;
      case 'ngakak': e((s) => { ln(c, [s * -24, -14, s * 20, 0, s * -24, 14], S, w); }); bowl(66, 60, true); break;
      case 'melongo': e(() => el(c, 0, 0, 24, 15, '#fff', 0, S, w)); c.beginPath(); c.moveTo(L - 21, 236); c.lineTo(L + 19, 234); c.lineTo(L + 23, 320); c.quadraticCurveTo(L, 340, L - 21, 320); c.closePath(); c.fillStyle = '#ff8f9c'; c.fill(); c.strokeStyle = S; c.lineWidth = 8; c.stroke(); break;
      case 'jahil': e((s) => (s < 0 ? arcUp(25) : (el(c, 0, 0, 14, 21, S), brow(1, -46, -40)))); mouth([-26, -4, -14, 18, 0, 0]); mouth([0, 0, 14, 18, 26, -4]); break;
      case 'kesal': e(() => { el(c, 0, 8, 17, 14, S); ln(c, [-34, -4, 34, -4], S, 10); ln(c, [-26, -22, 26, -22], S, 6); }); mouth([-14, 8, 0, -6, 14, 8]); break;
      case 'haru': e((s) => { [-13, 13].forEach((x) => ln(c, [x, 10, x + s * 3, 106], '#5cb7ea', 13)); arcUp(28); }); bowl(24, 34); break;
      case 'gugup': e(() => arcUp(26)); c.beginPath(); c.moveTo(L - 18, 256); c.lineTo(L + 20, 252); c.quadraticCurveTo(L + 6, 296, L - 18, 256); c.fillStyle = '#7d2437'; c.fill(); c.strokeStyle = S; c.lineWidth = 7; c.stroke(); break;
      case 'kedip': e((s) => (s < 0 ? big(s, 25, 34) : arcUp(28))); bowl(24, 26); break;
      case 'sedih': e((s) => { qd(c, [-26, 0, 0, 18, 26, 0], S, w); brow(s, -26, -46); }); mouth([-14, 8, 0, -10, 14, 8]); break;
      case 'marah': e((s) => { c.beginPath(); c.moveTo(-32 * s * -1, -26); c.lineTo(34 * s * -1, 6); c.quadraticCurveTo(0, 34, -32 * s * -1, -26); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = S; c.lineWidth = w; c.stroke(); el(c, s * -8, 4, 7, 8, S); }); box(38, 56); break;
      case 'curiga': e((s) => { el(c, s * -4, 10, s < 0 ? 21 : 16, s < 0 ? 19 : 13, S); ln(c, [-34, -4, 34, -4], S, 10); s < 0 ? qd(c, [-26, -36, 0, -58, 26, -40], S, 7) : ln(c, [-26, -22, 26, -36], S, 7); }); mouth([-12, 0, 0, 10, 14, -4]); break;
      case 'berkaca': e((s) => { big(s, 35, 39, { white: 1 }); brow(s, -44, -60); if (s > 0) el(c, 20, 50, 11, 15, '#8fd8ff', 0, S, 5); }); mouth([-13, 8, 0, -12, 13, 8]); break;
      case 'datar': e(() => dash(27)); el(c, L, 266, 10, 5, S); break;
      case 'tenang': e(() => dash(26)); mouth([-13, 0, 0, 12, 13, 0]); break;
      case 'geli': e((s) => { ln(c, [s * -22, 12, s * 20, 0, s * -22, -12], S, w); brow(s, -34, -46); }); c.beginPath(); for (let i = 0; i <= 40; i++) c.lineTo(L - 50 + i * 2.5, 268 + Math.sin(i * 0.8) * 8); c.strokeStyle = S; c.lineWidth = 8; c.stroke(); break;
      case 'malu': for (let i = 0; i < 13; i++) ln(c, [L - 170 + i * 27, 254, L - 142 + i * 27, 206], '#e8486b', 6); e((s) => { ring(24, 9); brow(s, -40, -52); }); el(c, L, 284, 12, 10, S); break;
      case 'kaget': e(() => ring(18, 6)); ln(c, [L - 26, 254, L - 26, 280], S, 8); ln(c, [L + 26, 254, L + 26, 280], S, 8); ln(c, [L - 26, 267, L + 26, 267], S, 8); break;
      case 'bangga': e((s) => { arcUp(28); qd(c, [-26, -36, 0, -56, 26, -38], S, 7); }); mouth([-22, -4, 0, 26, 30, -10]); qd(c, [L + 46, 226, L + 28, 256, L + 50, 284], S, 7); break;
      case 'panik': e(() => ring(23, 7)); box(60, 62); break;
      case 'lembut': e((s) => big(s, 28, 38)); mouth([-15, 0, 0, 15, 15, 0]); break;
      case 'melas': e((s) => { big(s, 33, 38, { white: 1, dy: 3 }); brow(s, -48, -64); }); mouth([-15, 9, 0, -9, 15, 9]); break;
      case 'cinta': e(() => { heart(0, 2, 31, S); heart(0, 1, 23, '#ff5a78'); el(c, -9, -9, 6, 5, '#fff', -0.4); }); bowl(26, 27); break;
      case 'sebal': e((s) => { big(s, 27, 34, { lid: 0.42, tilt: -7 }); ln(c, [-28, s < 0 ? -46 : -30, 28, s < 0 ? -30 : -46], S, 7); }); qd(c, [L - 20, 268, L - 2, 252, L + 18, 266], S, 8); el(c, L + 116, 232, 26, 20, warm); qd(c, [L + 92, 246, L + 118, 266, L + 142, 240], S, 6); break;
      case 'ceria': e(() => arcUp(32)); bowl(50, 46, true); break;
      case 'lelah': e((s) => { big(s, 27, 32, { lid: 0.5, tilt: 9 }); qd(c, [-22, 40, 0, 48, 22, 40], dark, 5); }); c.beginPath(); c.moveTo(L - 24, 270); c.quadraticCurveTo(L - 12, 260, L, 270); c.quadraticCurveTo(L + 12, 280, L + 24, 270); c.strokeStyle = S; c.lineWidth = 8; c.stroke(); break;
      case 'usil': e((s) => (s < 0 ? big(s, 27, 37) : ln(c, [22, -16, -20, 0, 22, 14], S, w))); mouth([-28, -4, 0, 18, 28, -4]); c.beginPath(); c.moveTo(L + 2, 264); c.lineTo(L + 26, 258); c.quadraticCurveTo(L + 32, 292, L + 16, 294); c.quadraticCurveTo(L + 2, 292, L + 2, 264); c.fillStyle = '#ff8f9c'; c.fill(); c.strokeStyle = S; c.lineWidth = 6; c.stroke(); break;
      case 'binar': e((s) => big(s, 36, 46, { gem: 1 })); bowl(30, 32); break;
      case 'damai': e(() => arcUp(27)); mouth([-26, -2, -13, 16, 0, 0], 7); mouth([0, 0, 13, 16, 26, -2], 7); break;
      case 'semangat': e((s) => { big(s, 28, 36); ln(c, [-30, s < 0 ? -58 : -42, 30, s < 0 ? -42 : -58], S, 10); }); bowl(38, 34, true); break;
      case 'mikir': e((s) => { big(s, 25, 33, { dx: 7, dy: -7 }); s < 0 ? qd(c, [-26, -48, 0, -62, 26, -50], S, 7) : ln(c, [-26, -44, 26, -50], S, 7); }); mouth([-16, 6, 2, -4, 18, 0]); break;
      case 'takjub': e((s) => { big(s, 37, 42, { white: 1, gem: 1 }); qd(c, [-24, -58, 0, -74, 24, -58], S, 7); }); el(c, L, 276, 20, 28, '#7d2437', 0, S, 8); el(c, L, 290, 12, 9, '#ff8f9c'); break;
      case 'sip': e((s) => (s < 0 ? big(s, 27, 37) : arcUp(28))); mouth([-24, 2, 6, 24, 34, -10]); ln(c, [L + 28, 252, L + 42, 262], S, 7); break;
      case 'ngantuk': e(() => qd(c, [-28, -4, 0, 20, 28, -4], S, w)); el(c, L, 278, 24, 30, '#7d2437', 0, S, 8); el(c, L, 294, 14, 10, '#ff8f9c'); el(c, L + 134, 196, 8, 12, '#8fd8ff', 0, S, 4); break;
      case 'pusing': e((s) => { c.beginPath(); for (let i = 0; i < 17; i++) { const a = i * (TAU / 6) * s + 0.4, r = 5 + i * 2.5; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); } c.strokeStyle = S; c.lineWidth = 8; c.stroke(); ln(c, [-20, -54, 20, -56], S, 7); }); c.beginPath(); c.moveTo(L - 30, 252); c.lineTo(L + 30, 252); c.lineTo(L + 22, 288); c.lineTo(L - 24, 288); c.closePath(); c.fillStyle = '#f39aa2'; c.fill(); c.strokeStyle = S; c.lineWidth = 8; c.stroke(); break;
      case 'bengong': e((s) => { el(c, 0, 0, 39, 42, '#ffffff', 0, S, 8); [0.35, 0.8, 1.25].forEach((a) => el(c, s * Math.cos(a) * 44, Math.sin(a) * 47, 6, 6, S)); }); c.beginPath(); c.moveTo(L - 20, 254); c.quadraticCurveTo(L, 244, L + 20, 254); c.lineTo(L + 32, 300); c.quadraticCurveTo(L, 312, L - 32, 300); c.closePath(); c.fillStyle = '#ef8f9f'; c.fill(); c.strokeStyle = '#b85a72'; c.lineWidth = 5; c.stroke(); break;
      default: e((s) => tint || lash === 'lentik' ? big(s, 32, 47) : (el(c, 0, 2, 37, 53, S, s * 0.32), el(c, s * 3 - 6, -20, 10, 7, '#ffffff', -0.2))); ln(c, [L - 34, 278, L - 12, 262], S, 7); ln(c, [L + 34, 278, L + 12, 262], S, 7);
    }
  };
  const tex = (canvas) => { const t = new T.CanvasTexture(canvas); t.anisotropy = 4; t.wrapS = T.RepeatWrapping; return t; };
  const recent = []; // face textures: keep the last few, free the rest
  const faceTex = (id, L, blink) => { const key = ['f', id, L.skin, blink, L.eye, L.lash].join(); if (!cache.has(key)) { const k = cv(FW, FH); A.drawFace(k.getContext('2d'), id, L.skin, blink, L.eye, L.lash); cache.set(key, tex(k)); recent.push(key); if (recent.length > 30) { const old = recent.shift(); cache.get(old).dispose(); cache.delete(old); } } return cache.get(key); };
  const markTex = (m) => memo('m' + m, () => { const k = cv(128, 128), c = k.getContext('2d'); c.lineCap = 'round'; if (m === 'anger') [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([x, y]) => { const a = x ? 1 : -1, b = y ? 1 : -1; c.beginPath(); c.moveTo(64 + a * 12, 64 + b * 44); c.quadraticCurveTo(64 + a * 12, 64 + b * 12, 64 + a * 44, 64 + b * 12); c.strokeStyle = '#e8443c'; c.lineWidth = 11; c.stroke(); }); if (m === 'sweat') { c.beginPath(); c.moveTo(64, 18); c.quadraticCurveTo(104, 74, 64, 106); c.quadraticCurveTo(24, 74, 64, 18); c.fillStyle = '#9fdcff'; c.fill(); c.strokeStyle = INK; c.lineWidth = 7; c.stroke(); } if (m === 'heart') [[50, 74, 26], [92, 40, 16]].forEach(([x, y, r]) => { c.beginPath(); c.moveTo(x, y + r); c.bezierCurveTo(x - r * 1.9, y - r * 0.2, x - r * 0.9, y - r * 1.5, x, y - r * 0.45); c.bezierCurveTo(x + r * 0.9, y - r * 1.5, x + r * 1.9, y - r * 0.2, x, y + r); c.fillStyle = '#ff5f80'; c.fill(); c.strokeStyle = INK; c.lineWidth = 5; c.stroke(); }); if (m === 'spark') [[50, 70, 40], [98, 34, 22]].forEach(([x, y, r]) => star(c, x, y, r, '#ffe58a', INK, 5, 4, 0.34)); if (m === 'star') star(c, 64, 64, 46, '#ffd34a', INK, 7); if (m === 'ask') { c.lineWidth = 22; c.strokeStyle = INK; text(c, '?', 64, 66, 100, '#fff6d8'); c.lineWidth = 6; c.font = '900 100px Nunito, sans-serif'; c.strokeText('?', 64, 66); } if (m === 'bubble') { el(c, 56, 70, 36, 36, 'rgba(190,232,255,.75)', 0, INK, 6); el(c, 44, 56, 9, 7, '#fff', -0.5); el(c, 102, 28, 12, 12, 'rgba(190,232,255,.75)', 0, INK, 5); } if (m === 'lines') [[24, 80, 34, 40], [58, 70, 64, 22], [92, 80, 108, 46]].forEach((p) => ln(c, p, '#fff6d8', 12)); return tex(k); });

  // ---------- thumbnails for the wardrobe ----------
  A.thumb = (kind, id, look) => memo(['u', kind, id, kind === 'face' ? look.skin + look.eye + look.lash : kind === 'wings' ? look.wingColor + look.cape : ''].join(), () => {
    const k = cv(120, 120), c = k.getContext('2d'); c.lineJoin = 'round';
    if (kind === 'face') { el(c, 60, 62, 54, 48, look.skin, 0, INK, 4); const f = cv(FW, FH); A.drawFace(f.getContext('2d'), id, look.skin, false, look.eye, look.lash); c.drawImage(f, 130, 40, 380, 300, 14, 26, 92, 73); return k; }
    c.lineCap = 'round'; const D = Gear.draw, list = { outer: 'outers', shoes: 'shoes', legwear: 'legwears', bag: 'bags', hat: 'hats', scarf: 'scarves' }[kind];
    if (list) { D[kind](c, byId(W[list], id)); return k; } if (kind === 'wings') { D.wing(c, id, look); return k; } if (kind === 'staff') { D.staff(c, id); return k; }
    if (kind === 'top' && byId(W.tops, id).cut === 'baju') { D.top(c, byId(W.tops, id)); return k; } if (kind === 'bottom' && byId(W.bottoms, id).f) { D.bottom(c, byId(W.bottoms, id)); return k; }
    if (kind === 'top') {
      const t = byId(W.tops, id), long = t.cut === 'rugby' || t.cut === 'hoodie', b = t.cut === 'crop' ? 96 : 110, s = t.sleeve || t.base, tx = A.topCanvas(id);
      const body = new Path2D(`M40 14 Q60 26 80 14 L92 22 L90 ${b} L30 ${b} L28 22z`), arms = new Path2D(long ? 'M30 20 L6 92 L22 98 L36 52z M90 20 L114 92 L98 98 L84 52z' : 'M30 20 L6 50 L22 64 L36 48z M90 20 L114 50 L98 64 L84 48z');
      c.fillStyle = s; c.fill(arms); if (t.stripes && !t.sleeve) { c.save(); c.clip(arms); c.drawImage(tx, 0, 0, 400, SH, 0, 14, 120, 96); c.restore(); } c.strokeStyle = INK; c.lineWidth = 4; c.stroke(arms);
      c.save(); c.clip(body); c.drawImage(tx, 512 - 158, 0, 316, SH, 28, 14, 64, b - 14); c.restore(); c.stroke(body); if (t.trim) { c.strokeStyle = t.trim; c.lineWidth = 6; c.beginPath(); c.moveTo(42, 16); c.quadraticCurveTo(60, 28, 78, 16); c.stroke(); } if (t.cut === 'hoodie') { c.fillStyle = shade(t.base, -0.15); el(c, 60, 14, 22, 11, shade(t.base, -0.15), 0, INK, 3); } return k;
    }
    const d = byId(W.bottoms, id), end = d.cut === 'shorts' ? 66 : 114, f = d.cut === 'jeans' ? 8 : 6;
    [[0, 1], [1, 0]].forEach(([r, m]) => { const p = new Path2D(r ? `M60 24 L86 24 L${96 + f} ${end} L64 ${end}z` : `M60 24 L34 24 L${24 - f} ${end} L56 ${end}z`); c.save(); c.clip(p); r ? c.drawImage(A.legCanvas(id, false), d.art === 'wings' ? 0 : 200, 0, 240, 512, 58, 22, 46, 94) : c.drawImage(A.legCanvas(id, true), d.art === 'wings' ? 272 : 72, 0, 240, 512, 16, 22, 46, 94); c.restore(); c.strokeStyle = INK; c.lineWidth = 4; c.stroke(p); void m; });
    c.drawImage(A.hipCanvas(id), 160, 0, 192, 60, 34, 10, 52, 17); c.strokeRect(34, 10, 52, 17); return k;
  });

  // ---------- 3D ----------
  const hull = new T.MeshBasicMaterial({ color: INK, side: T.BackSide });
  hull.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=position+normalize(normal)*.013;').replace('#include <common>', '#include <common>\n#define USE_HULL'); };
  hull.customProgramCacheKey = () => 'hull';
  const propMat = new T.MeshLambertMaterial({ vertexColors: true }); propMat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += vColor * 0.2;'); }; propMat.customProgramCacheKey = () => 'prop';
  const tube = (pts, seg) => { const g = new T.LatheGeometry(pts.map((p) => new T.Vector2(p[0], p[1])), seg || 24, Math.PI), p = g.attributes.position, uv = g.attributes.uv, y0 = pts[0][1], y1 = pts[pts.length - 1][1]; for (let i = 0; i < p.count; i++) uv.setY(i, (p.getY(i) - y0) / (y1 - y0)); return g; };
  const HX = 0.42, HY = 0.36, HZ = 0.38, spike = new T.LatheGeometry(Array.from({ length: 13 }, (_, k) => { const y = k / 12, q = y < 0.28 ? Math.sqrt(1 - Math.pow((0.28 - y) / 0.28, 2)) : 1 - Math.pow((y - 0.28) / 0.72, 1.55); return new T.Vector2(Math.max(0, q) * 0.92, y); }), 11); // rounded lock of hair

  function hairProp(style, color, hat, skin) {
    const p = new M.Prop(), low = shade(color, -0.2), up = new T.Vector3(0, 1, 0), r = U.rng(4);
    const lock = (a, b, w, d, c) => { const v = new T.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), l = v.length(), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(up, v.normalize())); p.add(spike, c || color, a, [e.x, e.y, e.z], [w, l, d || w]); };
    if (style === 'mohawk') { // shaved sides, one tall crest from forehead to nape
      const fuzz = mix(skin || color, low, 0.55), cap = new T.SphereGeometry(1, 48, 18), v = cap.attributes.position, uv = cap.attributes.uv; for (let i = 0; i < v.count; i++) { const u = uv.getX(i) * TAU, e = U.clamp((0.5 - Math.sin(u)) / 0.8, 0, 1), t = (1 - uv.getY(i)) * (1.1 + 0.9 * e * e * (3 - 2 * e)); v.setXYZ(i, -Math.cos(u) * Math.sin(t), Math.cos(t), Math.sin(u) * Math.sin(t)); } // the hairline curves down past the ears
      cap.computeVertexNormals(); p.add(cap, fuzz, [0, 0, 0], null, [HX * 1.025, HY * 1.03, HZ * 1.025]);
      if (!hat) for (let i = 0; i < 15; i++) { const k = i / 14, a = 0.98 - k * 2.95, h = 0.2 + 0.2 * Math.sin(Math.min(1, k * 1.7 + 0.22) * Math.PI * 0.5) - 0.24 * Math.max(0, k - 0.45), y = Math.cos(a), z = Math.sin(a), b = a - 0.16; [-1, 1].forEach((m) => lock([m * 0.022, y * HY * 0.9, z * HZ * 0.9], [m * 0.03 + (r() - 0.5) * 0.05, y * HY * 0.9 + Math.cos(b) * h, z * HZ * 0.9 + Math.sin(b) * h], 0.062, 0.1, (i + (m > 0)) % 2 ? color : low)); }
      return p;
    }
    const s = [HX * 1.09, HY * 1.13, HZ * 1.09]; p.add(new T.SphereGeometry(1, 32, 14, 0, TAU, 0, 1.2), color, [0, 0, 0], null, s).add(new T.SphereGeometry(1, 24, 12, Math.PI - 0.25, Math.PI + 0.5, 1.1, 0.95), color, [0, 0, 0], null, s);
    const ring = (n, from, y0, y1, rad, w, jit) => { if (hat === 'dino') return; for (let i = 0; i < n; i++) { const a = from + (i / (n - 1)) * (TAU - from * 2), j = (r() - 0.5) * jit; lock([Math.sin(a) * 0.4, y0, Math.cos(a) * 0.36], [Math.sin(a) * rad, y1 + j, Math.cos(a) * rad * 0.9], w, w * 0.75, i % 2 ? color : low); } };
    const bangs = (mid) => { lock([-0.04, 0.3, 0.27], [0.05, mid, 0.44], 0.1, 0.06); lock([-0.13, 0.28, 0.27], [-0.31, 0.03, 0.35], 0.1, 0.06); lock([0.13, 0.28, 0.27], [0.3, 0.05, 0.35], 0.1, 0.06); [-1, 1].forEach((k) => { lock([k * 0.19, 0.29, 0.22], [k * 0.19, 0.03, 0.4], 0.1, 0.07); lock([k * 0.27, 0.27, 0.17], [k * 0.36, 0, 0.29], 0.1, 0.08); }); };
    const curl = () => { if (hat) return; lock([0, 0.36, 0], [0.07, 0.53, 0.05], 0.07); lock([0.03, 0.46, 0.03], [0.17, 0.52, 0.05], 0.045); };
    if (style !== 'keriting') [-1, 1].forEach((k) => { lock([k * 0.3, 0.24, 0.17], [k * 0.43, -0.07, 0.2], 0.1, 0.09); style === 'pendek' ? lock([k * 0.36, 0.22, 0.04], [k * 0.43, -0.12, 0.05], 0.09, 0.1, low) : lock([k * 0.36, 0.22, 0.04], [k * 0.49, -0.12, 0.07], 0.12, 0.1, low); }); // temples: closes the gap between fringe and sides
    if (style === 'layer') { ring(13, 1.05, 0.08, -0.36, 0.52, 0.14, 0.1); bangs(-0.09); }
    if (style === 'jabrik') { ring(13, 1.1, 0.14, -0.2, 0.53, 0.12, 0.14); if (!hat) ring(9, 0.9, 0.26, 0.12, 0.56, 0.1, 0.12); bangs(-0.06); curl(); }
    if (style === 'ombak') { ring(13, 1.1, 0.06, -0.52, 0.5, 0.15, 0.12); ring(11, 1.35, -0.12, -0.42, 0.6, 0.1, 0.12); bangs(-0.08); curl(); }
    if (style === 'kuncir') { bangs(-0.05); lock([-0.34, 0.1, 0.1], [-0.42, -0.24, 0.16], 0.07); lock([0.34, 0.1, 0.1], [0.42, -0.24, 0.16], 0.07); [-1, 1].forEach((k) => { p.add(G.sphere, '#ffd27a', [k * 0.42, 0.2, -0.1], null, 0.07); lock([k * 0.44, 0.22, -0.1], [k * 0.7, -0.24, -0.12], 0.15); lock([k * 0.46, 0.2, -0.12], [k * 0.58, -0.32, -0.16], 0.12, 0.1, low); }); }
    if (style === 'pendek') { ring(13, 1.2, 0.14, -0.13, 0.475, 0.12, 0.07); bangs(0.0); lock([0.05, 0.3, 0.25], [-0.16, 0.05, 0.44], 0.09, 0.06, low); }
    if (style === 'bob') { ring(15, 0.92, 0.08, -0.3, 0.47, 0.155, 0.03); bangs(-0.06); [-1, 1].forEach((k) => lock([k * 0.37, 0.14, 0.12], [k * 0.4, -0.31, 0.2], 0.1, 0.09)); }
    if (style === 'panjang') { ring(15, 1.1, 0.05, -0.74, 0.44, 0.16, 0.08); bangs(-0.07); [-1, 1].forEach((k) => { lock([k * 0.37, 0.14, 0.12], [k * 0.4, -0.44, 0.2], 0.085, 0.08); lock([k * 0.4, 0.1, 0], [k * 0.42, -0.62, 0.06], 0.1, 0.09, low); }); }
    if (style === 'kepang') { bangs(-0.05); ring(9, 1.5, 0.05, -0.2, 0.42, 0.13, 0.03); [-1, 1].forEach((k) => { for (let i = 0; i < 6; i++) p.add(G.sphere, i % 2 ? color : low, [k * (0.42 + Math.sin(i * 0.5) * 0.05), -0.12 - i * 0.082, 0.04 + i * 0.022], [0, 0, k * (i % 2 ? 0.5 : -0.5)], [0.082 - i * 0.005, 0.062, 0.076 - i * 0.004]); p.add(G.sphere, '#ff8fae', [k * 0.45, -0.62, 0.17], null, [0.05, 0.03, 0.05]); lock([k * 0.45, -0.62, 0.17], [k * 0.46, -0.78, 0.2], 0.055); }); }
    if (style === 'cepol') { bangs(-0.05); ring(11, 1.25, 0.1, -0.14, 0.46, 0.12, 0.03); if (!hat) [-1, 1].forEach((k) => { p.add(G.sphere, color, [k * 0.3, 0.42, -0.04], null, [0.165, 0.155, 0.16]); [0.115, 0.06].forEach((q, i) => p.add(new T.TorusGeometry(q, 0.024, 6, 18), low, [k * (0.3 + i * 0.02), 0.44 + i * 0.03, 0.09 + i * 0.03], [-0.35, k * 0.3, 0])); p.add(new T.TorusGeometry(0.1, 0.02, 6, 18), '#ffd27a', [k * 0.255, 0.33, -0.03], [1.57, k * -0.6, 0]); }); lock([-0.34, 0.1, 0.12], [-0.41, -0.3, 0.2], 0.05); lock([0.34, 0.1, 0.12], [0.41, -0.3, 0.2], 0.05); }
    if (style === 'runcing') { ring(15, 0.95, 0.08, -0.34, 0.47, 0.15, 0.05); bangs(-0.08); [-1, 1].forEach((k) => { lock([k * 0.37, 0.14, 0.12], [k * 0.38, -0.4, 0.22], 0.1, 0.09); p.add(G.sphere, color, [k * 0.44, 0.33, -0.06], null, [0.17, 0.15, 0.15]); lock([k * 0.4, 0.34, -0.06], [k * 0.72, 0.42, -0.04], 0.13, 0.12); lock([k * 0.36, 0.38, -0.06], [k * 0.5, 0.6, -0.05], 0.1, 0.09); lock([k * 0.44, 0.3, -0.06], [k * 0.7, 0.17, -0.02], 0.12, 0.11, low); }); if (!hat) { lock([0, 0.38, 0], [0.09, 0.52, 0.04], 0.045); lock([0.06, 0.48, 0.03], [-0.05, 0.55, 0.04], 0.035); } }
    if (style === 'duri') { ring(13, 1.1, 0.12, -0.3, 0.52, 0.12, 0.12); bangs(-0.04); if (!hat || hat === 'ikan') { ring(9, 1.0, 0.24, 0.3, 0.6, 0.12, 0.12); [[-0.3, 0.52, 0.02], [-0.13, 0.64, 0.06], [0.06, 0.68, 0], [0.24, 0.6, 0.04], [0.37, 0.46, 0], [-0.2, 0.6, -0.2], [0.05, 0.62, -0.24], [0.27, 0.54, -0.2]].forEach(([x, y, z], i) => lock([x * 0.62, 0.28, z * 0.6], [x * 1.25, y, z * 1.3], 0.13, 0.12, i % 2 ? low : color)); } }
    if (style === 'samping') { ring(15, 1.05, 0.05, -0.5, 0.45, 0.15, 0.06); [-0.24, -0.12, 0, 0.12, 0.24].forEach((x, i) => lock([x * 0.9, 0.3, 0.26 - Math.abs(x) * 0.2], [x * 1.2, 0.0, 0.42 - Math.abs(x) * 0.35], 0.095, 0.06, i % 2 ? low : color)); [-1, 1].forEach((k) => lock([k * 0.37, 0.14, 0.12], [k * 0.4, -0.48, 0.22], 0.085, 0.08)); p.add(G.sphere, '#a5d163', [0.44, 0.2, -0.12], null, 0.07); lock([0.42, 0.18, -0.12], [0.82, 0.52, -0.12], 0.15, 0.13); lock([0.74, 0.48, -0.12], [0.72, -0.26, -0.1], 0.13, 0.12, low); lock([0.68, 0.42, -0.12], [0.6, -0.1, -0.12], 0.11, 0.1); }
    if (style === 'sanggul') { // rambut disisir ke belakang, digelung di tengkuk
      [-1, 1].forEach((k) => { lock([k * 0.03, 0.37, 0.16], [k * 0.4, 0.08, 0.27], 0.13, 0.08); lock([k * 0.02, 0.35, 0.22], [k * 0.33, 0.13, 0.36], 0.09, 0.055, low); lock([k * 0.2, 0.33, 0.12], [k * 0.46, -0.04, 0.12], 0.12, 0.09); lock([k * -0.03, 0.27, 0.3], [k * 0.36, 0.06, 0.29], 0.075, 0.06); lock([k * 0.1, 0.25, 0.31], [k * 0.41, -0.05, 0.22], 0.08, 0.06, low); lock([k * 0.38, 0.12, 0.0], [k * 0.3, -0.24, -0.26], 0.13, 0.1); });
      p.add(G.sphere, color, [0, -0.06, -0.47], null, [0.2, 0.17, 0.13]); [0.15, 0.09].forEach((q, i) => p.add(new T.TorusGeometry(q, 0.034, 7, 24), i ? color : low, [0, -0.06, -0.53 - i * 0.045], null, [1.12, 0.92, 1])); p.add(G.cyl, '#e3bb62', [0.02, 0.0, -0.6], [0, 0, 1.15], [0.011, 0.5, 0.011]); [-1, 1].forEach((k) => p.add(G.low, '#f6d67c', [0.02 - k * 0.24, k * 0.105, -0.6], null, 0.035));
      for (let i = 0; i < 11; i++) { const a = -1.35 + i * 0.27; p.add(G.low, '#fffdf2', [Math.sin(a) * 0.215, -0.05 + Math.cos(a) * 0.185, -0.49], null, 0.028); }
    }
    if (style === 'keriting') { for (let i = 0; i < 90; i++) { const y = 1 - (i / 89) * 1.75, q = Math.sqrt(Math.max(0, 1 - y * y)), a = i * 2.4, x = Math.sin(a) * q, z = Math.cos(a) * q; if (z > 0.25 && y < 0.42) continue; p.add(G.low, i % 3 ? color : low, [x * 0.47, y * 0.4 + 0.02, z * 0.43], [i, i, 0], 0.105 + r() * 0.035); } [[-0.2, 0.17], [-0.07, 0.15], [0.07, 0.17], [0.2, 0.15]].forEach(([x, y]) => p.add(G.low, color, [x, y, 0.37 - Math.abs(x) * 0.3], null, 0.075)); lock([0.0, 0.2, 0.36], [0.03, -0.03, 0.45], 0.06); }
    return p;
  }
  Object.assign(A, { hairProp, hull, propMat });

  M.traveler = function (look) {
    const root = new T.Group(), rig = new T.Group(), torso = new T.Group(), head = new T.Group(); root.add(rig); rig.add(torso); torso.add(head); head.position.set(0, 1.13, 0);
    const dress = { head: new T.Group(), torso: new T.Group(), wings: new T.Group() }, hold = new T.Group(); torso.add(dress.wings); head.add(dress.head); torso.add(dress.torso);
    const arms = [-1, 1].map((s) => { const g = new T.Group(); g.position.set(s * 0.165, 0.75, 0); torso.add(g); return g; });
    const legs = [-1, 1].map((s) => { const g = new T.Group(); g.position.set(s * 0.105, 0.43, 0); rig.add(g); return g; });
    const slots = { head: new T.Group(), neck: new T.Group() }; head.add(slots.head); torso.add(slots.neck); slots.head.scale.setScalar(1.24); slots.head.position.y = 0.03; slots.neck.position.y = -0.03; slots.neck.scale.set(1.15, 1, 1.15);
    const face = new T.Mesh(new T.SphereGeometry(1, 36, 24, Math.PI / 2 - 1.1, 2.2, 0.95, 1.4).scale(HX * 1.008, HY * 1.008, HZ * 1.012), new T.MeshBasicMaterial({ transparent: true, depthWrite: false })); face.renderOrder = 1; head.add(face);
    const mark = new T.Sprite(new T.SpriteMaterial({ transparent: true, depthWrite: false, fog: false })); mark.scale.setScalar(0.34); mark.position.set(0.46, 0.42, 0.2); mark.visible = false; head.add(mark);

    const lean = new T.Quaternion(), tilt = new T.Euler(); let spread = 0;
    const api = { root, rig, state: { speed: 0, fly: 0, vy: 0, grounded: true, collect: 0, land: 0, wave: 0 } };
    let made = [], flaps = [], fingers = [], staff = null, stride = 1, tips = [], wick = null, L = look, phase = 0, blink = 2, squash = 0, emote = null, emoteT = 0, furl = 0, shown = '';
    const mat = (c, map) => { const m = new T.MeshLambertMaterial(map ? { map, emissive: '#ffffff', emissiveMap: map, emissiveIntensity: 0.3 } : { color: c, emissive: c, emissiveIntensity: 0.36 }); made.push(m); if (map) made.push(map); return m; };
    const put = (parent, geo, m, p, r, noInk) => { const o = new T.Mesh(geo, m); if (p) o.position.set(...p); if (r) o.rotation.set(...r); o.castShadow = true; parent.add(o); made.push(geo); if (!noInk) { const h = new T.Mesh(geo, hull); h.position.copy(o.position); h.rotation.copy(o.rotation); parent.add(h); } return o; };
    const ball = (x, y, z, s) => new T.SphereGeometry(1, s || 18, 14).scale(x, y, z);

    api.setLook = (look2) => {
      L = look2; made.forEach((x) => x.dispose()); made = []; [dress.head, dress.torso, dress.wings, hold, ...arms, ...legs, slots.head, slots.neck].forEach((g) => g.clear()); tips = []; wick = null; arms[1].add(hold);
      const skin = mat(L.skin), skin2 = mat(mix(L.skin, '#ff6a62', 0.16)), o = byId(W.outers, L.outer), hat = byId(W.hats, L.hat), cap = ['beanie', 'beret', 'bucket', 'apel', 'dino', 'blangkon'].includes(hat.type), lw = byId(W.legwears, L.legwear), sleeved = o.id !== 'none' && o.cut !== 'ponco', t = byId(W.tops, L.top), b = byId(W.bottoms, L.bottom), H = dress.head, B = dress.torso, hc = L.hairColor;
      const kit = { L, B, H, W: dress.wings, arms, legs, mat, tex, put, ball, skin, skin2, covered: o.id !== 'none', sleeved, loose: !!t.loose, sockColor: lw.sock ? C.paint.base(lw.f) : null, keep: (x) => made.push(x), prop: (g, p, pos, rot, noInk) => { const m = put(g, p.geometry(), propMat, pos, rot, noInk); return m; } };
      // head, ears, hair
      put(H, new T.SphereGeometry(1, 40, 28).scale(HX, HY, HZ), skin);
      if (L.ears !== 'none') [-1, 1].forEach((s) => { const lop = L.ears === 'layu'; put(H, ball(lop ? 0.13 : 0.09, lop ? 0.07 : 0.1, 0.045), skin, [s * (lop ? 0.5 : 0.45), lop ? -0.05 : 0, 0.05], [0, 0, s * (lop ? -0.55 : 0)]); put(H, ball(lop ? 0.08 : 0.05, lop ? 0.035 : 0.06, 0.03), mat(shade(L.skin, -0.18)), [s * (lop ? 0.51 : 0.455), lop ? -0.055 : 0, 0.075], [0, 0, s * (lop ? -0.55 : 0)], true); });
      if (L.hair !== 'none') { const m = new T.MeshLambertMaterial({ vertexColors: true, emissive: hc, emissiveIntensity: 0.32, side: T.DoubleSide }); made.push(m); put(H, hairProp(L.hair, hc, cap && hat.type, L.skin).geometry(), m); }
      if (L.antenna === 'sepasang' && !cap) [-1, 1].forEach((s) => { const g = new T.Group(); g.position.set(s * 0.13, 0.33, 0.1); H.add(g); put(g, new T.CylinderGeometry(0.016, 0.026, 0.3, 8).translate(0, 0.15, 0), mat(INK), null, [0, 0, -s * 0.85], true); const q = [s * 0.25, 0.215, 0]; put(g, ball(0.075, 0.066, 0.07), skin, q); tips.push([g, s]); });
      if (L.antenna === 'sumbu' && !cap) { wick = new T.Group(); wick.position.set(0, 0.34, -0.02); H.add(wick); put(wick, new T.TubeGeometry(new T.CatmullRomCurve3([[0, 0, 0], [0, 0.18, -0.03], [0, 0.32, -0.13], [0, 0.35, -0.28]].map((v) => new T.Vector3(...v))), 10, 0.026, 6), skin); put(wick, ball(0.075, 0.075, 0.075), skin2, [0, 0.35, -0.31]); }
      if (!cap) clip(L.clip, H); Gear.hat(kit, hat); Gear.glasses(kit, L.glasses);
      // shirt
      arms.forEach((g, i) => { put(g, new T.CylinderGeometry(0.05, 0.055, 0.3, 12).translate(0, -0.17, 0), skin); put(g, ball(0.086, 0.08, 0.08), skin2, [(i ? 1 : -1) * 0.004, -0.34, 0.012]); });
      if (t.cut === 'baju') Gear.top(kit, t); else {
      const bottomY = t.cut === 'crop' ? 0.47 : 0.4, long = t.cut === 'rugby' || t.cut === 'hoodie', cloth = mat(null, tex(A.topCanvas(t.id))), plain = t.sleeve || !t.stripes ? mat(t.sleeve || t.base) : cloth;
      put(B, tube([[0.245, bottomY], [0.24, 0.52], [0.225, 0.62], [0.19, 0.72], [0.12, 0.8], [0.09, 0.82]], 32), cloth); put(B, ball(0.12, 0.07, 0.11), skin, [0, 0.82, 0], null, true);
      put(B, new T.TorusGeometry(0.125, t.cut === 'polo' || t.cut === 'rugby' ? 0.034 : 0.022, 8, 26), mat(t.trim || shade(t.base, -0.16)), [0, 0.8, 0.004], [Math.PI / 2 - 0.1, 0, 0]);
      if (t.cut === 'hoodie') put(B, ball(0.22, 0.13, 0.13), mat(shade(t.base, -0.08)), [0, 0.8, -0.15], [0.5, 0, 0]);
      arms.forEach((g, i) => { if (sleeved) return; void i; const n = long ? 0.27 : 0.15; put(g, new T.CylinderGeometry(0.062, long ? 0.08 : 0.092, n, 14, 1, false).translate(0, -n / 2 + 0.03, 0), plain); if (long) put(g, new T.CylinderGeometry(0.076, 0.072, 0.035, 14).translate(0, -n + 0.025, 0), mat(t.trim || shade(t.base, -0.15))); }); }
      // trousers and skirts; long skirts shorten the stride
      stride = Math.min({ mini: 0.85, midi: 0.5, maxi: 0.32 }[b.len] || 1, t.hem && t.hem < 0.24 ? 0.4 : 1, o.cut === 'mantel' ? 0.6 : 1); let bare = b.cut === 'shorts';
      if (b.f) bare = Gear.bottom(kit, b); else {
      put(B, tube([[0.17, 0.33], [0.232, 0.38], [0.236, 0.44], [0.225, 0.49]], 28), mat(null, tex(A.hipCanvas(b.id))));
      const cut = { shorts: [[0.15, -0.2], [0.142, -0.1], [0.128, 0.02]], jeans: [[0.178, -0.385], [0.165, -0.28], [0.143, -0.14], [0.128, 0.02]], flare: [[0.165, -0.385], [0.13, -0.27], [0.115, -0.16], [0.125, 0.02]] }[b.cut];
      legs.forEach((g, i) => { put(g, tube(cut, 22), mat(null, tex(A.legCanvas(b.id, !i)))); }); }
      if (bare) { legs.forEach((g) => put(g, new T.CylinderGeometry(0.07, 0.075, 0.4, 12).translate(0, -0.19, 0), skin)); Gear.legwear(kit, lw); }
      Gear.shoes(kit, byId(W.shoes, L.shoes)); Gear.outer(kit, o); Gear.scarf(kit, byId(W.scarves, L.scarf)); Gear.bag(kit, byId(W.bags, L.bag));
      flaps = Gear.wings(kit, L.wings, L.wingColor); staff = Gear.staff(kit, L.staff, hold); hold.position.set(0, -0.35, 0.06);
      const fm = mat(mix(L.skin, '#ff6a62', 0.16)); fingers = arms.map((g) => { const v = new T.Group(), q = new T.Group(); g.add(v, q); [-1, 1].forEach((k) => put(v, new T.CapsuleGeometry(0.02, 0.1, 3, 8), fm, [k * 0.036, -0.45, 0.02], [0, 0, k * 0.3])); put(q, new T.CapsuleGeometry(0.021, 0.1, 3, 8), fm, [0, -0.45, 0.0]); put(q, new T.CapsuleGeometry(0.02, 0.06, 3, 8), fm, [0, -0.36, 0.1], [1.2, 0, 0]); return [v, q]; });
      ['head', 'neck'].forEach((s) => { if (L[s]) M.accessory(L[s], slots[s], L); }); shown = '';
    };
    function clip(id, H) {
      const base = L.hair === 'keriting' ? [0.25, 0.29, 0.37] : L.hair === 'mohawk' ? [0.2, 0.22, 0.255] : [0.21, 0.25, 0.3], at = (s) => { const g = new T.Group(); g.position.set(s * base[0], base[1], base[2]); g.rotation.set(-0.5, s * 0.45, 0); H.add(g); return g; }, flat = (c) => mat(c);
      if (id === 'pita') [-1, 1].forEach((s) => { const g = at(s); g.rotation.z = s * -0.5; [-1, 1].forEach((k) => put(g, new T.ConeGeometry(0.055, 0.1, 8).scale(1, 1, 0.5), flat('#26222e'), [k * 0.055, 0, 0.05], [0, 0, k * 1.57])); put(g, ball(0.026, 0.026, 0.026), flat('#3c3746'), [0, 0, 0.06]); });
      const starGeo = (r, n, k) => { const s = new T.Shape(); for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * TAU + Math.PI / 2, q = i % 2 ? r * k : r; i ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return new T.ExtrudeGeometry(s, { depth: 0.02, bevelEnabled: false }); };
      if (id === 'bintang') put(at(1), starGeo(0.085, 5, 0.48), flat('#ffd84a'), [0, 0, 0.05]);
      if (id === 'kilau') { const g = at(-1); put(g, starGeo(0.085, 4, 0.28), flat('#ffffff'), [0, 0.02, 0.05]); put(g, starGeo(0.045, 4, 0.28), flat('#ffffff'), [-0.07, -0.08, 0.05]); }
      if (id === 'silang') { const g = at(-1); [[-0.06, 0.5], [0.04, 0.6], [0.04, -0.6]].forEach(([x, r]) => put(g, new T.BoxGeometry(0.022, 0.13, 0.02), flat('#ff6fae'), [x, 0, 0.055], [0, 0, r])); }
    }
    api.emote = (id, secs) => { const f = W.faces.find((x) => x[0] === id); if (!f) return; emote = { id, pose: f[2], mark: f[3] }; emoteT = secs || 4.5; };

    api.update = (dt, t) => {
      const s = api.state, move = U.clamp(s.speed / 9, 0, 1), fly = s.fly; phase += dt * (5 + s.speed * 1.15);
      if (emoteT > 0 && (emoteT -= dt) <= 0) emote = null;
      const pose = emote && s.speed < 1 && s.grounded ? emote.pose : '', E = pose ? U.clamp(Math.min(emoteT, 1) * 2, 0, 1) : 0, swing = Math.sin(phase) * stride * U.clamp(s.speed / 4, 0, 1) * (1 - fly) * (s.grounded ? 1 : 0.25);
      legs[0].rotation.x = swing * 0.85 + fly * 0.5 * stride; legs[1].rotation.x = -swing * 0.85 + fly * 0.35 * stride; if (pose === 'stomp') legs[Math.floor(t * 4) % 2].rotation.x = -Math.abs(Math.sin(t * 12.6)) * 0.5 * E;
      const cheer = Math.sin(Math.min(Math.max(0, s.collect), 1) * Math.PI), wave = Math.max(0, s.wave);
      arms.forEach((a, i) => {
        const d = i ? 1 : -1; a.rotation.x = -d * swing * 0.8 * (1 - cheer) - cheer * 2.6 + (s.grounded ? 0 : -0.3 * (1 - fly)); a.rotation.z = d * (0.5 + fly * 0.95 + (s.grounded ? 0 : 0.5 * (1 - fly)) + Math.sin(t * 7) * 0.12 * fly + cheer * 0.25);
        const main = i === (staff ? 0 : 1), aim = (x, z) => { a.rotation.x = U.lerp(a.rotation.x, x, E); a.rotation.z = U.lerp(a.rotation.z, d * z, E); };
        if (staff && i) { a.rotation.x = -0.6 + a.rotation.x * 0.25; a.rotation.z = 1.02 + fly * 0.3; }
        if (main && (wave > 0 || pose === 'wave')) { a.rotation.x = 0; a.rotation.z = d * (2.4 + Math.sin(t * 9) * 0.35); }
        fingers[i][0].visible = main && pose === 'peace'; fingers[i][1].visible = pose === 'guns' && (main || !staff); if (staff && i) { hold.quaternion.copy(a.quaternion).invert().multiply(lean.setFromEuler(tilt.set(0.1 + fly * 0.5, 0, -0.13))); return; }
        if (main && pose === 'peace') aim(-2.6, 0.56); if (main && pose === 'think') aim(-1.86, -0.24 + Math.sin(t * 2) * 0.02); if (main && pose === 'yawn') aim(-1.95, -0.34); if (pose === 'fists') aim(-1.75 + Math.sin(t * 14) * 0.12, 0.42); if (pose === 'guns') aim(-1.5 + Math.max(0, Math.sin(t * 5)) * -0.2, 0.34);
        if (pose === 'cheer') a.rotation.z = d * U.lerp(0.5, 2.5 + Math.sin(t * 11) * 0.2, E); if (pose === 'droop') { a.rotation.z = d * U.lerp(0.5, 0.2, E); a.rotation.x = -0.25 * E; } if (pose === 'stomp' || pose === 'jump') a.rotation.z = d * U.lerp(0.5, 1.55 + Math.sin(t * 16) * 0.12, E);
      });
      if (s.land > 0) { squash = Math.min(0.26, s.land); s.land = 0; } squash = U.damp(squash, 0, 9, dt);
      torso.scale.set(1 + squash * 0.7, 1 - squash + Math.sin(t * 2.1) * 0.012 * (1 - move), 1 + squash * 0.7);
      torso.position.set(pose === 'shake' ? Math.sin(t * 34) * 0.012 * E : 0, Math.abs(Math.sin(phase)) * 0.045 * move * (1 - fly), 0);
      rig.rotation.x = U.damp(rig.rotation.x, fly * U.clamp(0.95 - s.vy * 0.1, 0.35, 1.25) * U.clamp(s.speed / 7, 0.15, 1) + move * 0.13 * (1 - fly), 7, dt);
      rig.position.y = fly * 0.2 + cheer * 0.18 + (pose === 'cheer' || pose === 'jump' ? Math.abs(Math.sin(t * (pose === 'jump' ? 12 : 8))) * 0.1 * E : 0); rig.rotation.y = cheer * 0.5;
      head.rotation.x = -rig.rotation.x * 0.6 - cheer * 0.35 + (pose === 'droop' ? 0.26 * E : pose === 'nod' || pose === 'fists' ? Math.sin(t * 6) * 0.12 * E : pose === 'yawn' ? -0.16 * E : 0); head.rotation.z = Math.sin(t * 0.9) * 0.05 * (1 - move) + (pose === 'think' || pose === 'peace' ? -0.13 * E : 0);
      tips.forEach(([g, d]) => { g.rotation.x = -move * 0.45 + Math.sin(t * 3 + d) * 0.08; g.rotation.z = Math.sin(t * 2.3 + d) * 0.07; }); if (wick) { wick.rotation.x = -move * 0.5 + Math.sin(t * 3 + 1) * 0.07; wick.rotation.z = Math.sin(t * 2.3) * 0.08; }
      blink -= dt; if (blink < 0) blink = 1.8 + Math.random() * 3.5; const id = emote ? emote.id : cheer > 0.3 ? 'senyum' : L.face, key = id + (blink < 0.12) + L.skin + L.eye + L.lash; if (key !== shown) { shown = key; face.material.map = faceTex(id, L, blink < 0.12); face.material.needsUpdate = true; }
      mark.visible = !!(emote && emote.mark); if (mark.visible) { const m = markTex(emote.mark); if (mark.material.map !== m) { mark.material.map = m; mark.material.needsUpdate = true; } mark.scale.setScalar(0.34 + Math.sin(t * 9) * 0.03); }

      furl = U.damp(furl, L.wingMode === 'always' || !s.grounded || fly > 0.05 ? 1 : 0, 9, dt); spread = U.damp(spread, !s.grounded || fly > 0.05 ? 1 : 0, 7, dt);
      flaps.forEach(({ g, s: d, amp, rest }) => { g.visible = furl > 0.03; g.scale.set(d * furl, furl, furl); const beat = Math.sin(t * (s.vy > 0.5 ? 13 : 7)) * spread * amp * (s.vy > 0.5 ? 0.62 : 0.3) + Math.sin(t * 1.9) * 0.05; g.rotation.y = d * (rest * (1 - spread * 0.85) + beat + move * 0.18 * (1 - spread)); });
      if (s.collect > 0) s.collect -= dt; if (s.wave > 0) s.wave -= dt;
    };
    api.setLook(look); return api;
  };
})();
