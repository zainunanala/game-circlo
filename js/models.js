/* Original procedural models: shared shapes, accessories and the monument of each world. */
(function () {
  'use strict';
  const C = window.CIRCLO, T = window.THREE, U = C.util;
  const M = (C.models = {});
  const col = (c) => new T.Color(c);
  M.mix = (a, b, t) => col(a).lerp(col(b), t);

  // ---------- merged prop builder: many shapes, one draw call ----------
  M.Prop = class {
    constructor() { this.parts = []; }
    add(geo, color, p, r, s) {
      const o = new T.Object3D();
      if (p) o.position.set(...p); if (r) o.rotation.set(...r); if (s) typeof s === 'number' ? o.scale.setScalar(s) : o.scale.set(...s);
      o.updateMatrix();
      const g = geo.index ? geo.toNonIndexed() : geo.clone();
      g.applyMatrix4(o.matrix);
      this.parts.push([g, col(color)]);
      return this;
    }
    geometry() {
      let n = 0; this.parts.forEach(([g]) => (n += g.attributes.position.count));
      const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), cl = new Float32Array(n * 3);
      let k = 0;
      this.parts.forEach(([g, c]) => {
        pos.set(g.attributes.position.array, k * 3); nor.set(g.attributes.normal.array, k * 3);
        const m = g.attributes.position.count;
        for (let i = 0; i < m; i++) { cl[(k + i) * 3] = c.r; cl[(k + i) * 3 + 1] = c.g; cl[(k + i) * 3 + 2] = c.b; }
        k += m; g.dispose();
      });
      const out = new T.BufferGeometry();
      out.setAttribute('position', new T.BufferAttribute(pos, 3));
      out.setAttribute('normal', new T.BufferAttribute(nor, 3));
      out.setAttribute('color', new T.BufferAttribute(cl, 3));
      return out;
    }
    mesh(mat) {
      const m = new T.Mesh(this.geometry(), mat || new T.MeshLambertMaterial({ vertexColors: true }));
      m.castShadow = true; m.receiveShadow = true; return m;
    }
  };

  // shared primitive shapes
  const G = (M.geo = {
    sphere: new T.SphereGeometry(1, 16, 12), low: new T.SphereGeometry(1, 9, 7), box: new T.BoxGeometry(1, 1, 1),
    cyl: new T.CylinderGeometry(1, 1, 1, 14), taper: new T.CylinderGeometry(0.7, 1, 1, 12), cone: new T.ConeGeometry(1, 1, 12),
    fine: new T.SphereGeometry(1, 40, 28), octa: new T.OctahedronGeometry(1), capsule: new T.CapsuleGeometry(1, 1.4, 4, 10)
  });

  // ---------- soft shadow ----------
  const radial = (stops) => {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    stops.forEach(([o, a]) => g.addColorStop(o, 'rgba(255,255,255,' + a + ')'));
    x.fillStyle = g; x.fillRect(0, 0, 128, 128); return new T.CanvasTexture(c);
  };
  M.shadowTex = radial([[0, 0.55], [0.5, 0.28], [1, 0]]);
  // the player avatar lives in js/avatar.js

  // ---------- accessories ----------
  M.accessory = (id, parent, look) => {
    const lit = (c) => new T.MeshBasicMaterial({ color: c, fog: false }), soft = (c) => new T.MeshLambertMaterial({ color: c, emissive: c, emissiveIntensity: 0.3 });
    const put = (g, m, p, r, s) => { const o = new T.Mesh(g, m); if (p) o.position.set(...p); if (r) o.rotation.set(...r); if (s) typeof s === 'number' ? o.scale.setScalar(s) : o.scale.set(...s); parent.add(o); return o; };
    if (id === 'daun') [-1, 1].forEach((s) => put(G.sphere, soft('#a9d889'), [s * 0.13, 0.36, 0.06], [0, 0, s * -0.6], [0.13, 0.03, 0.065]));
    if (id === 'cermin') { put(new T.TorusGeometry(0.42, 0.018, 8, 40), lit('#fff0c8'), [0, 0.12, -0.22], [0.15, 0, 0]); }
    if (id === 'mahkota') for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2, h = i % 2 ? 0.07 : 0.11; put(G.octa, lit(i % 2 ? '#ffd27c' : '#fff3d0'), [Math.sin(a) * 0.27, 0.27, Math.cos(a) * 0.27], null, [0.035, h, 0.035]); }
    if (id === 'bintang') for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; put(G.octa, lit('#dfe7ff'), [Math.sin(a) * 0.46, 0.2 + Math.sin(i * 2) * 0.06, Math.cos(a) * 0.46], [0, 0, a], 0.045); }
    if (id === 'syal') { put(new T.TorusGeometry(0.15, 0.065, 8, 20), soft('#8fd0e8'), [0, 0.84, 0], [Math.PI / 2, 0, 0], [1.1, 1.1, 1]); put(G.box, soft('#b9e6f2'), [0.12, 0.66, 0.19], [0.2, 0, 0.15], [0.11, 0.32, 0.03]); }
    if (id === 'kalung') for (let i = 0; i < 9; i++) { const a = (i / 8 - 0.5) * 2.6; put(G.sphere, i === 4 ? lit('#d8ffb0') : soft('#d9b98a'), [Math.sin(a) * 0.2, 0.75 - Math.cos(a) * 0.05, Math.cos(a) * 0.2], null, i === 4 ? 0.055 : 0.03); }
    if (id === 'liontin') { put(new T.TorusGeometry(0.1, 0.018, 8, 24), lit('#ffe0a0'), [0, 0.6, 0.255], [-0.2, 0, 0]); put(new T.TorusGeometry(0.16, 0.012, 6, 24), soft('#ffe0a0'), [0, 0.8, 0], [Math.PI / 2, 0, 0]); }
    void look;
  };

  // ---------- monuments: one per world ----------
  M.landmark = function (kind, def) {
    const g = new T.Group(), p = new M.Prop(), stone = M.mix('#efe6d6', def.rock, 0.22), stone2 = M.mix('#d9cdbf', def.rock, 0.4), acc = def.accent;
    const mat = new T.MeshBasicMaterial({ color: acc, fog: false }), film = new T.MeshBasicMaterial({ color: '#d9eef8', transparent: true, opacity: 0.8, side: T.DoubleSide });
    const lit = (geo, pos, s, r, m) => { const o = new T.Mesh(geo, m || mat); o.position.set(...pos); if (s) typeof s === 'number' ? o.scale.setScalar(s) : o.scale.set(...s); if (r) o.rotation.set(...r); g.add(o); return o; };
    p.add(new T.CylinderGeometry(5.6, 6.2, 0.5, 40), stone2, [0, 0.05, 0]).add(new T.CylinderGeometry(4.3, 4.7, 0.45, 40), stone, [0, 0.45, 0]);
    lit(new T.TorusGeometry(5, 0.045, 6, 64), [0, 0.33, 0], null, [Math.PI / 2, 0, 0]);
    const spins = [], colliders = []; let height = 6;
    if (kind === 'mirror') {
      height = 6;
      p.add(new T.TorusGeometry(3.7, 0.34, 10, 56), stone, [0, 5.1, 0]).add(new T.TorusGeometry(4.2, 0.12, 8, 56), stone2, [0, 5.1, 0]);
      [-1, 1].forEach((s) => { p.add(G.taper, stone, [s * 4.1, 2.6, 0], [0, 0, s * 0.06], [0.42, 4.2, 0.42]).add(G.box, stone2, [s * 4.1, 0.9, 0], null, [1.2, 0.6, 1.2]).add(G.low, '#f28fae', [s * 4.3, 5.2, 0.1], null, 0.5); colliders.push([s * 4.1, 0, 0.7]); });
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; p.add(G.low, ['#8fc46a', '#f7a9c0', '#6fa548', '#ffd27c'][i % 4], [Math.cos(a) * 4.1, 5.1 + Math.sin(a) * 4.1, 0.16], null, [0.5, 0.5, 0.34]); }
      lit(new T.CircleGeometry(3.45, 48), [0, 5.1, 0], null, null, film); lit(new T.TorusGeometry(3.4, 0.05, 6, 64), [0, 5.1, 0]);
    } else if (kind === 'heart') {
      const h = new T.Shape(); h.moveTo(0, -1.6); h.bezierCurveTo(-2.6, 0.1, -1.9, 2.1, -0.75, 1.75); h.bezierCurveTo(-0.3, 1.6, 0, 1.2, 0, 0.9); h.bezierCurveTo(0, 1.2, 0.3, 1.6, 0.75, 1.75); h.bezierCurveTo(1.9, 2.1, 2.6, 0.1, 0, -1.6);
      for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2 + r * 0.35; p.add(G.sphere, r ? '#ffe3ea' : '#f5b3c6', [Math.sin(a) * (2.6 - r), 1.6 + r * 0.7, Math.cos(a) * (2.6 - r)], [0, a, 0], [0.8, 0.16, 1.5]); }
      p.add(G.taper, '#9cbf8e', [0, 1.2, 0], null, [0.6, 1.8, 0.6]);
      spins.push([lit(new T.ExtrudeGeometry(h, { depth: 0.4, bevelSize: 0.2, bevelThickness: 0.2, bevelSegments: 3 }), [0, 5, 0], 0.95), 0, 0.4, 0]); colliders.push([0, 0, 2.6]);
    } else if (kind === 'bond') {
      p.add(new T.TorusGeometry(3.2, 0.32, 10, 48), stone, [-1.4, 4.2, 0], [0, 0.5, 0]).add(new T.TorusGeometry(3.2, 0.32, 10, 48), stone2, [1.4, 4.2, 0], [0, -0.7, 0]);
      spins.push([lit(new T.TorusGeometry(1, 0.06, 8, 40), [0, 4.2, 0]), 0.5, 0.7, 0]); lit(G.sphere, [0, 4.2, 0], 0.45); colliders.push([-1.4, 0, 0.8], [1.4, 0, 0.8]);
    } else if (kind === 'torch') {
      height = 9; p.add(G.taper, stone, [0, 4, 0], null, [1.7, 7, 1.7]).add(new T.CylinderGeometry(2.1, 1.1, 1, 18), stone2, [0, 7.7, 0]);
      for (let i = 0; i < 5; i++) p.add(new T.TorusGeometry(1.75 - i * 0.1, 0.1, 6, 28), stone2, [0, 1.5 + i * 1.3, 0], [Math.PI / 2, 0, 0]);
      lit(G.sphere, [0, 8.7, 0], [1, 1.2, 1]); spins.push([lit(G.cone, [0, 10, 0], [0.75, 2, 0.75]), 0, 1, 0]); colliders.push([0, 0, 1.9]);
    } else if (kind === 'orbit') {
      p.add(G.taper, stone2, [0, 1.6, 0], null, [0.7, 2.2, 0.7]); p.add(G.sphere, '#7f86d6', [0, 5.2, 0], null, 1.7); colliders.push([0, 0, 1]);
      [[3, 1.2, 0.3], [3.8, 1.9, -0.22], [4.6, 1.5, 0.16]].forEach(([r, x, s]) => { const o = lit(new T.TorusGeometry(r, 0.04, 6, 72), [0, 5.2, 0], null, [x, 0.3, 0]); const m = new T.Mesh(G.octa, mat); m.position.x = r; m.scale.setScalar(0.3); o.add(m); spins.push([o, 0, 0, s]); });
    } else if (kind === 'paths') {
      for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4, x = Math.sin(a) * 3.2, z = Math.cos(a) * 3.2; p.add(G.box, i % 2 ? stone : stone2, [x, 3.4, z], [0, a, 0.1], [1.5, 6 - i * 0.6, 0.5]); lit(G.box, [x * 1.09, 3.2, z * 1.09], [0.1, 4 - i * 0.6, 0.06], [0, a, 0.1]); colliders.push([x, z, 0.9]); }
      spins.push([lit(G.octa, [0, 5, 0], [0.7, 1.3, 0.7]), 0, 0.5, 0]);
    } else if (kind === 'tower') {
      height = 11;
      for (let f = 0; f < 3; f++) { const r = 2.9 - f * 0.65, y = 0.7 + f * 3; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; p.add(G.cyl, stone, [Math.sin(a) * r, y + 1.3, Math.cos(a) * r], null, [0.17, 2.6, 0.17]); } p.add(new T.CylinderGeometry(r + 0.4, r + 0.5, 0.35, 28), stone2, [0, y + 2.75, 0]); }
      p.add(G.cone, '#8fa0d6', [0, 10.8, 0], null, [2, 2.4, 2]); lit(G.sphere, [0, 5.2, 0], 0.7); lit(G.sphere, [0, 2.1, 0], 0.9); lit(G.octa, [0, 12.6, 0], [0.3, 0.7, 0.3]); colliders.push([0, 0, 3]);
    } else if (kind === 'greattree') {
      height = 13; p.add(G.taper, '#b59b86', [0, 4, 0], null, [1.8, 8, 1.8]);
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; p.add(G.taper, '#a58b78', [Math.sin(a) * 1.7, 0.9, Math.cos(a) * 1.7], [Math.cos(a) * -0.9, 0, Math.sin(a) * 0.9], [0.45, 2.6, 0.45]).add(G.taper, '#b59b86', [Math.sin(a) * 1.8, 8.2, Math.cos(a) * 1.8], [Math.cos(a) * 0.8, 0, -Math.sin(a) * 0.8], [0.4, 3.6, 0.4]); }
      for (let i = 0; i < 16; i++) { const a = i * 2.4, r = Math.sqrt(i / 16) * 5.4; p.add(G.sphere, def.foliage[i % 3], [Math.sin(a) * r, 11.4 - r * 0.3 + (i % 3) * 0.7, Math.cos(a) * r], null, [2.3, 1.6, 2.3]); }
      for (let i = 0; i < 18; i++) { const a = i * 2.1, r = 1.5 + (i % 5); lit(G.sphere, [Math.sin(a) * r, 8.4 - (i % 4) * 0.5, Math.cos(a) * r], 0.14); } colliders.push([0, 0, 2]);
    }
    g.add(p.mesh());
    return { root: g, colliders, height, update(dt) { spins.forEach(([o, x, y, z]) => { o.rotation.x += x * dt; o.rotation.y += y * dt; o.rotation.z += z * dt; }); } };
  };

})();
