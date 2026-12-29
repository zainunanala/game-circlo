/* WORLD 8 lesson. Sumber: Booklet Series 31.
   Lama tidur di booklet adalah 7–9 jam untuk remaja. Di sini dipakai 8–9 jam (teen) dan sekitar 9 jam (young), karena anjuran kesehatan untuk usia pemain lebih panjang. */
CIRCLO.registerQuests([
  // ------------------------------------------------------------------ SERIES 31. HIDUP SEHAT DAN OLAHRAGA
  {
    id: 'w8-sehat', world: 8, title: 'Hidup Sehat dan Olahraga', source: { booklet: 'Series 31', status: 'verified' },
    npc: { name: 'Embun', role: 'Peri Melon, perawat pohon tertua', fairy: 'melon', color: '#e8f7ee', accent: '#a5f0d2', pos: [11, 25] },
    badge: { name: 'Akar Sehat', icon: 'pulse', desc: 'Merawat tubuh lewat kebiasaan kecil yang konsisten.' },
    ingat: ['Tubuhmu adalah tempat kamu tinggal seumur hidup.', 'Tidak perlu ekstrem, yang penting rutin.', 'Perbaiki satu kebiasaan dulu, baru lanjut ke yang lain.'],
    story: [
      'Selamat datang, Pengelana. Kamu sudah berjalan jauh. Duduklah sebentar di bawah pohon ini. Aku Embun.',
      'Pohon ini pernah layu. Bukan karena badai. Tiap hari ia lupa minum sedikit, tidur sedikit, dan bergerak bersama angin sedikit.',
      'Aku tidak menyembuhkannya dalam sehari. Aku hanya menyiramnya setiap pagi. Sekarang lihat, daunnya menaungi delapan negeri.'
    ],
    ready: ['Kamu juga pohon yang sedang tumbuh.', 'Mari periksa akarmu: makan, minum, tidur, dan gerak.'],
    outro: 'Delapan negeri bangga padamu. Jangan lupa minum air, ya. Yang ini serius.',
    young: {
      learn: [
        { h: 'Makan dan minum', t: 'Junk food boleh sesekali, bukan setiap hari. Seimbangkan dengan makanan bergizi, buah, dan sayur. Pilih air putih. Kopi dan minuman berkafein bisa membuatmu susah tidur.' },
        { h: 'Tidur cukup', t: 'Tidur membantu otak menyimpan pelajaran dan memulihkan tenaga. Usahakan sekitar 9 jam semalam, dan simpan gadget 30 menit sebelumnya.' },
        { h: 'Bergerak setiap hari', t: 'Jalan kaki, bersepeda, menari, atau main bola. Mulai 20–30 menit, lalu tambah pelan-pelan. Anjurannya rata-rata 60 menit sehari, dan boleh dicicil.' }
      ],
      challenge: { type: 'sort', prompt: 'Kebiasaan ini merawat tubuh atau perlu diperbaiki?', bins: ['Merawat tubuh', 'Perlu diperbaiki'], cards: [
        { t: 'Bersepeda bersama teman setiap sore.', bin: 0, fb: 'Seru dan menyehatkan.' },
        { t: 'Begadang main game walau besok sekolah.', bin: 1, fb: 'Besoknya kamu jadi susah fokus.' },
        { t: 'Mengganti sebagian camilan dengan buah potong.', bin: 0, fb: 'Perubahan kecil yang mudah dijaga.' },
        { t: 'Makan junk food setiap hari.', bin: 1, fb: 'Jadikan sesekali, bukan menu harian.' },
        { t: 'Tidur di jam yang sama setiap malam.', bin: 0, fb: 'Tubuhmu suka jadwal yang teratur.' }] },
      quiz: [
        { q: 'Besok ada ujian dan sudah malam. Pilihan terbaik?', options: [
          { t: 'Begadang belajar sampai semua bab selesai', fb: 'Otak yang lelah lebih sulit mengingat.' },
          { t: 'Belajar sebentar, lalu tidur cukup', ok: true, fb: 'Tepat! Tidur membantu ingatanmu.' },
          { t: 'Minum kopi supaya kuat', fb: 'Kamu jadi sulit tidur dan besok makin lelah.' }] },
        { q: 'Kamu jarang olahraga dan ingin mulai. Awal yang baik?', options: [
          { t: 'Berlari dua jam hari ini', fb: 'Terlalu berat di awal. Bisa membuatmu cedera atau menyerah.' },
          { t: 'Menunggu sampai punya sepatu olahraga yang bagus dulu', fb: 'Kamu bisa mulai dengan yang ada.' },
          { t: 'Jalan kaki 20 menit bersama teman atau keluarga', ok: true, fb: 'Bagus! Ringan dan menyenangkan.' }] },
        { q: 'Apakah kita harus berhenti makan makanan favorit?', options: [
          { t: 'Tidak. Boleh sesekali dengan porsi yang pas', ok: true, fb: 'Betul! Kuncinya seimbang.' },
          { t: 'Ya, selamanya', fb: 'Tidak perlu seketat itu.' },
          { t: 'Ya. Lebih baik tidak makan daripada makan itu', fb: 'Jangan melewatkan makan. Tubuhmu sedang tumbuh.' }] }
      ],
      reflect: { q: 'Satu kebiasaan sehat yang ingin kumulai besok…', ideas: ['Minum lebih banyak air', 'Tidur lebih awal', 'Bergerak 20 menit'] }
    },
    teen: {
      learn: [
        { h: 'Makan dan kafein', t: 'Konsumsi junk food tinggi berkaitan dengan masalah status gizi. Jaga porsi dan frekuensinya. Kafein menahan rasa kantuk, bukan menghilangkan lelah: batasi, dan hindari mulai sore.' },
        { h: 'Begadang itu mahal', t: 'Siswa yang tidur lebih awal punya fokus belajar lebih baik, karena tidur membantu menyimpan memori dan memulihkan otak. Usahakan 8–9 jam per malam dengan jam yang tetap.' },
        { h: 'Gerak yang konsisten', t: 'Sekitar 8 dari 10 remaja di dunia belum cukup aktif. Mulai dari 20–30 menit beberapa kali seminggu, lalu naikkan perlahan menuju rata-rata 60 menit sehari. Ini soal tubuh yang kuat, bukan mengejar bentuk tubuh.' }
      ],
      challenge: { type: 'sort', prompt: 'My Healthy Habit Check. Area mana yang perlu diperbaiki lebih dulu?', bins: ['Pola makan dan minum', 'Tidur', 'Gerak'], cards: [
        { t: 'Setiap hari melewatkan sarapan, lalu makan gorengan dan minuman manis.', bin: 0, fb: 'Mulai dari satu perubahan, misalnya sarapan sederhana.' },
        { t: 'Baru terlelap jam dua karena video “satu lagi”.', bin: 1, fb: 'Coba matikan gadget 30 menit sebelum jam tidurmu.' },
        { t: 'Duduk dari pagi sampai malam, hampir tanpa berjalan.', bin: 2, fb: 'Jalan kaki atau peregangan singkat sudah awal yang baik.' },
        { t: 'Kopi susu dua gelas setiap sore di kafe.', bin: 0, fb: 'Kurangi frekuensinya dan geser ke siang. Tidurmu ikut membaik.' },
        { t: 'Jam tidurmu berbeda jauh setiap malam.', bin: 1, fb: 'Jam yang konsisten membantu tubuh mengenali waktunya istirahat.' }] },
      quiz: [
        { q: 'Kamu ingin hidup lebih sehat dan bersemangat sekali. Strategi terbaik?', options: [
          { t: 'Mengubah makan, tidur, dan olahraga sekaligus mulai besok', fb: 'Terlalu banyak perubahan membuatmu mudah berhenti.' },
          { t: 'Memilih satu kebiasaan sampai terasa alami, lalu menambah', ok: true, fb: 'Tepat. Kecil dan konsisten lebih tahan lama.' },
          { t: 'Olahraga berat sekali sebulan', fb: 'Rutin yang ringan lebih berdampak daripada berat sesekali.' }] },
        { q: 'Kamu kurang tidur dan mengandalkan kopi sore supaya kuat. Apa masalahnya?', options: [
          { t: 'Tidak ada, kopi menggantikan tidur', fb: 'Kafein hanya menunda rasa kantuk.' },
          { t: 'Kopinya kurang banyak, jadi perlu ditambah satu gelas lagi', fb: 'Menambah kafein membuat tidurmu makin buruk.' },
          { t: 'Kafein mengganggu tidur malam, jadi besok makin lelah', ok: true, fb: 'Ya. Putus lingkarannya dengan memajukan jam tidur.' }] },
        { q: 'Teman ingin melewatkan makan supaya cepat kurus. Respons yang peduli?', options: [
          { t: '“Tubuhmu butuh energi. Kalau khawatir, yuk bicara dengan orang tua atau tenaga kesehatan.”', ok: true, fb: 'Betul. Kepedulianmu mengarahkan ke bantuan yang aman.' },
          { t: '“Ide bagus, aku ikut.”', fb: 'Melewatkan makan berisiko untuk tubuh yang sedang tumbuh.' },
          { t: '“Memang kamu perlu diet.”', fb: 'Komentar tentang tubuh bisa sangat melukai.' }] }
      ],
      reflect: { q: 'Dari pola makan, kafein, tidur, dan gerak, mana satu area yang paling ingin kamu perbaiki minggu ini? Apa langkah kecilnya?', ideas: ['Tidur 30 menit lebih awal', 'Tidak ngopi setelah siang', 'Jalan kaki tiga kali seminggu'] }
    }
  }
]);
