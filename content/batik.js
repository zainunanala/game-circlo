/* Batik dan busana adat Jawa. Semuanya gratis sejak awal: berkas ini dimuat setelah hadiah.js, jadi tidak ikut terkunci
   dan tidak mengubah pembagian baju hadiah. Motif dan bentuknya digambar di js/batik.js. Kain: "pola #dasar #warna ...". */
(function () {
  'use strict';
  const W = CIRCLO.wardrobe, N = 'none', LABEL = 'Batik Jawa (gratis)', base = (f) => f.split(' ')[1];
  const add = (list, groups, items) => { if (groups) groups.unshift([LABEL, list.length, list.length + items.length]); list.push(...items.map((x) => ({ gratis: 1, ...x }))); };
  const top = (id, name, f, o) => ({ id, name, cut: 'baju', f, base: base(f), arm: 'long', neck: 'mandarin', ...o });
  const bot = (id, name, cut, f, o) => ({ id, name, cut, f, base: base(f), ...o });
  const PARANG = 'parang #f1e6cd #26335f #a5753f', SOGAN = '#6b3f22';

  // pep: bagian bawah pinggang { jenis miring|belah|lancip|rata, f kain, tepi, sisi kain polos di sisi kanan, manik }
  add(W.tops, W.topGroups, [
    top('batik-navy', 'Tunik Parang Navy', PARANG, { hem: 0.46, arm: 'balon', trim: '#26335f', manset: '#26335f', deco: ['batik-miring'], pep: { jenis: 'miring', f: PARANG, tepi: '#26335f', sisi: '#26335f', len: 0.2 } }),
    top('batik-sage', 'Kebaya Daun Sage', 'lung #a9b596 #f6efdc #b9a3cf #a55f3c', { hem: 0.46, arm: 'balon', trim: '#a55f3c', manset: '#a55f3c', deco: ['batik-daun'], pep: { jenis: 'belah', f: 'lung #a9b596 #f6efdc #b9a3cf #a55f3c', tepi: '#a55f3c', len: 0.2 } }),
    top('batik-marun', 'Kebaya Manuk Marun', 'velvet #6f1f2c', { hem: 0.46, trim: '#d9aa4c', manset: '#d9aa4c', deco: ['batik-merak'], pep: { jenis: 'lancip', f: 'velvet #6f1f2c', tepi: '#d9aa4c', manik: '#b23a44', len: 0.17 } }),
    top('kebaya-merah', 'Kebaya Kutubaru Merah', 'truntum #b32a3a #e8a44e #f8dc9a', { hem: 0.46, neck: 'v', manset: '#f1cf7c', deco: ['batik-kutu-merah'], pep: { jenis: 'belah', f: 'truntum #b32a3a #e8a44e #f8dc9a', tepi: '#e3bb62', len: 0.17, lebar: 0.36 } }),
    top('kebaya-hijau', 'Kebaya Kutubaru Hijau', 'velvet #1f5b4c', { hem: 0.46, neck: 'v', manset: '#e3bb62', deco: ['batik-kutu-hijau'], pep: { jenis: 'belah', f: 'velvet #1f5b4c', tepi: '#e3bb62', len: 0.17, lebar: 0.36 } }),
    top('surjan-lurik', 'Surjan Lurik', 'lurik #5a3a28 #e3c188 #a9713f', { hem: 0.36, trim: '#5a3a28', deco: ['batik-surjan'] }),
    top('beskap-hitam', 'Beskap Hitam', 'velvet #26222b', { hem: 0.38, trim: '#d9a94e', manset: '#d9a94e', deco: ['batik-beskap'] }),
    top('kemeja-parang', 'Kemeja Batik Parang', 'parang #f0dfb8 #6b3f22 #b9803f', { neck: 'shirt', trim: '#6b3f22', hem: 0.35, deco: ['kancing', 'batik-saku'] }),
    top('kemeja-kawung', 'Kemeja Batik Kawung', 'kawung #26335f #f0e3c4 #d9a94e', { neck: 'shirt', trim: '#1c2749', arm: 'short', hem: 0.35, deco: ['kancing', 'batik-saku'] }),
    top('kemeja-jagad', 'Kemeja Sekar Jagad', 'jagad #7a2a30 #f3e4c2 #d9a04a #2f5a5c', { neck: 'shirt', trim: '#5d1f28', arm: 'short', hem: 0.35, deco: ['kancing'] })
  ]);
  add(W.bottoms, W.bottomGroups, [
    bot('jarik-parang', 'Jarik Parang', 'rok', 'parang #6b3f22 #f0dfb8 #d9a04a', { len: 'maxi', jarik: 1 }), bot('jarik-kawung', 'Jarik Kawung', 'rok', 'kawung #3a2418 #e8d2a0 #c98a3f', { len: 'maxi', jarik: 1 }),
    bot('jarik-sidomukti', 'Jarik Ceplok', 'rok', 'ceplok #f0dfb8 #6b3f22 #a5633a', { len: 'maxi', jarik: 1, tepi: SOGAN }), bot('jarik-truntum', 'Jarik Truntum', 'rok', 'truntum #1f2a52 #f0e3c4 #d9a94e', { len: 'maxi', jarik: 1 }),
    bot('rok-manuk', 'Rok Balon Manuk', 'rok', 'manuk #f4ead2 #b23a44 #3f62a8 #8d9d92', { len: 'maxi', balon: 1, tepi: '#6f1f2c' }), bot('rok-sage', 'Rok Sage Polos', 'rok', 'solid #a9b596', { len: 'midi', pleat: 1 }), bot('rok-navy-batik', 'Rok Lipit Navy', 'rok', 'solid #26335f', { len: 'midi', pleat: 1 }),
    bot('celana-batik', 'Celana Batik Santai', 'lebar', 'kawung #6b3f22 #f0dfb8 #d9a04a')
  ]);
  add(W.shoes, null, [
    { id: 'selop-cokelat', name: 'Selop Sogan', type: 'selop', base: '#6b3f22', sole: '#3a2418', acc: '#e3bb62' }, { id: 'selop-merah', name: 'Selop Merah', type: 'selop', base: '#a82a3a', sole: '#6a1a26', acc: '#f1cf7c', heel: 1, plat: 0.02 },
    { id: 'selop-hitam', name: 'Selop Hitam', type: 'selop', base: '#26222b', sole: '#1a171d', acc: '#e3bb62' }, { id: 'bot-marun', name: 'Bot Marun', type: 'bot', low: 1, base: '#6f1f2c', sole: '#3d1018', acc: '#d9aa4c', heel: 1, lace: 1 }
  ]);
  add(W.hats, null, [
    { id: 'blangkon', name: 'Blangkon Sogan', type: 'blangkon', base: '#6b3f22', f: 'parang #4a2a18 #e8d2a0 #c98a3f' }, { id: 'blangkon-navy', name: 'Blangkon Navy', type: 'blangkon', base: '#26335f', f: 'truntum #1f2a52 #f0e3c4 #d9a94e' },
    { id: 'melati', name: 'Ronce Melati', type: 'melati', base: '#fffdf2' }
  ]);
  W.hairs.push(['sanggul', 'Sanggul Jawa']);

  // [nama, atasan, bawahan, sepatu, hiasan kepala]
  W.sets.push([LABEL, [
    ['Parang Navy', 'batik-navy', 'rok-navy-batik', 'selop-hitam', N], ['Daun Sage', 'batik-sage', 'rok-sage', 'selop-cokelat', N], ['Manuk Marun', 'batik-marun', 'rok-manuk', 'bot-marun', N],
    ['Kebaya Merah', 'kebaya-merah', 'jarik-parang', 'selop-merah', 'melati'], ['Kebaya Hijau', 'kebaya-hijau', 'jarik-sidomukti', 'selop-cokelat', 'melati'],
    ['Surjan Lurik', 'surjan-lurik', 'jarik-kawung', 'selop-cokelat', 'blangkon'], ['Beskap Hitam', 'beskap-hitam', 'jarik-parang', 'selop-hitam', 'blangkon'],
    ['Batik Sekolah', 'kemeja-parang', 'celana-navy', 'loafer', N], ['Kawung Santai', 'kemeja-kawung', 'celana-batik', 'selop-cokelat', 'blangkon-navy'], ['Sekar Jagad', 'kemeja-jagad', 'jarik-truntum', 'selop-hitam', N]
  ].map(([name, t, b, s, h]) => ({ name, look: { top: t, outer: N, bottom: b, shoes: s, legwear: N, bag: N, hat: h, scarf: N } })), 'gratis']);
})();
