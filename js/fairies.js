/* Fruit and vegetable fairies (NPCs) and the two companions, Kelip and Pucuk. Data: content/fairies.js */
(function () {
  'use strict';
  const C = window.CIRCLO, T = window.THREE, U = C.util, M = C.models, G = M.geo, A = C.avatar, P = C.paint, TAU = Math.PI * 2, { INK, shade, mix, el, ln, qd, star } = P;
  const memo = new Map(), once = (k, f) => { if (!memo.has(k)) memo.set(k, f()); return memo.get(k); }; // geometry and textures are built once and reused in every world

  // ---------- petals: hang down from the origin, 1 long, 1 wide ----------
  const petal = (tip, base) => { const g = new T.SphereGeometry(1, 12, 10), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = (1 - p.getY(i)) / 2, w = U.lerp(base, 1, U.smooth(0, 0.45, t)) * U.lerp(1, tip, U.smooth(0.5, 1, t)); p.setXYZ(i, p.getX(i) * 0.5 * w, -t, p.getZ(i) * 0.05 + Math.sin(t * Math.PI) * 0.1 + Math.abs(p.getX(i)) * -0.06); } g.computeVertexNormals(); return g; };
  const LEAF = petal(0.35, 0.5), ROUND = petal(1.15, 0.4), H = 1.4; // H = height of the head
  const pipe = (pts, r) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((v) => new T.Vector3(...v))), 14, r, 7);
  const lathe = (pts, n) => new T.LatheGeometry(pts.map((q) => new T.Vector2(...q)), n || 26);
  const ring = (p, [n, y, r, len, w, tilt, col, kind, turn], z = 0) => { for (let i = 0; i < n; i++) { const a = (i / n) * TAU + (turn || 0), s = Math.sin(a), c = Math.cos(a), rot = [-tilt, a, 0, 'YXZ']; p.add(kind === 'kelopak' ? ROUND : LEAF, i % 2 ? col : shade(col, 0.09), [s * r, y, c * r + z], rot, [w, len, 1]); if (kind === 'daun' && w > 0.2) p.add(LEAF, shade(col, -0.2), [s * (r + 0.012), y - 0.01, c * (r + 0.012) + z], rot, [0.03, len * 0.92, 1.12]); if (kind === 'naga') { const l = len * 0.86, o = Math.sin(tilt) * l; p.add(LEAF, '#b5d65a', [s * (r + o), y - Math.cos(tilt) * l, c * (r + o) + z], [-tilt - 0.7, a, 0, 'YXZ'], [w * 0.5, len * 0.55, 1]); } } };
  const flower = (p, x, y, z, s, col, mid, rx, ry) => { const m = new T.Matrix4().makeRotationFromEuler(new T.Euler(rx || 0, ry || 0, 0)), v = new T.Vector3(); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; v.set(Math.cos(a) * s * 0.55, Math.sin(a) * s * 0.55, 0).applyMatrix4(m); p.add(G.low, col, [x + v.x, y + v.y, z + v.z], [rx || 0, ry || 0, a], [s * 0.52, s * 0.4, s * 0.16]); } v.set(0, 0, s * 0.12).applyMatrix4(m); p.add(G.low, mid, [x + v.x, y + v.y, z + v.z], null, s * 0.2); };
  // hood: a fruit sitting behind and above the head, so that only the face shows
  const window2 = (x, y, z) => z > 0 && (x / 0.45) ** 2 + ((y + 0.07) / 0.36) ** 2 < 1; // the opening for the face
  const hood = (p, pts, col, z) => { const fine = new T.CatmullRomCurve3(pts.map(([x, y]) => new T.Vector3(x, y, 0))).getPoints(34).map((v) => [Math.max(0, v.x), v.y]), g = lathe(fine, 60), a = g.attributes.position; for (let i = 0; i < a.count; i++) if (window2(a.getX(i), a.getY(i), a.getZ(i))) a.setZ(i, Math.min(a.getZ(i), 0.1)); g.computeVertexNormals(); p.add(g, col, [0, H, z == null ? -0.17 : z]); };
  const dots = (p, prof, n, col, s, from) => { const r = U.rng(9); for (let i = 0; i < n; i++) { const t = from + r() * (0.96 - from), k = t * (prof.length - 1), a0 = prof[Math.floor(k)], a1 = prof[Math.ceil(k)], f = k % 1, rr = U.lerp(a0[0], a1[0], f), y = U.lerp(a0[1], a1[1], f), a = i * 2.4; if (window2(Math.sin(a) * rr * 0.9, y - 0.03, Math.cos(a))) continue; p.add(G.low, col, [Math.sin(a) * rr, H + y, Math.cos(a) * rr - 0.17], [0, a, 0], [s, s * 1.5, s * 0.6]); } };
  const crown = (p, n, y, len, w, col, tilt, z) => ring(p, [n, H + y, 0.03, len, w, tilt || 2.35, col, 'daun', 0.3], z == null ? -0.08 : z);
  const HATS = {
    stroberi(p) { const f = [[0, -0.36], [0.4, -0.3], [0.55, -0.08], [0.55, 0.16], [0.43, 0.42], [0.24, 0.62], [0.08, 0.7], [0, 0.71]]; hood(p, f, '#d8263a'); dots(p, f, 60, '#ffd98a', 0.017, 0.16); },
    bintang(p) { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + Math.PI / 2, q = i % 2 ? 0.44 : 0.86; i ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q) : s.moveTo(Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); p.add(new T.ExtrudeGeometry(s, { depth: 0.1, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 }), '#f8cf38', [0, H + 0.04, -0.3]); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + Math.PI / 2; p.add(G.box, '#e0a92a', [Math.cos(a) * 0.62, H + 0.04 + Math.sin(a) * 0.62, -0.145], [0, 0, a], [0.36, 0.02, 0.02]); } },
    kelopak(p) { ring(p, [6, H + 0.46, 0.05, 0.62, 0.36, 0.95, '#e8a23c', 'daun', 0.52], -0.05); p.add(pipe([[0, H + 0.42, -0.05], [0.02, H + 0.56, -0.06], [0.1, H + 0.64, -0.06]], 0.028), '#7a7a34'); [-1, 1].forEach((k) => p.add(G.sphere, '#f7b23c', [k * 0.42, H + 0.02, 0.1], null, 0.085)); },
    bunga(p) { [[-0.26, 0.32, 0.18, 0.19], [0.05, 0.42, 0.12, 0.21], [0.31, 0.27, 0.16, 0.17], [-0.42, 0.02, 0.1, 0.13]].forEach(([x, y, z, s]) => flower(p, x, H + y, z, s, '#fffaf4', '#e8a83c', -0.5, x)); [-0.35, 0.18, 0.42].forEach((x) => p.add(LEAF, '#7f8f3e', [x, H + 0.34, 0], [-2.3, x * 2, 0, 'YXZ'], [0.16, 0.34, 1])); },
    irisan(p) { p.add(G.cyl, '#f28a22', [0, H + 0.13, -0.27], [Math.PI / 2, 0, 0], [0.62, 0.12, 0.62]).add(G.cyl, '#ffe6b8', [0, H + 0.13, -0.215], [Math.PI / 2, 0, 0], [0.56, 0.04, 0.56]); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; p.add(G.sphere, i % 2 ? '#ff9a2e' : '#ffab45', [Math.cos(a) * 0.36, H + 0.13 + Math.sin(a) * 0.36, -0.19], [0, 0, a], [0.17, 0.085, 0.03]); } },
    daunan(p) { [[0, 0.3, 0.7, 0.62, 2.7], [-1, 0.2, 0.66, 0.5, 2.3], [1, 0.2, 0.66, 0.5, 2.3], [-2, 0.05, 0.5, 0.42, 1.9], [2, 0.05, 0.5, 0.42, 1.9]].forEach(([k, y, l, w, t], i) => p.add(ROUND, i % 2 ? '#6fae60' : '#569150', [k * 0.1, H + y, -0.2], [0, 0, k * 0.62 + Math.PI], [w, l, 1.4])); void 0; flower(p, 0.3, H + 0.2, 0.26, 0.11, '#ffd34a', '#f0962e', -0.3, 0.7); p.add(pipe([[-0.36, H + 0.3, 0], [-0.5, H + 0.5, 0.05], [-0.4, H + 0.6, 0.06], [-0.34, H + 0.5, 0.06]], 0.018), '#7fbf6a'); },
    sakura(p) { for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU + Math.PI / 2; p.add(ROUND, i % 2 ? '#ffc2d2' : '#ffd3de', [Math.cos(a) * 0.12, H + 0.06 + Math.sin(a) * 0.12, -0.24], [0, 0, a + Math.PI / 2], [0.6, 0.6, 1.3]); } [-1, 1].forEach((k) => { p.add(G.sphere, '#9c1f3c', [k * 0.5, H - 0.2, 0.08], null, 0.12).add(G.sphere, '#b02a4a', [k * 0.62, H - 0.08, -0.02], null, 0.11).add(G.low, '#ffc9d4', [k * 0.47, H - 0.15, 0.18], null, 0.025).add(pipe([[k * 0.5, H - 0.1, 0.08], [k * 0.52, H + 0.06, 0.02], [k * 0.44, H + 0.16, -0.04]], 0.013), '#5f7f34'); }); },
    persik(p) { const f = [[0, -0.38], [0.36, -0.33], [0.57, -0.1], [0.58, 0.12], [0.46, 0.36], [0.22, 0.52], [0.05, 0.66], [0, 0.68]]; hood(p, f, '#ffd9b8', -0.19); p.add(new T.TorusGeometry(0.47, 0.07, 9, 34), '#f0705e', [0, H + 0.02, 0.02], null, [1, 0.94, 1]); [-1, 1].forEach((k) => p.add(LEAF, '#6c9440', [k * 0.04, H + 0.6, -0.18], [0, 0, k * 1.9 + Math.PI * 0], [0.18, 0.42, 1])); },
    naga(p) { const r = U.rng(3); for (let i = 0; i < 17; i++) { const a = -1.5 + (i / 16) * 3; p.add(LEAF, i % 3 ? '#f1f4d0' : '#c9df86', [Math.sin(a) * 0.3, H + 0.2 + Math.cos(a) * 0.12, -0.12 - (i % 3) * 0.05], [0.45 + (i % 3) * 0.2, 0, Math.PI - a * 0.75], [0.12, 0.5 + r() * 0.24, 1]); } },
    juniper(p) { ring(p, [15, H, 0.3, 0.42, 0.13, 1.75, '#2f4a50', 'daun'], -0.16); [-1, 1].forEach((k) => p.add(G.sphere, '#4a62b8', [k * 0.24, H + 0.44, 0.06], null, 0.165).add(new T.TorusGeometry(0.045, 0.016, 6, 12), '#2f3f86', [k * 0.25, H + 0.55, 0.18], [-0.7, 0, 0])); p.add(G.sphere, '#5a74cc', [0.02, H + 0.52, -0.06], null, 0.14); },
    limau(p) { p.add(new T.SphereGeometry(1, 28, 10, 0, TAU, 0, 1.45), '#8ed23c', [0, H + 0.06, -0.03], [-0.16, 0, 0], [0.52, 0.5, 0.5]).add(new T.TorusGeometry(0.5, 0.035, 8, 32), '#eaf7c0', [0, H + 0.11, -0.04], [Math.PI / 2 - 0.16, 0, 0]).add(G.low, '#7bbf34', [0, H + 0.56, -0.1], null, [0.06, 0.08, 0.06]); },
    lemon(p) { [-1, 1].forEach((k) => p.add(ROUND, '#ffe076', [k * 0.18, H + 0.24, -0.1], [0.1, 0, Math.PI - k * 0.42], [0.34, 0.5, 1.6])); p.add(new T.SphereGeometry(1, 26, 10, 0, TAU, 0, 1.2), '#ffd84a', [0, H + 0.03, -0.03], [-0.14, 0, 0], [0.5, 0.49, 0.48]).add(LEAF, '#6da23a', [0, H + 0.5, 0], [0, 0, 1.9], [0.14, 0.32, 1]); },
    kiwi(p) { flower(p, -0.34, H + 0.26, 0.2, 0.2, '#fffdf2', '#e6c040', -0.35, -0.7); p.add(G.sphere, '#8a6a3e', [0.32, H + 0.33, 0.06], [0, 0, -0.4], [0.15, 0.18, 0.15]).add(G.cyl, '#a9cf55', [0.36, H + 0.32, 0.19], [Math.PI / 2 - 0.2, 0, 0], [0.12, 0.03, 0.14]).add(G.low, '#fbfbe0', [0.365, H + 0.32, 0.205], null, [0.04, 0.05, 0.02]); },
    wortel(p) { crown(p, 11, 0.36, 0.6, 0.1, '#5fa54a', 2.55); crown(p, 7, 0.36, 0.42, 0.12, '#7cc05e', 2.1); },
    terong(p) { const f = [[0, -0.3], [0.36, -0.28], [0.52, -0.08], [0.53, 0.14], [0.42, 0.36], [0.24, 0.5], [0, 0.54]]; hood(p, f, '#6a3c94', -0.15); ring(p, [6, H + 0.54, 0.03, 0.32, 0.18, 1.0, '#6c9a4a', 'daun'], -0.15); p.add(pipe([[0, H + 0.52, -0.15], [0.02, H + 0.66, -0.16], [0.1, H + 0.74, -0.18]], 0.045), '#5d8a40'); },
    jagung(p) { const f = [[0, -0.32], [0.38, -0.28], [0.5, -0.06], [0.5, 0.18], [0.4, 0.46], [0.2, 0.68], [0, 0.74]]; hood(p, f, '#ffd24a', -0.15); for (let j = 0; j < 7; j++) for (let i = 0; i < 15; i++) { const t = j / 7, y = 0.16 + t * 0.5, r = U.lerp(0.5, 0.2, Math.pow(t, 1.4)), a = (i / 15) * TAU + (j % 2) * 0.2; if (window2(Math.sin(a) * r, y - 0.05, Math.cos(a))) continue; p.add(G.low, i % 4 ? '#ffdf6e' : '#fff0a8', [Math.sin(a) * r, H + y, Math.cos(a) * r - 0.15], null, 0.052 - t * 0.016); } [-1, 1].forEach((k) => p.add(LEAF, '#86b04e', [k * 0.46, H - 0.26, -0.2], [0, 0, Math.PI - k * 0.32], [0.3, 0.86, 1.4])); },
    labu(p) { for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; p.add(G.sphere, i % 2 ? '#ea8a34' : '#f39c48', [Math.sin(a) * 0.24, H + 0.33, Math.cos(a) * 0.22 - 0.07], [0, a, 0], [0.2, 0.2, 0.26]); } p.add(pipe([[0, H + 0.44, -0.07], [0.0, H + 0.6, -0.08], [0.1, H + 0.68, -0.08]], 0.045), '#5f7f3a').add(LEAF, '#6c9c44', [0.06, H + 0.52, -0.05], [0, 0, 1.75], [0.24, 0.36, 1]); },
    tomat(p) { p.add(G.sphere, '#e5493c', [0, H + 0.33, -0.05], null, [0.43, 0.22, 0.41]); ring(p, [6, H + 0.56, 0.02, 0.34, 0.12, 1.25, '#4f9240', 'daun'], -0.05); p.add(pipe([[0, H + 0.54, -0.05], [0.02, H + 0.66, -0.06], [0.07, H + 0.72, -0.06]], 0.028), '#4f7f36'); },
    blewah(p) { const f = [[0, -0.36], [0.4, -0.3], [0.56, -0.06], [0.56, 0.14], [0.45, 0.38], [0.24, 0.52], [0, 0.56]]; hood(p, f, '#cdbf86', -0.17); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU; p.add(pipe(f.slice(Math.cos(a) > 0.45 ? 4 : 1, 6).map(([r, y]) => [Math.sin(a) * (r + 0.005), H + y, Math.cos(a) * (r + 0.005) - 0.17]), 0.014), '#8fa35c'); } p.add(new T.TorusGeometry(0.46, 0.06, 8, 32), '#ffb978', [0, H + 0.0, 0.03], null, [1, 0.92, 1]).add(pipe([[0, H + 0.54, -0.17], [0.02, H + 0.68, -0.18], [-0.08, H + 0.74, -0.18]], 0.026), '#7f8f4a'); },
    bit(p) { p.add(G.sphere, '#9a2c5c', [0, H + 0.3, -0.05], null, [0.4, 0.22, 0.38]); crown(p, 8, 0.42, 0.56, 0.18, '#4c8344', 2.5); [0, 1, 2, 3].forEach((i) => p.add(pipe([[0, H + 0.42, -0.08], [Math.sin(i * 1.6) * 0.1, H + 0.62, -0.08 + Math.cos(i * 1.6) * 0.08], [Math.sin(i * 1.6) * 0.2, H + 0.84, -0.08 + Math.cos(i * 1.6) * 0.14]], 0.018), '#c23a72')); }
  };

  const facePatch = () => once('patch', () => new T.SphereGeometry(1, 30, 20, Math.PI / 2 - 1.1, 2.2, 0.95, 1.4).scale(0.42 * 1.01, 0.36 * 1.01, 0.38 * 1.015));
  const faceTex = (d, id, blink) => once(['f', d.fruit || d.name, id, blink].join(), () => { const k = P.cv(640, 350); A.drawFace(k.getContext('2d'), id, d.skin, blink, d.eye, 'lentik'); const t = new T.CanvasTexture(k); t.anisotropy = 4; return t; });
  const wingTex = (col) => once('w' + col, () => { const k = P.cv(256, 320), c = k.getContext('2d'); c.lineCap = 'round'; [[-0.62, 210, 40, 150], [0.55, 170, 34, 170]].forEach(([r, l, w, y]) => { c.save(); c.translate(10, y); c.rotate(r); el(c, l / 2 + 4, 0, l / 2, w, col + 'c8', 0, INK, 4); for (let i = 1; i < 5; i++) qd(c, [6, 0, l * 0.5, (i - 2.5) * w * 0.7, l * 0.93, (i - 2.5) * w * 0.42], shade(col, -0.35) + 'aa', 2.5); el(c, l * 0.62, -w * 0.35, l * 0.2, w * 0.2, 'rgba(255,255,255,.5)'); c.restore(); }); const t = new T.CanvasTexture(k); return t; });
  const wingGeo = () => once('wg', () => new T.PlaneGeometry(0.86, 1.075).translate(0.4, -0.02, 0));

  M.fairyKit = { H, pipe, lathe, flower }; // juga dipakai js/kawan.js
  const who = (id) => C.fairies[id] || C.kawan[id];
  const bodyGeo = (id) => once('g' + id, () => {
    const d = who(id); if (d.hias) return M.kawanGeo(d); const p = new M.Prop(), dark = '#3a2c3c';
    p.add(G.fine, d.skin, [0, H, 0], null, [0.42, 0.36, 0.38]); [-1, 1].forEach((k) => p.add(G.cone, d.skin, [k * 0.46, H + 0.0, 0.02], [0, 0, k * -1.15], [0.07, 0.26, 0.05]));
    A.hairProp(d.hair[0], d.hair[1], ['stroberi', 'kelopak', 'persik', 'limau', 'lemon', 'terong', 'jagung', 'labu', 'tomat', 'blewah', 'bit'].includes(d.hat)).parts.forEach(([g, c]) => { g.translate(0, H, 0); p.parts.push([g, c]); });
    HATS[d.hat](p);
    p.add(lathe([[0, 0.24], [0.26, 0.26], [0.24, 0.5], [0.17, 0.8], [0.1, 1.02], [0, 1.05]], 22), d.core); d.rings.forEach((r) => ring(p, r));
    [-1, 1].forEach((k) => { p.add(G.capsule, d.sleeve, [k * 0.24, 0.8, 0.06], [0.35, 0, k * 0.62], [0.055, 0.09, 0.055]).add(G.sphere, d.skin, [k * 0.335, 0.645, 0.12], null, 0.068); p.add(G.capsule, dark, [k * 0.09, 0.15, 0.01], null, [0.032, 0.1, 0.032]).add(G.sphere, dark, [k * 0.09, 0.04, 0.05], null, [0.06, 0.04, 0.09]); });
    return p.geometry();
  });
  const ink = (geo, parent) => { const b = new T.Mesh(geo, A.propMat); b.castShadow = true; parent.add(b, new T.Mesh(geo, A.hull)); return b; };

  // def.fairy = one id, or two ids for a pair that shares one name
  M.fairy = function (def) {
    const root = new T.Group(), ids = [].concat(def.fairy), pair = ids.length > 1, list = ids.map((id, i) => {
      const d = who(id), g = new T.Group(); g.position.x = pair ? (i ? 0.52 : -0.46) : 0; g.position.z = pair && i ? -0.2 : 0; g.scale.setScalar(pair ? (i ? 1 : 0.9) : 1.08); root.add(g); const fl = new T.Group(); g.add(fl); ink(bodyGeo(id), fl);
      const fm = new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: faceTex(d, d.face, false) }), f = new T.Mesh(facePatch(), fm); f.position.y = H; f.renderOrder = 1; fl.add(f);
      if (!d.wing) return { d, fl, fm, wings: [], walk: 1, off: Math.random() * 9, blink: Math.random() * 3 };
      const wm = new T.MeshLambertMaterial({ map: wingTex(d.wing), emissive: '#ffffff', emissiveMap: wingTex(d.wing), emissiveIntensity: 0.45, transparent: true, alphaTest: 0.2, side: T.DoubleSide }), wings = [-1, 1].map((s) => { const w = new T.Mesh(wingGeo(), wm); w.position.set(s * 0.06, 0.78, -0.2); w.scale.x = s; w.userData.s = s; fl.add(w); return w; });
      return { d, fl, fm, wings, off: Math.random() * 9, blink: Math.random() * 3 };
    });
    let mood = '', moodT = 0;
    return { root, top: 2.5, face: who(ids[0]), mood(id, s) { mood = id; moodT = s || 4; }, update(dt, t) {
      if (moodT > 0) moodT -= dt; list.forEach((o) => { o.fl.position.y = o.walk ? Math.abs(Math.sin(t * 1.5 + o.off)) * 0.025 : 0.1 + Math.sin(t * 1.6 + o.off) * 0.055; o.fl.rotation.z = Math.sin(t * 0.9 + o.off) * 0.035; o.fl.scale.y = 1 + Math.sin(t * 1.6 + o.off + 1) * 0.012;
        o.wings.forEach((w) => { w.rotation.y = w.userData.s * (0.35 + Math.sin(t * 5 + o.off) * 0.26); }); o.blink -= dt; if (o.blink < 0) o.blink = 2 + Math.random() * 3; const m = faceTex(o.d, moodT > 0 ? mood : o.d.face, o.blink < 0.12); if (o.fm.map !== m) o.fm.map = m; }); } };
  };
  M.npc = M.fairy;

  // ---------- companions ----------
  const inkGeo = () => once('kelip', () => { const p = new M.Prop(), b = '#17161f'; p.add(G.fine, b, [0, 0.62, 0], null, [0.33, 0.31, 0.3]).add(pipe([[0, 0.8, 0], [0.02, 0.98, -0.02], [0.14, 1.08, -0.04], [0.12, 1.22, -0.05], [-0.02, 1.27, -0.05]], 0.075), b).add(new T.ConeGeometry(0.2, 0.32, 18), b, [0, 0.92, 0]).add(G.sphere, b, [-0.03, 1.27, -0.05], null, 0.095).add(G.low, b, [-0.17, 1.36, -0.05], null, 0.045); p.add(lathe([[0, 0.1], [0.15, 0.12], [0.16, 0.26], [0.1, 0.42], [0, 0.46]], 18), b); [-1, 1].forEach((k) => p.add(G.capsule, b, [k * 0.08, 0.09, 0.01], null, [0.055, 0.055, 0.055]).add(G.sphere, b, [k * 0.19, 0.27, 0.06], [0, 0, k * 0.7], [0.05, 0.1, 0.05])); return p.geometry(); });
  const capeGeo = () => once('kcape', () => { const g = new T.LatheGeometry([[0.4, 0.13], [0.34, 0.24], [0.22, 0.37], [0.13, 0.43]].map((q) => new T.Vector2(...q)), 40, 0.42, TAU - 0.84), p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) { const v = 1 - uv.getY(i), k = 1 + Math.sin(uv.getX(i) * TAU * 5) * 0.09 * v; p.setXYZ(i, p.getX(i) * k, p.getY(i) + Math.sin(uv.getX(i) * TAU * 5 + 1) * 0.03 * v, p.getZ(i) * k); } g.computeVertexNormals(); return g; });
  const sproutGeo = () => once('pucuk', () => {
    const p = new M.Prop(), s = '#fdeccd', g1 = '#8fbf5a', g2 = '#5f9440'; p.add(G.fine, s, [0, 0.62, 0], null, [0.36, 0.32, 0.33]).add(new T.SphereGeometry(1, 30, 10, 0, TAU, 0, 1.0), g1, [0, 0.625, -0.005], [-0.12, 0, 0], [0.375, 0.335, 0.345]);
    for (let i = 0; i < 13; i++) { const a = (i / 13) * TAU; p.add(ROUND, i % 2 ? g1 : '#a5cf6c', [Math.sin(a) * 0.29, 0.83, Math.cos(a) * 0.265 - 0.02], [-0.32, a, 0, 'YXZ'], [0.17, 0.15 + (i % 3) * 0.035, 0.8]); }
    [-1, 1].forEach((k) => p.add(G.sphere, s, [k * 0.385, 0.52, 0.0], [0, 0, k * 0.45], [0.07, 0.13, 0.09]).add(G.sphere, '#f6c9a8', [k * 0.4, 0.5, 0.05], [0, 0, k * 0.45], [0.04, 0.08, 0.05]).add(G.sphere, g2, [k * 0.085, 0.07, 0.02], null, [0.075, 0.08, 0.085]).add(G.sphere, s, [k * 0.185, 0.26, 0.05], [0, 0, k * 0.6], [0.05, 0.095, 0.05]));
    p.add(lathe([[0, 0.08], [0.15, 0.09], [0.175, 0.17]], 18), g2).add(lathe([[0.172, 0.16], [0.165, 0.24], [0.11, 0.36], [0, 0.4]], 18), s); ring(p, [9, 0.24, 0.165, 0.12, 0.13, 0.15, g1, 'kelopak']);
    ring(p, [7, 0.93, 0.02, 0.44, 0.17, 1.95, g2, 'daun']); ring(p, [5, 0.94, 0.02, 0.34, 0.14, 2.45, '#86b84e', 'daun', 0.4]); return p.geometry();
  });
  const bellGeo = () => once('bell', () => { const p = new M.Prop(); p.add(pipe([[0, 0, 0], [0.01, 0.2, 0], [0.08, 0.36, 0.02], [0.22, 0.36, 0.05]], 0.02), '#6f8f3e'); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; p.add(ROUND, i % 2 ? '#ffb27a' : '#ffc795', [0.24 + Math.sin(a) * 0.02, 0.36, 0.05 + Math.cos(a) * 0.02], [-0.42, a, 0, 'YXZ'], [0.1, 0.17, 1]); } p.add(G.low, '#fff2b0', [0.24, 0.22, 0.05], null, 0.03); return p.geometry(); });
  const pucukFace = (blink) => once('pf' + blink, () => { const k = P.cv(400, 220), c = k.getContext('2d'); c.lineCap = 'round'; [-1, 1].forEach((s) => { const x = 200 + s * 72; if (blink) qd(c, [x - 15, 104, x, 114, x + 15, 104], '#3d5a2c', 8); else { el(c, x, 100, 15, 23, '#3d5a2c'); el(c, x - 4, 91, 5, 7, '#fff'); el(c, x + 3, 110, 6, 5, '#8fbf5a'); } el(c, x + s * 26, 134, 22, 13, 'rgba(255,140,120,.5)'); }); qd(c, [190, 138, 200, 148, 210, 138], '#3d5a2c', 6); return new T.CanvasTexture(k); });

  C.companions = { kelip: { name: 'Kelip', role: 'Si hitam berjubah', color: '#6a5fc4' }, pucuk: { name: 'Pucuk', role: 'Tunas penasaran', color: '#7fb04c' } };
  M.companion = function (id) {
    const root = new T.Group(), b = new T.Group(); root.add(b); let blink = 2, parts = {}, hop = 0;
    if (id === 'kelip') {
      ink(inkGeo(), b); const cm = new T.MeshLambertMaterial({ color: '#6257bd', emissive: '#6257bd', emissiveIntensity: 0.35, side: T.DoubleSide }); parts.cape = new T.Mesh(capeGeo(), cm); parts.cape.castShadow = true; b.add(parts.cape);
      const w = new T.MeshBasicMaterial({ color: '#ffffff', fog: false }); parts.eyes = [-1, 1].map((s) => { const e = new T.Mesh(G.sphere, w); e.position.set(s * 0.125, 0.61, 0.265); e.rotation.y = s * 0.42; e.scale.set(0.078, 0.095, 0.03); b.add(e); return e; });
      const st = new T.Mesh(G.sphere, new T.MeshLambertMaterial({ color: '#ffd47a' })); st.position.set(0, 0.36, 0.19); st.scale.set(0.045, 0.045, 0.02); b.add(st);
    } else {
      ink(sproutGeo(), b); parts.bell = new T.Group(); parts.bell.position.set(0, 0.92, 0); ink(bellGeo(), parts.bell); b.add(parts.bell);
      const f = (parts.face = new T.Mesh(once('pp', () => new T.SphereGeometry(1, 24, 16, Math.PI / 2 - 0.95, 1.9, 1.05, 1.05).scale(0.364, 0.324, 0.334)), new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: pucukFace(false) }))); f.position.y = 0.62; f.renderOrder = 1; b.add(f);
    }
    return { root, id, update(dt, t, speed) {
      const mv = U.clamp((speed || 0) / 5, 0, 1); blink -= dt; if (blink < 0) blink = 1.6 + Math.random() * 3; const shut = blink < 0.12;
      if (id === 'kelip') { b.position.y = 0.32 + Math.sin(t * 2.2) * 0.07; b.rotation.x = mv * 0.3; b.rotation.z = Math.sin(t * 1.3) * 0.05; parts.cape.rotation.y = Math.sin(t * 2.6) * 0.09; parts.cape.scale.set(1 + Math.sin(t * 3.4) * 0.05, 1 + mv * 0.1, 1 + mv * 0.3 + Math.sin(t * 3.4 + 1) * 0.05); parts.eyes.forEach((e) => (e.scale.y = shut ? 0.012 : 0.095)); }
      else { hop += dt * (3 + mv * 9); b.position.y = Math.abs(Math.sin(hop)) * (0.03 + mv * 0.16); b.rotation.z = Math.sin(hop) * 0.06 * (0.4 + mv); b.scale.y = 1 + Math.sin(hop * 2) * 0.025; parts.bell.rotation.z = Math.sin(t * 2.4) * 0.12; parts.bell.rotation.x = -mv * 0.35; parts.face.material.map = pucukFace(shut); }
    } };
  };
  // 2D portrait for cards and dialogue
  C.portrait = (id) => once('p' + id, () => {
    const k = P.cv(160, 160), c = k.getContext('2d'); c.lineCap = c.lineJoin = 'round';
    if (id === 'kelip') {
      ln(c, [18, 150, 38, 104, 122, 104, 142, 150, 118, 140, 98, 154, 80, 141, 60, 154, 42, 140], INK, 4, '#6257bd'); c.beginPath(); c.moveTo(40, 84); c.bezierCurveTo(40, 52, 70, 54, 72, 34); c.bezierCurveTo(72, 22, 92, 20, 86, 8); c.bezierCurveTo(112, 16, 104, 38, 98, 46); c.bezierCurveTo(118, 58, 122, 70, 122, 84); c.bezierCurveTo(122, 134, 40, 134, 40, 84); c.fillStyle = '#17161f'; c.fill(); el(c, 72, 9, 5, 5, '#17161f'); el(c, 64, 86, 12, 16, '#fff'); el(c, 99, 86, 12, 16, '#fff'); el(c, 80, 126, 6, 6, '#ffd47a');
    } else {
      [[-1.25, 46], [1.25, 46], [-0.7, 50], [0.7, 50], [0, 40]].forEach(([a, l]) => { c.save(); c.translate(80, 56); c.rotate(a); el(c, 0, -l / 2, 9, l / 2, a ? '#6fa548' : '#8fbf5a', 0, INK, 3); c.restore(); }); qd(c, [80, 50, 84, 8, 112, 14], '#6f8f3e', 5); el(c, 116, 24, 11, 12, '#ffb27a', 0.2, INK, 3); [-1, 1].forEach((s) => el(c, 80 + s * 50, 106, 11, 20, '#fdeccd', s * -0.4, INK, 4)); el(c, 80, 98, 48, 42, '#fdeccd', 0, INK, 4); c.save(); c.beginPath(); c.ellipse(80, 98, 46, 40, 0, 0, TAU); c.clip(); for (let i = 0; i < 7; i++) el(c, 32 + i * 16, 66, 13, 17 + (i % 2) * 6, i % 2 ? '#8fbf5a' : '#a5cf6c'); c.restore(); [-1, 1].forEach((s) => { el(c, 80 + s * 20, 101, 5.5, 8.5, '#3d5a2c'); el(c, 78 + s * 20, 98, 2, 3, '#fff'); el(c, 80 + s * 30, 114, 8, 5, 'rgba(255,140,120,.55)'); }); qd(c, [75, 114, 80, 119, 85, 114], '#3d5a2c', 3);
    }
    return k.toDataURL();
  });
  void mix;
})();
