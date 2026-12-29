/* The eight worlds of Lumora: look, story and topic list.
   Lessons live in content/world-N.js. See README.md for how to add them. */
CIRCLO.registerWorlds([
  {
    id: 1, name: 'The Beginning of Me', nama: 'Padang Awal Mula', seed: 11,
    desc: 'Padang luas tempat perjalanan dimulai. Di sini kamu mulai mengenal dirimu sendiri.',
    topics: ['Who Am I', 'My Strengths', 'Discover Your Interest and Hobbies', 'Know Your Potential and Skills'],
    guide: { name: 'Nara', fairy: 'stroberi', color: '#f3e4c8', accent: '#ffd590' },
    sky: ['#5f7fc4', '#c3b3e2', '#ffe0b5'], sun: '#ffd59a', land: ['#a9bd7c', '#dccb8e'], rock: '#9a86a0',
    foliage: ['#ffdca6', '#f9c48b', '#fff0cf'], accent: '#ffc978', water: '#a9e4f5', tree: 'blossom', landmark: 'mirror',
    amp: 9, stars: 0.25, trees: 44, houses: 7, root: 220,
    lore: [
      'Dahulu setiap penghuni Lumora menanam pohon yang berbeda. Tak ada yang bertanya, “Kenapa pohonmu tidak seperti punyaku?”',
      'Kebun Lumora tidak layu dalam semalam. Ia terlupakan pelan-pelan, sejak para penghuninya sibuk meniru satu sama lain.',
      'Konon, seorang pengelana akan datang ke padang ini untuk mencari jati diri. Padahal ia sudah membawanya sejak awal.'
    ]
  },
  {
    id: 2, name: 'The Garden of Heart', nama: 'Taman Hati', seed: 27,
    desc: 'Taman bunga yang mekar dan layu mengikuti perasaan. Tempat belajar menyayangi diri.',
    topics: ['What Is Self Love', 'Accept Your Imperfections', 'Build Your Confidence', 'Stop Comparing', 'Be Kind to Yourself', 'Understanding My Emotions and My Anger', 'Menghadapi Kecewa dan Gagal'],
    guide: { name: 'Melati', fairy: 'ceri', color: '#fbe3e6', accent: '#ff9fb4' },
    sky: ['#8c84cf', '#e9b7d6', '#ffe1d6'], sun: '#ffc6bd', land: ['#93b88a', '#d9b9c4'], rock: '#927a9c',
    foliage: ['#f4a9c0', '#d9b0ea', '#ffd9de'], accent: '#ff9fb4', water: '#c7d3ff', tree: 'blossom', landmark: 'heart',
    amp: 6, stars: 0.15, trees: 50, houses: 4, root: 196,
    lore: ['Bunga-bunga di sini tidak pernah ditertawakan karena mekar terlambat.', 'Tukang kebun taman ini percaya: tanah yang disiram dengan kata baik akan selalu tumbuh.']
  },
  {
    id: 3, name: 'The Bonds of Care', nama: 'Kepulauan Ikatan', seed: 35,
    desc: 'Negeri yang terhubung oleh jembatan dan kebiasaan saling menyapa. Tempat merawat hubungan dan batas yang sehat.',
    topics: ['Family Your Support System', 'Pertemanan Sehat', 'Berani Punya Batas', 'Bicara Bukan Sekadar Kata', 'Belajar Memahami'],
    guide: { name: 'Limau dan Lemon', fairy: ['limau', 'lemon'], color: '#dcecf5', accent: '#8fd3ff' },
    sky: ['#4f8fd0', '#a9d6ee', '#fff0d2'], sun: '#fff0c4', land: ['#86bda0', '#cfdcb2'], rock: '#7f93a8',
    foliage: ['#a8dfe0', '#cdeed9', '#ffe9b8'], accent: '#8fd3ff', water: '#9fe8ff', tree: 'lantern', landmark: 'bond',
    amp: 7, stars: 0.05, trees: 40, houses: 6, root: 233,
    lore: ['Setiap jembatan di sini dibangun dari dua sisi sekaligus.', 'Pagar kecil di sekitar rumah bukan tanda benci. Ia memberi tahu di mana harus mengetuk.']
  },
  {
    id: 4, name: 'The Valley of Courage', nama: 'Lembah Keberanian', seed: 48,
    desc: 'Lembah senja dengan tebing yang memantulkan setiap kata. Di sini keberanian belajar bersuara.',
    topics: ['Bullying, It’s Not a Joke', 'Berani Jadi Diri Sendiri', 'Cyberbullying'],
    guide: { name: 'Bara', fairy: 'ciplukan', color: '#f6d9c0', accent: '#ff9a5c' },
    sky: ['#4a4f8f', '#d98f8c', '#ffc98a'], sun: '#ffb070', land: ['#b08d6a', '#d9ab78'], rock: '#8a5f63',
    foliage: ['#e8925c', '#f3b36b', '#c96f5e'], accent: '#ff9a5c', water: '#ffd0a6', tree: 'pine', landmark: 'torch',
    amp: 15, stars: 0.35, trees: 42, houses: 6, root: 185,
    lore: ['Gema di lembah ini mengembalikan apa pun yang kau ucapkan. Karena itu orang memilih kata dengan hati-hati.', 'Satu obor bisa padam oleh angin. Seratus obor membuat angin menyerah.']
  },
  {
    id: 5, name: 'The Digital Galaxy', nama: 'Galaksi Digital', seed: 59,
    desc: 'Langit malam penuh sinyal dan bintang data. Setiap jejak di sini tersimpan lama sekali.',
    topics: ['Social Media Good or Bad', 'Kenali FOMO, Think Before You Post', 'Jejak Digitalku', 'Jangan Mudah Percaya'],
    guide: { name: 'Piksel', fairy: 'juniper', color: '#cfd5ff', accent: '#8ab6ff' },
    sky: ['#101a45', '#3a3f8a', '#8b86d6'], sun: '#b9c4ff', land: ['#4b5796', '#7a78b8'], rock: '#3b3f70',
    foliage: ['#8fd6ff', '#b6a5ff', '#e7d6ff'], accent: '#9cc3ff', water: '#8ff0ff', tree: 'crystal', landmark: 'orbit',
    amp: 7, stars: 1, trees: 46, houses: 4, root: 208,
    lore: ['Bintang di sini adalah pesan yang pernah dikirim. Sebagian pengirimnya sudah lupa, tapi bintangnya belum.', 'Galaksi ini indah saat dikunjungi. Tapi jangan lupa jalan pulang.']
  },
  {
    id: 6, name: 'The Path of Choices', nama: 'Jalan Pilihan', seed: 63,
    desc: 'Hutan berkabut dengan jalan yang bercabang. Setiap langkah kecil menentukan arah.',
    topics: ['Build Positive Habits', 'Ibadah, Usaha dan Impian', 'Jaga Diri, Raih Mimpi', 'Say No to Smoking, Vaping, Alcohol, and Drugs'],
    guide: { name: 'Arah', fairy: 'pir', color: '#e2ecdc', accent: '#a8e0c0' },
    sky: ['#4d86a0', '#a5cfc9', '#f3ecd0'], sun: '#fff2c9', land: ['#6fa384', '#b2c08a'], rock: '#6d7f80',
    foliage: ['#8ecfa6', '#bfe0a4', '#e9efb8'], accent: '#b4e8c6', water: '#b5f0e6', tree: 'pine', landmark: 'paths',
    amp: 11, stars: 0.1, trees: 62, houses: 5, root: 175,
    lore: ['Tak ada papan penunjuk di hutan ini. Hanya jejak orang-orang yang berani memilih.', 'Jalan yang paling terang jarang yang paling ramai.']
  },
  {
    id: 7, name: 'The Academy of Dreams', nama: 'Akademi Mimpi', seed: 74,
    desc: 'Akademi tua di atas bukit. Rak bukunya kosong, menunggu mimpi yang baru.',
    topics: ['Find Your Dream', 'Waktuku Tanggung Jawabku', 'Level Up Your Study', 'Smart Money'],
    guide: { name: 'Aksara', fairy: 'jeruk', color: '#f5ead2', accent: '#ffd98a' },
    sky: ['#3f5aa8', '#a7b2e0', '#fff0cc'], sun: '#ffe6a8', land: ['#a8b088', '#e6dcb8'], rock: '#a89c8c',
    foliage: ['#f5e3ae', '#c9d6f2', '#fff6dd'], accent: '#ffd98a', water: '#b8d8ff', tree: 'lantern', landmark: 'tower',
    amp: 6, stars: 0.4, trees: 34, houses: 7, root: 247,
    lore: ['Di gerbang akademi tertulis: “Yang belum bisa, silakan masuk.”', 'Jam besar di menara tidak menghukum yang terlambat. Ia hanya terus berjalan.']
  },
  {
    id: 8, name: 'The Sanctuary of Life', nama: 'Suaka Kehidupan', seed: 88,
    desc: 'Suaka terakhir di bawah pohon tertua. Tempat merawat tubuh dan pikiran.',
    topics: ['Hidup Sehat dan Olahraga'],
    guide: { name: 'Embun', fairy: 'melon', color: '#e8f7ee', accent: '#a5f0d2' },
    sky: ['#4a90cc', '#b5e3e6', '#fff7dc'], sun: '#fff6cf', land: ['#7fc296', '#d8e2a6'], rock: '#8aa09a',
    foliage: ['#b6eec4', '#ffeeb5', '#d2f3f2'], accent: '#a5f0d2', water: '#a8f3ff', tree: 'blossom', landmark: 'greattree',
    amp: 7, stars: 0.3, trees: 46, houses: 5, root: 220,
    lore: ['Pohon tertua Lumora tumbuh satu jari setiap tahun, dan tidak pernah merasa lambat.', 'Penghuni delapan negeri akan berkumpul di sini. Bukan untuk menjadi sama, tetapi untuk tumbuh bersama.']
  }
]);

CIRCLO.registerAccessories([
  { id: 'daun', slot: 'head', name: 'Tunas Kecil' },
  { id: 'cermin', slot: 'head', name: 'Lingkar Cermin', unlock: { quest: 'w1-who' }, hint: 'Selesaikan Who Am I' },
  { id: 'mahkota', slot: 'head', name: 'Mahkota Batu', unlock: { quest: 'w1-strengths' }, hint: 'Selesaikan My Strengths' },
  { id: 'bintang', slot: 'head', name: 'Bintang Pengelana', unlock: { read: 10 }, hint: 'Pelajari 10 materi' },
  { id: 'syal', slot: 'neck', name: 'Syal Angin', unlock: { quest: 'w1-interest' }, hint: 'Selesaikan Discover Your Interest' },
  { id: 'kalung', slot: 'neck', name: 'Kalung Benih', unlock: { quest: 'w1-potential' }, hint: 'Selesaikan Know Your Potential' },
  { id: 'liontin', slot: 'neck', name: 'Liontin Lumora', unlock: { xp: 1000 }, hint: 'Kumpulkan 1.000 XP' }
]);
