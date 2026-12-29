/* CIRCLO core: namespace, content registry, math helpers, save data, progress rules. */
(function () {
  'use strict';
  const C = (window.CIRCLO = { worlds: [], quests: [], accessories: [], tagline: 'Journey of Growth' });

  // ---------- content registry ----------
  C.registerWorlds = (list) => { C.worlds = list; };
  C.registerQuests = (list) => { C.quests.push(...list); };
  C.registerAccessories = (list) => { C.accessories = list; };
  C.world = (id) => C.worlds.find((w) => w.id === id);
  C.questsOf = (worldId) => C.quests.filter((q) => q.world === worldId);
  C.quest = (id) => C.quests.find((q) => q.id === id);
  C.questFor = (worldId, topic) => C.quests.find((q) => q.world === worldId && q.title === topic); // a lesson's title is its topic

  // ---------- math ----------
  const U = (C.util = {});
  U.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  U.lerp = (a, b, t) => a + (b - a) * t;
  U.smooth = (a, b, v) => { const t = U.clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  U.damp = (a, b, k, dt) => U.lerp(a, b, 1 - Math.exp(-k * dt));
  U.dampAngle = (a, b, k, dt) => {
    let d = (b - a) % (Math.PI * 2);
    if (d > Math.PI) d -= Math.PI * 2;
    if (d < -Math.PI) d += Math.PI * 2;
    return a + d * (1 - Math.exp(-k * dt));
  };
  U.rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const hash = (x, y) => {
    let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  };
  U.noise = (x, y) => {
    const ix = Math.floor(x), iy = Math.floor(y), fx = x - ix, fy = y - iy;
    const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
    return U.lerp(U.lerp(hash(ix, iy), hash(ix + 1, iy), u), U.lerp(hash(ix, iy + 1), hash(ix + 1, iy + 1), u), v);
  };
  U.fbm = (x, y) => U.noise(x, y) * 0.55 + U.noise(x * 2.1 + 9, y * 2.1 + 5) * 0.29 + U.noise(x * 4.3 + 3, y * 4.3 + 17) * 0.16;
  U.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
  U.shuffle = (arr, rnd = Math.random) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };

  // ---------- environment ----------
  const params = new URLSearchParams(location.search);
  C.dev = params.get('dev') === '1';
  C.isTouch = matchMedia('(pointer: coarse)').matches || params.get('touch') === '1';
  C.reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- the five seasons, in order ----------
  C.seasons = [
    { id: 'semi', name: 'Musim semi', icon: 'petal', say: 'Musim semi tiba. Kelopak berjatuhan di Lumora.' },
    { id: 'panas', name: 'Musim panas', icon: 'sun', say: 'Musim panas tiba. Langit terang dan padang menguning.' },
    { id: 'hujan', name: 'Musim hujan', icon: 'rain', say: 'Musim hujan tiba. Lumora menghijau.' },
    { id: 'gugur', name: 'Musim gugur', icon: 'leaf', say: 'Musim gugur tiba. Daun-daun berubah warna.' },
    { id: 'dingin', name: 'Musim dingin', icon: 'snow', say: 'Musim dingin tiba. Salju turun pelan-pelan.' }
  ];
  C.season = (id) => C.seasons.find((s) => s.id === id) || C.seasons[0];
  C.nextSeason = (id) => C.seasons[(C.seasons.indexOf(C.season(id)) + 1) % C.seasons.length].id;

  // ---------- time of day: C.save.day runs 0..4, one unit for each part of the day ----------
  C.times = [
    { id: 'pagi', name: 'Pagi', icon: 'dawn', from: 5, to: 10, say: 'Selamat pagi, Lumora. Matahari baru saja terbit.' },
    { id: 'siang', name: 'Siang', icon: 'sun', from: 10, to: 15, say: 'Hari sudah siang. Langit Lumora terang sekali.' },
    { id: 'sore', name: 'Sore', icon: 'dusk', from: 15, to: 18, say: 'Hari mulai sore. Cahayanya hangat dan keemasan.' },
    { id: 'malam', name: 'Malam', icon: 'moon', from: 18, to: 29, say: 'Malam tiba. Lentera buah di Lumora mulai menyala.' }
  ];
  C.dayFix = null; // set by the ending, which has its own time of day
  C.day = () => { const d = C.dayFix === null ? +C.save.day || 0 : C.dayFix; return ((d % 4) + 4) % 4; };
  C.timeNow = () => C.times[Math.floor(C.day())];
  C.clock = () => { const d = C.day(), t = C.timeNow(), m = Math.floor((t.from + (d % 1) * (t.to - t.from)) * 60) % 1440, two = (v) => String(v).padStart(2, '0'); return two(Math.floor(m / 60)) + '.' + two(m % 60); };

  // ---------- save data (this device only) ----------
  const KEY = 'circlo.save.v1', SET = 'circlo.settings.v1';
  const read = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };

  const fresh = () => ({
    started: false, name: '', age: 'young', worldId: 1, pos: null,
    quests: {},   // id -> {stage:'ready'|'done', stars, reflection, result}
    ended: false, seenPassage: {}, season: 'semi', day: 0.2,
    kisah: {},    // akhir cerita bercabang yang sudah ditemukan: id pelajaran -> [babak]
    milik: null,  // baju terkunci yang tetap boleh dipakai (lihat content/hadiah.js)
    lookLama: null, // penampilan sebelum memakai karakter rare
    rareSeen: false,
    read: {},     // topik materi pendamping yang sudah didengar
    look: { body: '#fff3dc', head: null, neck: null }
  });
  C.save = Object.assign(fresh(), read(KEY) || {});
  if (C.save.season === 'kemarau') C.save.season = 'panas'; // older saves
  C.settings = Object.assign({ pals: true, music: 0.6, sfx: 0.8, quality: C.isTouch ? 'low' : 'high', sens: 1, autoSeason: true, autoTime: true, panah: true }, read(SET) || {});
  C.persist = () => write(KEY, C.save);
  C.persistSettings = () => write(SET, C.settings);
  C.resetSave = () => { const look = C.save.look; C.save = fresh(); C.save.look = look; C.save.milik = []; }; // the avatar is kept

  // ---------- progress rules (the same rules for every world) ----------
  const P = (C.progress = {});
  P.quest = (id) => C.save.quests[id] || null;
  P.isDone = (id) => { const s = P.quest(id); return !!s && s.stage === 'done'; };
  P.heard = (worldId) => C.world(worldId).topics.filter((t) => C.save.read[t]).length;
  P.topicDone = (worldId, t) => { const q = C.questFor(worldId, t); return q ? P.isDone(q.id) : !!C.save.read[t]; };
  P.state = (worldId) => {
    const def = C.world(worldId), quests = C.questsOf(worldId);
    const done = quests.filter((q) => P.isDone(q.id)).length;
    const heard = P.heard(worldId);
    const hasContent = quests.length > 0;
    const left = def.topics.filter((t) => !P.topicDone(worldId, t)), unread = left.filter((t) => !C.questFor(worldId, t)); // unread: topics that only have material
    // "passed" opens the next world: every topic finished. "restored" needs a real lesson for
    // every topic and is what counts toward the ending.
    const passed = !left.length || !!C.save.seenPassage[worldId];
    const restored = hasContent && done === quests.length && quests.length >= def.topics.length;
    return { def, quests, done, total: quests.length, topics: def.topics.length, clear: def.topics.length - left.length, unread, heard, hasContent, passed, restored, unlocked: P.unlocked(worldId) };
  };
  P.unlocked = (worldId) => {
    if (C.dev || worldId === 1) return true;
    return P.unlocked(worldId - 1) && P.state(worldId - 1).passed;
  };
  P.allRestored = () => C.worlds.every((w) => P.state(w.id).restored);
  P.topicsTotal = () => C.worlds.reduce((n, w) => n + w.topics.length, 0);
  P.questsDone = () => C.quests.filter((q) => P.isDone(q.id)).length;
  // ---------- XP: always counted from the saved progress, so older saves have theirs too ----------
  C.xpRule = { lesson: 100, right: 10, read: 10, world: 200 }; // a lesson, each right first answer, each material, a whole world
  P.xp = () => {
    const X = C.xpRule; let n = Object.keys(C.save.read).length * X.read;
    C.worlds.forEach((w) => { const q = C.questsOf(w.id), d = q.filter((x) => P.isDone(x.id)); n += d.reduce((a, x) => a + X.lesson + (C.save.quests[x.id].stars || 0) * X.right, 0); if (d.length && d.length === q.length) n += X.world; });
    return n;
  };
  P.LEVELS = 15;
  P.levelStart = (n) => 100 * (n - 1) + 17.5 * (n - 1) * (n - 2); // XP at which level n begins; finishing every lesson reaches the last level
  P.level = (xp) => { if (xp == null) xp = P.xp(); let n = 1; while (n < P.LEVELS && xp >= P.levelStart(n + 1)) n++; const a = P.levelStart(n), b = P.levelStart(n + 1), top = n === P.LEVELS; return { n, xp, top, next: b, part: top ? 1 : (xp - a) / (b - a) }; };
  P.hasAccessory = (a) => {
    if (C.dev || !a.unlock) return true;
    if (a.unlock.quest) return P.isDone(a.unlock.quest);
    if (a.unlock.xp) return P.xp() >= a.unlock.xp || C.save.light >= 50; // light: the points of older saves
    if (a.unlock.read) return Object.keys(C.save.read).length >= a.unlock.read;
    return false;
  };
})();
