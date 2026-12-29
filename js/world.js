/* World generator: turns a definition from content/worlds.js into an explorable island in the sea. */
(function () {
  'use strict';
  const C = window.CIRCLO, T = window.THREE, U = C.util, M = C.models, G = M.geo;
  const R = 64, WATER = -0.35, SEA = -0.62, TAU = Math.PI * 2;
  const QUALITY = {
    low: { grass: 3200, flowers: 220, clouds: 15, shadow: 0, rings: 44, segs: 96 },
    medium: { grass: 7000, flowers: 380, clouds: 24, shadow: 1024, rings: 60, segs: 128 },
    high: { grass: 14000, flowers: 620, clouds: 32, shadow: 2048, rings: 72, segs: 144 }
  };
  // Shared layout. Quest positions come from the lesson files.
  const SPOT = { spawn: [2, 45], guide: [9, 27], residents: [[18, 8], [-8, -12]] };
  const uTime = { value: 0 };

  const NOISE = `float hs(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
  float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){return ns(p)*.55+ns(p*2.1+7.)*.29+ns(p*4.3+3.)*.16;}`;

  function wind(mat, k, flat) {
    mat.onBeforeCompile = (s) => {
      s.uniforms.uT = uTime;
      s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed=vec3(position);
        #ifdef USE_INSTANCING
        vec2 ip=instanceMatrix[3].xz;
        #else
        vec2 ip=vec2(0.);
        #endif
        float sw=(sin(uT*1.5+ip.x*.33+ip.y*.21)+.4*sin(uT*3.1+ip.x*.9))*${k.toFixed(3)}*max(position.y,0.);
        transformed.x+=sw;transformed.z+=sw*.6;`);
      if (flat) s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;');
    };
    mat.customProgramCacheKey = () => 'wind' + k + !!flat;
    return mat;
  }

  /* What each season does. Colours are blended over the world's own palette, so every world keeps its character.
     sky: [top, mid, horizon], skyA: strength ; land/grass: [colour, strength] ; leaf: three tree colours, leafA: strength
     rain, snow (falling), cover (lying snow), fall (petals or leaves in the air), ice, near/far (fog), sun, hemi, cloud */
  const LOOKS = {
    semi: { sky: ['#5f9fe0', '#c6dcf6', '#ffe4ee'], skyA: 0.5, land: ['#9fd07c', 0.42], grass: ['#a9de80', 0.5], leaf: ['#ffc3d6', '#ffe0ea', '#bfe49a'], leafA: 0.62, air: ['#ffc2d6', '#ffe3ec', '#ffffff', '#f7a6c1'], rain: 0, snow: 0, cover: 0, fall: 0.8, ice: 0, near: 48, far: 270, sun: 1.06, hemi: 1, cloud: 0.66 },
    panas: { sky: ['#2f86dc', '#9fd4f2', '#fff0c4'], skyA: 0.66, land: ['#e2cf76', 0.4], grass: ['#d9d36c', 0.42], leaf: ['#7fbf4c', '#a9cf58', '#5fa648'], leafA: 0.58, air: ['#fff3b8', '#ffffff', '#ffe98a', '#fff3b8'], rain: 0, snow: 0, cover: 0, fall: 0.12, ice: 0, near: 60, far: 310, sun: 1.2, hemi: 1.02, cloud: 0.5 },
    hujan: { sky: ['#5a6d96', '#93a5c0', '#b9c6d6'], skyA: 0.56, land: ['#5f9a66', 0.46], grass: ['#5da864', 0.5], leaf: ['#3f8f5a', '#5aa86a', '#2f7a58'], leafA: 0.56, air: ['#a9cf8a', '#8fbf7a', '#cfe6b4', '#a9cf8a'], rain: 1, snow: 0, cover: 0, fall: 0, ice: 0, near: 22, far: 165, sun: 0.48, hemi: 0.96, cloud: 1 },
    gugur: { sky: ['#6b7fc0', '#e6b694', '#ffcd90'], skyA: 0.46, land: ['#cf9850', 0.46], grass: ['#d9a04c', 0.52], leaf: ['#e8743a', '#f2b03c', '#c9483a'], leafA: 0.8, air: ['#f0b45a', '#e5743c', '#f7d98a', '#c9483a'], rain: 0, snow: 0, cover: 0, fall: 1, ice: 0, near: 40, far: 230, sun: 1, hemi: 0.98, cloud: 0.7 },
    dingin: { sky: ['#86a3cf', '#cddbec', '#eaf0f8'], skyA: 0.62, land: ['#b9cbdc', 0.4], grass: ['#c6d8e4', 0.55], leaf: ['#9fc3cf', '#c4dbe4', '#86aebf'], leafA: 0.6, air: ['#ffffff', '#ffffff', '#ffffff', '#ffffff'], rain: 0, snow: 1, cover: 0.86, fall: 0, ice: 1, near: 26, far: 190, sun: 0.72, hemi: 0.96, cloud: 0.95 }
  };
  const NUM = ['skyA', 'landA', 'grassA', 'leafA', 'rain', 'snow', 'cover', 'fall', 'ice', 'near', 'far', 'sun', 'hemi', 'cloud'], COL = ['top', 'mid', 'hor', 'landC', 'grassC', 'leaf0', 'leaf1', 'leaf2'];
  /* What each part of the day does, blended over the season. sky: [top, mid, horizon], skyA: strength ; sunC, sun, hemi: light ;
     tint: colour of things that make no shade of their own (water, flowers, clouds) ; lamp: lanterns and windows ; ray, mist: morning and evening air ;
     flies: fireflies ; far: how large the glow around the sun or moon is ; dir: where the sun or moon stands */
  const TIMES = [
    { sky: ['#5b8fe2', '#bcd0f2', '#ffdcc0'], skyA: 0.74, sunC: '#ffd6a0', sun: 1.02, hemi: 0.96, tint: '#fff0e6', cloudC: '#ffe3dc', stars: 0, lamp: 0, ray: 1, mist: 1, flies: 0, halo: 0.8, leaf: 0.95, dir: [-0.78, 0.34, -0.5] },
    { sky: ['#2a78dc', '#7cbef6', '#dcf3fc'], skyA: 0.66, sunC: '#fff6e0', sun: 1.0, hemi: 0.99, tint: '#ffffff', cloudC: '#ffffff', stars: 0, lamp: 0, ray: 0.1, mist: 0, flies: 0, halo: 0.8, leaf: 1, dir: [-0.3, 0.86, -0.42] },
    { sky: ['#5c69c0', '#e79ab0', '#ffc083'], skyA: 0.8, sunC: '#ff9f58', sun: 1.08, hemi: 0.84, tint: '#ffd2ae', cloudC: '#ffb08a', stars: 0.06, lamp: 0.5, ray: 0.9, mist: 0.25, flies: 0.15, halo: 1.45, leaf: 0.82, dir: [0.74, 0.25, -0.62] },
    { sky: ['#0b1748', '#1f418e', '#4f7fc0'], skyA: 0.93, sunC: '#b4c8ff', sun: 0.6, hemi: 0.7, tint: '#5468a6', cloudC: '#4a5a94', stars: 0.8, lamp: 1, ray: 0, mist: 0.2, flies: 1, halo: 0.4, leaf: 0.34, dir: [0.38, 0.6, -0.7] }
  ].map((t) => ({ ...t, top: new T.Color(t.sky[0]), mid: new T.Color(t.sky[1]), hor: new T.Color(t.sky[2]), sunC: new T.Color(t.sunC), tint: new T.Color(t.tint), cloudC: new T.Color(t.cloudC), dir: new T.Vector3(...t.dir).normalize() }));
  const TN = ['skyA', 'sun', 'hemi', 'stars', 'lamp', 'ray', 'mist', 'flies', 'halo', 'leaf'], TC = ['top', 'mid', 'hor', 'sunC', 'tint', 'cloudC'], WHITE = new T.Color('#ffffff'), EDGE = 0.16;
  // the look at moment d (0..4). Around each change the two neighbours are mixed; between day and night the sun sets and the moon rises.
  function timeAt(d, out) {
    const i = Math.floor(d) % 4, f = d - Math.floor(d); let a = i, b = i, k = 0; if (f < EDGE) { a = (i + 3) % 4; k = 0.5 + f / EDGE / 2; } else if (f > 1 - EDGE) { b = (i + 1) % 4; k = (f - 1 + EDGE) / EDGE / 2; } k = k * k * (3 - 2 * k);
    const A = TIMES[a], B = TIMES[b]; TN.forEach((n) => (out[n] = U.lerp(A[n], B[n], k))); TC.forEach((n) => (out[n] = (out[n] || new T.Color()).copy(A[n]).lerp(B[n], k))); out.dir = out.dir || new T.Vector3();
    if (a !== b && (a === 3 || b === 3)) { const e = Math.abs(2 * k - 1), w = k < 0.5 ? A : B; out.up = U.smooth(0, 0.7, e); out.sunC.copy(w.sunC); out.halo = w.halo; out.dir.copy(w.dir); out.dir.y -= (1 - e) * (w.dir.y - 0.02); } else { out.up = 1; out.dir.copy(A.dir).lerp(B.dir, k); }
    out.dir.normalize(); out.key = a === b ? 'h' + a : d; return out;
  }
  const state = (id) => { const l = LOOKS[id], c = (x) => new T.Color(x); return { ...l, top: c(l.sky[0]), mid: c(l.sky[1]), hor: c(l.sky[2]), landC: c(l.land[0]), landA: l.land[1], grassC: c(l.grass[0]), grassA: l.grass[1], leaf0: c(l.leaf[0]), leaf1: c(l.leaf[1]), leaf2: c(l.leaf[2]) }; };

  C.World = class {
    constructor(def, quality) {
      this.def = def; this.q = QUALITY[quality] || QUALITY.medium; this.group = new T.Group();
      this.rnd = U.rng(def.seed * 7919); this.off = def.seed * 13.7; this.riverPhase = 0;
      this.colliders = []; this.npcs = []; this.interact = []; this.bursts = [];
      this.season = C.season(C.save.season).id; this.su = { landC: { value: new T.Color() }, landA: { value: 0 }, grassC: { value: new T.Color() }, grassA: { value: 0 }, snow: { value: 0 }, none: { value: 0 }, glow: { value: null }, glowA: { value: 0 } }; this.tm = timeAt(C.day(), {}); this.studio = false;
      this.quests = C.questsOf(def.id);
      const flat = (p, r) => ({ x: p[0], z: p[1], r });
      this.flats = [flat([0, 0], 8), flat(SPOT.spawn, 5), ...SPOT.residents.map((p) => flat(p, 2.4))];
      if (this.quests.length) this.quests.forEach((q) => { this.flats.push(flat(q.npc.pos, 4)); });
      else this.flats.push(flat(SPOT.guide, 4));
      this.planScenery(); // places from js/scenery.js
      this.pickFriend();
      this.flats.forEach((f) => (f.h = f.fix || Math.max(1, this.raw(f.x, f.z) * 0.8))); this.pickHomes();
      this.spawn = new T.Vector3(SPOT.spawn[0], 0, SPOT.spawn[1]); this.spawn.y = this.height(this.spawn.x, this.spawn.z);
      this.makeSky(); this.makeLand(); this.makeRiver(); this.makeScenery(); this.makePlants(); this.makeHomes(); this.makePlaces(); this.makeLights(); this.makeSeason(); this.makeGrowth(); this.applyLight();
    }

    // Lets a material take the season's ground colour and lying snow. Works on a material or a mesh.
    seasonal(m, kind, k) {
      const mat = m.isMesh ? m.material : m, u = this.su, old = mat.onBeforeCompile, key = mat.customProgramCacheKey(), s = k || 1;
      mat.onBeforeCompile = (sh, r) => { old.call(mat, sh, r); sh.uniforms.sC = kind ? u[kind + 'C'] : u.landC; sh.uniforms.sA = kind ? u[kind + 'A'] : u.none; sh.uniforms.sS = u.snow; sh.uniforms.gM = u.glow; sh.uniforms.gA = u.glowA;
        sh.vertexShader = 'varying vec2 gP;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
          vec4 gw=vec4(transformed,1.);
          #ifdef USE_INSTANCING
          gw=instanceMatrix*gw;
          #endif
          gP=(modelMatrix*gw).xz/${(R * 2).toFixed(1)}+.5;`);
        sh.fragmentShader = 'uniform vec3 sC;uniform float sA,sS,gA;uniform sampler2D gM;varying vec2 gP;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=(diffuseColor.rgb*.8+.12)*vec3(1.,.66,.32)*texture2D(gM,gP).r*gA*' + (!kind && key.startsWith('wind') ? '.35' : '1.') + ';').replace('#include <color_fragment>', `#include <color_fragment>
          diffuseColor.rgb=mix(diffuseColor.rgb,sC*(.52+.72*dot(diffuseColor.rgb,vec3(.3,.55,.15))),sA*${s.toFixed(2)});
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.85,.93),sS*smoothstep(.2,.8,normalize((vec4(vNormal,0.)*viewMatrix).xyz).y));`); };
      mat.customProgramCacheKey = () => 'season' + (kind || '') + s + (key.length < 40 ? key : ''); return m;
    }

    // ---------- shape of the land ----------
    raw(x, z) { const o = this.off; return 0.7 + this.def.amp * Math.pow(U.fbm(x * 0.028 + o, z * 0.028 - o), 1.7) + U.noise(x * 0.13 + o, z * 0.13) * 0.5; }
    riverX(z) { return -22 + 7 * Math.sin(z * 0.05); }
    edge(a) { const c = Math.cos(a), s = Math.sin(a), o = this.off; return R * (0.88 + 0.12 * U.noise(c * 2.4 + o + 5, s * 2.4 + o)); }
    height(x, z) {
      let h = this.raw(x, z);
      for (const f of this.flats) { const d = Math.hypot(x - f.x, z - f.z); if (d < f.r * 2.1) h = U.lerp(h, f.h, 1 - U.smooth(f.r, f.r * 2.1, d)); }
      const d = Math.abs(x - this.riverX(z)); if (d < 6.5) h = U.lerp(-1.15, h, U.smooth(2, 6.5, d));
      const r = Math.hypot(x, z); if (r > 46) { const e = this.edge(Math.atan2(z, x)); h = U.lerp(h, -2.2, U.smooth(e - 9, e, r)); } // beach
      return this.lakes.length ? this.lakeHeight(x, z, h) : h;
    }
    // Highest standable surface at or just below y. The sea floor is kept shallow.
    ground(x, z, y) {
      const h = Math.hypot(x, z) < R ? Math.max(this.height(x, z), SEA - 0.4) : SEA - 0.4; let best = h <= y + 1.6 ? h : -Infinity;
      if (Math.hypot(x, z) < 5.9 && best > -Infinity) best = Math.max(best, this.flats[0].h + (Math.hypot(x, z) < 4.5 ? 0.68 : 0.3));
      return Math.max(best, this.deckAt(x, z, y));
    }

    // ---------- sky ----------
    makeSky() {
      const d = this.def, sun = (this.sunDir = new T.Vector3().copy(this.tm.dir));
      const u = (this.sky = { top: { value: new T.Color() }, mid: { value: new T.Color() }, hor: { value: new T.Color() }, sunCol: { value: new T.Color(d.sun) }, sunDir: { value: sun }, uT: uTime, stars: { value: d.stars }, halo: { value: 1 }, tint: { value: new T.Color() } });
      const dome = new T.Mesh(new T.SphereGeometry(420, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: u,
        vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `varying vec3 d;uniform vec3 top,mid,hor,sunCol,sunDir;uniform float uT,stars,halo;${NOISE}
          void main(){vec3 n=normalize(d);float h=n.y;vec3 c=mix(hor,mid,smoothstep(.01,.24,h));c=mix(c,top,smoothstep(.14,.72,h));
          float s=max(dot(n,sunDir),0.);
          vec2 q=n.xz/(max(h,0.)+.22);float w=smoothstep(.5,.86,fb(vec2(q.x*.8+q.y*.5,q.y*2.6-q.x)*.8+vec2(uT*.006,0.)))*smoothstep(.12,.4,h);c=mix(c,mix(hor,vec3(1.),.35),w*.34);
          float az=max(dot(normalize(n.xz+1e-4),normalize(sunDir.xz+1e-4)),0.);c+=sunCol*((pow(s,6.)*.13+pow(s,40.)*.3+pow(az,3.)*exp(-max(h,0.)*6.)*.16)*halo+smoothstep(.9965,.998,s)*.75);
          if(stars>.02){float mw=dot(n,vec3(.62,.36,.69));mw=exp(-mw*mw*14.)*(.35+.9*fb(n.xz*4.+n.y*3.));c+=vec3(.34,.42,.72)*mw*mw*stars*smoothstep(.02,.35,h)*.75;}
          vec2 g=vec2(atan(n.z,n.x)*34.,h*62.);vec2 id=floor(g);float r=hs(id);vec2 f=fract(g)-.5-(vec2(hs(id+3.),hs(id+7.))-.5)*.6;
          c+=vec3(1.,.96,.88)*step(.8,r)*smoothstep(.13,.0,length(f))*(.5+.5*sin(uT*1.6+r*90.))*stars*smoothstep(.08,.4,h);
          gl_FragColor=vec4(c,1.);}` }));
      dome.renderOrder = 2; this.dome = dome; this.group.add(dome);
      // the sea around the island
      this.sea = new T.Mesh(new T.CircleGeometry(400, 48).rotateX(-Math.PI / 2), new T.ShaderMaterial({ uniforms: { hor: u.hor, tint: u.tint, col: { value: M.mix(d.water, '#2f7fae', 0.55) }, uT: uTime },
        vertexShader: 'varying vec3 w;void main(){w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `varying vec3 w;uniform vec3 hor,col,tint;uniform float uT;${NOISE}void main(){float n=fb(w.xz*.05+uT*.05);n=mix(n,fb(w.xz*.16-uT*.08+n),.45);float l=smoothstep(.55,.585,n)*(1.-smoothstep(.6,.64,n));
          float d=length(w.xz);vec3 c=mix(col*.82,mix(col,vec3(1.),.22),smoothstep(.3,.72,n));c=mix(c,vec3(1.),l*.45*smoothstep(170.,60.,d));c=mix(c,mix(c,vec3(1.),.35),smoothstep(70.,56.,d)*.6);c*=tint;c=mix(c,hor,smoothstep(90.,330.,d)*.9);gl_FragColor=vec4(c,1.);}` }));
      this.sea.position.y = SEA; this.sea.renderOrder = 1; /* after the land, so hidden water costs nothing */ this.group.add(this.sea);
      this.fog = new T.Fog('#ffffff', 45, 260);
      this.hemi = new T.HemisphereLight('#ffffff', '#887799', 0.7); this.group.add(this.hemi);
      const s = (this.sun = new T.DirectionalLight(d.sun, 0.8)); this.group.add(s, s.target);
      if (this.q.shadow) { s.castShadow = true; s.shadow.mapSize.set(this.q.shadow, this.q.shadow); const c = s.shadow.camera; c.left = c.bottom = -34; c.right = c.top = 34; c.near = 5; c.far = 150; s.shadow.bias = -0.0006; s.shadow.normalBias = 0.06; }
      this.makeClouds();
    }

    // ---------- terrain ----------
    makeLand() {
      const { rings: N, segs: S } = this.q, d = this.def, pos = [], nor = [], cl = [], idx = [];
      const a1 = new T.Color(d.land[0]), a2 = new T.Color(d.land[1]), sand = M.mix(d.land[1], '#fff1d6', 0.6), rock = new T.Color(d.rock), c = new T.Color(), n = new T.Vector3();
      for (let i = 0; i <= N; i++) for (let j = 0; j <= S; j++) {
        const a = (j / S) * TAU, r = (this.edge(a) * i) / N, x = Math.cos(a) * r, z = Math.sin(a) * r, h = this.height(x, z);
        pos.push(x, h, z);
        n.set(h - this.height(x + 0.6, z), 0.6, h - this.height(x, z + 0.6)).normalize(); nor.push(n.x, n.y, n.z);
        c.copy(a1).lerp(a2, U.smooth(0.3, 0.72, U.fbm(x * 0.06 + 40, z * 0.06))); c.lerp(sand, 1 - U.smooth(-0.3, 0.7, h)); c.lerp(rock, U.smooth(0.88, 0.72, n.y) * 0.8);
        const ex = i / N; if (ex > 0.95) c.lerp(sand, (ex - 0.95) * 9); cl.push(c.r, c.g, c.b);
        if (i < N && j < S) { const p = i * (S + 1) + j, q = p + S + 1; idx.push(p, p + 1, q, q, p + 1, q + 1); }
      }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new T.Float32BufferAttribute(cl, 3)); g.setIndex(idx);
      const land = new T.Mesh(g, this.seasonal(new T.MeshLambertMaterial({ vertexColors: true }), 'land')); land.receiveShadow = true; this.group.add(land); this.landMat = land.material;
    }

    makeRiver() {
      const pos = [], uv = [], idx = [], pts = []; const inside = (x, z) => Math.hypot(x, z) < this.edge(Math.atan2(z, x));
      for (let z = -R; z <= R; z += 1) { const x = this.riverX(z); if (inside(x, z)) pts.push([x, U.lerp(WATER, SEA - 0.1, U.smooth(this.edge(Math.atan2(z, x)) - 9, this.edge(Math.atan2(z, x)) - 3, Math.hypot(x, z))), z]); }
      pts.forEach((p, i) => { [-1, 1].forEach((s) => { pos.push(p[0] + s * 5.2, p[1], p[2]); uv.push((s + 1) / 2, i / 3); }); if (i) { const k = i * 2; idx.push(k - 2, k, k - 1, k - 1, k, k + 1); } });
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      this.water = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, uniforms: { uT: uTime, tint: this.sky.tint, col: { value: new T.Color(this.def.water) }, amt: { value: 0 }, ice: { value: 0 } },
        vertexShader: 'varying vec2 v;varying float y;void main(){v=uv;y=position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
        fragmentShader: `varying vec2 v;varying float y;uniform float uT,amt,ice;uniform vec3 col,tint;${NOISE}void main(){float n=fb(vec2(v.x*4.,v.y*1.4-uT*.55));float l=smoothstep(.56,.6,n)*(1.-smoothstep(.62,.68,n));
          float fall=smoothstep(-1.,-26.,y);vec3 c=mix(col*(.55+.35*amt),vec3(1.),l*.65+smoothstep(-.5,-3.,y)*.25);float crack=smoothstep(.47,.5,fb(v*vec2(5.,2.)))*(1.-smoothstep(.5,.53,fb(v*vec2(5.,2.))));c=mix(c,vec3(.74,.87,.96)+crack*.2,ice*.72*(1.-smoothstep(-.6,-3.,y)));gl_FragColor=vec4(c*tint,(.62+l*.38+ice*.2)*(1.-fall));}` });
      this.group.add(new T.Mesh(g, this.water));
    }

    // ---------- vegetation ----------
    free(x, z, pad) { if (Math.abs(x - this.riverX(z)) < 5.6 + pad || this.keep.some((k) => Math.hypot(x - k.x, z - k.z) < k.r + pad)) return false; return this.flats.every((f) => Math.hypot(x - f.x, z - f.z) > f.r + pad); }
    spot(pad, max) { for (let k = 0; k < 40; k++) { const a = this.rnd() * TAU, r = Math.sqrt(this.rnd()) * this.edge(a) * (max || 0.93), x = Math.cos(a) * r, z = Math.sin(a) * r; if (this.free(x, z, pad)) { const h = this.height(x, z); if (h > 0.3) return [x, h, z]; } } return null; }
    makePlants() {
      const d = this.def, o = new T.Object3D(), c = new T.Color(), rnd = this.rnd;
      // trees
      const spots = []; for (let i = 0; i < d.trees * 3 && spots.length < d.trees; i++) { const p = this.spot(2.4, 0.94); if (p && spots.every((q) => Math.hypot(p[0] - q[0], p[2] - q[2]) > 4.6)) spots.push([...p, 0.8 + rnd() * 0.65]); }
      spots.forEach((p) => this.colliders.push({ x: p[0], z: p[2], r: 0.42 * p[3], y: p[1] + 5 }));
      const trunk = new M.Prop(), leaf = new M.Prop(), bark = M.mix('#a58a7c', d.rock, 0.35), g = (v) => new T.Color(v, v, v); let glowFoliage = 0.36;
      if (d.tree === 'blossom') {
        trunk.add(G.taper, bark, [0, 1.2, 0], [0, 0, 0.07], [0.26, 2.6, 0.26]).add(G.taper, bark, [0.45, 2.7, 0], [0, 0, -0.6], [0.14, 1.6, 0.14]).add(G.taper, bark, [-0.5, 2.8, 0.15], [0.15, 0, 0.65], [0.13, 1.5, 0.13]);
        [[0, 4.1, 0, 1.35, 1], [1.15, 3.5, 0.2, 0.95, 0.9], [-1.2, 3.6, 0.3, 1, 0.92], [0.2, 3.5, -1, 0.95, 0.84], [-0.2, 3.3, 1.05, 0.85, 0.88], [0.5, 4.8, -0.2, 0.75, 1.08]].forEach(([x, y, z, s, v]) => leaf.add(G.low, g(v), [x, y, z], [x, y, z], [s, s * 0.78, s]));
      } else if (d.tree === 'pine') {
        trunk.add(G.taper, bark, [0, 1, 0], null, [0.24, 2.4, 0.24]);
        [[1.7, 1.7, 2], [1.4, 2.9, 1.9], [1.05, 4.1, 1.8], [0.68, 5.2, 1.6]].forEach(([r, y, h], i) => leaf.add(new T.ConeGeometry(r, h, 9), g(0.78 + i * 0.09), [0, y, 0], [0.05, i, 0]));
      } else if (d.tree === 'crystal') {
        glowFoliage = 0.55; trunk.add(G.low, d.rock, [0, 0.1, 0], null, [0.8, 0.4, 0.8]);
        [[0, 2, 0, 0, 0.55, 2.4], [0.55, 1.2, 0.1, -0.45, 0.32, 1.5], [-0.5, 1.3, 0.2, 0.4, 0.35, 1.6], [0.1, 1, -0.5, 0.1, 0.25, 1.2]].forEach(([x, y, z, r, w, h], i) => leaf.add(G.octa, g(1 - i * 0.12), [x, y, z], [r * 0.4, i, r], [w, h, w]));
      } else {
        glowFoliage = 0.4; trunk.add(G.taper, bark, [0, 1.9, 0], [0, 0, 0.05], [0.2, 4, 0.2]);
        leaf.add(G.low, g(0.95), [0, 4.2, 0], null, [1.9, 0.75, 1.9]).add(G.low, g(0.82), [0.7, 3.7, 0.4], null, [1.2, 0.5, 1.2]);
        for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU; trunk.add(G.cyl, bark, [Math.sin(a) * 1.35, 3.1 - (i % 2) * 0.3, Math.cos(a) * 1.35], null, [0.012, 1.1, 0.012]); leaf.add(G.low, new T.Color(1, 0.72, 0.4), [Math.sin(a) * 1.35, 2.5 - (i % 2) * 0.3, Math.cos(a) * 1.35], null, 0.17); }
      }
      const tm = new T.InstancedMesh(trunk.geometry(), this.seasonal(new T.MeshLambertMaterial({ vertexColors: true })), spots.length);
      const lm = new T.InstancedMesh(leaf.geometry(), this.seasonal(wind(new T.MeshLambertMaterial({ vertexColors: true, emissive: d.foliage[0], emissiveIntensity: glowFoliage }), 0.012)), spots.length); this.treeSpots = spots; this.leaves = lm;
      spots.forEach((p, i) => { o.position.set(p[0], p[1] - 0.12, p[2]); o.rotation.set(0, rnd() * TAU, 0); o.scale.setScalar(p[3]); o.updateMatrix(); tm.setMatrixAt(i, o.matrix); lm.setMatrixAt(i, o.matrix); lm.setColorAt(i, c.set(d.foliage[i % d.foliage.length])); });
      [tm, lm].forEach((m) => { m.castShadow = true; m.frustumCulled = false; this.group.add(m); }); this.leafMat = lm.material; this.leafGlow = glowFoliage;

      // grass
      const gp = [], gn = [], gc = [], blades = 7;
      for (let b = 0; b < blades; b++) { const a = b * 0.9, x = Math.cos(a) * (0.08 + (b % 3) * 0.09), z = Math.sin(a) * (0.08 + (b % 3) * 0.09), h = 0.2 + (b % 3) * 0.08, w = 0.03, cx = Math.cos(a * 1.7) * w, cz = Math.sin(a * 1.7) * w; gp.push(x - cx, 0, z - cz, x + cx, 0, z + cz, x * 1.9, h, z * 1.9); for (let k = 0; k < 3; k++) { gn.push(0, 1, 0); const v = k === 2 ? 1.28 : 0.97; gc.push(v, v, v); } }
      const gg = new T.BufferGeometry(); gg.setAttribute('position', new T.Float32BufferAttribute(gp, 3)); gg.setAttribute('normal', new T.Float32BufferAttribute(gn, 3)); gg.setAttribute('color', new T.Float32BufferAttribute(gc, 3));
      const gm = new T.InstancedMesh(gg, this.seasonal(wind(new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), 0.16, true), 'grass'), this.q.grass); gm.frustumCulled = false; gm.receiveShadow = true;
      const l1 = new T.Color(d.land[0]), l2 = new T.Color(d.land[1]); let n = 0;
      for (let i = 0; i < this.q.grass; i++) {
        let x, y, z;
        { const a = rnd() * TAU, r = Math.sqrt(rnd()) * this.edge(a) * 0.975; x = Math.cos(a) * r; z = Math.sin(a) * r; if (r < 6.6) continue; y = this.height(x, z); if (y < 0.15 || this.paved(x, z)) continue; }
        o.position.set(x, y - 0.03, z); o.rotation.set(0, rnd() * TAU, 0); const s = 0.7 + U.noise(x * 0.12, z * 0.12) * 1.1; o.scale.set(s, s * (0.8 + rnd() * 0.6), s); o.updateMatrix(); gm.setMatrixAt(n, o.matrix);
        c.copy(l1).lerp(l2, U.smooth(0.3, 0.72, U.fbm(x * 0.06 + 40, z * 0.06))).multiplyScalar(0.94 + rnd() * 0.16); gm.setColorAt(n++, c);
      }
      gm.count = n; this.group.add(gm); this.grassMat = gm.material;

      // flowers in drifts
      const fl = new M.Prop().add(G.cyl, '#8fb37c', [0, 0.2, 0], null, [0.012, 0.4, 0.012]); for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU; fl.add(G.low, '#ffffff', [Math.sin(a) * 0.085, 0.42, Math.cos(a) * 0.085], [0.5, a, 0], [0.055, 0.02, 0.09]); } fl.add(G.low, '#fff2b8', [0, 0.43, 0], null, 0.04);
      const fm = new T.InstancedMesh(fl.geometry(), wind(new T.MeshBasicMaterial({ vertexColors: true }), 0.09), this.q.flowers); let f = 0, centre = null; fm.frustumCulled = false;
      const tints = [d.accent, d.foliage[1], '#fff4dc', M.mix(d.accent, '#c9b6ff', 0.6)];
      for (let i = 0; i < this.q.flowers; i++) { if (i % 14 === 0) centre = this.spot(0, 0.9); if (!centre) continue; const x = centre[0] + (rnd() - 0.5) * 5, z = centre[2] + (rnd() - 0.5) * 5, y = this.height(x, z); if (y < 0.2 || this.paved(x, z) || Math.hypot(x, z) > this.edge(Math.atan2(z, x)) * 0.97 || Math.hypot(x, z) < 6.6) continue; o.position.set(x, y, z); o.rotation.set(0, rnd() * 6, 0); o.scale.setScalar(0.8 + rnd() * 0.8); o.updateMatrix(); fm.setMatrixAt(f, o.matrix); fm.setColorAt(f++, c.set(tints[Math.floor(i / 14) % 4])); }
      fm.count = f; this.group.add(fm); this.flowerMat = fm.material;
    }

    // ---------- fruit houses where the fairies live ----------
    // an open spot for the kawaii friend of this world (content/kawan.js): roomy, easy to reach and not on the path
    pickFriend() {
      this.friendId = Object.keys(C.kawan).find((k) => C.kawan[k].world === this.def.id); if (!this.friendId) return; let best = null;
      for (let r = 13; r <= 27; r += 2) for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU, x = Math.sin(a) * r, z = Math.cos(a) * r; if (!this.free(x, z, 1.6) || (z > 6 && Math.abs(x) < 6.5)) continue; const s = Math.min(9, ...this.flats.map((f) => Math.hypot(x - f.x, z - f.z) - f.r), ...this.keep.map((k) => Math.hypot(x - k.x, z - k.z) - k.r + 1)) - r * 0.12 + (z > 0 ? 0.8 : 0); if (!best || s > best.s) best = { x, z, s }; }
      if (best) { this.friendAt = [Math.round(best.x * 10) / 10, Math.round(best.z * 10) / 10]; this.flats.push({ x: this.friendAt[0], z: this.friendAt[1], r: 3 }); }
    }
    pickHomes() {
      const tints = ['#e8525a', '#f7a13a', '#b9d65a', '#a56bc4', '#f6c945', '#f28fae', '#7cc58a']; this.homes = [];
      for (let i = 0; i < this.def.houses * 4 && this.homes.length < this.def.houses; i++) { const p = this.spot(4, 0.8); if (!p || (Math.abs(p[0]) < 14 && p[2] > -12) || this.homes.some((h) => Math.hypot(h.x - p[0], h.z - p[2]) < 13)) continue; const f = { x: p[0], z: p[2], r: 3.4, h: Math.max(1, p[1]) }; this.flats.push(f); this.homes.push({ ...f, color: tints[(this.def.id + this.homes.length) % tints.length] }); }
    }
    makeHomes() {
      const d = this.def, p = new M.Prop(), win = new M.Prop(), s1 = M.mix('#efe6d8', d.rock, 0.2), s2 = M.mix('#cfc3b8', d.rock, 0.35), wood = '#8a5a3c';
      this.homes.forEach((h, n) => { const a = Math.atan2(-h.x, -h.z), c = Math.cos(a), s = Math.sin(a), y = this.height(h.x, h.z), at = (x, v, z) => [h.x + x * c + z * s, y + v, h.z - x * s + z * c], add = (g, f, q, r, k) => p.add(g, f, at(...q), r || [0, a, 0], k);
        add(new T.CylinderGeometry(1.75, 1.95, 0.4, 24), s2, [0, 0.1, 0]); add(G.fine, h.color, [0, 1.75, 0], null, [2, 1.8, 2]);
        add(G.box, wood, [0, 0.85, 1.72], null, [0.9, 1.25, 0.3]); add(G.sphere, wood, [0, 1.45, 1.74], null, [0.45, 0.42, 0.17]); add(G.low, '#ffd47a', [0.28, 0.9, 1.9], null, 0.06); add(G.box, s1, [0, 0.16, 2.2], null, [1.2, 0.24, 0.7]);
        [-1, 1].forEach((k) => { add(G.sphere, '#fffaf0', [k * 1.12, 1.95, 1.5], [0, a + k * 0.62, 0], [0.42, 0.42, 0.16]); win.add(G.sphere, '#9fd6ee', at(k * 1.15, 1.95, 1.56), [0, a + k * 0.62, 0], [0.31, 0.31, 0.14]); });
        for (let i = 0; i < 7; i++) { const b = (i / 7) * TAU; p.add(G.sphere, i % 2 ? '#7fb14e' : '#6a9c40', [h.x + Math.sin(b) * 0.85, y + 3.42, h.z + Math.cos(b) * 0.85], [0.32, b, 0, 'YXZ'], [0.36, 0.08, 0.95]); } p.add(G.taper, '#6f8f3e', [h.x + 0.08, y + 3.85, h.z], [0, 0, -0.2], [0.13, 0.9, 0.13]);
        if (n % 2 === 0) for (let i = 0; i < 26; i++) { const b = i * 2.4, v = -0.55 + (i / 26) * 1.3, q = Math.sqrt(1 - v * v); if (Math.cos(b) > 0.62) continue; add(G.low, '#fff2c4', [Math.sin(b) * q * 2, 1.75 + v * 1.8, Math.cos(b) * q * 2], null, 0.055); }
        [-1, 1].forEach((k) => { for (let i = 0; i < 3; i++) add(G.box, '#f4ead6', [k * (1.5 + i * 0.5), 0.45, 2.75 - i * 0.35], null, [0.13, 0.8, 0.1]); add(G.box, '#f4ead6', [k * 2, 0.55, 2.4], [0, a + k * 0.61, 0], [1.3, 0.1, 0.07]); });
        this.colliders.push({ x: h.x, z: h.z, r: 1.95, y: y + 3.4 }); });
      // path of stepping stones from the awakening place to the monument
      for (let i = 0; i < 26; i++) { const t = i / 25, x = U.lerp(SPOT.spawn[0], 0, t) + Math.sin(t * 7) * 3, z = U.lerp(41, 7.4, t); p.add(G.cyl, i % 2 ? s1 : s2, [x, this.height(x, z) - 0.02, z], [0, i, 0], [0.55 + (i % 3) * 0.12, 0.14, 0.46]); }
      const m = p.mesh(); this.seasonal(m.material); this.group.add(m);
      this.winMat = new T.MeshLambertMaterial({ vertexColors: true, emissive: '#ffb347', emissiveIntensity: 0 }); if (win.parts.length) { const g = win.mesh(this.winMat); g.castShadow = false; this.group.add(g); }
    }

    // ---------- fruit lanterns, sun rays, fireflies ----------
    makeLights() {
      const post = new M.Prop(), shade = new M.Prop(), wood = M.mix('#8a5a3c', this.def.rock, 0.2), spots = [], fruit = ['#ff9a3c', '#f2604f', '#ffc83c', '#b9d65a'];
      const lamp = (x, z, a) => {
        if (Math.abs(x - this.riverX(z)) < 5.4 || this.colliders.some((c) => Math.hypot(c.x - x, c.z - z) < c.r + 0.7) || spots.some((s) => Math.hypot(s[0] - x, s[2] - z) < 6)) return;
        const y = this.height(x, z), c = Math.cos(a), s = Math.sin(a), f = fruit[spots.length % 4], hx = x + s * 0.52, hz = z + c * 0.52; spots.push([hx, y + 1.62, hz, 5.2]);
        post.add(G.taper, wood, [x, y + 1.05, z], null, [0.075, 2.3, 0.075]).add(G.box, wood, [x + s * 0.27, y + 2.12, z + c * 0.27], [0, a, 0], [0.07, 0.07, 0.62]).add(G.cyl, wood, [hx, y + 2.0, hz], null, [0.014, 0.26, 0.014]).add(G.low, '#c9b8a4', [x, y + 0.05, z], null, [0.24, 0.14, 0.24]);
        for (let i = 0; i < 5; i++) post.add(G.sphere, i % 2 ? '#7fb14e' : '#6a9c40', [hx + Math.sin(i * 1.257) * 0.1, y + 1.87, hz + Math.cos(i * 1.257) * 0.1], [0.4, i * 1.257, 0, 'YXZ'], [0.055, 0.022, 0.14]);
        shade.add(G.sphere, f, [hx, y + 1.62, hz], null, [0.235, 0.25, 0.235]); this.colliders.push({ x, z, r: 0.12, y: y + 2.2 });
      };
      for (let i = 0; i < 7; i++) { const t = (i + 0.5) / 7, z = U.lerp(41, 8.5, t), x = U.lerp(SPOT.spawn[0], 0, t) + Math.sin(t * 7) * 3, k = i % 2 ? 1 : -1; lamp(x + k * 2.3, z, k > 0 ? -Math.PI / 2 : Math.PI / 2); } // along the path
      this.npcs.forEach((n) => { const { x, z } = n.pos, a = Math.atan2(-x, -z); lamp(x - Math.sin(a) * 1.9 + Math.cos(a) * 1.7, z - Math.cos(a) * 1.9 - Math.sin(a) * 1.7, a); }); // beside every fairy
      this.homes.forEach((h) => { const a = Math.atan2(-h.x, -h.z), c = Math.cos(a), s = Math.sin(a); lamp(h.x + 2.7 * c + 3.2 * s, h.z - 2.7 * s + 3.2 * c, a + Math.PI / 2 + Math.PI); });
      this.lamps = spots; const pm = post.mesh(); this.seasonal(pm.material); this.group.add(pm);
      this.lampMat = new T.MeshLambertMaterial({ vertexColors: true, emissive: '#ff9a3a', emissiveIntensity: 0 }); const sm = shade.mesh(this.lampMat); sm.receiveShadow = false; this.group.add(sm);
      // light on the ground
      const cv = document.createElement('canvas'), S = 512, c = cv.getContext('2d'); cv.width = cv.height = S; c.fillStyle = '#000'; c.fillRect(0, 0, S, S); c.globalCompositeOperation = 'lighter';
      const pool = (x, z, r, v) => { const X = (x / (R * 2) + 0.5) * S, Y = (z / (R * 2) + 0.5) * S, q = (r / (R * 2)) * S, g = c.createRadialGradient(X, Y, 0, X, Y, q); [[0, 1], [0.25, 0.62], [0.55, 0.2], [1, 0]].forEach(([o, k]) => { const n = Math.round(255 * v * k); g.addColorStop(o, `rgb(${n},${n},${n})`); }); c.fillStyle = g; c.fillRect(X - q, Y - q, q * 2, q * 2); };
      spots.forEach((s) => pool(s[0], s[2], s[3], 0.95)); this.homes.forEach((h) => { const a = Math.atan2(-h.x, -h.z); pool(h.x + Math.sin(a) * 3, h.z + Math.cos(a) * 3, 4.4, 0.7); });
      const tex = new T.CanvasTexture(cv); tex.flipY = false; tex.generateMipmaps = false; tex.minFilter = T.LinearFilter; this.su.glow.value = tex; this.glowTex = tex;
      // soft halo around each lantern
      const pts = (list, vs, fs, u) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(list.flat(), 3)); const m = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uT: uTime, amt: { value: 0 }, px: { value: 600 }, center: { value: new T.Vector3() }, ...u }, vertexShader: vs, fragmentShader: fs })); m.frustumCulled = false; this.group.add(m); return m; };
      this.halos = pts(spots.map((s) => s.slice(0, 3)), 'uniform float px;varying float a;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);float d=max(-mv.z,.5);a=smoothstep(75.,20.,d);mv.z+=.3;gl_PointSize=min(1.9*px/d,220.);gl_Position=projectionMatrix*mv;}',
        'uniform float amt;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(1.-d,0.),2.4);gl_FragColor=vec4(vec3(1.,.62,.26)*g*.75*a*amt,1.);}');
      // fireflies wander low over the grass
      const n = this.q.grass > 5000 ? 70 : 36, fl = []; for (let i = 0; i < n; i++) fl.push([Math.random() * 46, Math.random() * 4.4, Math.random() * 46]);
      this.flies = pts(fl, 'uniform float uT,px;uniform vec3 center;varying float a;void main(){vec3 b=vec3(46.,4.4,46.),p=position;float h=fract(position.x*7.31)*40.;p+=vec3(sin(uT*.4+h)*1.6,sin(uT*.6+h*1.7)*.5,cos(uT*.35+h*1.3)*1.6);p.xz=mod(p.xz-center.xz+b.xz*.5,b.xz)-b.xz*.5+center.xz;p.y=center.y-.1+p.y;vec4 mv=modelViewMatrix*vec4(p,1.);float d=max(-mv.z,.5);a=pow(.5+.5*sin(uT*1.7+h*3.),3.)*smoothstep(1.5,4.,d)*smoothstep(25.,14.,length(p.xz-center.xz));gl_PointSize=min(.3*px/d,34.);gl_Position=projectionMatrix*mv;}',
        'uniform float amt;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;float g=pow(max(1.-d,0.),3.)+smoothstep(.26,.1,d)*.8;gl_FragColor=vec4(vec3(.82,1.,.42)*g*a*amt,1.);}');
      // slanted rays between the trees while the sun is low
      const rg = new T.PlaneGeometry(1, 1).translate(0, 0.5, 0), list = this.treeSpots.filter((p) => Math.hypot(p[0], p[2]) < 48).slice(0, this.q.grass > 5000 ? 18 : 10);
      this.rays = new T.InstancedMesh(rg, new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, uniforms: { uT: uTime, amt: { value: 0 }, dir: { value: this.sunDir }, col: this.sky.sunCol },
        vertexShader: 'uniform vec3 dir;varying vec2 v;varying float a;void main(){v=uv;vec3 c=(instanceMatrix*vec4(0.,0.,0.,1.)).xyz;float w=length(instanceMatrix[0].xyz);vec3 q=c+dir*position.y*15.,s=normalize(cross(dir,cameraPosition-c));q+=s*position.x*w;float d=length(cameraPosition-c);a=smoothstep(5.,13.,d)*smoothstep(70.,35.,d);v.x=uv.x;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}',
        fragmentShader: 'uniform float amt,uT;uniform vec3 col;varying vec2 v;varying float a;void main(){float e=sin(v.x*3.1416);float b=.65+.35*sin(v.x*17.+uT*.25);gl_FragColor=vec4(col*e*e*b*smoothstep(0.,.18,v.y)*(1.-v.y)*a*amt*.2,1.);}' }), Math.max(1, list.length)); this.rays.count = list.length;
      const o = new T.Object3D(); list.forEach((p, i) => { o.position.set(p[0] + 1.6, p[1], p[2] + 1.4); o.scale.setScalar(1.6 + (i % 4) * 0.8); o.updateMatrix(); this.rays.setMatrixAt(i, o.matrix); }); this.rays.frustumCulled = false; this.group.add(this.rays);
    }
    // follows C.day(); only recalculates while the light is really changing
    updateTime(focus, px) {
      const old = this.tm.key; timeAt(C.day(), this.tm); if (old !== this.tm.key || this.wasStudio !== this.studio) { this.wasStudio = this.studio; this.applyLight(true); }
      const dry = 1 - this.now.rain, m = this.tm, set = (o, v) => { o.visible = v > 0.02; o.material.uniforms.amt.value = v; };
      set(this.halos, m.lamp); set(this.flies, m.flies * dry * (1 - this.now.snow)); set(this.rays, m.ray * m.up * dry * (1 - this.now.snow * 0.6)); [this.halos, this.flies].forEach((o) => { o.material.uniforms.px.value = px; o.material.uniforms.center.value.copy(focus); });
    }

    // ---------- monument and fairies ----------
    makePlaces() {
      const d = this.def, put = (o, x, z, dy) => { o.position.set(x, this.height(x, z) + (dy || 0), z); this.group.add(o); return o; };
      const lm = (this.landmark = M.landmark(d.landmark, d)); put(lm.root, 0, 0); lm.colliders.forEach(([x, z, r]) => this.colliders.push({ x, z, r, y: 60 }));
      this.interact.push({ id: 'landmark', pos: new T.Vector3(0, this.flats[0].h + 1, 5), r: 5, label: 'Lihat Tugu' });
      const list = this.quests.length ? this.quests.map((q) => ({ def: q.npc, quest: q })) : [{ def: { ...d.guide, pos: SPOT.guide }, guide: true }];
      list.forEach((n) => { const m = M.npc(n.def); const [x, z] = n.def.pos; put(m.root, x, z); m.root.scale.setScalar(1.12); m.home = m.root.rotation.y = Math.atan2(-x + 2, 20 - z);
        const npc = { ...m, name: n.def.name, role: n.def.role, quest: n.quest, pos: m.root.position }; this.npcs.push(npc); this.colliders.push({ x, z, r: Array.isArray(n.def.fairy) ? 1.1 : 0.75, y: m.root.position.y + 3 });
        this.interact.push({ id: 'npc', npc, pos: m.root.position.clone().add(new T.Vector3(0, 1, 0)), r: 3.6, label: 'Bicara dengan ' + n.def.name }); });
      if (this.friendAt) { const k = this.friendId, f = C.kawan[k], [x, z] = this.friendAt, m = M.npc({ fairy: k }); put(m.root, x, z); m.root.scale.setScalar(1.06); m.home = m.root.rotation.y = Math.atan2(-x + 2, 20 - z); const npc = { ...m, name: f.name, role: f.role, resident: f, kawan: true, said: 0, pos: m.root.position }; this.npcs.push(npc); this.colliders.push({ x, z, r: 0.75, y: m.root.position.y + 3 }); this.interact.push({ id: 'npc', npc, pos: m.root.position.clone().add(new T.Vector3(0, 1, 0)), r: 3.2, label: 'Sapa ' + f.name }); }
      // fruit and vegetable fairies who simply live here
      Object.keys(C.fairies).filter((k) => (C.fairies[k].world || []).includes(d.id) && !this.quests.some((q) => q.npc.fairy === k)).slice(0, SPOT.residents.length).forEach((k, i) => { const f = C.fairies[k], [x, z] = SPOT.residents[i], m = M.npc({ fairy: k, accent: f.wing }); put(m.root, x, z); m.home = m.root.rotation.y = Math.atan2(-x + 2, 20 - z); const npc = { ...m, name: f.name, role: 'Peri ' + f.fruit, resident: f, said: 0, pos: m.root.position }; this.npcs.push(npc); this.colliders.push({ x, z, r: 0.75, y: m.root.position.y + 3 }); this.interact.push({ id: 'npc', npc, pos: m.root.position.clone().add(new T.Vector3(0, 1, 0)), r: 3.2, label: 'Sapa ' + f.name }); });
    }

    // ---------- confetti ----------
    burst(pos, color, n) {
      const g = new T.BufferGeometry(), k = n || 34, p = new Float32Array(k * 3), v = []; for (let i = 0; i < k; i++) { p.set([pos.x, pos.y, pos.z], i * 3); const a = Math.random() * TAU, u = Math.random() * 2 - 0.6, s = 1.5 + Math.random() * 3; v.push(Math.cos(a) * s, u * 2.4, Math.sin(a) * s); }
      g.setAttribute('position', new T.BufferAttribute(p, 3)); const tint = [color, '#ffffff', '#f28fae', '#8fc46a', '#ffd27c'].map((x) => new T.Color(x)), cl = []; for (let i = 0; i < k; i++) { const c = tint[i % 5]; cl.push(c.r, c.g, c.b); } g.setAttribute('color', new T.Float32BufferAttribute(cl, 3)); const m = new T.Points(g, new T.PointsMaterial({ vertexColors: true, size: 0.17, transparent: true, depthWrite: false })); m.frustumCulled = false; this.group.add(m); this.bursts.push({ m, v, t: 0 });
    }

    // ---------- seasons ----------
    makeSeason() {
      const n = this.q.grass > 9000 ? 1500 : this.q.grass > 5000 ? 900 : 450, p = [], e = [], rnd = Math.random; for (let i = 0; i < n; i++) { const a = [rnd() * 44, rnd() * 26, rnd() * 44]; p.push(...a, ...a); e.push(0, 1); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('e', new T.Float32BufferAttribute(e, 1));
      this.rain = new T.LineSegments(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: uTime, center: { value: new T.Vector3() }, amt: { value: 0 } },
        vertexShader: 'attribute float e;uniform float uT;uniform vec3 center;varying float a;void main(){vec3 b=vec3(44.,26.,44.);vec3 p=position;p.y-=uT*(24.+4.*fract(position.x*7.));p.x-=uT*2.;p=mod(p-center+b*.5,b)-b*.5+center;p+=e*vec3(.06,.85,0.);a=1.-e*.8;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
        fragmentShader: 'uniform float amt;varying float a;void main(){gl_FragColor=vec4(.86,.93,1.,a*amt*.5);}' })); this.rain.frustumCulled = false; this.group.add(this.rain);
      const sp = []; for (let i = 0; i < n * 1.4; i++) sp.push(rnd() * 44, rnd() * 26, rnd() * 44); const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
      this.flakes = new T.Points(sg, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uT: uTime, center: { value: new T.Vector3() }, amt: { value: 0 }, px: { value: 600 } },
        vertexShader: 'uniform float uT,px;uniform vec3 center;varying float a;void main(){vec3 b=vec3(44.,26.,44.);vec3 p=position;float h=fract(position.x*7.3);p.y-=uT*(1.3+h);p.x+=sin(uT*.7+h*20.)*.9-uT*.5;p.z+=cos(uT*.6+h*31.)*.9;p=mod(p-center+b*.5,b)-b*.5+center;vec4 mv=modelViewMatrix*vec4(p,1.);a=smoothstep(.6,3.,-mv.z);gl_PointSize=min((.07+h*.09)*px/max(-mv.z,.5),26.);gl_Position=projectionMatrix*mv;}',
        fragmentShader: 'uniform float amt;varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,1.,1.,smoothstep(1.,.35,d)*a*amt*.9);}' })); this.flakes.frustumCulled = false; this.group.add(this.flakes);
      this.ripMat = new T.MeshBasicMaterial({ color: '#e4f2ff', transparent: true, opacity: 0.4, depthWrite: false }); this.rip = new T.InstancedMesh(new T.RingGeometry(0.8, 1, 18).rotateX(-Math.PI / 2), this.ripMat, 46);
      const N = this.q.grass > 5000 ? 110 : 60; this.leaf = new T.InstancedMesh(new T.CircleGeometry(0.1, 6).scale(1, 0.55, 1), new T.MeshBasicMaterial({ side: T.DoubleSide, transparent: true }), N);
      [this.rip, this.leaf].forEach((m) => { m.frustumCulled = false; this.group.add(m); }); this.drops = Array.from({ length: 46 }, () => ({ t: rnd(), x: 0, y: -99, z: 0 })); this.falls = Array.from({ length: N }, (_, i) => ({ x: rnd() * 40, y: rnd() * 14, z: rnd() * 40, s: rnd() * 6, c: i % 4 }));
      // puddles gather on level ground
      this.pudMat = new T.MeshBasicMaterial({ color: '#a9c4e0', transparent: true, opacity: 0, depthWrite: false }); this.flats.filter((f) => f.r >= 4 && f.r !== 8 && !f.sc).forEach((f, i) => [0, 1].forEach((k) => { const a = i * 1.9 + k * 2.6, x = f.x + Math.cos(a) * f.r * 0.62, z = f.z + Math.sin(a) * f.r * 0.62, m = new T.Mesh(new T.CircleGeometry(1, 22).rotateX(-Math.PI / 2), this.pudMat); m.scale.set(1.05 - k * 0.35, 1, 0.62); m.position.set(x, this.height(x, z) + 0.035, z); this.group.add(m); }));
      this.setSeason(this.season, true);
    }
    get wet() { return this.now.rain; }
    setSeason(name, now) {
      this.season = C.season(name === 'kemarau' ? 'panas' : name).id; this.goal = state(this.season); this.moving = 6; const c = new T.Color(); this.falls.forEach((f, i) => this.leaf.setColorAt(i, c.set(this.goal.air[f.c]))); this.leaf.instanceColor.needsUpdate = true;
      if (now || !this.now) { this.now = state(this.season); this.moving = 0; if (this.landmark && this.leafGlow) this.applyLight(); }
    }
    updateSeason(dt, t, focus, px) {
      const s = this.now; if (this.moving > 0) { this.moving -= dt; const k = this.moving <= 0 ? 1 : 1 - Math.exp(-1.1 * dt); NUM.forEach((n) => (s[n] = U.lerp(s[n], this.goal[n], k))); COL.forEach((n) => s[n].lerp(this.goal[n], k)); this.applyLight(); }
      const w = s.rain, o = this.dummy || (this.dummy = new T.Object3D()); this.rain.visible = this.rip.visible = w > 0.05; this.flakes.visible = s.snow > 0.03; this.leaf.visible = s.fall > 0.03; this.pudMat.opacity = w * 0.3;
      [[this.rain, w], [this.flakes, s.snow]].forEach(([m, a]) => { m.material.uniforms.amt.value = a; m.material.uniforms.center.value.copy(focus); }); this.flakes.material.uniforms.px.value = px;
      if (this.rip.visible) { this.drops.forEach((d, i) => { d.t += dt * 1.9; if (d.t > 1) { d.t = Math.random() * 0.3; const a = Math.random() * TAU, r = Math.sqrt(Math.random()) * 15; d.x = focus.x + Math.cos(a) * r; d.z = focus.z + Math.sin(a) * r; const g = this.ground(d.x, d.z, focus.y + 1); d.y = Math.max(g, Math.abs(d.x - this.riverX(d.z)) < 4 && g > -9 ? WATER : g) + 0.06; if (d.y === -Infinity) d.y = -99; } o.position.set(d.x, d.y, d.z); o.rotation.set(0, 0, 0); o.scale.setScalar(0.03 + d.t * 0.17); o.updateMatrix(); this.rip.setMatrixAt(i, o.matrix); }); this.rip.instanceMatrix.needsUpdate = true; this.ripMat.opacity = w * 0.34; }
      if (this.leaf.visible) { const m = (v, c, b) => ((((v - c + b / 2) % b) + b) % b) - b / 2 + c, size = Math.min(1, s.fall * 1.6), show = Math.ceil(this.falls.length * Math.min(1, s.fall)); this.leaf.count = show; for (let i = 0; i < show; i++) { const f = this.falls[i]; o.position.set(m(f.x + t * 1.5 + Math.sin(t + f.s) * 0.8, focus.x, 40), m(f.y - t * 0.7, focus.y + 4, 14), m(f.z + Math.cos(t * 0.7 + f.s), focus.z, 40)); o.rotation.set(t * 1.3 + f.s, t + f.s, t * 0.8); o.scale.setScalar(size); o.updateMatrix(); this.leaf.setMatrixAt(i, o.matrix); } this.leaf.instanceMatrix.needsUpdate = true; }
    }

    // ---------- colours of the sky, sun and plants ----------
    applyLight(timeOnly) {
      const d = this.def, s = this.sky;
      s.top.value.set(d.sky[0]); s.mid.value.set(d.sky[1]); s.hor.value.set(d.sky[2]);
      const n = this.now, dark = 1 - Math.min(1, d.stars) * 0.72, q = n.skyA * dark, u = this.su; // worlds under a night sky keep most of it
      s.top.value.lerp(n.top, q); s.mid.value.lerp(n.mid, q); s.hor.value.lerp(n.hor, q);
      const m = this.tm, cosmic = d.stars >= 1, tq = m.skyA * (cosmic ? 0.55 + 0.45 * m.lamp : 1) * (1 - n.rain * 0.35 * (1 - m.lamp)); // the hour of the day, over the season
      s.top.value.lerp(m.top, tq); s.mid.value.lerp(m.mid, tq); s.hor.value.lerp(m.hor, tq); this.fog.near = n.near * (1 - m.mist * 0.42); this.fog.far = n.far * (1 - m.mist * 0.2);
      u.landC.value.copy(n.landC); u.grassC.value.copy(n.grassC); u.landA.value = n.landA * (0.45 + 0.55 * dark); u.grassA.value = n.grassA * (0.45 + 0.55 * dark); u.snow.value = n.cover; this.water.uniforms.ice.value = n.ice;
      if (!timeOnly) { const c = this.tmpC || (this.tmpC = new T.Color()), own = this.ownC || (this.ownC = d.foliage.map((f) => new T.Color(f))), pine = d.tree === 'pine', soft = n.leaf2.clone().lerp(n.leaf0, 0.25), l = pine ? [n.leaf2, soft, n.leaf2] : [n.leaf0, n.leaf1, n.leaf2], a = n.leafA * (0.35 + 0.65 * dark); this.treeSpots.forEach((_, i) => this.leaves.setColorAt(i, c.copy(own[i % own.length]).lerp(l[i % 3], a).multiplyScalar(d.tree === 'crystal' ? 1 : 0.82))); this.leaves.instanceColor.needsUpdate = true; this.leafMat.emissive.copy(own[0]).lerp(l[0], a); }
      s.stars.value = Math.max(cosmic ? 0.35 : 0, m.stars) * (1 - n.rain * 0.9) * (1 - n.snow * 0.5); s.sunCol.value.set(d.sun).lerp(m.sunC, 0.75).multiplyScalar(m.up); s.halo.value = m.halo; s.tint.value.copy(m.tint); this.sunDir.copy(m.dir);
      this.fog.color.copy(s.hor.value).lerp(s.mid.value, 0.25); this.flowerMat.color.copy(m.tint); this.leaf.material.color.copy(m.tint);
      this.hemi.color.copy(s.mid.value).lerp(WHITE, 0.45); this.hemi.groundColor.copy(M.mix(d.land[1], '#9a86b8', 0.5)); this.hemi.intensity = 0.72 * m.hemi * (1 + m.lamp * n.rain * 0.4);
      this.sun.color.set(d.sun).lerp(m.sunC, 0.7).lerp(WHITE, 0.15); this.sun.intensity = 0.58 * m.sun * m.up;
      this.sun.intensity *= n.sun; this.hemi.intensity *= n.hemi; s.sunCol.value.multiplyScalar(U.clamp(n.sun * 1.4 - 0.45, 0.2, 1.1)); this.lightScenery();
      this.leafMat.emissiveIntensity = this.leafGlow * (d.tree === 'crystal' ? 1.3 : 0.75) * (1 - n.cover * 0.35) * m.leaf; this.lampMat.emissiveIntensity = m.lamp * 0.95; this.winMat.emissiveIntensity = m.lamp; this.su.glowA.value = m.lamp * 0.85;
      if (this.studio) { this.hemi.color.lerp(WHITE, 0.75); this.hemi.intensity = Math.max(this.hemi.intensity, 0.74); this.sun.color.lerp(WHITE, 0.7); this.sun.intensity = Math.max(this.sun.intensity, 0.5); } // choosing clothes needs true colours this.water.uniforms.amt.value = 1;
    }

    // while talking, a fairy turns partly to the viewer so the face stays visible
    toward(n, dx, dz, camera) { if (this.talking !== n) return Math.atan2(dx, dz); const cx = camera.position.x - n.pos.x, cz = camera.position.z - n.pos.z, a = Math.hypot(dx, dz) || 1, b = Math.hypot(cx, cz) || 1; return Math.atan2(dx / a + (cx / b) * 1.1, dz / a + (cz / b) * 1.1); }
    update(dt, t, focus, camera, px) {
      uTime.value = t;
      this.dome.position.copy(camera.position);
      this.sun.target.position.copy(focus); this.sun.position.copy(focus).addScaledVector(this.sunDir, 70);
      this.landmark.update(dt); this.updateSeason(dt, t, focus, px); this.updateTime(focus, px); this.updateGrowth(dt);
      this.npcs.forEach((n) => { n.update(dt, t); const dx = focus.x - n.pos.x, dz = focus.z - n.pos.z; n.root.rotation.y = U.dampAngle(n.root.rotation.y, !n.guest && dx * dx + dz * dz < 80 ? this.toward(n, dx, dz, camera) : n.home, 3, dt); });
      for (let i = this.bursts.length - 1; i >= 0; i--) { const b = this.bursts[i]; b.t += dt; const a = b.m.geometry.attributes.position; for (let k = 0; k < a.count; k++) { b.v[k * 3 + 1] -= dt * 2.4; a.array[k * 3] += b.v[k * 3] * dt; a.array[k * 3 + 1] += b.v[k * 3 + 1] * dt; a.array[k * 3 + 2] += b.v[k * 3 + 2] * dt; } a.needsUpdate = true; b.m.material.opacity = Math.max(0, 1 - b.t / 1.5); if (b.t > 1.5) { this.group.remove(b.m); b.m.geometry.dispose(); b.m.material.dispose(); this.bursts.splice(i, 1); } }
    }
    dispose() {
      const shared = new Set(Object.values(G));
      this.group.traverse((o) => { if (o.geometry && !shared.has(o.geometry) && !o.isSprite) o.geometry.dispose(); if (o.material) [].concat(o.material).forEach((m) => { if (m.map && m.map !== M.shadowTex) m.map.dispose(); m.dispose(); }); if (o.isInstancedMesh) o.dispose(); });
      this.glowTex.dispose(); if (this.sun.shadow && this.sun.shadow.map) this.sun.shadow.map.dispose();
    }
  };
  C.World.wind = wind; C.World.uTime = uTime; // used by js/growth.js
})();
