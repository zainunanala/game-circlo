/* The rare characters: their prints, hats, shoes and tail, and a small portrait of each.
   Everything is drawn by code for CIRCLO. The choices themselves are listed in content/hadiah.js. */
(function () {
  'use strict';
  const C = window.CIRCLO, T = window.THREE, U = C.util, M = C.models, G = M.geo, P = C.paint, W = C.wardrobe, Gear = C.gear, TAU = Math.PI * 2, { INK, cv, shade, el, ln, qd, star } = P;

  // ---------- prints ----------
  const fish = (c, x, y, s, f, r) => { c.save(); c.translate(x, y); c.rotate(r || 0); c.scale(s, s); ln(c, [-22, 0, -50, -22, -42, 0, -50, 20], INK, 3, shade(f, -0.12)); ln(c, [-8, -18, 4, -34, 16, -16], INK, 3, shade(f, -0.12)); el(c, 0, 0, 30, 20, f, 0, INK, 3); for (let i = 0; i < 3; i++) qd(c, [-12 + i * 9, -10, -5 + i * 9, 0, -12 + i * 9, 10], shade(f, -0.3), 2.5); el(c, 19, -4, 4.5, 4.5, '#fff', 0, INK, 2); el(c, 20, -4, 1.8, 1.8, INK); c.restore(); };
  const apple = (c, x, y, s, half) => { c.save(); c.translate(x, y); c.scale(s, s); ln(c, [0, -14, 3, -25], '#6d4a2c', 4); el(c, 9, -21, 7, 3.5, '#4f9a3c', -0.5); [-1, 1].forEach((k) => el(c, k * 6, 0, 13, 16, '#8cc63f', 0, INK, 2)); el(c, 0, 1, 14, 14, half ? '#fbfbe8' : '#8cc63f'); if (half) { el(c, 0, 1, 14, 14, '#fbfbe8'); el(c, -3.5, 2, 2, 3.5, '#5a3a22', 0.2); el(c, 3.5, 2, 2, 3.5, '#5a3a22', -0.2); } else el(c, -7, -5, 3.5, 5, '#d8f0a4', 0.4); c.restore(); };
  P.motifs.kolam = (c) => {
    c.translate(0, 4); c.scale(1.42, 1.42);
    c.fillStyle = '#8fcbe6'; c.fillRect(20, -78, 42, 118); c.fillRect(24, 156, 34, 34); [[-58, -30, 24], [-66, 62, 20], [70, 150, 16]].forEach(([x, y, r]) => star(c, x, y, r, '#5aa9d6', null, 0, 7, 0.6)); fish(c, 24, -34, 1.12, '#f2a53c', -0.12);
    [[52, 62, 21, '#ee7a4a'], [34, 132, 17, '#f0a0a8']].forEach(([x, y, r, f]) => { star(c, x, y, r, f, INK, 3); el(c, x, y, r * 0.26, r * 0.26, '#fff6e0'); });
    // a shopping net full of fruit
    c.save(); c.translate(-26, 116); c.rotate(0.12); qd(c, [-24, -26, -16, -104, 2, -40], '#6b9f58', 6); qd(c, [22, -28, 26, -104, -2, -40], '#6b9f58', 6); el(c, 0, 14, 40, 48, '#fff3d8', 0, INK, 3); [[-14, -2, 13, '#ee7a4a'], [14, 2, 14, '#f2b43c'], [-10, 28, 14, '#8cc63f'], [16, 32, 12, '#e35d5d'], [2, 14, 11, '#f0a0a8']].forEach(([x, y, r, f]) => el(c, x, y, r, r, f)); c.beginPath(); c.ellipse(0, 14, 39, 47, 0, 0, TAU); c.clip(); for (let i = -4; i < 6; i++) { ln(c, [i * 18 - 40, -40, i * 18 + 40, 70], 'rgba(255,250,235,.95)', 3); ln(c, [i * 18 + 40, -40, i * 18 - 40, 70], 'rgba(255,250,235,.95)', 3); } c.restore();
  };
  P.motifs.apel = (c) => {
    c.translate(0, 26); c.scale(1.3, 1.3);
    [[-12, '#8fbf3c', 'gingham'], [100, '#c9e39a', 'stripe']].forEach(([y, f, kind]) => { const box = new Path2D(`M-70 ${y - 42}H70Q84 ${y - 42} 84 ${y - 28}V${y + 28}Q84 ${y + 42} 70 ${y + 42}H-70Q-84 ${y + 42} -84 ${y + 28}V${y - 28}Q-84 ${y - 42} -70 ${y - 42}z`); c.save(); c.fillStyle = f; c.fill(box); c.save(); c.clip(box); c.globalAlpha = 0.5; for (let i = 0; i < 16; i++) { c.fillStyle = kind === 'gingham' ? '#d4ea9a' : '#b9d98a'; if (kind === 'gingham') { c.fillRect(-84 + i * 22, y - 42, 11, 84); c.fillRect(-84, y - 42 + i * 22, 168, 11); } else ln(c, [-100 + i * 26, y + 50, -70 + i * 26, y - 50], '#8dbb52', 9); } c.restore(); c.strokeStyle = shade('#8fbf3c', -0.25); c.lineWidth = 4; c.stroke(box); for (let i = 0; i < 5; i++) apple(c, -62 + i * 31, y + 4, 0.92, i % 2 === 1); c.restore(); });
  };
  P.motifs.perut = (c) => { el(c, 0, 62, 64, 118, '#f6f9f2'); };
  P.weaves.bintik = (c, w, h, [, a], k) => { const r = U.rng(6); for (let y = 0, j = 0; y < h; y += 26 * k, j++) for (let x = 0; x < w; x += 30 * k) el(c, x + (j % 2) * 15 * k + r() * 4, y + 12 * k, 2.6 * k, 6 * k, a, (r() - 0.5) * 0.5); };
  P.weaves.tambal = (c, w, h, l, k) => { P.weaves.denim(c, w, h, l, k); c.globalAlpha = 1; [[w * 0.42, h * 0.12, '#d8b65c'], [w * 0.55, h * 0.34, '#a33a44'], [w * 0.4, h * 0.62, '#7f9a6a']].forEach(([x, y, f]) => { const s = 44 * k; c.fillStyle = f; c.fillRect(x, y, s, s); for (let i = 0; i < 3; i++) ln(c, [x + 8 * k + i * 13 * k, y, x + 8 * k + i * 13 * k, y + s], shade(f, 0.3), 3 * k); c.setLineDash([7, 5]); c.strokeStyle = '#f4ead6'; c.lineWidth = 3; c.strokeRect(x, y, s, s); c.setLineDash([]); }); };

  // ---------- hats ----------
  const Z = new T.Vector3(0, 0, 1);
  // a group that lies flat on the hair at (x, y), facing outward
  const onHair = (k, x, y, out, turn) => { const z = 0.414 * Math.sqrt(Math.max(0.02, 1 - (x / 0.458) ** 2 - (y / 0.407) ** 2)), n = new T.Vector3(x / 0.21, y / 0.166, z / 0.171).normalize(), g = new T.Group(); g.position.set(x, y, z).addScaledVector(n, out); g.quaternion.setFromUnitVectors(Z, n); g.rotateZ(turn || 0); k.H.add(g); return g; };
  const HATS = {
    ikan(k) { [[-0.3, 0.215, '#eda35c'], [-0.345, 0.095, '#a8686a']].forEach(([x, y, f]) => { const p = new M.Prop(), d = shade(f, -0.35); p.add(G.sphere, f, [0.02, 0, 0], null, [0.078, 0.05, 0.024]).add(G.cone, f, [-0.075, 0, 0], [0, 0, -1.57], [0.045, 0.06, 0.018]); [-0.02, 0.01].forEach((q) => p.add(new T.TorusGeometry(0.026, 0.005, 5, 10, 2.4), d, [q, 0, 0.022], [0, 0, 2.0])); [-1, 1].forEach((s) => p.add(G.low, INK, [0.058, s * 0.017, 0.02], null, 0.008)); p.add(new T.TorusGeometry(0.01, 0.0035, 5, 8, 3.1), INK, [0.076, 0, 0.018], [0, 0, -1.57]); k.prop(onHair(k, x, y, 0.075, 0.08), p); }); },
    apel(k, d) {
      const p = new M.Prop(), prof = [[0, -0.05], [0.3, -0.055], [0.47, 0.0], [0.515, 0.09], [0.47, 0.19], [0.34, 0.255], [0.19, 0.265], [0.08, 0.235], [0, 0.205]].map((q) => new T.Vector2(...q)), g = new T.Group(); g.position.set(0, 0.24, -0.03); g.rotation.set(-0.1, 0, 0.06); k.H.add(g);
      p.add(new T.LatheGeometry(new T.SplineCurve(prof).getPoints(26), 40), d.base, null, null, [0.96, 1, 0.9]); const shine = new M.Prop(); [[-0.27, 0.12, 0.05, 0.036], [-0.36, 0.08, 0.026, 0.024], [-0.2, 0.18, 0.026, 0.018]].forEach(([x, y, a, b]) => shine.add(G.sphere, '#dff0b4', [x, y, 0.9 * Math.sqrt((y > 0.15 ? 0.475 : 0.505) ** 2 - (x / 0.96) ** 2)], [-0.3, -0.6, 0], [a, b, 0.012])); k.prop(g, shine, null, null, true);
      p.add(new T.TubeGeometry(new T.CatmullRomCurve3([[0, 0.19, 0], [0.005, 0.32, 0], [0.04, 0.42, 0.01]].map((v) => new T.Vector3(...v))), 10, 0.04, 9), '#7a4d2c').add(G.sphere, '#8d5c36', [0.041, 0.42, 0.01], null, [0.042, 0.014, 0.04]).add(G.sphere, '#3f9440', [0.17, 0.4, 0.02], [0.3, 0, 0.45], [0.115, 0.018, 0.055]); k.prop(g, p);
      const q = new M.Prop(); [-1, 1].forEach((s) => q.add(G.sphere, '#8cc63f', [s * 0.018, 0, 0], null, [0.045, 0.052, 0.018])); q.add(G.sphere, '#fbfbe8', [0, 0, 0.011], null, [0.044, 0.038, 0.014]).add(G.box, '#6d4a2c', [0.004, 0.06, 0], [0, 0, -0.2], [0.009, 0.03, 0.009]); [-1, 1].forEach((s) => q.add(G.low, '#4a2f1c', [s * 0.013, 0.002, 0.024], null, [0.006, 0.009, 0.004])); [1, 2, 3].forEach((i) => q.add(G.low, i % 2 ? '#a9d85a' : '#8cc63f', [-0.045 - i * 0.021, -0.012 + (i % 2) * 0.007, 0], null, 0.017)); k.prop(onHair(k, -0.32, 0.13, 0.075), q);
    },
    dino(k, d) {
      const open = 1.0, tilt = new T.Matrix4().makeRotationX(Math.PI / 2 + 0.14), size = [0.575, 0.535, 0.545], at = [0, 0.045, -0.035], m = k.mat(d.base), g = new T.Group(); m.side = T.DoubleSide; g.position.set(...at); k.H.add(g);
      const rim = (f, o) => new T.Vector3(Math.sin(o) * Math.cos(f), Math.cos(o), Math.sin(o) * Math.sin(f)).applyMatrix4(tilt).multiply(new T.Vector3(...size));
      const hood = new T.SphereGeometry(1, 40, 24, 0, TAU, open, Math.PI - open).applyMatrix4(tilt).scale(...size); hood.computeVertexNormals(); k.put(g, hood, m);
      const p = new M.Prop(), edge = Array.from({ length: 41 }, (_, i) => rim((i / 40) * TAU, open)); p.add(new T.TubeGeometry(new T.CatmullRomCurve3(edge.slice(0, 40), true), 60, 0.022, 8, true), shade(d.base, 0.08));
      // the upper jaw: a row of teeth over the forehead
      for (let i = 0; i < 9; i++) { const f = Math.PI + 0.5 + (i / 8) * (Math.PI - 1.0), a = rim(f, open), big = i % 2 ? 0.075 : 0.1; p.add(G.cone, '#ffffff', [a.x * 0.96, a.y - big * 0.62, a.z + 0.012], [Math.PI, 0, 0], [0.042, big, 0.02]); }
      [-1, 1].forEach((s) => { const n = new T.Vector3(s * 0.56, 0.74, 0.3).normalize(), v = n.clone().multiply(new T.Vector3(...size)), e = new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(Z, n)), r = [e.x, e.y, e.z]; p.add(G.sphere, '#f4f7ee', v.toArray(), r, [0.1, 0.075, 0.022]).add(G.sphere, '#1f2338', v.clone().addScaledVector(n, 0.012).toArray(), r, [0.082, 0.058, 0.02]); });
      p.add(G.cone, '#f6d94a', [0, 0.58, 0.06], [0.12, 0, 0], [0.075, 0.17, 0.06]); [[0.5, -0.2], [0.34, -0.42], [0.1, -0.55]].forEach(([y, z]) => p.add(G.cone, '#f6d94a', [0, y, z], [-0.7 - (0.5 - y) * 2, 0, 0], [0.055, 0.12, 0.04]));
      [[-0.55, -0.14, 0.05], [-0.64, -0.19, 0.042], [-0.7, -0.26, 0.032]].forEach(([x, y, r]) => p.add(G.octa, k.L.hairColor, [x, y, 0.02], [0, 0, 0.5], [r * 1.25, r, r * 0.7])); k.prop(g, p);
    }
  };
  const hat = Gear.hat; Gear.hat = (k, d) => (d && HATS[d.type] ? HATS[d.type](k, d) : hat(k, d));

  // ---------- big soft shoes and the tail ----------
  const shoes = Gear.shoes; Gear.shoes = (k, d) => {
    if (!d || d.type !== 'gede') return shoes(k, d);
    k.legs.forEach((g) => { const p = new M.Prop(); p.add(G.cyl, d.sole, [0, -0.415, 0.045], null, [0.118, 0.03, 0.162]).add(G.sphere, d.base, [0, -0.372, 0.05], null, [0.12, 0.092, 0.166]).add(new T.CylinderGeometry(0.108, 0.115, 0.11, 18), d.base, [0, -0.315, 0]).add(new T.TorusGeometry(0.104, 0.017, 7, 20), shade(d.base, 0.16), [0, -0.262, 0], [Math.PI / 2, 0, 0]);
      if (d.claw) [-1, 0, 1].forEach((s) => p.add(G.cone, d.acc, [s * 0.062, -0.382, 0.215 - Math.abs(s) * 0.03], [1.9, 0, 0], [0.03, 0.085, 0.03])); else [-2, -1, 0, 1, 2].forEach((s) => { const x = s * 0.04, z = 0.05 + 0.166 * Math.sqrt(1 - (x / 0.12) ** 2) * 0.86; p.add(G.sphere, d.acc, [x, -0.352, z], [-0.5, s * 0.3, 0], [0.012, 0.05, 0.016]); }); k.prop(g, p); });
  };
  const bottom = Gear.bottom; Gear.bottom = (k, d) => { const r = bottom(k, d); if (d.tail) { const p = new M.Prop(); for (let i = 0; i < 9; i++) { const t = i / 8; p.add(G.sphere, d.tail, [0, 0.36 - t * 0.2 + t * t * 0.07, -0.2 - t * 0.34], null, 0.115 * (1 - t * 0.78)); } [0.2, 0.5, 0.78].forEach((t) => p.add(G.cone, '#f6d94a', [0, 0.36 - t * 0.2 + t * t * 0.07 + 0.115 * (1 - t * 0.78), -0.2 - t * 0.34], [-0.45, 0, 0], [0.03, 0.06, 0.024])); k.prop(k.B, p); } return r; };

  // ---------- small drawings for the wardrobe buttons ----------
  const D = Gear.draw, dHat = D.hat, dShoes = D.shoes;
  D.hat = (c, d) => { if (!HATS[d.type]) return dHat(c, d); if (d.type === 'ikan') { fish(c, 64, 40, 1, '#eda35c'); fish(c, 64, 84, 1, '#a8686a'); } if (d.type === 'apel') { ln(c, [60, 46, 64, 18], INK, 13); ln(c, [60, 46, 64, 18], '#7a4d2c', 7); el(c, 82, 24, 17, 8, '#3f9440', -0.4, INK, 3); [-1, 1].forEach((s) => el(c, 60 + s * 20, 72, 32, 28, d.base, 0, INK, 4)); el(c, 60, 72, 34, 26, d.base); el(c, 34, 62, 6, 9, '#dff0b4', 0.4); } if (d.type === 'dino') { ln(c, [52, 22, 60, 4, 68, 22], INK, 3.5, '#f6d94a'); el(c, 60, 64, 48, 46, d.base, 0, INK, 4); el(c, 60, 78, 33, 28, '#2b2833', 0, INK, 3); for (let i = 0; i < 6; i++) ln(c, [32 + i * 9.4, 58 - Math.sin(((i + 0.5) / 6) * 3.14) * 9, 41.4 + i * 9.4, 58 - Math.sin(((i + 0.5) / 6) * 3.14) * 9, 36.7 + i * 9.4, 72 - Math.sin(((i + 0.5) / 6) * 3.14) * 9], INK, 1.5, '#fff'); [-1, 1].forEach((s) => el(c, 60 + s * 25, 33, 9, 6, '#1f2338', s * 0.6, '#fff', 3)); } };
  D.shoes = (c, d) => { if (d.type !== 'gede') return dShoes(c, d); ln(c, [30, 100, 30, 34, 68, 34, 70, 58], INK, 4, d.base); el(c, 62, 78, 44, 26, d.base, 0, INK, 4); el(c, 49, 62, 17, 28, d.base); if (d.claw) [78, 91, 102].forEach((x, i) => ln(c, [x - 6, 90 - i * 5, x + 8, 100 - i * 7, x + 3, 84 - i * 5], INK, 2, '#fff')); else [70, 82, 94].forEach((x, i) => ln(c, [x, 66 + i * 4, x + 4, 88 - i * 2], d.acc, 5)); };

  // ---------- portraits, made once in a small renderer of their own ----------
  let shots = null;
  const PW = 220, PH = 270;
  function shoot() {
    shots = {}; const r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }), s = new T.Scene(), cam = new T.PerspectiveCamera(26, PW / PH, 0.1, 50), sun = new T.DirectionalLight('#fff2dc', 0.52); r.setSize(PW, PH); sun.position.set(3, 5, 6); s.add(new T.HemisphereLight('#ffffff', '#b9a8c8', 0.74), sun); cam.position.set(0, 1.15, 4.7); cam.lookAt(0, 0.9, 0);
    const base = { ...W.defaults, wings: 'none', staff: 'none' }, tr = M.traveler(base); s.add(tr.root);
    W.rares.forEach((x) => x.list.forEach((v, i) => { tr.setLook({ ...base, ...v.look }); tr.root.rotation.y = i ? -0.16 : 0.16; for (let q = 0; q < 20; q++) tr.update(0.04, 1.2); r.render(s, cam); const k = cv(PW, PH); k.getContext('2d').drawImage(r.domElement, 0, 0); shots[x.id + i] = k; }));
    r.dispose(); r.forceContextLoss();
  }
  // locked: only the outline shows
  C.rarePortrait = (id, i, locked) => { if (!shots) shoot(); const k = cv(PW, PH), c = k.getContext('2d'); c.drawImage(shots[id + i], 0, 0); if (locked) { c.globalCompositeOperation = 'source-in'; c.fillStyle = '#2b3370'; c.fillRect(0, 0, PW, PH); } return k; };
})();
