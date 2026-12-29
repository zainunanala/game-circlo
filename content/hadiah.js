/* Hadiah: karakter rare, dan baju yang baru terbuka setelah sebuah pelajaran selesai.
   Kira-kira 1 dari 3 setelan, atasan, luaran, dan bawahan terkunci. Setiap pelajaran membuka sebagian.
   Bentuk dan gambar karakter rare ada di js/rare.js. */
(function () {
  'use strict';
  const C = window.CIRCLO, W = C.wardrobe, P = C.progress, N = 'none';

  // ---------- karakter rare: terbuka setelah semua pelajaran selesai ----------
  const add = (label, groups, list, items) => { groups.push([label, list.length, list.length + items.length]); list.push(...items.map((x) => ({ ...x, rare: 1 }))); };
  const cloth = (id, name, cut, f, o) => ({ id, name, cut, f, base: f.split(' ')[1], ...o });
  add('Karakter rare', W.topGroups, W.tops, [
    cloth('rare-ikan', 'Tunik Kolam', 'baju', 'solid #f7f2e4', { arm: N, neck: 'crew', hem: 0.2, deco: ['kolam'] }),
    cloth('rare-apel', 'Tunik Apel', 'baju', 'solid #fbfbf8', { arm: N, neck: 'crew', hem: 0.2, deco: ['apel'] }),
    cloth('rare-dino', 'Baju Dino', 'baju', 'solid #8ac43c', { arm: 'long', neck: 'crew', hem: 0.27, deco: ['perut'] })
  ]);
  add('Karakter rare', W.bottomGroups, W.bottoms, [
    cloth('rare-denim', 'Denim Pendek', 'kolor', 'denim #55748f #86a3b8'), cloth('rare-tambal', 'Jeans Tambal', 'lurus', 'tambal #3f546e #6d86a0'),
    cloth('rare-legging', 'Legging Apel', 'lurus', 'bintik #93b862 #e3f2c4'), cloth('rare-ekor', 'Celana Dino', 'lurus', 'solid #8ac43c', { tail: '#8ac43c' })
  ]);
  W.shoes.push({ id: 'rare-kets', name: 'Kets Kolam', type: 'kets', base: '#8f2a30', sole: '#f4f1ec', toe: '#f8f5f0', acc: '#2f6b4c', n: 1, plat: 0.02, rare: 1 }, { id: 'rare-sepatu-apel', name: 'Sepatu Apel', type: 'gede', base: '#9cc566', sole: '#7fa84c', acc: '#eef7da', rare: 1 }, { id: 'rare-cakar', name: 'Kaki Dino', type: 'gede', base: '#8ac43c', sole: '#6fa02c', acc: '#ffffff', claw: 1, rare: 1 });
  W.hats.push({ id: 'rare-jepit', name: 'Jepit Ikan', type: 'ikan', base: '#eda35c', rare: 1 }, { id: 'rare-topi-apel', name: 'Topi Apel', type: 'apel', base: '#a5d163', rare: 1 }, { id: 'rare-tudung', name: 'Tudung Dino', type: 'dino', base: '#8ac43c', rare: 1 });
  W.hairs.push(['runcing', 'Cepol runcing', 'rare'], ['samping', 'Kuncir samping', 'rare'], ['duri', 'Landak', 'rare']);
  W.faces.push(['pusing', 'Pusing', 'shake', '', 'rare'], ['bengong', 'Bengong', 'still', '', 'rare']);

  const who = (gender, name, look) => ({ name, gender, look: { outer: N, legwear: N, bag: N, hat: N, scarf: N, antenna: N, ears: N, clip: N, glasses: N, head: null, neck: null, eye: 'tinta', lash: gender === 'perempuan' ? 'lentik' : 'polos', face: 'awal', skin: '#f5e8e0', gender, ...look } });
  W.rares = [
    { id: 'ikan', name: 'Ikan Mas', list: [who('perempuan', 'Koi', { hair: 'runcing', hairColor: '#4a382f', hat: 'rare-jepit', top: 'rare-ikan', bottom: 'rare-denim', shoes: 'rare-kets' }), who('laki', 'Mas', { hair: 'duri', hairColor: '#54433b', hat: 'rare-jepit', top: 'rare-ikan', bottom: 'rare-tambal', shoes: 'rare-kets' })] },
    { id: 'apel', name: 'Apel Hijau', list: [who('perempuan', 'Manalagi', { hair: 'samping', hairColor: '#4a382f', hat: 'rare-topi-apel', top: 'rare-apel', bottom: 'rare-legging', shoes: 'rare-sepatu-apel', face: 'bengong' }), who('laki', 'Malang', { hair: 'layer', hairColor: '#54433b', hat: 'rare-topi-apel', top: 'rare-apel', bottom: 'rare-legging', shoes: 'rare-sepatu-apel', face: 'pusing' })] },
    { id: 'dino', name: 'Dino Kecil', list: [who('perempuan', 'Rara', { hair: 'bob', hairColor: '#2b2833', hat: 'rare-tudung', glasses: 'bulat', top: 'rare-dino', bottom: 'rare-ekor', shoes: 'rare-cakar' }), who('laki', 'Riri', { hair: 'pendek', hairColor: '#2b2833', hat: 'rare-tudung', glasses: 'bulat', top: 'rare-dino', bottom: 'rare-ekor', shoes: 'rare-cakar' })] }
  ];
  P.rareOpen = () => C.dev || P.allRestored();
  // pilihan yang boleh ditampilkan: bagian karakter rare baru muncul setelah terbuka
  P.free = (list) => (P.rareOpen() ? list : list.filter((x) => !x.rare && x[2] !== 'rare' && x[4] !== 'rare'));

  // ---------- baju yang terkunci ----------
  const KINDS = { top: 'tops', outer: 'outers', bottom: 'bottoms' }, locks = {}, gifts = {};
  const setLocked = (g, i) => i % 3 === (g ? 2 : 1); // satu dari tiga setelan di setiap kelompok
  const free = {}, starts = [...W.presets.map((p) => p.look), ...W.genders.map((g) => g[2])], lockedSets = [];
  Object.keys(KINDS).forEach((k) => (free[k] = new Set([N, ...starts.map((l) => l[k])])));
  W.sets.forEach(([, list], g) => list.forEach((s, i) => { if (setLocked(g, i)) lockedSets.push({ key: 'set:' + g + ',' + i, ...s }); else Object.keys(KINDS).forEach((k) => free[k].add(s.look[k])); }));
  // Baju lepas menggenapkan jumlahnya menjadi sepertiga. Bagian dari setelan yang terbuka tidak pernah terkunci.
  const inSets = {}, loose = [];
  Object.entries(KINDS).forEach(([k, l]) => {
    inSets[k] = new Set(lockedSets.map((s) => s.look[k]).filter((id) => !free[k].has(id)));
    const all = W[l].filter((x) => x.id !== N && !x.rare), rest = all.filter((x) => !free[k].has(x.id) && !inSets[k].has(x.id)), want = Math.min(rest.length, Math.max(0, Math.round(all.length / 3) - inSets[k].size));
    for (let i = 0; i < want; i++) loose.push([k, rest[Math.floor(((i + 0.5) * rest.length) / want)].id]);
  });
  const lessons = C.worlds.flatMap((w) => w.topics.map((t) => C.questFor(w.id, t)).filter(Boolean)), gap = lessons.length / Math.max(1, lessons.length - lockedSets.length);
  const plain = new Set(Array.from({ length: Math.max(0, lessons.length - lockedSets.length) }, (_, i) => Math.ceil((i + 1) * gap) - 1)); // pelajaran yang hadiahnya baju lepas
  const give = (q, key) => { (locks[key] = locks[key] || []).push(q.id); };
  lessons.forEach((q) => (gifts[q.id] = { sets: [], items: [] }));
  const withSet = lessons.filter((q, i) => !plain.has(i)), without = lessons.filter((q, i) => plain.has(i)), item = (k, id) => W[KINDS[k]].find((x) => x.id === id);
  lockedSets.forEach((s, i) => { const q = withSet[i % withSet.length]; gifts[q.id].sets.push(s); give(q, s.key); Object.keys(KINDS).forEach((k) => { if (inSets[k].has(s.look[k])) give(q, k + ':' + s.look[k]); }); });
  const turn = without.length ? [...without, ...without, ...without, ...withSet] : withSet;
  loose.sort((a, b) => a[1].localeCompare(b[1])).forEach(([k, id], i) => { const q = turn[i % turn.length]; gifts[q.id].items.push({ kind: k, id, name: item(k, id).name }); give(q, k + ':' + id); });

  P.gifts = (questId) => gifts[questId] || { sets: [], items: [] };
  P.lockOf = (kind, id) => { const l = locks[kind + ':' + id]; return l ? C.quest(l[0]) : null; };
  P.owns = (kind, id) => { const key = kind + ':' + id, l = locks[key]; return !l || C.dev || (C.save.milik || []).includes(key) || l.some(P.isDone); };
  P.ownsSet = (g, i) => P.owns('set', g + ',' + i);
  // Baju yang sedang dipakai saat fitur ini datang tetap menjadi milik pemain.
  const worn = (L) => Object.keys(KINDS).map((k) => k + ':' + L[k]).filter((key) => locks[key]);
  if (!C.save.milik) C.save.milik = worn(C.save.look);
  // Petualangan baru: hadiah terkunci lagi, jadi yang sedang dipakai diganti dengan baju awal.
  P.tidy = (L) => {
    const base = (W.genders.find((g) => g[0] === L.gender) || W.genders[0])[2];
    if (!P.rareOpen() && Object.values(KINDS).concat('shoes', 'hats').some((l) => W[l].some((x) => x.rare && Object.values(L).includes(x.id)) || [...W.hairs, ...W.faces].some((x) => x.includes('rare') && Object.values(L).includes(x[0])))) Object.assign(L, base, { rare: null });
    Object.keys(KINDS).forEach((k) => { if (!P.owns(k, L[k])) L[k] = base[k]; }); return L;
  };
})();
