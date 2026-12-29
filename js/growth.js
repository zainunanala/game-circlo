/* The world grows with the player: every finished lesson brings flowers, butterflies and something that belongs
   to that world around the fairy who taught it, and a trail toward the monument. A finished world gets a ring around the monument. */
(function () {
  'use strict';
  const C = window.CIRCLO, T = window.THREE, U = C.util, M = C.models, G = M.geo, TAU = Math.PI * 2, W = C.World.prototype, uT = C.World.uTime;

  // What appears in each world. make(solid, glow): shapes for one piece, standing on the ground ; r: how wide it is to walk around
  const THINGS = {
    1: { kata: 'Kincir dan bunga', r: 0.15, make(p) { p.add(G.taper, '#9a7452', [0, 0.6, 0], null, [0.04, 1.2, 0.04]); ['#f28fae', '#ffd27c', '#8fd0e8', '#b9d65a'].forEach((c, i) => { const a = (i / 4) * TAU + 0.4; p.add(G.octa, c, [Math.cos(a) * 0.2, 1.2 + Math.sin(a) * 0.2, 0.07], [0, 0, a], [0.21, 0.1, 0.03]); }); p.add(G.low, '#fff6e0', [0, 1.2, 0.1], null, 0.055); } },
    2: { kata: 'Bunga-bunga besar', r: 0.15, make(p) { p.add(G.taper, '#7fae6a', [0, 0.45, 0], [0, 0, 0.06], [0.045, 0.95, 0.045]).add(G.sphere, '#8fc07a', [0.2, 0.32, 0], [0, 0, 0.7], [0.24, 0.035, 0.09]).add(G.sphere, '#8fc07a', [-0.2, 0.22, 0.04], [0, 0.4, -0.7], [0.22, 0.035, 0.08]); for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; p.add(G.sphere, i % 2 ? '#ffc0d2' : '#f79ab8', [Math.sin(a) * 0.2, 1.0, Math.cos(a) * 0.2], [0.75, a, 0, 'YXZ'], [0.13, 0.05, 0.21]); } p.add(G.low, '#ffe08a', [0, 1.02, 0], null, [0.12, 0.09, 0.12]); } },
    3: { kata: 'Tiang pita dan bunga', r: 0.15, make(p) { p.add(G.taper, '#a5815f', [0, 0.75, 0], null, [0.045, 1.5, 0.045]).add(G.low, '#ffd27c', [0, 1.55, 0], null, 0.085); ['#8fd3ff', '#ffd98a', '#f7a8c4', '#b9e08a', '#fff4dc', '#8fd3ff'].forEach((c, i) => { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2); p.add(G.cone, c, [s * (0.13 + k * 0.2), 1.3 - k * 0.09, 0], [Math.PI, 0, 0], [0.085, 0.24, 0.02]); }); p.add(G.cyl, '#fff4dc', [0.3, 1.36, 0], [0, 0, 1.17], [0.008, 0.62, 0.008]).add(G.cyl, '#fff4dc', [-0.3, 1.36, 0], [0, 0, -1.17], [0.008, 0.62, 0.008]); } },
    4: { kata: 'Obor-obor', r: 0.2, make(p, g) { p.add(G.taper, '#7a5138', [0, 0.5, 0], null, [0.075, 1.0, 0.075]).add(new T.CylinderGeometry(0.2, 0.1, 0.2, 10), '#8d7a78', [0, 1.05, 0]).add(G.low, '#9b8784', [0, 0.05, 0], null, [0.24, 0.12, 0.24]).add(G.low, '#87736f', [0.2, 0.04, 0.12], null, 0.1); g.add(G.sphere, '#ff8a3a', [0, 1.24, 0], null, [0.15, 0.17, 0.15]).add(G.cone, '#ff9d42', [0, 1.45, 0], null, [0.13, 0.34, 0.13]).add(G.sphere, '#ffe08a', [0, 1.2, 0.08], null, [0.09, 0.13, 0.09]); } },
    5: { kata: 'Kristal dan bunga cahaya', r: 0.25, make(p, g) { p.add(G.low, '#4b5796', [0, 0.04, 0], null, [0.34, 0.14, 0.34]); [[0, 0.5, 0, 0, 0.15, 0.55, '#9cc3ff'], [0.2, 0.32, 0.06, -0.4, 0.1, 0.36, '#c9b6ff'], [-0.19, 0.34, 0.04, 0.38, 0.11, 0.38, '#8ff0ff'], [0.03, 0.26, -0.18, 0.1, 0.09, 0.28, '#e7d6ff']].forEach(([x, y, z, r, w, h, c]) => g.add(G.octa, c, [x, y, z], [r * 0.4, 0, r], [w, h, w])); [[0.3, 1.15, '#ffd98a'], [-0.26, 1.3, '#8ff0ff'], [0.02, 1.48, '#ffb3d6']].forEach(([x, y, c], i) => g.add(G.box, c, [x, y, 0.05 * i], [0.5, i, 0.5], 0.075)); } },
    6: { kata: 'Penunjuk arah dan jamur', r: 0.2, make(p) { p.add(G.taper, '#8a6a4a', [0, 0.65, 0], null, [0.06, 1.3, 0.06]); [[1.05, 1, '#b9d65a'], [0.76, -1, '#f6c945']].forEach(([y, s, c]) => { p.add(G.box, c, [s * 0.16, y, 0.05], [0, 0, s * 0.05], [0.52, 0.17, 0.045]).add(new T.CylinderGeometry(0.12, 0.12, 0.045, 3).rotateX(Math.PI / 2), c, [s * 0.46, y + 0.015, 0.05], [0, 0, s > 0 ? -Math.PI / 2 : Math.PI / 2]); }); [[0.3, 0.2, '#e8525a', 1], [-0.26, 0.24, '#f7a13a', 0.8], [0.12, -0.28, '#e8525a', 0.7]].forEach(([x, z, c, k]) => p.add(G.taper, '#fff2dc', [x, 0.1 * k, z], null, [0.05 * k, 0.2 * k, 0.05 * k]).add(G.low, c, [x, 0.2 * k, z], null, [0.13 * k, 0.085 * k, 0.13 * k]).add(G.low, '#fff6e6', [x + 0.05 * k, 0.27 * k, z + 0.04 * k], null, 0.022 * k)); } },
    7: { kata: 'Tumpukan buku dan bunga', r: 0.35, make(p, g) { [['#5a6fb8', 0.56, 0.2], ['#c9574e', 0.5, -0.35], ['#e0a93c', 0.53, 0.5], ['#6a9c64', 0.44, -0.1]].forEach(([c, w, r], i) => { const y = 0.09 + i * 0.145; p.add(G.box, '#fff8e6', [0, y, 0], [0, r, 0], [w - 0.03, 0.1, 0.36]).add(G.box, c, [0, y + 0.058, 0], [0, r, 0], [w, 0.024, 0.4]).add(G.box, c, [0, y - 0.058, 0], [0, r, 0], [w, 0.024, 0.4]).add(G.box, c, [-Math.cos(r) * w * 0.49, y, Math.sin(r) * w * 0.49], [0, r, 0], [0.024, 0.13, 0.4]); }); [-1, 1].forEach((s) => p.add(G.box, '#fffdf2', [s * 0.15, 0.7, 0], [0, 0, s * 0.28], [0.3, 0.025, 0.38])); g.add(G.octa, '#ffe6a0', [0, 1.05, 0], null, [0.07, 0.11, 0.07]); } },
    8: { kata: 'Pohon-pohon muda', r: 0.2, make(p) { p.add(G.taper, '#a5815f', [0, 0.4, 0], [0, 0, 0.05], [0.07, 0.85, 0.07]); [[0, 1.05, 0, 0.4], [0.27, 0.86, 0.08, 0.27], [-0.26, 0.9, -0.05, 0.28], [0.02, 0.9, 0.26, 0.26]].forEach(([x, y, z, s], i) => p.add(G.low, ['#8fd0a0', '#79bf8c', '#a5e0b0', '#86c998'][i], [x, y, z], [0, i, 0], [s, s * 0.85, s])); [[0.2, 1.12, 0.3], [-0.24, 1.0, 0.24], [0.34, 0.86, 0.26], [0.0, 1.3, 0.24], [-0.4, 0.85, 0.1]].forEach(([x, y, z], i) => p.add(G.low, i % 2 ? '#ffb84a' : '#f2604f', [x, y, z], null, 0.07)); } }
  };

  // Scales each instance up from its own foot. Nearer pieces (small dl) come first. k is shared by the pieces of one lesson.
  function grow(mat, k) {
    const old = mat.onBeforeCompile, key = mat.customProgramCacheKey();
    mat.onBeforeCompile = (s, r) => { old.call(mat, s, r); s.uniforms.uK = k; s.vertexShader = 'attribute float dl;uniform float uK;\n' + s.vertexShader.replace('#include <project_vertex>', 'float gk=clamp(uK*1.7-dl*.7,0.,1.);transformed*=gk*gk*(3.-2.*gk)*(1.+.22*sin(gk*3.1416));\n#include <project_vertex>'); };
    mat.customProgramCacheKey = () => (key.length < 30 ? key : '') + 'grow'; return mat;
  }

  let flowerGeo, wingGeo;
  const flower = () => flowerGeo || (flowerGeo = (() => { const f = new M.Prop().add(G.cyl, '#8fb37c', [0, 0.2, 0], null, [0.012, 0.4, 0.012]); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; f.add(G.low, '#ffffff', [Math.sin(a) * 0.085, 0.42, Math.cos(a) * 0.085], [0.5, a, 0], [0.055, 0.02, 0.09]); } return f.add(G.low, '#fff2b8', [0, 0.43, 0], null, 0.04).geometry(); })());
  const wings = () => wingGeo || (wingGeo = (() => { const g = new T.BufferGeometry(), p = []; [-1, 1].forEach((s) => p.push(0, 0, -0.07, s * 0.17, 0, -0.15, s * 0.15, 0, 0.0, 0, 0, -0.07, s * 0.15, 0, 0.0, 0, 0, 0.05, 0, 0, 0.0, s * 0.12, 0, 0.02, s * 0.08, 0, 0.14)); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); return g; })());
  const copy = (g) => { const c = new T.InstancedBufferGeometry(); Object.keys(g.attributes).forEach((k) => c.setAttribute(k, g.attributes[k].clone())); return c; };

  W.makeGrowth = function () {
    const kind = (this.thing = THINGS[this.def.id]), o = new T.Object3D(), c = new T.Color(), many = this.q.grass > 9000 ? 150 : this.q.grass > 5000 ? 95 : 55, rnd = U.rng(this.def.seed * 331 + 5); this.plots = {};
    const path = (z) => { const t = (41 - z) / 33.6; return U.lerp(2, 0, t) + Math.sin(t * 7) * 3; };
    const free = (x, z, pad) => { const r = Math.hypot(x, z); return r > 6.7 && !this.paved(x, z) && r < this.edge(Math.atan2(z, x)) * 0.93 && Math.abs(x - this.riverX(z)) > 5 + pad && this.height(x, z) > 0.3 && !(z > 7 && z < 42 && Math.abs(x - path(z)) < 0.6 + pad) && this.colliders.every((k) => Math.hypot(k.x - x, k.z - z) > k.r + pad); };
    const p = new M.Prop(), g = new M.Prop(); if (kind) kind.make(p, g); const solid = p.geometry(), glow = g.parts.length ? g.geometry() : null;
    const put = (plot, geo, mat, spots, tint) => {
      if (!spots.length) return; const cg = copy(geo), m = new T.InstancedMesh(cg, grow(mat, plot.k), spots.length); cg.setAttribute('dl', new T.InstancedBufferAttribute(new Float32Array(spots.map((s) => s.d)), 1));
      spots.forEach((s, i) => { o.position.set(s.x, this.height(s.x, s.z) - 0.03, s.z); o.rotation.set(0, s.a, 0); o.scale.setScalar(s.s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); if (tint) m.setColorAt(i, c.set(tint[i % tint.length])); });
      m.frustumCulled = false; m.visible = false; this.group.add(m); plot.parts.push(m); return m;
    };
    const plant = (id, big, small, tints, flies) => {
      const plot = (this.plots[id] = { k: { value: 0 }, goal: 0, parts: [], big, tinted: [] });
      if (kind) { const mt = this.seasonal(grow(new T.MeshLambertMaterial({ vertexColors: true, emissive: '#3a3430' }), plot.k)); { const cg = copy(solid), m = new T.InstancedMesh(cg, mt, big.length); cg.setAttribute('dl', new T.InstancedBufferAttribute(new Float32Array(big.map((s) => s.d)), 1)); big.forEach((s, i) => { o.position.set(s.x, this.height(s.x, s.z) - 0.03, s.z); o.rotation.set(0, s.a, 0); o.scale.setScalar(s.s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.frustumCulled = false; m.visible = false; m.receiveShadow = true; this.group.add(m); plot.parts.push(m); }
        if (glow) put(plot, glow, new T.MeshBasicMaterial({ vertexColors: true }), big); }
      const fm = put(plot, flower(), C.World.wind(new T.MeshBasicMaterial({ vertexColors: true }), 0.09), small, tints); if (fm) plot.tinted.push(fm.material.color);
      // butterflies circle low over the flowers
      const n = flies.length, bg = copy(wings()), at = [], cl = []; flies.forEach((f, i) => { at.push(f.x, this.height(f.x, f.z), f.z, i * 1.7 + rnd()); c.set(tints[i % tints.length]); cl.push(c.r, c.g, c.b); }); bg.instanceCount = n; bg.setAttribute('at', new T.InstancedBufferAttribute(new Float32Array(at), 4)); bg.setAttribute('tone', new T.InstancedBufferAttribute(new Float32Array(cl), 3));
      const tint = { value: new T.Color() }, b = new T.Mesh(bg, new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { uT, uK: plot.k, tint },
        vertexShader: 'attribute vec4 at;attribute vec3 tone;uniform float uT,uK;varying vec3 c;varying float e;void main(){float h=at.w,t=uT*(.45+fract(h*3.7)*.35)+h*2.,r=.8+fract(h*5.3)*1.3;vec3 p=position;e=abs(p.x);float f=sin(uT*(11.+h)+h*9.)*.95;p=vec3(p.x*cos(f),e*sin(f),p.z);float a=-t;p=vec3(p.x*cos(a)+p.z*sin(a),p.y,-p.x*sin(a)+p.z*cos(a));p*=smoothstep(.55,1.,uK)*1.15;p+=at.xyz+vec3(cos(t)*r,.95+sin(t*2.3+h)*.35+fract(h*7.1)*.5,sin(t)*r);c=tone;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
        fragmentShader: 'uniform vec3 tint;varying vec3 c;varying float e;void main(){gl_FragColor=vec4(mix(c,vec3(.22,.18,.3),smoothstep(.105,.13,e))*tint,1.);}' })); b.frustumCulled = false; b.visible = false; this.group.add(b); plot.parts.push(b); plot.tinted.push(tint.value);
    };
    const gather = (count, tries, pad, gap, pick) => { const l = []; for (let i = 0; i < tries && l.length < count; i++) { const s = pick(l.length); if (free(s.x, s.z, pad) && (!gap || l.every((q) => Math.hypot(q.x - s.x, q.z - s.z) > gap))) l.push({ a: rnd() * TAU, s: 0.85 + rnd() * 0.45, ...s }); } return l; };
    this.quests.forEach((q) => {
      const [x, z] = q.npc.pos, L = Math.hypot(x, z), ring = (a, b) => { const t = rnd() * TAU, r = Math.sqrt(U.lerp(a * a, b * b, rnd())); return { x: x + Math.cos(t) * r, z: z + Math.sin(t) * r, d: Math.min(1, r / 12) }; };
      const trail = () => { const t = rnd(), w = 1.3; return { x: U.lerp(x, 0, t) + (rnd() - 0.5) * 2 * w, z: U.lerp(z, 0, t) + (rnd() - 0.5) * 2 * w, d: Math.min(1, 0.25 + (t * L) / 40) }; };
      plant(q.id, gather(7, 90, 0.7, 2.4, () => ({ ...ring(4.6, 9), a: Math.atan2(-x, -z) + Math.PI + (rnd() - 0.5) * 1.2 })), gather(many, many * 6, 0.15, 0, (n) => (n % 3 === 2 ? trail() : ring(1.7, 8.5))).map((s) => ({ ...s, s: 1 + rnd() * 0.8 })), [q.npc.accent, '#ffffff', this.def.accent, q.npc.color, '#ffd27c'], gather(this.q.grass > 5000 ? 9 : 6, 60, 0, 1.2, () => ring(2.6, 7)));
    });
    const round = (r, j) => { const a = rnd() * TAU, k = r + rnd() * j; return { x: Math.sin(a) * k, z: Math.cos(a) * k, d: rnd() * 0.6 }; }, front = (s) => !(s.z > 0 && Math.abs(s.x) < 3); let n = 0;
    if (this.quests.length) plant('*', gather(12, 60, 0.4, 2.6, () => { const a = 0.5 + ((n++ % 20) / 20) * 5.3; return { x: Math.sin(a) * 8.1, z: Math.cos(a) * 8.1, d: (n % 20) / 26, a }; }), gather(many * 2, many * 9, 0.1, 0, () => { let s = round(6.9, 3.2); while (!front(s)) s = round(6.9, 3.2); return s; }).map((s) => ({ ...s, s: 1 + rnd() * 0.7 })), [this.def.accent, '#ffffff', '#ffd27c', this.def.foliage[0], '#f28fae'], gather(10, 60, 0, 1.4, () => round(7, 3)));
    this.quests.forEach((q) => { if (C.progress.isDone(q.id)) this.grow(q.id, true); }); if (C.progress.state(this.def.id).restored) this.grow('*', true); solid.dispose(); if (glow) glow.dispose();
  };
  W.grow = function (id, now) { const p = this.plots[id]; if (!p || p.goal) return; p.goal = 1; if (now) p.k.value = 1; const r = this.thing ? this.thing.r : 0.2; p.big.forEach((s) => this.colliders.push({ x: s.x, z: s.z, r: r * s.s, y: this.height(s.x, s.z) + 1.4 })); };
  W.updateGrowth = function (dt) { for (const id in this.plots) { const p = this.plots[id]; if (p.k.value < p.goal) p.k.value = Math.min(p.goal, p.k.value + dt / 3.4); const on = p.k.value > 0.001; p.parts.forEach((m) => (m.visible = on)); if (on) p.tinted.forEach((c) => c.copy(this.tm.tint)); } };
  W.growthText = function (name) { return `${this.def.nama} ikut bertumbuh. ${this.thing.kata} muncul di sekitar ${name}.`; };

  // A second fairy who joins a branching story. She stands between the speakers, on the side away from the camera.
  W.callFriend = function (f, npc, player, side) {
    this.friends = this.friends || {}; const key = [].concat(f.fairy).join(); let n = this.friends[key];
    if (!n) { const m = M.npc({ fairy: f.fairy, accent: C.fairies[f.fairy].wing }); m.root.scale.setScalar(1.06); this.group.add(m.root); n = this.friends[key] = { ...m, name: f.nama, role: f.peran, pos: m.root.position, guest: true }; }
    const dx = player.x - npc.x, dz = player.z - npc.z, l = Math.hypot(dx, dz) || 1, ok = (x, z) => this.colliders.every((c) => Math.hypot(c.x - x, c.z - z) > c.r + 0.55); let best = null;
    for (const [along, away] of [[0.3, 1.75], [0.5, 1.9], [0.1, 2.1], [0.4, 2.5], [0.7, 2.3], [0.2, 1.4]]) { const x = npc.x + dx * along - (dz / l) * side * away, z = npc.z + dz * along + (dx / l) * side * away; best = best || [x, z]; if (ok(x, z)) { best = [x, z]; break; } }
    n.pos.set(best[0], this.height(best[0], best[1]), best[1]); n.root.visible = true; n.home = n.root.rotation.y = Math.atan2(npc.x + dx * 0.5 + (dz / l) * side * 1.6 - best[0], npc.z + dz * 0.5 - (dx / l) * side * 1.6 - best[1]); if (!this.npcs.includes(n)) this.npcs.push(n); return n;
  };
  W.sendHome = function (n) { n.root.visible = false; const i = this.npcs.indexOf(n); if (i >= 0) this.npcs.splice(i, 1); };
})();
