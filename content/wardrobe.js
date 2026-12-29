/* Wardrobe data. All prints are original drawings from js/avatar.js (no brands, no licensed characters).
   top:    cut = tee | crop | polo | rugby | hoodie ; stripes = [[color, height], ...] repeated ; art + text = print
   bottom: cut = shorts | jeans | flare */
CIRCLO.wardrobe = {
  skins: [['Lumut', '#cdf79a'], ['Koral', '#ffab9f'], ['Samudra', '#8db6de'], ['Gading', '#ffe9d2'], ['Madu', '#e8b98c'], ['Sawo', '#b98058'], ['Kakao', '#7d5440'], ['Lavender', '#cbb8f0'], ['Mint', '#a9ead2'], ['Mentari', '#ffdf85']],
  hairColors: [['Arang', '#4b505f'], ['Koral', '#fb6a68'], ['Jingga', '#ffa22e'], ['Biru', '#375c9c'], ['Hitam', '#2b2838'], ['Cokelat', '#7a4b35'], ['Pirang', '#f3d27a'], ['Merah muda', '#ff9fc4'], ['Ungu', '#8a6bd1'], ['Hijau', '#58a878'], ['Perak', '#d9dcea']],
  hairs: [['none', 'Tanpa rambut'], ['layer', 'Layer lurus'], ['keriting', 'Keriting'], ['jabrik', 'Jabrik'], ['ombak', 'Ombak panjang'], ['kuncir', 'Kuncir dua']],
  antennas: [['sepasang', 'Sepasang'], ['sumbu', 'Antena bulat'], ['none', 'Tanpa antena']],
  ears: [['none', 'Tanpa telinga'], ['layu', 'Telinga layu'], ['bulat', 'Telinga bulat']],
  clips: [['none', 'Tanpa jepit'], ['pita', 'Pita hitam'], ['bintang', 'Jepit bintang'], ['kilau', 'Kilau'], ['silang', 'Jepit silang']],
  capes: [['fly', 'Saat terbang'], ['always', 'Selalu']],
  presets: [
    { name: 'Lumut', look: { skin: '#cdf79a', hair: 'layer', hairColor: '#4b505f', antenna: 'sepasang', ears: 'none', clip: 'none', top: 'tambalan', bottom: 'pendek' } },
    { name: 'Koral', look: { skin: '#ffab9f', hair: 'keriting', hairColor: '#fb6a68', antenna: 'sepasang', ears: 'layu', clip: 'pita', top: 'polos', bottom: 'pendek' } },
    { name: 'Kunyit', look: { skin: '#cdf79a', hair: 'jabrik', hairColor: '#ffa22e', antenna: 'sepasang', ears: 'none', clip: 'kilau', top: 'polos', bottom: 'pendek' } },
    { name: 'Samudra', look: { skin: '#8db6de', hair: 'ombak', hairColor: '#375c9c', antenna: 'sepasang', ears: 'layu', clip: 'bintang', top: 'polos', bottom: 'pendek' } }
  ],
  tops: [
    { id: 'polos', name: 'Kaus Putih', cut: 'tee', base: '#ffffff', trim: '#d9ccfa' },
    { id: 'tambalan', name: 'Kaus Tambalan', cut: 'tee', base: '#ffffff', trim: '#d9ccfa', art: 'patch' },
    // striped polos and rugby shirts
    { id: 'polo-lumut', name: 'Polo Lumut', cut: 'polo', base: '#1f2440', trim: '#1f2440', stripes: [['#1f2440', 34], ['#86ab58', 34]] },
    { id: 'polo-rimba', name: 'Polo Rimba', cut: 'polo', base: '#2f7a48', trim: '#e8cb3c', stripes: [['#2f7a48', 26], ['#e8cb3c', 5], ['#4f9a5c', 14], ['#1f5135', 8], ['#f4edd0', 4]] },
    { id: 'rugby-lebah', name: 'Rugby Lebah', cut: 'rugby', base: '#f6a52c', trim: '#ffffff', sleeve: '#aeb3bd', stripes: [['#f6a52c', 42], ['#252a4a', 42]] },
    { id: 'polo-laut', name: 'Polo Laut', cut: 'polo', base: '#27304f', trim: '#27304f', stripes: [['#27304f', 50], ['#f5f5f5', 6]] },
    { id: 'rugby-senja', name: 'Rugby Senja', cut: 'rugby', base: '#4fb3c9', trim: '#fff7e6', stripes: [['#4fb3c9', 38], ['#e6702b', 38]] },
    { id: 'henley', name: 'Henley Malam', cut: 'tee', base: '#232b45', trim: '#232b45', stripes: [['#232b45', 34], ['#d8b656', 5]] },
    { id: 'rugby-bara', name: 'Rugby Bara', cut: 'rugby', base: '#2a2a33', trim: '#2a2a33', stripes: [['#2a2a33', 32], ['#8d8f98', 14], ['#a8383f', 18], ['#e8e2d2', 10]] },
    { id: 'rugby-samudra', name: 'Rugby Samudra', cut: 'rugby', base: '#41588f', trim: '#ffffff', stripes: [['#41588f', 44], ['#1c2340', 44]] },
    // graphic shirts
    { id: 'reptil', name: 'Reptil Kilat', cut: 'tee', base: '#93c62b', art: 'gecko', text: 'REPTILIA!', ink: '#2c3a1a' },
    { id: 'pot', name: 'Bunga Pot', cut: 'tee', base: '#b9bcc2', art: 'flowerpot', text: 'HARI HIJAU', ink: '#3b8f4d' },
    { id: 'hoodie', name: 'Hoodie Bintang Kecil', cut: 'hoodie', base: '#23a487', art: 'critter', ink: '#e9fff7' },
    { id: 'kucing', name: 'Kucing Mager', cut: 'tee', base: '#474a52', art: 'cat', text: 'NANTI SAJA', ink: '#f2f2f2' },
    { id: 'capung', name: 'Capung', cut: 'tee', base: '#2453c6', art: 'dragonfly', text: 'kok bisa terbang?', ink: '#ffffff' },
    { id: 'komik', name: 'Komik Seru', cut: 'tee', base: '#5d4b91', art: 'burst', text: 'DICARI: TEMAN', ink: '#ffd84a' },
    { id: 'kutu-buku', name: 'Kutu Buku', cut: 'tee', base: '#ddd9cf', art: 'bookworm', text: 'BACA BUKU', ink: '#1e5d38' },
    { id: 'kumis', name: 'Kumis', cut: 'tee', base: '#c1503f', art: 'mustache', text: 'mau tanya dong', ink: '#2a1a1a' },
    { id: 'makhluk', name: 'Muka Kaus', cut: 'tee', base: '#ffb51f', art: 'bigface' },
    { id: 'katak', name: 'Katak Pohon', cut: 'tee', base: '#2f7a55', art: 'frog' },
    { id: 'mendung', name: 'Mendung', cut: 'tee', base: '#6a5046', art: 'cloud', text: 'MAU PULANG', ink: '#9fd3ee' },
    { id: 'cerah', name: 'Prakiraan Cerah', cut: 'tee', base: '#2394ea', art: 'sun', text: 'CERAH 100%', ink: '#ffe45c' },
    // small tees
    { id: 'oval', name: 'Kaus Oval', cut: 'crop', base: '#eab6cf', art: 'oval', text: 'Lumora', ink: '#5e4552' },
    { id: 'tagar', name: 'Tagar', cut: 'crop', base: '#ec6f9f', text: '#CERIA', ink: '#33202b', big: true },
    { id: 'selancar', name: 'Pinguin Selancar', cut: 'crop', base: '#e8488b', art: 'penguin' },
    { id: 'totol', name: 'Anjing Totol', cut: 'crop', base: '#d6322f', art: 'dog' },
    { id: 'perisai', name: 'Perisai Biru', cut: 'crop', base: '#1c55c9', art: 'shield' },
    { id: 'beruang', name: 'Beruang', cut: 'crop', base: '#7cc5cc', art: 'bear' },
    { id: 'kabar', name: 'Kabar Benar', cut: 'crop', base: '#d8409c', text: 'KABARNYA|BENAR: AKU|AJAIB', ink: '#ffe066', big: true },
    { id: 'jemuran', name: 'Jemuran Kaus Kaki', cut: 'crop', base: '#1e2f66', art: 'line' },
    { id: 'nyengir', name: 'Nyengir', cut: 'crop', base: '#f4f1ea', art: 'grin' },
    { id: 'hah', name: 'Hah, Apa?', cut: 'crop', base: '#ffffff', text: 'HAH,|APA?', ink: '#ec3f95', big: true },
    { id: 'burhan', name: 'Burung Hantu Cokelat', cut: 'crop', base: '#d8292c', art: 'owl' }
  ],
  bottoms: [
    { id: 'pendek', name: 'Celana Pendek', cut: 'shorts', base: '#5f5273' },
    // wide jeans
    { id: 'jeans-api', name: 'Jeans Api Merah Muda', cut: 'jeans', base: '#3b3a38', fade: '#8f8b78', art: 'tribal', ink: '#ffb3c1', rips: true },
    { id: 'jeans-lentera', name: 'Jeans Lentera Merah', cut: 'jeans', base: '#1c1c22', fade: '#26262e', art: 'lantern', ink: '#c5283a', stitch: '#c5283a' },
    { id: 'jeans-awan', name: 'Jeans Naga Awan', cut: 'jeans', base: '#2a2f3c', fade: '#363c4c', art: 'clouds', ink: '#a5afc4' },
    { id: 'jeans-tinta', name: 'Jeans Tinta', cut: 'jeans', base: '#77797f', fade: '#aeb0b5', art: 'feather', ink: '#24252b' },
    { id: 'jeans-ombak', name: 'Jeans Ombak', cut: 'jeans', base: '#2c4668', fade: '#a3a890', art: 'tribal', ink: '#141a2a' },
    { id: 'jeans-sulur', name: 'Jeans Sulur Perak', cut: 'jeans', base: '#25272c', fade: '#33363c', art: 'scroll', ink: '#b8c6da', star: true },
    { id: 'jeans-karat', name: 'Jeans Sulur Karat', cut: 'jeans', base: '#48676c', fade: '#8ba39d', art: 'scroll', ink: '#dfe6df', ink2: '#8c2f38' },
    { id: 'jeans-sayap', name: 'Jeans Sayap', cut: 'jeans', base: '#36373c', fade: '#4b4c52', art: 'wings', ink: '#f3f5fb' },
    { id: 'jeans-nyala', name: 'Jeans Nyala', cut: 'jeans', base: '#15151b', fade: '#6c6d74', art: 'tribal', ink: '#ffc4dc', rips: true },
    // soft flared pants
    { id: 'kulot-mawar', name: 'Kulot Mawar', cut: 'flare', base: '#d99bb0', band: '#ffffff', stripes: [['#d99bb0', 6], ['#e9b9c8', 4]] },
    { id: 'kulot-awan', name: 'Kulot Awan', cut: 'flare', base: '#dfe8f3', band: '#e9f0f8', tie: '#c6d3e4' },
    { id: 'kulot-permen', name: 'Kulot Permen', cut: 'flare', base: '#e6b8c2', band: '#e0aab8', vertical: [['#f5dfe2', 16], ['#c98fa0', 9], ['#e6b8c2', 14]] },
    { id: 'kulot-renda', name: 'Kulot Renda', cut: 'flare', base: '#f1e4c4', band: '#e6d3a5', lace: true, tie: '#b78b56' },
    { id: 'kulot-lila', name: 'Kulot Lila', cut: 'flare', base: '#d8a9c4', band: '#cf9cb9', tie: '#bb82a4' },
    { id: 'kulot-pasar', name: 'Kulot Pasar', cut: 'flare', base: '#f2c79f', band: '#f0b98c', tie: '#e59a72', vertical: [['#f6e3bf', 14], ['#ec9b7d', 9], ['#e8c552', 7], ['#fff2dc', 10]] },
    { id: 'kulot-pelangi', name: 'Kulot Pelangi', cut: 'flare', base: '#7ea7bd', band: '#f59ac4', tie: '#ec6fa9', stripes: [['#6d9fc0', 9], ['#a38fc0', 7], ['#7fc0b0', 8], ['#e3a3bf', 5], ['#4f7898', 7]] },
    { id: 'kulot-pepermin', name: 'Kulot Pepermin', cut: 'flare', base: '#ffffff', band: '#ef7fa8', stripes: [['#ffffff', 16], ['#ef7fa8', 16]] }
  ],
  // the twenty expressions; pose drives the body, mark is the symbol above the head
  faces: [
    ['senyum', 'Senyum', 'nod'], ['tertawa', 'Tertawa', 'cheer'], ['ngakak', 'Ngakak', 'cheer'], ['melongo', 'Melongo', 'still'], ['jahil', 'Jahil', 'wave'],
    ['kesal', 'Kesal', 'shake', 'anger'], ['haru', 'Terharu', 'droop'], ['gugup', 'Gugup', 'shake', 'sweat'], ['kedip', 'Kedip', 'wave'], ['sedih', 'Sedih', 'droop'],
    ['marah', 'Marah', 'stomp', 'anger'], ['curiga', 'Curiga', 'still'], ['berkaca', 'Berkaca-kaca', 'droop'], ['datar', 'Datar', 'still'], ['tenang', 'Tenang', 'nod'],
    ['geli', 'Merinding', 'shake'], ['malu', 'Malu', 'droop'], ['kaget', 'Kaget', 'jump', 'lines'], ['bangga', 'Bangga', 'cheer'], ['panik', 'Panik', 'stomp']
  ]
};
