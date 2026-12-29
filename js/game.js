/* Game loop: input, movement, camera, quests, travel and the ending. */
(function () {
  'use strict';
  const C = window.CIRCLO, T = window.THREE, U = C.util, P = C.progress, UI = C.ui, M = C.models;
  const canvas = document.getElementById('game');
  const Gm = (C.game = { mode: 'menu', world: null, traveler: null, cine: null });

  let renderer;
  try { renderer = new T.WebGLRenderer({ canvas, antialias: !C.isTouch, powerPreference: 'high-performance' }); }
  catch (e) { document.body.innerHTML = '<p style="padding:2rem;color:#fff6e3;font:18px sans-serif">Perangkat ini belum mendukung grafis 3D (WebGL). Coba buka dengan Chrome, Edge, atau Firefox versi terbaru.</p>'; return; }
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(), camera = new T.PerspectiveCamera(52, 1, 0.1, 900);
  const pos = new T.Vector3(), vel = new T.Vector3(), safe = new T.Vector3(), look = new T.Vector3(), tmp = new T.Vector3(), v3 = new T.Vector3();
  const tr = (Gm.traveler = M.traveler(C.save.look)); scene.add(tr.root);
  const blob = new T.Mesh(new T.PlaneGeometry(1.3, 1.3).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ map: M.shadowTex, color: '#1b1f48', transparent: true, opacity: 0.5, depthWrite: false })); scene.add(blob);
  // Kelip and Pucuk walk along
  const pals = ['kelip', 'pucuk'].map((id, i) => { const p = M.companion(id), sh = blob.clone(); sh.material = blob.material.clone(); sh.material.opacity = 0.4; sh.scale.setScalar(0.62); p.root.scale.setScalar(0.95); scene.add(p.root, sh); return { ...p, sh, side: i ? 1 : -1, speed: 0 }; });
  function follow(dt) {
    const w = Gm.world, show = C.settings.pals && !closeUp();
    pals.forEach((p) => {
      p.root.visible = p.sh.visible = show; if (!show) return; const r = p.root.position, s = Math.sin(heading), c = Math.cos(heading), back = flying ? 0.1 : 0.8, wide = flying ? 2.1 : 1.25, ox = r.x, oz = r.z;
      let x = pos.x - s * back + c * wide * p.side, z = pos.z - c * back - s * wide * p.side; if (talkTo) { const dx = pos.x - talkTo.pos.x, dz = pos.z - talkTo.pos.z, l = Math.hypot(dx, dz) || 1, q = (p.side < 0 ? 1.15 : 2.15) * side; x = pos.x + (dx * 0.25 - dz * q) / l; z = pos.z + (dz * 0.25 + dx * q) / l; } // stand away from the camera
      if (Math.hypot(r.x - pos.x, r.z - pos.z) > 13 || Math.abs(r.y - pos.y) > 14) r.set(x, pos.y, z); r.x = U.damp(r.x, x, 3.6, dt); r.z = U.damp(r.z, z, 3.6, dt);
      for (const k of w.colliders) { const dx = r.x - k.x, dz = r.z - k.z, q = k.r + 0.34, d = Math.hypot(dx, dz) || 0.01; if (d < q && r.y < k.y) { r.x = k.x + (dx / d) * q; r.z = k.z + (dz / d) * q; } }
      const g = w.ground(r.x, r.z, pos.y + 1.4), onLand = g > pos.y - 2.4; r.y = U.damp(r.y, flying || !onLand ? pos.y + 0.35 : g, 7, dt); if (r.y < g) r.y = g;
      const vx = (r.x - ox) / Math.max(dt, 0.001), vz = (r.z - oz) / Math.max(dt, 0.001); p.speed = U.damp(p.speed, Math.min(12, Math.hypot(vx, vz)), 8, dt); p.root.rotation.y = U.dampAngle(p.root.rotation.y, p.speed > 0.7 ? Math.atan2(vx, vz) : talkTo ? Math.atan2(talkTo.pos.x - r.x, talkTo.pos.z - r.z) : heading - p.side * 0.3, 7, dt);
      p.update(dt, clock, p.speed); p.sh.visible = g > -Infinity && r.y - g < 9; p.sh.position.set(r.x, g + 0.05, r.z);
    });
  }
  // now and then one of them shares a small thought about this world's topics
  let palT = 22, told = false;
  function chatter(dt) {
    if (!C.settings.pals || (palT -= dt) > 0) return; palT = 80 + Math.random() * 40;
    if (!told) { told = true; return UI.echo(C.isTouch ? 'Ketuk gambarku di kanan layar kalau kamu mau mendengar materi.' : 'Tekan K kalau kamu mau mendengar materi dari kami.', 'kelip'); }
    const l = Gm.world.def.topics, m = C.materi[l[Math.floor(Math.random() * l.length)]]; UI.echo(Math.random() < 0.5 ? m.tanya : m.coba, m.oleh);
  }
  // the name of a place, once per visit to a world
  let seen = null, placeT = 0; function arrive(dt) { if ((placeT -= dt) > 0) return; placeT = 0.5; const w = Gm.world; if (!seen || seen.w !== w) seen = { w, l: ['Reruntuhan Awal'] }; const n = w.placeAt(pos); if (n && !seen.l.includes(n)) { seen.l.push(n); UI.toast(UI.icon('map') + ' ' + n); } }
  const closeUp = () => UI.open === 'character' || UI.open === 'new';
  let yaw = Math.PI, pitch = 0.2, dist = 6.4, heading = Math.PI, grounded = true, flying = false, landing = false, held = 0, due = false, near = null, busy = false, talkTo = null, side = 1, objective = null, clock = 0, pr = 1, slow = 0, frames = 0, idleSave = 0;
  Gm.debug = { pos, vel, camera, renderer, scene, get near() { return near; }, get flying() { return flying; }, get objective() { return objective; }, look(y, p) { yaw = y; pitch = p; } };

  // ---------- sizing ----------
  const basePR = () => Math.min(window.devicePixelRatio || 1, { low: 1, medium: 1.5, high: 2 }[C.settings.quality]);
  function resize() { const w = innerWidth, h = innerHeight; camera.aspect = w / h; camera.fov = w < h ? 64 : 52; camera.updateProjectionMatrix(); renderer.setPixelRatio(pr); renderer.setSize(w, h, false); }
  addEventListener('resize', resize);

  // ---------- worlds ----------
  function load(id, keepPos) {
    if (Gm.world) { scene.remove(Gm.world.group); Gm.world.dispose(); }
    const w = (Gm.world = new C.World(C.world(id), C.settings.quality)); scene.add(w.group); scene.fog = w.fog;
    renderer.shadowMap.enabled = !!w.q.shadow; pr = basePR(); slow = 0; resize();
    UI.seasonIcon(); C.localMap(w, w.season); C.audio.setRoot(C.world(id).root); place(keepPos || w.spawn);
  }
  function place(p) { pos.set(p.x, p.y, p.z); const g = Gm.world.ground(pos.x, pos.z, pos.y + 2); if (g > -Infinity) pos.y = Math.max(pos.y, g); vel.set(0, 0, 0); safe.copy(pos); flying = landing = false; grounded = true; look.copy(pos); }
  Gm.travel = async (id, intro) => {
    busy = true; await UI.veil(true, 'Menuju ' + C.world(id).nama); Gm.mode = 'play'; load(id); C.save.worldId = id; C.save.started = true; saveNow(); UI.hud(true); yaw = 0; heading = Math.PI; pitch = 0.16;
    await UI.veil(false); busy = false; const d = C.world(id); if (intro) UI.titleCard('Dunia ' + id, d.name, d.nama);
  };
  Gm.rebuild = async () => { await UI.veil(true); load(Gm.world.def.id, pos.clone()); await UI.veil(false); };
  Gm.toMenu = async () => { saveNow(); await UI.veil(true, 'Menyimpan perjalanan'); Gm.mode = 'menu'; menuPose(); UI.menu(); await UI.veil(false); };
  // ---------- seasons ----------
  let seasonT = 0; const PART_LENGTH = 120, SEASON_LENGTH = PART_LENGTH * 4; // seconds of play: one part of the day, and one whole day per season
  Gm.setSeason = (id) => { const s = C.season(id); C.save.season = s.id; seasonT = 0; C.audio.play('musim'); Gm.world.setSeason(s.id); UI.seasonIcon(); if (C.save.started) C.persist(); if (Gm.mode === 'play' && !UI.open) UI.toast(UI.icon(s.icon) + ' ' + s.say); };
  // ---------- time of day ----------
  let goalDay = null, part = C.timeNow().id; // goalDay: the moment the player asked for, reached in a few seconds
  Gm.setTime = (id) => { const i = C.times.findIndex((t) => t.id === id); if (i < 0) return; let g = i + 0.3; while (g <= C.save.day + 0.02) g += 4; goalDay = g; };
  Gm.nextTime = () => { const i = Math.floor(goalDay === null ? C.save.day : goalDay) % 4; Gm.setTime(C.times[(i + 1) % 4].id); };
  function passTime(dt) {
    if (goalDay !== null) { C.save.day += Math.max(0.12, (goalDay - C.save.day) * 1.1) * Math.min(dt, 0.05); if (C.save.day >= goalDay) { C.save.day = goalDay; goalDay = null; if (C.save.started) C.persist(); } }
    else if (C.settings.autoTime && playing()) C.save.day += dt / PART_LENGTH; else return;
    if (goalDay === null || goalDay < 4) C.save.day %= 4; else if (C.save.day >= 4) { C.save.day -= 4; goalDay -= 4; }
    const t = C.timeNow(); if (t.id !== part) { part = t.id; if (Gm.mode === 'play' && !Gm.cine) { C.audio.play(part); UI.toast(UI.icon(t.icon) + ' ' + t.say); } }
  }
  Gm.facing = () => heading; Gm.gain = () => gain(); Gm.guideTo = () => guideTo();
  Gm.faceCamera = () => { heading = yaw; };
  function menuPose() { place(Gm.world.spawn); heading = -0.4; }
  function saveNow() { if (Gm.mode !== 'play' || !C.save.started || Gm.cine) return; C.save.pos = [safe.x, safe.y, safe.z]; if (!C.persist()) { UI.toast('Progres tidak bisa disimpan di browser ini.'); } }
  addEventListener('pagehide', saveNow); document.addEventListener('visibilitychange', () => { if (document.hidden) saveNow(); });

  Gm.start = async () => {
    const o = await UI.newGame(); if (o.look.rare && C.save.lookLama && !C.dev) o.look = { ...C.save.lookLama, gender: o.look.gender, rare: null }; C.resetSave(); Object.assign(C.save, o, { started: true }); P.tidy(C.save.look); tr.setLook(C.save.look);
    await UI.openingMap(); Gm.mode = 'play'; load(1); C.save.worldId = 1; saveNow(); yaw = 0; heading = Math.PI; Gm.cine = (t) => { const a = t * 0.05; tmp.set(pos.x + Math.sin(a - 0.95) * (7.4 + t * 0.22), pos.y + 2.5 + t * 0.12, pos.z + Math.cos(a - 0.95) * (7.4 + t * 0.22)); return [tmp, v3.set(pos.x, pos.y + 1.6, pos.z)]; }; Gm.cineT = 0;
    await UI.veil(false);
    await UI.verse(['Di Lumora, setiap penghuni tumbuh dengan caranya sendiri.', 'Ada yang cepat, ada yang pelan. Semuanya punya cerita.', 'Hari ini, seorang pengelana datang untuk belajar mengenal diri.', (C.save.name ? C.save.name + ', pengelana' : 'Pengelana') + ' itu adalah kamu.']);
    Gm.cine = null; UI.hud(true); UI.titleCard('Dunia 1', 'The Beginning of Me', 'Padang Awal Mula');
    setTimeout(() => playing() && UI.echo(C.isTouch ? 'Geser sisi kiri layar untuk berjalan. Ketuk tombol sayap untuk terbang, tahan untuk naik.' : 'WASD untuk berjalan, Shift untuk lari. Spasi untuk melompat, G untuk terbang. Seret mouse untuk melihat.'), 4200);
  };
  Gm.resume = async () => {
    UI.close(); busy = true; await UI.veil(true); Gm.mode = 'play'; const id = P.unlocked(C.save.worldId) ? C.save.worldId : 1, p = C.save.pos;
    load(id, p ? new T.Vector3(p[0], p[1], p[2]) : null); yaw = heading + Math.PI; UI.hud(true); await UI.veil(false); busy = false; if (P.allRestored() && C.save.ended && !C.save.rareSeen) return UI.rare(); UI.titleCard('Selamat datang kembali', C.world(id).name, C.save.name);
  };

  // ---------- input ----------
  const keys = {}, stick = { x: 0, y: 0, id: null }; let jumpHeld = false, jumpTap = false, downHeld = false, downAt = 0, dragId = null, lx = 0, ly = 0;
  const playing = () => Gm.mode === 'play' && !UI.open && !busy && !Gm.cine;
  addEventListener('keydown', (e) => {
    if (e.target.matches('input,textarea') && e.code !== 'Escape') return;
    if (e.code === 'Escape') { if (UI.open) UI.back(); else if (playing()) { C.audio.play('open'); UI.pause(); } return; }
    if (UI.open === 'talk' && e.code === 'KeyE' && !e.repeat) { const b = document.querySelector('#talk:not(.pilih) .row button'); if (b) b.click(); return; }
    if (UI.open === 'talk' && /^(Digit|Numpad)[1-3]$/.test(e.code) && !e.repeat) { const b = document.querySelectorAll('#talk.pilih .row button')[+e.code.slice(-1) - 1]; if (b) b.click(); return; } // answers in a branching story
    if (!playing()) return;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
    if (e.repeat) return; keys[e.code] = true; if (e.code === 'Space') { jumpHeld = jumpTap = true; }
    if (e.code === 'KeyE' || e.code === 'Enter') act(); const go = { KeyM: UI.map, KeyF: UI.emotes, KeyN: UI.localMap, KeyK: UI.materi, KeyC: UI.cari }[e.code]; if (go) { C.audio.play('open'); go(); } if (e.code === 'KeyG') { if (flying) landing = true; else takeOff(); } if (e.code === 'KeyT') { C.audio.play('click'); Gm.nextTime(); }
  });
  addEventListener('keyup', (e) => { keys[e.code] = false; if (e.code === 'Space') jumpHeld = false; });
  const releaseAll = () => { Object.keys(keys).forEach((k) => (keys[k] = false)); jumpHeld = downHeld = false; stick.x = stick.y = 0; stick.id = dragId = null; knob.style.transform = ''; };
  addEventListener('blur', () => releaseAll());
  canvas.addEventListener('pointerdown', (e) => { C.audio.start(); if (dragId === null) { dragId = e.pointerId; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); } });
  canvas.addEventListener('pointermove', (e) => { if (e.pointerId !== dragId) return; const k = 0.0045 * (0.3 + C.settings.sens * 0.7); if (Gm.mode === 'play') { yaw -= (e.clientX - lx) * k; pitch = U.clamp(pitch + (e.clientY - ly) * k, -0.55, 1.25); } else heading += (e.clientX - lx) * 0.01; lx = e.clientX; ly = e.clientY; });
  ['pointerup', 'pointercancel'].forEach((n) => canvas.addEventListener(n, (e) => { if (e.pointerId === dragId) dragId = null; }));
  canvas.addEventListener('wheel', (e) => { e.preventDefault(); dist = U.clamp(dist + e.deltaY * 0.006, 3.4, 13); }, { passive: false });
  const sk = document.getElementById('stick'), knob = sk.firstElementChild, fly = document.getElementById('fly'), down = document.getElementById('turun');
  const moveStick = (e) => { const r = sk.getBoundingClientRect(), R = r.width / 2; let x = (e.clientX - r.left - R) / R, y = (e.clientY - r.top - R) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } stick.x = x; stick.y = y; knob.style.transform = `translate(${x * R * 0.6}px,${y * R * 0.6}px)`; };
  sk.addEventListener('pointerdown', (e) => { stick.id = e.pointerId; sk.setPointerCapture(e.pointerId); moveStick(e); }); sk.addEventListener('pointermove', (e) => { if (e.pointerId === stick.id) moveStick(e); });
  ['pointerup', 'pointercancel'].forEach((n) => sk.addEventListener(n, () => { stick.id = null; stick.x = stick.y = 0; knob.style.transform = ''; }));
  fly.addEventListener('pointerdown', (e) => { fly.setPointerCapture(e.pointerId); if (!playing()) return; jumpHeld = true; if (!flying) takeOff(); }); ['pointerup', 'pointercancel'].forEach((n) => fly.addEventListener(n, () => (jumpHeld = false)));
  // Hold to go down, tap once to land.
  down.addEventListener('pointerdown', (e) => { down.setPointerCapture(e.pointerId); downHeld = true; downAt = e.timeStamp; }); down.addEventListener('pointerup', (e) => { if (downHeld && flying && e.timeStamp - downAt < 350) landing = true; downHeld = false; }); down.addEventListener('pointercancel', () => (downHeld = false));
  [fly, down].forEach((b) => ['contextmenu', 'mousedown'].forEach((n) => b.addEventListener(n, (e) => e.preventDefault()))); // mousedown: keep the focus away, so that Space stays the jump key
  document.getElementById('act').addEventListener('click', (e) => { e.currentTarget.blur(); act(); });

  // ---------- movement ----------
  const CEILING = 34; // how high the wings can go
  function takeOff() { flying = true; landing = grounded = false; vel.y = Math.max(vel.y, 9); C.audio.play('fly'); }
  let flapT = 0, stride = 0;
  function surface() { const w = Gm.world, r = Math.hypot(pos.x, pos.z); if (pos.y < -0.32 && !w.paved(pos.x, pos.z)) return w.now.ice > 0.5 ? 'batu' : 'air'; if (r < 6 || w.paved(pos.x, pos.z)) return 'batu'; if (w.now.cover > 0.4) return 'salju'; return pos.y < 0.45 ? 'pasir' : 'rumput'; }
  function steps(dt) { const v = tr.state.speed; if (!grounded || v < 0.8) { stride = 0.7; return; } if ((stride += v * dt) > (v > 6.5 ? 2.15 : 1.35)) { stride = 0; C.audio.step(surface(), v > 6.5); } }
  function move(dt) {
    const on = playing(), w = Gm.world; let x = 0, z = 0;
    if (on) { x = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0) + stick.x; z = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0) + stick.y; }
    let mag = Math.min(1, Math.hypot(x, z)); if (mag < 0.12) mag = 0; const run = keys.ShiftLeft || keys.ShiftRight || (stick.id !== null && mag > 0.8);
    const max = flying ? (run ? 17 : 11) : run ? 9.2 : 5.2, dir = Math.atan2(x, z) + yaw, tx = mag ? Math.sin(dir) * max * mag : 0, tz = mag ? Math.cos(dir) * max * mag : 0;
    const k = flying ? 2.4 : grounded ? 10 : 3.5; vel.x = U.damp(vel.x, tx, k, dt); vel.z = U.damp(vel.z, tz, k, dt);
    if (mag) heading = U.dampAngle(heading, dir, flying ? 5 : 11, dt);

    if (on && jumpTap && grounded) { vel.y = 8.2; grounded = false; held = 0; C.audio.play('jump'); jumpTap = false; }
    else if (on && jumpTap && !flying) takeOff();
    jumpTap = false; held = on && jumpHeld ? held + dt : 0;
    if (!grounded && !flying && held > 0.24 && vel.y < 6) takeOff();
    if (flying) { if ((flapT -= dt) < 0 && vel.y > 0.5) { flapT = 0.48; C.audio.play('flap'); }
      // Without a key the traveler hovers. Low over a hill the wings lift a little, so that flying forward never ends in the grass.
      if (on && jumpHeld) landing = false; const up = on && jumpHeld, sink = !up && (landing || talkTo || (on && (downHeld || keys.KeyQ))), low = pos.y - w.ground(pos.x, pos.z, pos.y) < 1.1;
      vel.y = U.damp(vel.y, up ? 7.5 : sink ? -7 : low ? 2.4 : Math.sin(clock * 2.2) * 0.3, up || sink ? 3.2 : 2.6, dt); if (pos.y > CEILING) vel.y = Math.min(vel.y, 0);
    } else if (!grounded) vel.y = Math.max(vel.y - 21 * dt, -19);

    pos.x += vel.x * dt; pos.z += vel.z * dt; pos.y += vel.y * dt;
    { const r = Math.hypot(pos.x, pos.z), e = w.edge(Math.atan2(pos.z, pos.x)) - 1.5; if (r > e) { pos.x *= e / r; pos.z *= e / r; } } // the shore is the limit
    for (const c of w.colliders) { const dx = pos.x - c.x, dz = pos.z - c.z, r = c.r + 0.32, d = dx * dx + dz * dz; if (d < r * r && pos.y < c.y) { const l = Math.sqrt(d) || 0.01; pos.x = c.x + (dx / l) * r; pos.z = c.z + (dz / l) * r; } }
    const g = w.ground(pos.x, pos.z, pos.y);
    if (pos.y <= g + 0.02 && vel.y <= 0.01) { if (!grounded) { tr.state.land = U.clamp(-vel.y * 0.022, 0.04, 0.26); C.audio.play('land'); } pos.y = g; vel.y = 0; grounded = true; flying = landing = false; }
    else if (grounded) { if (pos.y - g < 0.55 && vel.y <= 0) pos.y = g; else grounded = false; }
    else if (pos.y < g) { pos.y = g; if (vel.y < 0) vel.y = 0; }
    if (grounded) safe.copy(pos);
    const s = tr.state; s.speed = Math.hypot(vel.x, vel.z); s.fly = U.damp(s.fly, flying ? 1 : 0, 6, dt); s.vy = vel.y; s.grounded = grounded; steps(dt);
  }

  // ---------- camera ----------
  let lastScr = null;
  // Turn the traveler toward the nearest direction with nothing between them and the camera.
  function clearView() {
    const blocked = (a) => Gm.world.colliders.some((c) => { const dx = c.x - pos.x, dz = c.z - pos.z, s = U.clamp(dx * Math.sin(a) + dz * Math.cos(a), 0, 5); return pos.y < c.y && Math.hypot(dx - Math.sin(a) * s, dz - Math.cos(a) * s) < c.r + 0.9 && s > 0.2; });
    for (let i = 0; i < 16; i++) { const a = heading + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 8); if (!blocked(a)) { heading = a; return; } }
  }
  function cam(dt) {
    const w = Gm.world;
    if (Gm.cine) { Gm.cineT += dt; const [p, l] = Gm.cine(Gm.cineT); camera.position.lerp(p, 1 - Math.exp(-1.6 * dt)); look.lerp(l, 1 - Math.exp(-3 * dt)); camera.lookAt(look); return; }
    const wide = innerWidth > innerHeight, scr = closeUp() ? 'character' : UI.open, cut = scr !== lastScr && (scr === 'character' || lastScr === 'character'); lastScr = scr; // cut, do not fly through the character
    if (Gm.mode === 'menu' || scr === 'character') {
      if (cut && Gm.mode === 'play') clearView(); const c = scr === 'character', d = c ? 4.2 : 6.2, a = c ? heading : -0.5 + Math.sin(clock * 0.1) * 0.06, rx = Math.cos(a), rz = -Math.sin(a); // rx,rz = camera right
      const side = wide ? (c ? -0.95 : 1.9) : 0, h = wide ? 0 : c ? -0.95 : -0.5;
      tmp.set(pos.x + Math.sin(a) * d, pos.y + 1.45, pos.z + Math.cos(a) * d); v3.set(pos.x - rx * side, pos.y + 1.3 + h, pos.z - rz * side); tmp.x -= rx * side; tmp.z -= rz * side; if (!wide) tmp.y += h * 0.4;
      const g = w.ground(tmp.x, tmp.z, 99); tmp.y = Math.max(tmp.y, g + 0.4); const k = cut ? 1 : 1 - Math.exp(-4 * dt); camera.position.lerp(tmp, k); look.lerp(v3, k); camera.lookAt(look); return;
    }
    if (talkTo) { const n = talkTo.pos, dx = pos.x - n.x, dz = pos.z - n.z, l = Math.hypot(dx, dz) || 1; v3.set((pos.x + n.x) / 2, n.y + 1.1, (pos.z + n.z) / 2); const far = wide ? 4.6 : 7.4; if (!wide) v3.y -= 1; tmp.set(v3.x + (dz / l) * far * side + (dx / l) * 1.8, v3.y + 1.1, v3.z - (dx / l) * far * side + (dz / l) * 1.8); }
    else {
      v3.set(pos.x, pos.y + 1.45, pos.z); const d = dist + tr.state.fly * 1.8;
      if (playing() && dragId === null && tr.state.speed > 3 && !stickOnlyBack()) yaw = U.dampAngle(yaw, heading + Math.PI, flying ? 0.7 : 0.4, dt);
      tmp.set(v3.x + Math.sin(yaw) * Math.cos(pitch) * d, v3.y + Math.sin(pitch) * d, v3.z + Math.cos(yaw) * Math.cos(pitch) * d);
    }
    const g = w.ground(tmp.x, tmp.z, 99); if (g < v3.y + 3 && tmp.y < g + 0.45) tmp.y = g + 0.45;
    const k = cut ? 1 : 1 - Math.exp(-(talkTo ? 3.2 : 11) * dt); camera.position.lerp(tmp, k); look.lerp(v3, cut ? 1 : 1 - Math.exp(-14 * dt)); camera.lookAt(look);
  }
  const stickOnlyBack = () => { const d = Math.cos(heading - yaw - Math.PI); return d < -0.4; };

  // ---------- progress ----------
  function gain() { due = true; } // due: check soon whether a new world opens

  // ---------- interaction ----------
  // Which side the camera takes in a conversation: 1 as usual, -1 when a tree, house or lantern would stand in the way there.
  function openSide(n) {
    const wide = innerWidth > innerHeight, dx = pos.x - n.x, dz = pos.z - n.z, l = Math.hypot(dx, dz) || 1, mx = (pos.x + n.x) / 2, mz = (pos.z + n.z) / 2, far = wide ? 4.6 : 7.4;
    const hits = (s) => { const cx = mx + (s * dz * far + dx * 1.8) / l, cz = mz + (-s * dx * far + dz * 1.8) / l; return Gm.world.colliders.filter((c) => { if (Math.hypot(c.x - n.x, c.z - n.z) < 0.2) return false; return [[n.x, n.z], [mx, mz], [pos.x, pos.z]].some(([x, z]) => { const vx = cx - x, vz = cz - z, t = U.clamp(((c.x - x) * vx + (c.z - z) * vz) / (vx * vx + vz * vz), 0, 1); return Math.hypot(c.x - x - vx * t, c.z - z - vz * t) < c.r + 0.35; }); }).length; };
    return hits(1) > hits(-1) ? -1 : 1;
  }
  async function act() {
    if (!playing() || !near) return; const it = near, w = Gm.world, d = w.def; near = null; releaseAll();
    if (it.id === 'npc') { talkTo = w.talking = it.npc; side = openSide(it.npc.pos); vel.set(0, vel.y, 0); heading = Math.atan2(it.npc.pos.x - pos.x, it.npc.pos.z - pos.z); tr.state.wave = 1.2; if (it.npc.mood) it.npc.mood('ceria', 5); try { it.npc.quest ? await lesson(it.npc.quest) : it.npc.resident ? await chat(it.npc) : await guide(it.npc); } catch (e) { if (e.message !== 'leave') { console.error(e); UI.close(); } else UI.toast('Misi disimpan. Kamu bisa melanjutkannya kapan saja.'); } talkTo = w.talking = null; saveNow(); await milestones(); }
    if (it.id === 'landmark') await monument();
  }
  async function guide(n) {
    const d = Gm.world.def, we = Array.isArray(d.guide.fairy) ? 'Kami' : 'Aku', k = await UI.dialogue(n.name, d.nama, [`Selamat datang di ${d.name}. ${we} ${n.name}.`, d.desc, `Di sini kita belajar tentang ${d.topics.length > 1 ? d.topics.slice(0, 2).join(' dan ') : d.topics[0]}. Kelip dan Pucuk sudah membawa materinya. Pelajari semuanya untuk membuka dunia berikutnya.`], ['Pelajari materinya', 'Nanti saja']); if (k === 0) UI.materi(d.id);
  }
  const WEATHER = { semi: 'Tadi ada kelopak jatuh tepat di hidungku. Hatsyi!', panas: 'Panas sekali hari ini. Jangan lupa minum, ya.', hujan: 'Aku suka bunyi hujan. Seperti Lumora sedang bertepuk tangan.', gugur: 'Lihat daun-daun itu. Mereka berani melepaskan, lalu tumbuh lagi.', dingin: 'Brrr. Kalau kamu kedinginan, syal di menu Character hangat, lho.' };
  const HOURS = { pagi: 'Selamat pagi! Udara pagi enak untuk memulai hal baru.', siang: 'Sudah siang. Jangan lupa istirahat sebentar, ya.', sore: 'Aku suka cahaya sore. Hari ini kamu sudah belajar apa?', malam: 'Lentera sudah menyala. Kalau mengantuk, tidur yang cukup, ya.' };
  // Kawan Lumora share one point from the booklets of this world, and can open the full material.
  async function share(n) {
    const w = Gm.world.def, i = n.said++, t = i % w.topics.length, m = C.materi[w.topics[t]], k = await UI.dialogue(n.name, n.role, [n.resident.line[i % n.resident.line.length], 'Mau dengar satu hal yang kupelajari di ' + w.nama + '?'], ['Mau!', 'Lain kali']); if (k) return;
    if (n.mood) n.mood('binar', 6); if (0 === await UI.dialogue(n.name, w.topics[t], [m.poin[Math.floor(i / w.topics.length) % m.poin.length], m.tanya], ['Buka materinya', 'Terima kasih, ' + n.name])) UI.materi(w.id, t);
  }
  async function chat(n) { if (n.kawan) return share(n); const l = n.resident.line, i = n.said++; await UI.dialogue(n.name, n.role, [i % 4 === 3 ? HOURS[C.timeNow().id] : i % 4 === 1 ? WEATHER[C.save.season] : l[(i >> 1) % l.length]], ['Sampai jumpa']); }
  // A branching story, played inside the conversation. Every answer leads somewhere, and the player may always go back.
  async function kisah(q) {
    const k = C.cerita[q.id]; if (!k) return; const w = Gm.world, n = talkTo, B = k.babak, S = C.save, ends = Object.keys(B).filter((x) => B[x].akhir), seen = (S.kisah[q.id] = S.kisah[q.id] || []), f = w.callFriend(k.teman, n.pos, pos, side);
    try {
      await UI.dialogue(q.npc.name, 'Cerita bercabang: ' + k.judul, ['Sekarang bayangkan kamu ada di dalam cerita ini. Pilihanmu menentukan akhirnya.']);
      let id = 'mulai', from = 'mulai';
      for (;;) {
        const b = B[id]; if (b.rasa && f.mood) f.mood(b.rasa, 600); if (n.mood) n.mood(b.akhir && !b.baik ? 'melas' : 'lembut', 600);
        if (!b.akhir) { const me = b.siapa === 'teman', r = await UI.dialogue(me ? k.teman.nama : b.siapa || q.npc.name, me ? k.teman.peran : b.siapa ? '' : 'bercerita', b.t, b.pilih.map((x) => x[0]), true); from = id; id = b.pilih[r][1]; continue; }
        if (!seen.includes(id)) seen.push(id); saveNow(); C.audio.play(b.baik ? 'benar' : 'salah'); if (b.baik) { w.burst(f.pos.clone().add(new T.Vector3(0, 1.6, 0)), w.def.accent, 40); if (n.mood) n.mood('ceria', 5); }
        const go = b.baik ? ['Lanjut', 'Coba pilihan lain', 'Dari awal'] : ['Coba pilihan lain', 'Lanjut', 'Dari awal'], r = go[await UI.dialogue('Akhir: ' + b.akhir, `${seen.length} dari ${ends.length} akhir ditemukan`, b.t, go)];
        if (r === 'Lanjut') return; id = r === 'Dari awal' ? 'mulai' : from;
      }
    } finally { w.sendHome(f); if (n.mood) n.mood('ceria', 3); }
  }
  // The world answers a finished lesson: the camera steps back and watches things grow around the fairy.
  async function bloom(q) {
    const w = Gm.world, n = talkTo.pos, a0 = Math.atan2(camera.position.x - n.x, camera.position.z - n.z); UI.hud(false); Gm.cineT = 0;
    Gm.cine = (t) => { const a = a0 + t * 0.1, d = Math.min(12.5, 7 + t * 2.4), x = n.x + Math.sin(a) * d, z = n.z + Math.cos(a) * d; return [tmp.set(x, Math.max(n.y + Math.min(7.4, 3 + t * 1.8), w.ground(x, z, 99) + 1.5), z), v3.set(n.x, n.y + 0.9, n.z)]; };
    setTimeout(() => { w.grow(q.id); C.audio.play('musim'); }, 500); await UI.verse([w.growthText(q.npc.name)], 4300); w.grow(q.id); Gm.cine = null; UI.hud(true);
  }
  // One lesson runs from start to finish in one place: story, material, exercise, quiz, reflection.
  async function lesson(q) {
    const S = C.save, n = q.npc, c = q[S.age]; let st = P.quest(q.id); const again = !!st && st.stage === 'done';
    if (!st) { await UI.dialogue(n.name, n.role, q.story); await kisah(q); C.audio.play('misi'); await UI.learn(q, c.learn); UI.close(); st = S.quests[q.id] = { stage: 'ready', stars: 0, reflection: '', result: '' }; saveNow(); }
    else if (again) { const w = P.state(q.world), more = w.unread.length && w.done === w.total, k = await UI.dialogue(n.name, n.role, more ? [q.outro, 'Masih ada topik lain di negeri ini. Kelip dan Pucuk membawa materinya.'] : [q.outro], ['Sampai jumpa', 'Ulangi misi'].concat(more ? 'Pelajari materi' : [], C.cerita[q.id] ? 'Mainkan ceritanya' : [])); if (k === 0) return; if (k === 2 && more) return UI.materi(q.world); if (k > 1) return kisah(q); await UI.learn(q, c.learn); }
    else { const k = await UI.dialogue(n.name, n.role, ['Selamat datang lagi. Kita lanjutkan pelajaran tadi, ya.'], ['Lanjutkan', 'Ulangi penjelasannya']); if (k === 1) { await UI.learn(q, c.learn); UI.close(); } }
    if (!again) await UI.dialogue(n.name, n.role, q.ready);
    const result = await UI.challenge(q, c.challenge), right = await UI.quiz(q, c.quiz), text = await UI.reflect(q, c.reflect, st.reflection); UI.close();
    if (result) st.result = result; st.reflection = text; const xp = P.xp(); st.stars = Math.max(st.stars, right); if (again) { if (!UI.gained(xp)) UI.toast('Misi diulang. Jurnalmu sudah diperbarui.'); return; }
    st.stage = 'done'; gain(); saveNow(); C.audio.play('triumph'); tr.state.collect = 1; Gm.world.burst(v3.set(pos.x, pos.y + 1, pos.z).clone(), Gm.world.def.accent, 90);
    await UI.reward(q, right, c.quiz.length, xp, C.accessories.find((a) => a.unlock && a.unlock.quest === q.id)); await UI.dialogue(n.name, n.role, [q.outro]); await bloom(q);
  }
  async function monument() {
    const s = P.state(Gm.world.def.id), next = C.world(s.def.id + 1);
    if (s.passed) { const k = await UI.dialogue('Tugu', s.def.nama, ['Kamu sudah menyelesaikan negeri ini.'], next ? ['Buka World Map', 'Tetap di sini'] : ['Tetap di sini']); if (next && k === 0) UI.map(next.id); return; }
    await UI.dialogue('Tugu', s.def.nama, [s.hasContent ? `${s.clear} dari ${s.topics} topik selesai. ${s.done < s.total ? 'Temui para peri untuk melanjutkan.' : 'Sisanya ada di materi Kelip dan Pucuk.'}` : `${s.heard} dari ${s.topics} materi sudah kamu pelajari. Selesaikan semuanya untuk membuka dunia berikutnya.`]);
  }
  // Celebrate a finished world once, then the ending when every world is finished.
  async function milestones() {
    const w = Gm.world, s = P.state(w.def.id), S = C.save; if (!s.passed || S.seenPassage[w.def.id]) return; S.seenPassage[w.def.id] = true; saveNow();
    if (P.allRestored()) return Gm.ending(true);
    const h = w.landmark.root.position.y; UI.hud(false); Gm.cineT = 0; Gm.cine = (t) => { const a = 0.5 + t * 0.12; return [tmp.set(Math.sin(a) * 27, h + 9 + t * 0.4, Math.cos(a) * 27), v3.set(0, h + 6, 0)]; };
    C.audio.play('triumph'); await new Promise((r) => setTimeout(r, 1500)); w.burst(new T.Vector3(0, h + 6, 0), w.def.accent, 160); if (s.restored) w.grow('*');
    if (s.restored) await UI.verse(['Semua pelajaran di ' + s.def.nama + ' selesai.', 'Kamu tidak menjadi orang lain. Kamu makin mengenal dirimu.'].slice(0, w.def.id === 1 ? 2 : 1), 4200);
    Gm.cine = null; UI.hud(true); const n = C.world(w.def.id + 1); if (!n) return;
    const k = await UI.card({ small: 'Dunia baru terbuka', title: n.name, text: n.desc, buttons: ['Lihat di World Map', 'Tetap di sini'] }); if (k === 0) UI.map(n.id);
  }

  // ---------- the ending ----------
  Gm.ending = async (earned) => {
    busy = true; C.dayFix = 2.4; await UI.veil(true); UI.hud(false); Gm.mode = 'play'; load(8); const w = Gm.world; w.setSeason('semi', true); place({ x: 0, y: w.flats[0].h + 1, z: 11.6 }); heading = 0.2;
    // fairies from all eight lands come to the great tree
    C.worlds.forEach((d, i) => { const a = (i - 3.5) * 0.34, m = M.npc(d.guide), x = Math.sin(a) * 10.5, z = Math.cos(a) * 10.5 - 0.6; m.root.position.set(x, w.ground(x, z, 99), z); m.root.rotation.y = a; w.group.add(m.root); if (m.mood) m.mood('ceria', 90); w.npcs.push({ ...m, name: d.guide.name, pos: m.root.position, home: a, guest: true }); });
    let pop = 1.5; Gm.cineT = 0; Gm.cine = (t) => { if (t > pop) { pop = t + 1.3; w.burst(new T.Vector3((Math.random() - 0.5) * 16, pos.y + 5, 8 + Math.random() * 4), C.worlds[Math.floor(Math.random() * 8)].accent, 60); } const a = 0.3 - Math.min(t, 40) * 0.015, d = 9 + Math.min(t, 40) * 0.3; return [tmp.set(Math.sin(a) * d, pos.y + 2.6 + Math.min(t, 40) * 0.12, 10 + Math.cos(a) * d), v3.set(0, pos.y - 0.2 + Math.min(t, 30) * 0.1, 6)]; };
    const [p] = Gm.cine(0); camera.position.copy(p); C.audio.play('triumph'); await UI.veil(false);
    await UI.verse(['Penghuni delapan negeri datang merayakan perjalananmu.', 'You don’t need to become someone else.', 'You are already growing, one small step at a time.', 'Keep learning. Keep being you.'], 5200);
    if (earned || P.allRestored()) { C.save.ended = true; C.save.worldId = 8; C.save.pos = null; C.persist(); }
    await UI.card({ small: 'Pencapaian terakhir', title: 'KEEP GROWING, KEEP BEING YOU', text: 'Kamu tidak perlu menjadi orang lain. Teruslah belajar, dan bantu orang di sekitarmu ikut tumbuh.', buttons: ['Kembali ke Lumora'], cls: 'mid glow' });
    if (P.rareOpen() && !C.save.rareSeen) await UI.rare();
    Gm.cine = null; C.dayFix = null; await UI.veil(true); if (C.save.started) { load(P.unlocked(C.save.worldId) ? C.save.worldId : 1); UI.hud(true); } else { load(1); Gm.mode = 'menu'; menuPose(); UI.menu(); } busy = false; await UI.veil(false);
  };

  // ---------- quest guidance ----------
  // The arrow follows the lessons by itself. With Gm.seek the player points it at any character instead, until they meet.
  let seek = null; Gm.seek = (n) => { seek = n || null; C.audio.play('misi'); if (n) UI.toast(UI.icon('compass') + ' Panah menunjuk ke <b>' + n.name + '</b>'); }; Object.defineProperty(Gm, 'sought', { get: () => (seek && Gm.world.npcs.includes(seek) ? seek : null) });
  function guideTo() { const n = Gm.sought; return n ? { title: 'Cari ' + n.name, sub: n.quest ? n.quest.title : n.role, icon: 'compass', pos: n.pos, npc: n } : lessonGoal(); }
  const ARROW = (() => {
    const s = new T.Shape(); [[0, 0.62], [0.42, 0.08], [0.17, 0.13], [0.13, -0.42], [0, -0.32], [-0.13, -0.42], [-0.17, 0.13], [-0.42, 0.08]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath();
    const geo = (g, d) => new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: g, bevelThickness: 0.03, bevelSegments: 2 }).translate(0, 0, -d / 2).rotateX(Math.PI / 2), root = new T.Group(), body = new T.Mesh(geo(0.03, 0.06), new T.MeshBasicMaterial({ color: '#ffc95e', fog: false })), edge = new T.Mesh(geo(0.085, 0.02), new T.MeshBasicMaterial({ color: '#2a2238', fog: false })); edge.position.y = -0.03; root.add(edge, body); root.visible = false; scene.add(root); return root;
  })();
  // It floats above the traveler's head and leans toward the camera, so that it can be read from any side.
  let aim = 0; const UP = new T.Vector3(0, 1, 0), turnQ = new T.Quaternion(), leanQ = new T.Quaternion();
  function point(o, d, dt) {
    ARROW.visible = playing() && C.settings.panah && d > 4.5; if (!ARROW.visible) return;
    aim = U.dampAngle(aim, Math.atan2(o.pos.x - pos.x, o.pos.z - pos.z), 9, dt); const cx = camera.position.x - pos.x, cz = camera.position.z - pos.z, l = Math.hypot(cx, cz) || 1, beat = Math.sin(clock * 4) * 0.07;
    ARROW.quaternion.copy(leanQ.setFromAxisAngle(tmp.set(cz / l, 0, -cx / l), U.clamp(1.0 - Math.max(0, pitch) * 0.8, 0.15, 1.0))).multiply(turnQ.setFromAxisAngle(UP, aim));
    ARROW.position.set(pos.x, pos.y + 2.5 + tr.state.fly * 0.25, pos.z).add(tmp.set(0, 0, 0.1 + beat).applyQuaternion(ARROW.quaternion)); ARROW.children[1].material.color.set(o.npc ? '#ff9fc0' : '#ffc95e');
  }
  function lessonGoal() {
    const w = Gm.world, d2 = (a) => Math.hypot(a.x - pos.x, a.z - pos.z), nearest = (l, f) => l.reduce((b, x) => (!b || d2(f(x)) < d2(f(b)) ? x : b), null);
    const npcOf = (q) => w.npcs.find((n) => n.quest === q), total = w.quests.length, done = w.quests.filter((q) => P.isDone(q.id)).length, base = { done, total };
    const ready = w.quests.find((q) => P.quest(q.id) && !P.isDone(q.id)); if (ready) return { ...base, title: 'Lanjutkan bersama ' + ready.npc.name, sub: ready.title, icon: ready.badge.icon, pos: npcOf(ready).pos };
    const fresh = w.quests.filter((q) => !P.quest(q.id)); if (fresh.length) { const n = done === 0 ? npcOf(fresh[0]) : nearest(fresh.map(npcOf), (x) => x.pos); return { ...base, title: 'Temui ' + n.name, sub: n.quest.title, icon: n.quest.badge.icon, pos: n.pos }; }
    const s = P.state(w.def.id), g = w.npcs[0]; if (s.unread.length) return { title: total ? 'Materi lainnya' : 'Pelajari materi', sub: 'Temui ' + g.name, icon: 'book', done: s.clear, total: s.topics, pos: g.pos };
    return { ...base, title: 'Negeri ini selesai', sub: 'Lihat Tugu untuk melanjutkan', pos: w.landmark.root.position };
  }
  let miniT = 0;
  let aloft = null;
  function hud(dt) {
    if (aloft !== flying) { aloft = flying; UI.flying(flying); }
    const w = Gm.world; near = null; let best = 1e9;
    if (playing()) for (const i of w.interact) { const d = Math.hypot(i.pos.x - pos.x, i.pos.z - pos.z); if (d < i.r && Math.abs(i.pos.y - pos.y) < 3.5 && d / i.r < best) { best = d / i.r; near = i; } }
    const o = (objective = guideTo()), d = Math.hypot(o.pos.x - pos.x, o.pos.z - pos.z); let marker = null; point(o, d, dt);
    if (o.npc && d < 3.4 && playing()) { UI.toast(UI.icon('check') + ' Kamu sampai di tempat <b>' + o.npc.name + '</b>'); C.audio.play('good'); seek = null; }
    if (playing() && d > 4.5) {
      tmp.set(o.pos.x, o.pos.y + 3.2, o.pos.z).project(camera); const W = innerWidth, H = innerHeight, behind = tmp.z > 1; let x = tmp.x * (behind ? -1 : 1), y = tmp.y * (behind ? -1 : 1); const edge = behind || Math.abs(x) > 0.9 || Math.abs(y) > 0.72;
      if (edge) { const m = Math.max(Math.abs(x) / 0.88, Math.abs(y) / 0.62, 0.001); x /= m; y /= m; } const mx = (x * 0.5 + 0.5) * W, my = (-y * 0.5 + 0.5) * H, low = edge && H > 560 ? (mx < 170 ? 345 : mx > W - 130 ? 340 : 0) : 0; // keep clear of the clock and the round buttons
      marker = { x: mx, y: Math.max(my, low), edge, angle: edge ? Math.atan2(x * W, y * H) : Math.PI, dist: Math.round(d), name: (w.npcs.find((n) => n.pos === o.pos) || { name: 'Tugu' }).name, seek: !!o.npc };
    }
    if (--miniT < 0) { miniT = 6; UI.clock(); UI.mini({ x: pos.x, z: pos.z, heading, goal: o.pos, npcs: w.npcs }); }
    UI.updateHud({ ...o, act: near && near.label, marker });
  }

  // ---------- loop ----------
  let last = performance.now(), stale = false;
  function frame(now) {
    requestAnimationFrame(frame); const raw = (now - last) / 1000; last = now; const dt = Math.min(raw, 0.05); clock += dt; const w = Gm.world; if (!w) return;
    if (stale) { stale = false; resize(); } // resizing clears the canvas, so do it just before drawing
    if (Gm.mode === 'play') move(dt); else { tr.state.speed = 0; tr.state.fly = 0; tr.state.grounded = true; }
    if (due && playing()) { due = false; milestones(); }
    tr.root.position.copy(pos); tr.root.rotation.y = heading; tr.update(dt, clock);
    const g = w.ground(pos.x, pos.z, pos.y); blob.visible = g > -Infinity && pos.y - g < 14; if (blob.visible) { blob.position.set(pos.x, g + 0.05, pos.z); const s = 1 + (pos.y - g) * 0.08; blob.scale.setScalar(s); blob.material.opacity = 0.5 / s; }
    if (playing() && C.settings.autoSeason && (seasonT += dt) > SEASON_LENGTH) Gm.setSeason(C.nextSeason(C.save.season)); passTime(dt); w.studio = closeUp();
    { const r = Math.hypot(pos.x, pos.z); C.audio.nature(dt, { rain: w.wet, snow: w.now.snow, shore: U.smooth(34, 60, r), rush: flying ? Math.min(1, tr.state.speed / 12 + Math.max(0, -vel.y) * 0.06) : 0, k: Gm.mode === 'play' ? 1 : 0.6 }); } cam(dt); w.update(dt, clock, pos, camera, renderer.domElement.height * 0.9); follow(dt); if (playing()) { chatter(dt); arrive(dt); } if (Gm.mode === 'play') hud(dt); else ARROW.visible = false; renderer.render(scene, camera);
    // lower the resolution when a device cannot keep up
    if (!document.hidden && raw < 0.5) { frames++; if (raw > 0.03) slow++; if (frames >= 90) { if (slow > 55 && pr > 0.6) { pr = Math.max(0.6, pr * 0.8); stale = true; } frames = slow = 0; } }
    if ((idleSave += dt) > 12) { idleSave = 0; if (playing()) saveNow(); }
  }

  const fonts = document.fonts ? Promise.race([Promise.all(['900 40px Nunito', 'italic 30px Fondamento'].map((f) => document.fonts.load(f))), new Promise((r) => setTimeout(r, 2500))]).catch(() => {}) : Promise.resolve();
  fonts.then(() => { load(P.unlocked(C.save.worldId) ? C.save.worldId : 1); menuPose(); cam(9); UI.menu(); requestAnimationFrame(frame); document.body.classList.add('ready'); UI.veil(false); });
})();
