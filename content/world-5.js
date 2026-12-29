/* WORLD 5 lessons. Sumber: Booklet Series 23–26. */
CIRCLO.registerQuests([
  // ------------------------------------------------------------------ SERIES 23. SOCIAL MEDIA
  {
    id: 'w5-sosmed', world: 5, title: 'Social Media Good or Bad', source: { booklet: 'Series 23', status: 'verified' },
    npc: { name: 'Piksel', role: 'Peri Juniper, penjaga sinyal', fairy: 'juniper', color: '#cfd5ff', accent: '#8ab6ff', pos: [11, 25] },
    badge: { name: 'Orbit Seimbang', icon: 'scale', desc: 'Memakai media sosial dan gadget dengan seimbang.' },
    ingat: ['Media sosial punya dua sisi. Caramu memakainya yang menentukan.', 'Gadget mendukung hidupmu, bukan menggantikannya.', 'Simpan layar 30 menit sampai satu jam sebelum tidur.'],
    story: [
      'Bip! Sinyal diterima. Halo, Pengelana. Aku Piksel, penjaga Galaksi Digital.',
      'Bintang di sini baik sekali. Mereka mengajariku lagu, mempertemukanku dengan teman jauh, dan memajang gambarku.',
      'Tapi pernah aku menatapnya tujuh malam tanpa tidur. Aku lupa makan, lupa teman, lupa pagi. Bintangnya tidak jahat. Aku saja yang lupa pulang.'
    ],
    ready: ['Jadi, galaksi ini baik atau buruk?', 'Coba kita timbang bersama.'],
    outro: 'Selamat jalan! Bintangnya akan tetap di sini. Kamu boleh pulang dan beristirahat.',
    young: {
      learn: [
        { h: 'Sisi baiknya', t: 'Kita bisa tetap terhubung dengan keluarga jauh, belajar hal baru, berbagi karya, dan menemukan teman yang punya minat sama.' },
        { h: 'Sisi yang perlu diwaspadai', t: 'Notifikasi mengganggu belajar, kita jadi membandingkan diri, ada kabar bohong, komentar jahat, dan waktu yang habis tanpa terasa.' },
        { h: 'Empat cara seimbang', t: 'Tentukan batas waktu. Selesaikan kewajiban dulu. Simpan gadget sebelum tidur. Beri jeda kalau kamu gelisah tanpa ponsel. Ikuti juga batas usia aplikasi dan aturan orang tua.' }
      ],
      challenge: { type: 'sort', prompt: 'Kebiasaan ini seimbang atau berlebihan?', bins: ['Seimbang', 'Berlebihan'], cards: [
        { t: 'Mengerjakan PR dulu, baru menonton video.', bin: 0, fb: 'Kewajiban selesai, hiburan pun terasa lebih enak.' },
        { t: 'Bermain ponsel di kasur sampai tengah malam.', bin: 1, fb: 'Cahaya layar membuat tubuh sulit mengantuk.' },
        { t: 'Belajar melipat origami dari video.', bin: 0, fb: 'Itu sisi baiknya: belajar hal baru.' },
        { t: 'Gelisah dan marah saat ponsel disimpan sebentar.', bin: 1, fb: 'Itu tanda kamu butuh jeda.' },
        { t: 'Menaruh ponsel di ruangan lain saat makan bersama.', bin: 0, fb: 'Obrolan keluarga jadi lebih hangat.' }] },
      quiz: [
        { q: 'Setelah melihat foto-foto liburan orang, kamu merasa hidupmu membosankan. Ingat bahwa…', options: [
          { t: 'Semua orang memang lebih bahagia dariku', fb: 'Yang terlihat hanya sebagian kecil dari hidup mereka.' },
          { t: 'Yang diunggah biasanya bagian terbaiknya saja', ok: true, fb: 'Betul! Setiap orang juga punya hari biasa.' },
          { t: 'Aku harus mengunggah foto yang lebih bagus dari mereka', fb: 'Tidak perlu berlomba. Hidupmu bukan pertandingan.' }] },
        { q: 'Jam tidur tinggal 30 menit lagi. Pilihan yang membantu tidurmu?', options: [
          { t: 'Menonton satu video lagi, asal pendek', fb: 'Satu video sering menjadi banyak.' },
          { t: 'Bermain game sambil berbaring', fb: 'Otakmu jadi tetap waspada.' },
          { t: 'Menyimpan ponsel dan membaca buku', ok: true, fb: 'Bagus! Tubuhmu siap beristirahat.' }] },
        { q: 'Jadi, media sosial itu baik atau buruk?', options: [
          { t: 'Bisa keduanya, tergantung cara memakainya', ok: true, fb: 'Tepat! Kamu yang memegang kendali.' },
          { t: 'Selalu buruk, jadi harus dijauhi selamanya', fb: 'Ada banyak manfaatnya juga, kalau dipakai dengan bijak.' },
          { t: 'Selalu baik', fb: 'Ada beberapa sisi yang perlu diwaspadai.' }] }
      ],
      reflect: { q: 'Kegiatan seru tanpa layar yang ingin kulakukan minggu ini…', ideas: ['Bermain di luar', 'Menggambar', 'Memasak bersama keluarga'] }
    },
    teen: {
      learn: [
        { h: 'Empat manfaat', t: 'Komunikasi, belajar, kreativitas, dan komunitas. Media sosial bisa membantumu menemukan jati diri dan orang-orang yang sefrekuensi.' },
        { h: 'Lima risiko', t: 'Distraction, comparison, misinformation, cyberbullying, dan excessive use. Kita sering membandingkan diri nyata dengan versi terbaik orang lain yang sudah dipilih.' },
        { h: 'Layar dan tidur', t: 'Penelitian pada remaja mengaitkan screen time tinggi sebelum tidur dengan kualitas tidur yang lebih buruk. Coba 3-Day Gadget Balance Challenge: dahulukan kewajiban dan tentukan jam berhenti selama tiga hari.' }
      ],
      challenge: { type: 'sort', prompt: 'Risiko mana yang sedang terjadi?', bins: ['Distraction', 'Comparison', 'Misinformation'], cards: [
        { t: 'Niat mencari bahan tugas, lalu 40 menit habis menonton klip lucu.', bin: 0, fb: 'Matikan notifikasi dan taruh ponsel di ruangan lain.' },
        { t: '“Kok hidup dia sempurna, sedangkan aku begini?”', bin: 1, fb: 'Yang kamu lihat adalah hasil pilihan, bukan seluruh ceritanya.' },
        { t: 'Kabar mengejutkan dibagikan ribuan kali tanpa sumber.', bin: 2, fb: 'Ramai dibagikan tidak sama dengan benar.' },
        { t: 'Bunyi notifikasi memotong belajarmu setiap beberapa menit.', bin: 0, fb: 'Mode fokus bisa membantu.' },
        { t: 'Kamu menghapus foto karena like-nya lebih sedikit dari temanmu.', bin: 1, fb: 'Angka itu tidak mengukur nilaimu.' }] },
      quiz: [
        { q: 'Mana tanda penggunaan gadget yang mulai berlebihan?', options: [
          { t: 'Memakai aplikasi untuk belajar bahasa lima belas menit setiap hari', fb: 'Itu penggunaan yang mendukung tujuanmu.' },
          { t: 'Gelisah tanpa ponsel dan sering kehilangan waktu tanpa sadar', ok: true, fb: 'Tepat. Beri jeda sadar, misalnya menaruhnya di ruangan lain.' },
          { t: 'Menelepon keluarga di luar kota', fb: 'Itu justru salah satu manfaatnya.' }] },
        { q: 'Kamu ingin tidur lebih nyenyak. Langkah paling masuk akal?', options: [
          { t: 'Menurunkan kecerahan layar lalu tetap scroll', fb: 'Sedikit membantu, tapi isinya tetap membuatmu terjaga.' },
          { t: 'Begadang di akhir pekan sebagai ganti', fb: 'Jadwal tidurmu jadi makin berantakan.' },
          { t: 'Berhenti memakai gadget 30 menit sampai satu jam sebelum tidur', ok: true, fb: 'Ya. Ganti dengan membaca buku atau menulis jurnal.' }] },
        { q: 'Apa arti keseimbangan digital?', options: [
          { t: 'Memastikan gadget mendukung hidupku, bukan menggantikannya', ok: true, fb: 'Betul. Bukan menjauh total, tapi memegang kendali.' },
          { t: 'Menghapus semua aplikasi', fb: 'Boleh saja, tapi seimbang tidak harus seekstrem itu.' },
          { t: 'Memakai gadget sesuka hati, asal nilai sekolahku tetap bagus', fb: 'Tidur, kesehatan, dan hubunganmu juga perlu dihitung.' }] }
      ],
      reflect: { q: 'Sisi mana yang lebih dominan dalam penggunaan media sosialmu sekarang, dan apa satu hal yang ingin kamu sesuaikan?', ideas: ['Lebih banyak belajar', 'Lebih banyak membandingkan diri', 'Aku ingin punya jam berhenti'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 24. FOMO
  {
    id: 'w5-fomo', world: 5, title: 'Kenali FOMO, Think Before You Post', source: { booklet: 'Series 24', status: 'verified' },
    npc: { name: 'Legi', role: 'Peri Blewah yang suka menarik napas', fairy: 'blewah', color: '#ffe3c2', accent: '#ffc58a', pos: [36, -6] },
    badge: { name: 'Jeda Sejenak', icon: 'pause', desc: 'Memberi jeda sebelum ikut tren dan mengunggah.' },
    ingat: ['Kamu tidak kehilangan apa pun yang penting dengan tidak mengikuti semua tren.', 'Tanyakan dulu: do I really want this?', 'STOP: benar, aman, menghargai, dan nyaman dilihat nanti.'],
    story: [
      'Huuuf… satu napas. Oke. Halo, aku Legi. Kita mungkin pernah bertemu di Kepulauan Ikatan.',
      'Di galaksi ini ada komet baru setiap malam. Semua berlari mengejarnya. Aku ikut berlari, padahal aku tidak suka komet.',
      'Karena terburu-buru, aku juga melempar pesan marah ke langit. Sekarang pesannya jadi bintang. Setiap malam aku melihatnya dan malu sendiri.'
    ],
    ready: ['Sejak itu aku punya kebiasaan: satu napas sebelum ikut, satu napas sebelum mengirim.', 'Mau kuajari cara berjedanya?'],
    outro: 'Huuuf… satu napas untuk perpisahan. Sampai jumpa, dan tidak usah buru-buru.',
    young: {
      learn: [
        { h: 'Apa itu FOMO?', t: 'FOMO singkatan dari Fear of Missing Out: rasa takut ketinggalan saat melihat orang lain mengikuti hal seru. Merasakannya sesekali itu wajar.' },
        { h: 'Tanya dirimu dulu', t: 'Apa aku benar-benar suka? Apa aku tetap mau kalau tidak ada yang melihat? Apa ini aman dan sesuai kemampuanku? Kalau jawabannya tidak, kamu boleh tidak ikut.' },
        { h: 'Ingat STOP sebelum mengunggah', t: 'Apa ini benar? Apa ini aman? Apa ini menghargai orang lain? Apa aku tetap nyaman kalau dilihat orang nanti? Jangan membagikan alamat, nomor telepon, kata sandi, atau lokasimu.' }
      ],
      challenge: { type: 'sort', prompt: 'Layak diunggah atau pikir dulu?', bins: ['Layak diunggah', 'Pikir dulu'], cards: [
        { t: 'Foto masakan pertamamu dengan cerita cara membuatnya.', bin: 0, fb: 'Benar, aman, dan menyenangkan untuk dibaca.' },
        { t: 'Foto lucu temanmu yang diambil diam-diam.', bin: 1, fb: 'Minta izin dulu. Bisa jadi ia malu.' },
        { t: 'Kabar dari grup chat yang belum kamu cek.', bin: 1, fb: 'Pastikan dulu kebenarannya.' },
        { t: 'Cerita bahwa kamu berhasil menyelesaikan satu buku.', bin: 0, fb: 'Pencapaian kecil layak dirayakan.' },
        { t: 'Sindiran untuk teman, tanpa menyebut namanya.', bin: 1, fb: 'Orangnya tetap bisa tahu dan terluka. Bicarakan langsung saja.' }] },
      quiz: [
        { q: 'Semua temanmu ikut tantangan yang berbahaya di internet. Kamu…', options: [
          { t: 'Ikut supaya tidak ketinggalan', fb: 'Keselamatanmu lebih penting daripada tren.' },
          { t: 'Tidak ikut dan memberi tahu orang dewasa', ok: true, fb: 'Tepat! Kamu menjaga dirimu dan teman-temanmu.' },
          { t: 'Ikut sekali saja, tapi videonya tidak diunggah', fb: 'Bahayanya tetap sama.' }] },
        { q: 'Kamu sedang sangat marah dan ingin mengunggah sesuatu. Sebaiknya…', options: [
          { t: 'Langsung mengunggah supaya lega', fb: 'Leganya sebentar, jejaknya bisa lama.' },
          { t: 'Mengunggah, lalu menghapusnya nanti', fb: 'Orang lain bisa sudah menyimpannya.' },
          { t: 'Memberi jeda sampai hatiku tenang', ok: true, fb: 'Bagus! Ini gunanya jeda.' }] },
        { q: 'Kamu tidak ikut tren tarian yang sedang ramai. Artinya…', options: [
          { t: 'Aku memilih hal yang benar-benar kusukai', ok: true, fb: 'Yes! Tidak ikut juga pilihan yang baik.' },
          { t: 'Aku tidak keren', fb: 'Keren tidak diukur dari tren.' },
          { t: 'Aku akan ketinggalan dan kehilangan semua teman', fb: 'Teman yang baik tidak pergi karena hal seperti itu.' }] }
      ],
      reflect: { q: 'Tren yang boleh kulewatkan karena sebenarnya aku tidak tertarik…', ideas: ['Tren barang tertentu', 'Tantangan di internet', 'Aku lebih suka hobiku sendiri'] }
    },
    teen: {
      learn: [
        { h: 'Lebih dari rasa penasaran', t: 'FOMO adalah kecemasan bahwa kamu kehilangan momen, pengakuan, atau rasa menjadi bagian dari sesuatu. Remaja lebih rentan karena sedang mencari identitas dan terus melihat highlight hidup orang lain.' },
        { h: 'Kapan jadi tidak sehat?', t: 'Gelisah kalau tidak mengecek media sosial, ikut tren hanya karena takut, tidur dan belajar terganggu, atau mendadak tidak puas dengan hidupmu. Itu saatnya mengatur ulang.' },
        { h: 'Framework STOP', t: 'Stop: is it true? Think: is it safe? Observe: is it respectful? Pause: would I be okay if others saw it later? Unggahan bisa disimpan dan dibagikan ulang walau sudah kamu hapus.' }
      ],
      challenge: { type: 'order', prompt: 'Susun framework STOP sebelum menekan tombol posting.', steps: ['Stop: Is it true? Apa ini benar?', 'Think: Is it safe? Apa ini aman?', 'Observe: Is it respectful? Apa ini menghargai orang lain?', 'Pause: Would I be okay if others saw it later?', 'Unggah, simpan sebagai draf, atau batalkan'], hint: 'Eja hurufnya: S, T, O, P. Keputusan datang paling akhir.', done: 'Empat pertanyaan, beberapa detik saja. Kalau satu jawabannya “tidak”, tunda dulu.' },
      quiz: [
        { q: 'Kamu mempertimbangkan ikut sebuah tren. Pertanyaan mana yang paling jujur?', options: [
          { t: '“Berapa banyak orang yang akan melihat dan menyukai videonya?”', fb: 'Itu mengukur perhatian, bukan keinginanmu.' },
          { t: '“Kalau tidak ada yang melihat, apa aku tetap mau melakukannya?”', ok: true, fb: 'Tepat. Kalau jawabannya tidak, mungkin itu FOMO.' },
          { t: '“Siapa saja yang sudah ikut?”', fb: 'Jumlah orang tidak menjawab apakah itu cocok untukmu.' }] },
        { q: 'Story panjang yang menyindir teman tanpa menyebut nama, tetapi semua tahu siapa orangnya. Gagal di bagian mana?', options: [
          { t: 'Tidak ada, karena namanya tidak disebut', fb: 'Orangnya tetap dikenali dan dipermalukan.' },
          { t: 'Is it safe', fb: 'Bisa juga, tetapi masalah utamanya adalah sikap pada orang itu.' },
          { t: 'Is it respectful', ok: true, fb: 'Ya. Bicara langsung lebih menghargai dan lebih menyelesaikan.' }] },
        { q: 'Kamu cemas kalau satu jam saja tidak membuka media sosial, dan tidurmu berkurang. Langkah awal?', options: [
          { t: 'Menyadari polanya, lalu membuat waktu tanpa layar yang realistis', ok: true, fb: 'Betul. Kalau tetap berat, ceritakan pada orang dewasa atau konselor.' },
          { t: 'Mengecek lebih sering, tapi sebentar-sebentar, supaya tidak cemas', fb: 'Cemasnya hilang sebentar, lalu makin sering datang.' },
          { t: 'Menyalahkan diri karena lemah', fb: 'Ini pola yang bisa diatur ulang, bukan kelemahan.' }] }
      ],
      reflect: { q: 'Pikirkan satu tren yang sedang kamu pertimbangkan. Do I really want this? Kenapa?', ideas: ['Ya, aku memang tertarik', 'Tidak, aku cuma takut ketinggalan', 'Aku belum yakin, mau kutunggu dulu'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 25. JEJAK DIGITALKU
  {
    id: 'w5-jejak', world: 5, title: 'Jejak Digitalku', source: { booklet: 'Series 25', status: 'verified' },
    npc: { name: 'Kelana', role: 'Peri Belimbing, pembaca jejak bintang', fairy: 'belimbing', color: '#ffdcb8', accent: '#ffb27a', pos: [8, -38] },
    badge: { name: 'Jejak Bintang', icon: 'foot', desc: 'Sadar akan jejak digital dan menjaganya tetap positif.' },
    ingat: ['Setiap klik, komentar, dan unggahan meninggalkan jejak.', 'Ada jejak aktif yang disengaja dan jejak pasif yang tidak disadari.', 'Jejak digital yang positif bisa menjadi nilai tambah.'],
    story: [
      'Psst, jangan bergerak dulu. Lihat ke belakangmu. Itu… jejakmu! Halo lagi, aku Kelana.',
      'Di padang, angin menghapus jejak kakiku. Di galaksi ini tidak ada angin. Langkahku lima tahun lalu masih menyala.',
      'Ada jejak yang membuatku malu, saat aku mengejek sebuah planet kecil. Ada juga yang membuatku bangga, saat aku memandu bintang yang tersesat. Orang membaca keduanya.'
    ],
    ready: ['Kita tidak bisa berjalan tanpa jejak. Tapi kita bisa memilih arahnya.', 'Yuk, baca jejak-jejak ini.'],
    outro: 'Wuuush! Terbanglah, dan tinggalkan jejak yang ingin kamu temukan lagi nanti.',
    young: {
      learn: [
        { h: 'Apa itu jejak digital?', t: 'Semua yang kamu lakukan di internet meninggalkan catatan: unggahan, komentar, like, dan pencarian. Yang sudah dihapus pun bisa saja disimpan orang lain.' },
        { h: 'Disengaja dan tidak disadari', t: 'Jejak aktif kamu buat sendiri, seperti komentar. Jejak pasif tertinggal tanpa kamu sadari, seperti riwayat pencarian dan lokasi.' },
        { h: 'Menjaga jejakmu', t: 'Jangan bagikan alamat, nomor identitas, atau lokasi terkini. Atur privasi akun bersama orang tua. Bagikan hal baik, seperti karya atau pelajaran.' }
      ],
      challenge: { type: 'sort', prompt: 'Jejak ini aktif atau pasif?', bins: ['Aktif, disengaja', 'Pasif, tidak disadari'], cards: [
        { t: 'Mengunggah foto kucingmu.', bin: 0, fb: 'Kamu memilih sendiri untuk mengunggahnya.' },
        { t: 'Lokasimu terdeteksi oleh aplikasi.', bin: 1, fb: 'Periksa izin lokasi di pengaturan bersama orang tua.' },
        { t: 'Menulis komentar di video.', bin: 0, fb: 'Komentar juga bagian dari jejakmu. Tulis yang baik.' },
        { t: 'Riwayat pencarianmu tersimpan.', bin: 1, fb: 'Itu tercatat otomatis.' },
        { t: 'Mengisi nama di formulir online.', bin: 0, fb: 'Tanyakan orang tua dulu sebelum mengisi data.' }] },
      quiz: [
        { q: 'Kamu menghapus komentar kasar yang pernah kamu tulis. Apakah pasti hilang?', options: [
          { t: 'Ya, pasti hilang selamanya, karena aku yang menghapusnya', fb: 'Orang lain mungkin sudah mengambil screenshot.' },
          { t: 'Belum tentu. Jadi lebih baik berpikir sebelum menulis', ok: true, fb: 'Betul! Dan kalau sudah menyakiti orang, minta maaflah.' },
          { t: 'Hilang kalau dihapus malam hari', fb: 'Waktunya tidak berpengaruh.' }] },
        { q: 'Mana yang aman dibagikan?', options: [
          { t: 'Alamat rumahku', fb: 'Itu data pribadi. Simpan untuk dirimu.' },
          { t: 'Lokasiku saat ini', fb: 'Orang asing bisa tahu keberadaanmu.' },
          { t: 'Gambar buatanku sendiri', ok: true, fb: 'Bagus! Itu jejak yang positif.' }] },
        { q: 'Apa jejak digital yang baik?', options: [
          { t: 'Membagikan karya dan komentar yang mendukung', ok: true, fb: 'Tepat! Orang bisa melihat sisi baikmu.' },
          { t: 'Ikut mengejek supaya kolom komentarnya ramai', fb: 'Itu bisa terbaca lagi bertahun-tahun kemudian.' },
          { t: 'Membagikan kabar yang belum tentu benar', fb: 'Periksa dulu kebenarannya.' }] }
      ],
      reflect: { q: 'Kalau orang membaca jejak digitalku, aku ingin mereka melihat bahwa aku…', ideas: ['Suka berkarya', 'Baik pada orang lain', 'Senang belajar'] }
    },
    teen: {
      learn: [
        { h: 'Bukan cuma unggahan', t: 'Post, comment, like, share, search, sampai jam login membentuk gambaran dirimu. Platform memakainya untuk menebak minatmu dan menampilkan konten atau iklan.' },
        { h: 'Kenapa penting sejak sekarang?', t: 'Sekolah, kampus, atau tempat kerja kelak mungkin melihatnya. Hal yang terasa lucu sekarang bisa terbaca berbeda nanti. Data pribadi yang tersebar juga bisa disalahgunakan.' },
        { h: 'Jejak positif', t: 'Cari namamu sesekali di mesin pencari, tinjau pengaturan privasi berkala, dan gunakan ruang digital untuk karya, pembelajaran, dan hal yang kamu pedulikan.' }
      ],
      challenge: { type: 'pick', min: 3, prompt: 'What footprint am I leaving? Pilih yang paling menggambarkan dirimu, minimal tiga.', groups: [
        { label: 'Yang sering kubagikan', items: ['Karya atau hobi', 'Momen bersama teman', 'Hal lucu', 'Informasi bermanfaat', 'Jarang membagikan apa pun'] },
        { label: 'Caraku berkomentar', items: ['Santai', 'Suportif', 'Kadang julid', 'Lebih sering membaca saja'] },
        { label: 'Yang ingin kulakukan', items: ['Meninjau unggahan lama', 'Mengatur ulang privasi', 'Membagikan karya', 'Berkomentar lebih hati-hati'] }],
        resultTitle: 'Peta jejakmu saat ini', done: 'Tidak ada jejak yang sempurna. Kamu selalu bisa memilih langkah berikutnya.' },
      quiz: [
        { q: 'Mana contoh jejak digital pasif?', options: [
          { t: 'Membalas komentar teman di unggahan terbaruku', fb: 'Itu jejak aktif, karena kamu sengaja menulisnya.' },
          { t: 'Mengunggah video', fb: 'Itu juga jejak aktif.' },
          { t: 'Data yang dikumpulkan aplikasi di latar belakang', ok: true, fb: 'Betul. Tinjau izin aplikasimu secara berkala.' }] },
        { q: 'Kamu menemukan unggahan lamamu yang kasar. Apa yang paling bertanggung jawab?', options: [
          { t: 'Menghapusnya, meminta maaf bila ada yang tersakiti, dan belajar darinya', ok: true, fb: 'Ya. Menghapus tidak menjamin hilang, tapi sikapmu sekarang juga menjadi jejak.' },
          { t: 'Membiarkannya, toh sudah lama', fb: 'Unggahan lama masih bisa ditemukan dan menyakiti.' },
          { t: 'Membuat akun baru dengan nama lain, lalu melanjutkan kebiasaan yang sama', fb: 'Polanya yang perlu berubah, bukan akunnya.' }] },
        { q: 'Mengapa jejak digital tidak perlu ditakuti sepenuhnya?', options: [
          { t: 'Karena tidak ada yang melihatnya', fb: 'Banyak pihak bisa melihatnya, termasuk yang belum kamu kenal.' },
          { t: 'Karena jejak yang baik bisa menunjukkan kemampuan dan kepedulianku', ok: true, fb: 'Tepat. Ia bisa menjadi nilai tambah.' },
          { t: 'Karena semuanya bisa dihapus kapan saja kalau nanti dibutuhkan', fb: 'Yang sudah disalin orang sulit ditarik kembali.' }] }
      ],
      reflect: { q: 'Bayangkan seseorang membaca seluruh jejak digitalmu. Kesan apa yang ia dapat, dan apa satu hal yang ingin kamu ubah?', ideas: ['Kesannya sudah sesuai diriku', 'Aku ingin lebih hati-hati berkomentar', 'Aku ingin menunjukkan karyaku'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 26. JANGAN MUDAH PERCAYA
  {
    id: 'w5-percaya', world: 5, title: 'Jangan Mudah Percaya', source: { booklet: 'Series 26', status: 'verified' },
    npc: { name: 'Kiki', role: 'Peri Kiwi yang selalu memeriksa dua kali', fairy: 'kiwi', color: '#e4efcf', accent: '#c9ec9a', pos: [-40, 12] },
    badge: { name: 'Mata Teliti', icon: 'search', desc: 'Memeriksa informasi sebelum percaya dan membagikan.' },
    ingat: ['Tidak semua yang viral itu benar.', 'Cek sumber, cek tanggal, dan bandingkan.', 'Think smart. Check first. Share responsibly!'],
    story: [
      'Sebentar… biar kuperiksa dulu. Ya, kamu asli. Halo, aku Kiki.',
      'Kemarin ada pesan di langit: “Matahari padam besok! Sebarkan ke sepuluh bintang!” Semua panik. Aku juga ikut menyebarkannya.',
      'Besoknya matahari terbit seperti biasa. Ternyata pesan itu sudah berumur seratus tahun, dan penulisnya hanya ingin ramai. Aku malu sekali.'
    ],
    ready: ['Sekarang aku punya lima langkah sebelum percaya.', 'Tidak lama, kok. Cukup jeda kecil.'],
    outro: 'Kamu lulus pemeriksaan! Eh, biar kuperiksa sekali lagi. Ya, benar. Kamu lulus.',
    young: {
      learn: [
        { h: 'Hoaks itu apa?', t: 'Hoaks adalah informasi palsu yang dibuat seolah-olah benar. Ada yang untuk lucu-lucuan, mencari perhatian, atau menipu.' },
        { h: 'Lima langkah', t: 'Cek sumbernya. Jangan langsung percaya. Cek tanggalnya. Bandingkan dengan sumber lain. Jangan langsung membagikan.' },
        { h: 'Banyak like bukan bukti', t: 'Informasi yang disukai atau dibagikan ribuan orang belum tentu benar. Kalau bingung, tanyakan pada orang tua atau guru.' }
      ],
      challenge: { type: 'sort', prompt: 'Real or questionable? Mana yang patut dicurigai?', bins: ['Kemungkinan benar', 'Patut dicurigai'], cards: [
        { t: 'Akun tanpa nama jelas membagikan HP gratis kalau kamu mengisi formulir dan menyebar tautan ke sepuluh grup.', bin: 1, fb: 'Sumber tidak jelas dan menyuruh menyebar. Itu ciri penipuan.' },
        { t: 'Berita olahraga hari ini dari situs terkenal, dan media resmi lain memuatnya juga.', bin: 0, fb: 'Sumbernya jelas, tanggalnya baru, dan bisa dibandingkan.' },
        { t: 'Pesan berantai: air kelapa muda menyembuhkan semua penyakit.', bin: 1, fb: 'Terlalu bagus untuk jadi kenyataan, dan tidak ada sumber penelitiannya.' },
        { t: 'Pengumuman jadwal ujian dari akun resmi sekolahmu.', bin: 0, fb: 'Akunnya resmi dan isinya sesuai pengumuman sebelumnya.' },
        { t: 'Video “baru terjadi hari ini”, padahal sudah beredar setahun lalu.', bin: 1, fb: 'Itulah gunanya mengecek tanggal.' }] },
      quiz: [
        { q: 'Kamu mendapat pesan: “Sebarkan ke 10 teman atau kamu sial!” Kamu…', options: [
          { t: 'Menyebarkannya, untuk jaga-jaga', fb: 'Pesan itu sengaja membuatmu takut supaya kamu ikut menyebarkan.' },
          { t: 'Tidak menyebarkannya', ok: true, fb: 'Bagus! Pesan itu berhenti di tanganmu.' },
          { t: 'Mengirim ke dua teman saja', fb: 'Dua pun tetap menyebarkan.' }] },
        { q: 'Apa yang pertama dilihat saat membaca kabar mengejutkan?', options: [
          { t: 'Jumlah like-nya', fb: 'Banyak like bukan berarti benar.' },
          { t: 'Gambarnya', fb: 'Gambar bisa diedit atau diambil dari kejadian lain.' },
          { t: 'Siapa sumbernya', ok: true, fb: 'Tepat! Sumber yang jelas adalah langkah pertama.' }] },
        { q: 'Kamu terlanjur membagikan kabar yang ternyata salah. Lalu?', options: [
          { t: 'Menghapusnya dan memberi tahu teman bahwa itu salah', ok: true, fb: 'Keren! Mengaku salah itu berani dan menolong orang lain.' },
          { t: 'Diam saja', fb: 'Temanmu bisa ikut menyebarkannya.' },
          { t: 'Menyalahkan teman yang pertama kali mengirimnya kepadaku', fb: 'Lebih baik luruskan dulu informasinya.' }] }
      ],
      reflect: { q: 'Kabar yang pernah kupercaya, ternyata tidak benar…', ideas: ['Pesan berantai', 'Hadiah gratis', 'Aku belum pernah memeriksanya'] }
    },
    teen: {
      learn: [
        { h: 'Dirancang meyakinkan', t: 'Informasi menyesatkan memakai judul dramatis, gambar pendukung, dan klaim mengejutkan. Tanyakan: masuk akalkah? Apa tujuannya, memberi tahu atau memancing marah dan takut?' },
        { h: 'Cek tanggal dan bandingkan', t: 'Kabar lama sering diunggah ulang seolah baru. Cari sumber kredibel lain. Kalau hanya satu akun tidak jelas yang membahasnya, waspadalah.' },
        { h: 'Kamu bagian dari penyebaran', t: 'Dalam survei UNESCO (2024) terhadap 500 kreator konten, sekitar 62% tidak memeriksa fakta secara ketat sebelum berbagi. Setiap kali membagikan, kamu ikut bertanggung jawab.' }
      ],
      challenge: { type: 'order', prompt: 'Sebuah kabar mengejutkan masuk ke grupmu. Susun lima kebiasaannya.', steps: ['Cek sumber: dari mana asalnya?', 'Jangan langsung percaya: masuk akalkah, apa tujuannya?', 'Cek tanggal: baru atau diunggah ulang?', 'Bandingkan dengan sumber kredibel lain', 'Putuskan: bagikan hanya jika sudah yakin'], hint: 'Mulai dari asalnya. Membagikan selalu paling akhir.', done: 'Tidak perlu lama. Lima kebiasaan ini cukup menjadi jeda kecil sebelum kamu membagikan.' },
      quiz: [
        { q: 'Sebuah unggahan membuatmu sangat marah dalam lima detik. Apa artinya?', options: [
          { t: 'Berarti isinya penting dan harus segera dibagikan', fb: 'Emosi kuat justru sering dipakai supaya kita tidak memeriksa.' },
          { t: 'Itu tanda untuk berhenti dan memeriksa tujuannya', ok: true, fb: 'Tepat. Memancing emosi adalah ciri umum konten menyesatkan.' },
          { t: 'Berarti pasti hoaks', fb: 'Belum tentu. Periksa dulu, baru simpulkan.' }] },
        { q: 'Keluargamu membagikan klaim kesehatan tanpa sumber. Cara yang baik?', options: [
          { t: 'Menertawakannya di grup', fb: 'Itu mempermalukan dan membuatnya bertahan pada klaim itu.' },
          { t: 'Membiarkannya, karena mengoreksi orang yang lebih tua selalu dianggap tidak sopan', fb: 'Klaim kesehatan yang salah bisa membahayakan.' },
          { t: 'Memeriksa ke sumber resmi, lalu menyampaikannya dengan sopan secara pribadi', ok: true, fb: 'Ya. Akurat isinya, hormat caranya.' }] },
        { q: 'Video viral disebut “kejadian hari ini”. Cara tercepat mengujinya?', options: [
          { t: 'Mencari kapan pertama kali dipublikasikan dan apakah media kredibel memuatnya', ok: true, fb: 'Betul. Tanggal dan perbandingan sumber menjawab banyak hal.' },
          { t: 'Membaca komentar terbanyak untuk melihat apakah kebanyakan orang mempercayainya', fb: 'Komentar bukan verifikasi.' },
          { t: 'Melihat jumlah tayangan', fb: 'Ramai tidak sama dengan benar.' }] }
      ],
      reflect: { q: 'Dari lima kebiasaan itu, mana yang paling sering kamu lewatkan? Bagaimana kamu akan mengingatnya?', ideas: ['Mengecek tanggal', 'Membandingkan sumber', 'Menahan diri sebelum share'] }
    }
  }
]);
