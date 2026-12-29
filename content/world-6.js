/* WORLD 6 lessons. Sumber: Booklet Series 12, 13, 21, dan 22.
   Series 21 membahas topik sensitif. Versi 10–13 tahun hanya berisi keamanan tubuh, rahasia yang tidak aman, dan konten yang tidak sesuai usia. */
CIRCLO.registerQuests([
  // ------------------------------------------------------------------ SERIES 12. BUILD POSITIVE HABITS
  {
    id: 'w6-habits', world: 6, title: 'Build Positive Habits', source: { booklet: 'Series 12', status: 'verified' },
    npc: { name: 'Oyen', role: 'Peri Wortel berlangkah pendek', fairy: 'wortel', color: '#ffe0bd', accent: '#ffb36a', pos: [11, 25] },
    badge: { name: 'Langkah Kecil', icon: 'calendar', desc: 'Memulai dari kecil dan kembali mengulang.' },
    ingat: ['Hari ini lakukan sedikit. Besok, ulangi lagi.', 'Konsistensi kecil mengalahkan semangat besar yang hanya sebentar.', 'Jangan sampai bolong dua hari berturut-turut.'],
    story: [
      'Eh, halo! Aku Oyen, si akar panjang berlangkah pendek. Hutan ini luas, ya?',
      'Dulu aku ingin menyeberanginya dalam sehari. Aku berlari sekencang-kencangnya, lalu tidur seminggu karena kelelahan.',
      'Sekarang aku berjalan sepuluh langkah setiap pagi, sesudah minum embun. Coba tebak? Aku sudah sampai di sini!'
    ],
    ready: ['Kebiasaan itu dibangun dari yang kecil dulu.', 'Bantu aku menyusun langkahnya, ya.'],
    outro: 'Sepuluh langkah lagi besok pagi. Kamu juga pilih langkah kecilmu, ya!',
    young: {
      learn: [
        { h: 'Apa itu kebiasaan?', t: 'Kebiasaan adalah hal yang diulang sampai terasa otomatis, seperti menyikat gigi. Ia tetap jalan meski kamu sedang tidak semangat.' },
        { h: 'Mulai dari yang kecil', t: 'Satu halaman, bukan satu buku. Lima menit, bukan satu jam. Tempelkan pada kebiasaan lama: membaca setelah sikat gigi malam.' },
        { h: 'Terlewat? Kembali lagi', t: 'Lupa satu hari bukan akhir. Ulangi besoknya. Beri tanda centang di kalender supaya kemajuanmu terlihat.' }
      ],
      challenge: { type: 'order', prompt: 'Susun cara membuat kebiasaan membaca.', steps: ['Pilih satu kebiasaan: membaca', 'Buat versi kecilnya: satu halaman', 'Tempelkan pada rutinitas: setelah sikat gigi', 'Beri centang di kalender', 'Kalau terlewat, ulangi besoknya'], hint: 'Mana yang harus ditentukan lebih dulu?', done: 'Pilih, kecilkan, tempelkan, catat, dan kembali lagi. Cara ini bisa dipakai untuk kebiasaan apa saja.' },
      quiz: [
        { q: 'Fikri ingin rajin olahraga. Mana awal yang paling mudah dijaga?', options: [
          { t: 'Lari dua jam setiap hari mulai besok', fb: 'Terlalu besar di awal membuat kita cepat menyerah.' },
          { t: 'Jalan kaki lima menit setiap sore', ok: true, fb: 'Tepat! Kecil dan bisa diulang setiap hari.' },
          { t: 'Menunggu sampai semangat sekali', fb: 'Semangat biasanya datang setelah kita mulai.' }] },
        { q: 'Kamu lupa membaca kemarin. Apa yang dilakukan?', options: [
          { t: 'Membaca lagi hari ini', ok: true, fb: 'Yes! Satu hari terlewat tidak menghapus kemajuanmu.' },
          { t: 'Berhenti, karena sudah gagal', fb: 'Satu hari bukan akhir dari kebiasaanmu.' },
          { t: 'Membaca satu buku penuh sebagai hukuman', fb: 'Tidak perlu dihukum. Kembali saja ke versi kecilnya.' }] },
        { q: 'Kenapa memberi tanda centang di kalender membantu?', options: [
          { t: 'Supaya aku bisa memamerkannya ke teman', fb: 'Bukan untuk pamer. Ini untuk dirimu sendiri.' },
          { t: 'Supaya kalendernya penuh warna', fb: 'Bagus juga, sih! Tapi ada manfaat yang lebih penting.' },
          { t: 'Supaya aku bisa melihat kemajuanku', ok: true, fb: 'Betul! Melihat progres membuat kita ingin melanjutkan.' }] }
      ],
      reflect: { q: 'Kebiasaan kecil yang ingin kumulai, dan setelah kegiatan apa…', ideas: ['Membaca satu halaman setelah sikat gigi', 'Merapikan meja setelah belajar', 'Jalan sebentar setelah pulang sekolah'] }
    },
    teen: {
      learn: [
        { h: 'Kebiasaan berbeda dari motivasi', t: 'Motivasi datang dan pergi mengikuti suasana hati. Kebiasaan sudah tertanam dalam rutinitas, jadi tetap berjalan di hari kamu tidak semangat.' },
        { h: 'Konsisten lebih kuat dari intens', t: 'Belajar delapan jam lalu berhenti seminggu biasanya kalah efektif dari tiga puluh menit setiap hari. Lakukan di waktu dan situasi yang sama supaya kebiasaannya makin kuat.' },
        { h: 'Tracking', t: 'Mencatat perilaku sendiri (self monitoring) membantu menjaga konsistensi. Buat rangkaian centang, dan sesekali rayakan progresnya, bukan hanya melihat hari yang terlewat.' }
      ],
      challenge: { type: 'sort', prompt: 'Rencana ini mudah bertahan atau mudah berhenti?', bins: ['Mudah bertahan', 'Mudah berhenti'], cards: [
        { t: '“Latihan coding 15 menit setiap hari setelah makan malam.”', bin: 0, fb: 'Kecil, waktunya tetap, dan menempel pada rutinitas.' },
        { t: '“Mulai besok aku berubah total!”', bin: 1, fb: 'Terlalu besar dan tidak jelas langkah pertamanya.' },
        { t: '“Aku menggambar kalau inspirasi datang.”', bin: 1, fb: 'Inspirasi tidak menentu. Sketsa ringan setiap hari lebih kuat.' },
        { t: '“Kalau bolong sehari, besoknya aku lanjut lagi.”', bin: 0, fb: 'Aturan sederhana ini menjaga rangkaianmu.' }] },
      quiz: [
        { q: 'Mengapa banyak resolusi berhenti di tengah jalan?', options: [
          { t: 'Karena orangnya kurang niat sejak awal', fb: 'Sering kali niatnya ada. Langkahnya yang terlalu besar.' },
          { t: 'Karena mencoba perubahan besar sekaligus', ok: true, fb: 'Ya. Versi kecil lebih mudah dipertahankan.' },
          { t: 'Karena kebiasaan tidak bisa dibentuk', fb: 'Kebiasaan bisa dibentuk lewat pengulangan.' }] },
        { q: 'Kamu tidak termotivasi hari ini. Apa yang paling masuk akal?', options: [
          { t: 'Mengerjakan versi terkecilnya', ok: true, fb: 'Tepat. Motivasi sering muncul setelah mulai bertindak.' },
          { t: 'Menunggu motivasi penuh', fb: 'Kamu bisa menunggu lama. Mulai kecil saja dulu.' },
          { t: 'Menggandakan targetnya besok sebagai ganti', fb: 'Lonjakan besar yang jarang lebih sulit dijaga.' }] },
        { q: 'Ingin belajar keterampilan baru. Strategi mana yang mendukung kebiasaan?', options: [
          { t: 'Menunggu libur panjang supaya punya waktu berjam-jam', fb: 'Waktu luang berjam-jam jarang muncul.' },
          { t: 'Mengejar pencapaian besar secepatnya', fb: 'Nikmati juga prosesnya supaya tidak cepat lelah.' },
          { t: 'Menjadwalkan versi terkecil di jam yang sama setiap hari', ok: true, fb: 'Betul. Pola yang stabil lebih cepat menjadi otomatis.' }] }
      ],
      reflect: { q: 'Pilih satu kebiasaan. Apa versi terkecilnya, menempel pada rutinitas apa, dan bagaimana kamu mencatatnya?', ideas: ['5 menit membaca setelah sikat gigi', '15 menit latihan setelah makan malam', 'Centang di kalender kamar'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 13. IBADAH, USAHA DAN IMPIAN
  {
    id: 'w6-ibadah', world: 6, title: 'Ibadah, Usaha dan Impian', source: { booklet: 'Series 13', status: 'verified' },
    npc: { name: 'Arah', role: 'Peri Pir, penunggu jalan bercabang', fairy: 'pir', color: '#e2ecdc', accent: '#a8e0c0', pos: [-40, 12] },
    badge: { name: 'Dua Sayap', icon: 'wing', desc: 'Menjalankan doa dan usaha bersama-sama.' },
    ingat: ['Berdoa bukan berarti berhenti berusaha. Berusaha bukan berarti melupakan doa.', 'Ibadah adalah penyeimbang usaha, bukan penggantinya.', 'Setiap orang beribadah sesuai keyakinannya, dan semuanya patut dihormati.'],
    story: [
      'Selamat datang di Jalan Pilihan. Aku Arah. Banyak pengelana berhenti di sini dan bertanya jalan mana yang benar.',
      'Ada yang hanya duduk dan berharap jalannya terbuka. Ada yang terus berlari sampai lupa bernapas. Keduanya kelelahan.',
      'Lalu ada yang berhenti sejenak, menenangkan hati dengan caranya sendiri, lalu melangkah lagi. Dialah yang paling jauh berjalan.'
    ],
    ready: ['Penghuni hutan ini punya keyakinan dan cara beribadah yang berbeda-beda. Kami saling menghormati.', 'Sekarang mari lihat bagaimana doa dan usaha berjalan bersama.'],
    outro: 'Tenangkan hatimu, lalu melangkahlah. Aku ada di sini kalau kamu lewat lagi.',
    young: {
      learn: [
        { h: 'Doa dan usaha berjalan bersama', t: 'Kalau besok ada ujian, kita berdoa dan juga belajar. Doa tidak menggantikan usaha, dan usaha tidak menggantikan doa.' },
        { h: 'Membuat hati tenang', t: 'Ibadah sesuai agama atau kepercayaanmu bisa memberi ketenangan, harapan, dan kekuatan saat menghadapi hal sulit.' },
        { h: 'Rutin dan saling menghormati', t: 'Pilih waktu yang tetap, misalnya setelah bangun atau sebelum tidur. Hormati teman yang cara ibadahnya berbeda.' }
      ],
      challenge: { type: 'sort', prompt: 'Apakah doa dan usahanya sudah seimbang?', bins: ['Sudah seimbang', 'Belum seimbang'], cards: [
        { t: 'Lia berdoa sebelum lomba, dan sudah berlatih setiap sore.', bin: 0, fb: 'Doa dan usahanya berjalan bersama.' },
        { t: 'Deni hanya berdoa supaya nilainya bagus, tanpa belajar.', bin: 1, fb: 'Doanya baik. Sekarang tambahkan usaha.' },
        { t: 'Wira belajar terus sampai cemas dan tidak pernah memberi waktu tenang.', bin: 1, fb: 'Usahanya hebat. Hatinya juga butuh ruang tenang.' },
        { t: 'Setelah beribadah, Sari menyiapkan buku dan mulai belajar.', bin: 0, fb: 'Hatinya tenang, langkahnya nyata.' }] },
      quiz: [
        { q: 'Besok kamu tampil di sekolah dan merasa gugup. Apa yang bisa dilakukan?', options: [
          { t: 'Berdoa sesuai keyakinanku, lalu berlatih', ok: true, fb: 'Tepat! Hati lebih tenang dan persiapanmu cukup.' },
          { t: 'Berdoa saja, tidak perlu berlatih lagi', fb: 'Doa dan latihan sebaiknya berjalan bersama.' },
          { t: 'Berlatih semalaman tanpa istirahat', fb: 'Tubuh dan hatimu juga perlu tenang.' }] },
        { q: 'Temanmu beribadah dengan cara yang berbeda darimu. Sikapmu?', options: [
          { t: 'Menyuruhnya mengikuti cara yang kulakukan', fb: 'Keyakinan adalah hal pribadi setiap orang.' },
          { t: 'Menghormati dan memberinya waktu', ok: true, fb: 'Bagus! Saling menghormati membuat semua nyaman.' },
          { t: 'Menertawakannya', fb: 'Itu melukai hal yang penting baginya.' }] },
        { q: 'Kapan sebaiknya kita beribadah atau berdoa?', options: [
          { t: 'Hanya saat mau ujian atau butuh sesuatu', fb: 'Ibadah bukan tiket darurat. Coba jaga juga di hari biasa.' },
          { t: 'Hanya saat sedih', fb: 'Saat semuanya baik-baik saja pun kita bisa bersyukur.' },
          { t: 'Secara rutin, saat senang maupun susah', ok: true, fb: 'Betul! Rutin membuat hati lebih siap.' }] }
      ],
      reflect: { q: 'Impian yang sedang kudoakan, dan usaha kecil yang menemaninya…', ideas: ['Ingin naik peringkat, belajar 15 menit', 'Ingin tampil berani, berlatih tiap sore', 'Ingin sehat, tidur lebih awal'] }
    },
    teen: {
      learn: [
        { h: 'Bagian dari formula, bukan satu-satunya', t: 'Penelitian dari sudut pandang keyakinan yang berbeda mengaitkan ibadah dengan motivasi dan dorongan untuk terus berusaha. Ia berdampingan dengan disiplin dan kerja keras.' },
        { h: 'Ketenangan, harapan, dan makna', t: 'Sholat, doa pribadi, kebaktian, sembahyang, atau meditasi bisa membantu seseorang memaknai hidup dan menghadapi tekanan, sesuai keyakinannya masing-masing.' },
        { h: 'Penyeimbang usaha', t: 'Setelah berdoa, lanjutkan dengan langkah konkret. Jadikan ibadah momen menenangkan diri, bukan jalan pintas. Hasil akhir melibatkan banyak faktor, dan ibadah membantu menerimanya dengan lapang.' }
      ],
      challenge: { type: 'order', prompt: 'Seminggu sebelum ujian. Susun langkah yang seimbang.', steps: ['Tentukan target dan jadwal belajar', 'Jaga waktu ibadah dan belajar setiap hari', 'Malam sebelum ujian: berdoa, lalu istirahat cukup', 'Kerjakan ujian dengan tenang', 'Terima hasilnya dan evaluasi usaha berikutnya'], hint: 'Bayangkan urutan waktunya, dari awal minggu sampai hasil keluar.', done: 'Usahanya dijaga, hatinya dirawat, dan hasilnya diterima dengan lebih lapang.' },
      quiz: [
        { q: 'Kamu sudah berusaha maksimal, tapi masih gelisah menunggu hasil. Apa yang bisa membantu?', options: [
          { t: 'Menyalahkan diri karena masih gelisah', fb: 'Gelisah itu wajar. Kamu tidak perlu menghukum diri.' },
          { t: 'Memberi ruang tenang lewat ibadah atau doa sesuai keyakinanku', ok: true, fb: 'Ya. Usahamu sudah berjalan, sekarang hatimu juga dirawat.' },
          { t: 'Mengecek pengumuman setiap menit supaya aku yang tahu lebih dulu', fb: 'Itu biasanya menambah cemas.' }] },
        { q: 'Apa maksud “jangan jadikan ibadah cuma tiket darurat”?', options: [
          { t: 'Jangan berdoa saat susah', fb: 'Berdoa saat susah tentu boleh. Yang dimaksud adalah menjaganya juga di hari biasa.' },
          { t: 'Ibadah harus lama dan berat', fb: 'Lebih baik mulai dari versi yang bisa kamu jaga rutin.' },
          { t: 'Jaga rutinitasnya juga saat semuanya baik-baik saja', ok: true, fb: 'Tepat. Konsistensi memberi dampak yang lebih kuat.' }] },
        { q: 'Dalam kelompok belajar, kalian punya agama berbeda. Sikap yang tepat?', options: [
          { t: 'Mengatur jadwal agar semua punya waktu beribadah', ok: true, fb: 'Betul. Itu bentuk hormat yang nyata.' },
          { t: 'Mendebatkan agama mana yang paling benar', fb: 'Keyakinan bersifat pribadi. Kelompok belajar bukan tempat memperdebatkannya.' },
          { t: 'Menghindari teman yang berbeda supaya tidak salah bicara', fb: 'Perbedaan keyakinan tidak perlu menjadi jarak.' }] }
      ],
      reflect: { q: 'Selama ini, apakah doa dan usahamu sudah seimbang, atau condong ke salah satunya? Apa satu kebiasaan kecil untuk menyeimbangkannya?', ideas: ['Lebih banyak usaha, kurang tenang', 'Lebih banyak berharap, kurang langkah', 'Aku mulai dari waktu yang tetap'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 21. JAGA DIRI, RAIH MIMPI
  {
    id: 'w6-jaga', world: 6, title: 'Jaga Diri, Raih Mimpi', source: { booklet: 'Series 21', status: 'verified' },
    npc: { name: 'Teguh', role: 'Peri Buah Naga, penjaga gerbang hutan', fairy: 'naga', color: '#f6d0da', accent: '#ff9fc0', pos: [36, -6] },
    badge: { name: 'Kunci Diri', icon: 'key', desc: 'Menjaga tubuh, waktu, dan masa depan.' },
    ingat: ['Tubuhmu milikmu. Kamu berhak menolak.', 'Percayai rasa tidak nyamanmu, lalu ceritakan pada orang dewasa yang kamu percaya.', 'Kalau seseorang melanggar batasmu, itu bukan salahmu.'],
    story: [
      'Berhenti sebentar, Pengelana. Aku Teguh. Tenang, aku menjaga, bukan melarang.',
      'Lihat sisikku? Orang bertanya, “Kenapa kamu punya sisik?” Karena di dalamnya ada sesuatu yang berharga.',
      'Di dalam dirimu juga ada: tubuhmu, waktumu, dan mimpimu. Kuncinya ada di tanganmu sendiri.'
    ],
    ready: ['Ada pilihan yang mendekatkanmu pada mimpi, ada yang menjauhkan.', 'Mari kita kenali supaya langkahmu aman.'],
    outro: 'Gerbang ini selalu terbuka kalau kamu butuh bantuan. Jaga kuncimu baik-baik.',
    young: {
      learn: [
        { h: 'Tubuhmu milikmu', t: 'Tidak ada yang boleh menyentuhmu dengan cara yang membuatmu tidak nyaman, siapa pun orangnya. Kamu boleh bilang tidak dan pergi. Tidak perlu takut dianggap tidak sopan.' },
        { h: 'Rasa was-was adalah tanda', t: 'Kalau hatimu berkata ada yang aneh, percayai. Beri tahu orang tua ke mana dan dengan siapa kamu pergi. Jangan bagikan foto atau data pribadimu.' },
        { h: 'Kalau melihat konten yang tidak pantas', t: 'Tutup layarnya, lalu ceritakan pada orang tua atau wali. Kamu tidak salah kalau tidak sengaja melihatnya. Setelah itu lakukan kegiatan yang kamu suka.' }
      ],
      challenge: { type: 'order', prompt: 'Seseorang membuatmu merasa tidak aman. Susun langkahmu.', steps: ['Percayai rasa tidak nyamanmu', 'Bilang tidak dengan tegas', 'Pergi ke tempat yang ramai dan aman', 'Ceritakan pada orang dewasa yang kamu percaya', 'Kalau belum ditolong, ceritakan ke orang dewasa lain'], hint: 'Apa yang muncul paling awal: rasa, kata, atau langkah?', done: 'Kalau tidak sempat bilang tidak, itu juga bukan salahmu. Yang terpenting, kamu aman dan bercerita.' },
      quiz: [
        { q: 'Orang yang kamu kenal menyentuhmu sampai kamu tidak nyaman, lalu berkata, “Jangan bilang siapa-siapa.” Kamu…', options: [
          { t: 'Menyimpannya, karena aku sudah diminta merahasiakan', fb: 'Rahasia yang membuatmu takut tidak perlu dijaga.' },
          { t: 'Menceritakannya pada orang dewasa yang kupercaya', ok: true, fb: 'Tepat. Kamu tidak salah. Ada juga layanan SAPA 129 yang bisa menolong.' },
          { t: 'Berpikir itu karena salahku', fb: 'Bukan. Tanggung jawabnya ada pada orang yang melakukannya.' }] },
        { q: 'Saat bermain ponsel, muncul gambar yang tidak pantas untuk usiamu. Apa yang dilakukan?', options: [
          { t: 'Menutupnya dan memberi tahu orang tua atau wali', ok: true, fb: 'Bagus! Mereka bisa membantu memasang pengaman.' },
          { t: 'Mengirimnya ke teman', fb: 'Temanmu juga perlu dilindungi.' },
          { t: 'Diam saja karena takut dimarahi dan disalahkan orang tua', fb: 'Kamu tidak sengaja. Bercerita akan membuatmu lebih lega.' }] },
        { q: 'Kenalan di internet meminta fotomu dan ingin bertemu berdua. Kamu…', options: [
          { t: 'Mengirim satu foto saja', fb: 'Satu foto pun bisa disimpan dan disebarkan.' },
          { t: 'Datang bersama satu teman supaya tidak sendirian', fb: 'Tetap tidak aman tanpa orang dewasa.' },
          { t: 'Menolak dan memberi tahu orang tua atau wali', ok: true, fb: 'Betul! Orang di internet bisa berpura-pura.' }] }
      ],
      reflect: { q: 'Orang dewasa yang bisa kuceritakan apa saja adalah…', ideas: ['Orang tua atau waliku', 'Guruku', 'Kakek, nenek, paman, atau bibi'] }
    },
    teen: {
      learn: [
        { h: 'Kenali pelecehan', t: 'Pelecehan seksual bisa berupa sentuhan, komentar, atau tindakan digital seperti merekam dan menyebarkan konten tanpa izin. Siapa pun bisa mengalaminya, juga dari orang yang dikenal. Tidak ada alasan yang membenarkannya, dan itu bukan salah korban.' },
        { h: 'Fokus dulu pada dirimu', t: 'Tertarik pada seseorang itu wajar, dan kalian bisa berteman lebih dulu. Menunda pacaran untuk mengenal diri, belajar, dan mengejar cita-cita adalah pilihan yang valid, bukan tanda ketinggalan.' },
        { h: 'Jauhi konten pornografi', t: 'Penasaran itu wajar, tetapi paparan berulang berkaitan dengan gangguan konsentrasi, sikap impulsif, dan kebiasaan yang sulit dihentikan. Pasang filter, tutup bila tidak sengaja muncul, dan alihkan ke kegiatan lain.' }
      ],
      challenge: { type: 'sort', prompt: 'Situasi ini cukup aman atau perlu waspada?', bins: ['Cukup aman', 'Perlu waspada'], cards: [
        { t: 'Kenalan baru mengajak bertemu di tempat sepi dan meminta kamu merahasiakannya.', bin: 1, fb: 'Tempat sepi ditambah rahasia adalah tanda kuat untuk menolak dan bercerita.' },
        { t: 'Belajar bersama di perpustakaan, dan orang tua tahu kamu di sana.', bin: 0, fb: 'Tempatnya terbuka dan ada yang tahu keberadaanmu.' },
        { t: 'Seseorang meminta foto pribadi sebagai “bukti sayang”.', bin: 1, fb: 'Orang yang menghargaimu tidak akan menekanmu. Jangan kirim, simpan buktinya, dan minta bantuan.' },
        { t: 'Teman berhenti bertanya saat kamu bilang tidak nyaman.', bin: 0, fb: 'Ia menghormati batasmu.' },
        { t: 'Seseorang mengomentari tubuhmu berkali-kali, lalu bilang itu pujian.', bin: 1, fb: 'Kalau membuatmu tidak nyaman, itu bukan pujian. Kamu berhak menegur, pergi, dan melapor.' }] },
      quiz: [
        { q: 'Temanmu bercerita bahwa ia mengalami pelecehan. Respons pertamamu?', options: [
          { t: '“Kamu waktu itu pakai baju apa?”', fb: 'Pertanyaan itu menyalahkan korban. Pakaian tidak pernah menjadi alasan.' },
          { t: '“Aku percaya kamu. Ini bukan salahmu. Mau kutemani mencari bantuan?”', ok: true, fb: 'Tepat. Percaya, menguatkan, lalu menemani ke orang dewasa tepercaya atau SAPA 129.' },
          { t: 'Menyebarkannya supaya pelaku malu', fb: 'Ceritanya milik korban. Menyebarkan tanpa izin bisa melukainya lagi.' }] },
        { q: 'Teman-temanmu mulai pacaran, dan kamu diejek karena belum. Mana sikap yang kuat?', options: [
          { t: 'Mencari pacar secepatnya supaya sama dengan yang lain dan tidak diejek', fb: 'Itu mengikuti tekanan, bukan pilihanmu sendiri.' },
          { t: 'Mengejek balik mereka', fb: 'Pilihanmu tidak perlu dibela dengan merendahkan orang lain.' },
          { t: '“Aku lagi fokus ke hal yang kuimpikan,” lalu lanjut dengan tenang', ok: true, fb: 'Ya. Itu pilihan sadar, bukan ketinggalan.' }] },
        { q: 'Kamu merasa kebiasaan membuka konten pornografi sulit dihentikan. Langkah yang membantu?', options: [
          { t: 'Memasang filter, mengisi waktu luang, dan bicara dengan orang dewasa atau konselor tepercaya', ok: true, fb: 'Betul. Meminta bantuan bukan hal memalukan, dan makin awal makin mudah.' },
          { t: 'Menyimpannya sendiri dan membenci diri', fb: 'Menyalahkan diri berlebihan justru membuatnya makin berat.' },
          { t: 'Menunggu hilang sendiri', fb: 'Kebiasaan jarang hilang tanpa mengubah situasinya.' }] }
      ],
      reflect: { q: 'Tulis satu target untuk satu sampai lima tahun ke depan. Apa langkah kecilnya, dan apa yang perlu kamu jaga supaya sampai ke sana?', ideas: ['Menjaga waktu belajarku', 'Memilih teman yang mendukung', 'Mengurangi waktu layar'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 22. SAY NO
  {
    id: 'w6-sayno', world: 6, title: 'Say No to Smoking, Vaping, Alcohol, and Drugs', source: { booklet: 'Series 22', status: 'verified' },
    npc: { name: 'Labu', role: 'Peri Labu yang menjaga udara hutan', fairy: 'labu', color: '#ffe0b8', accent: '#ffc27a', pos: [8, -38] },
    badge: { name: 'Napas Bersih', icon: 'leaf', desc: 'Berani menolak zat yang merusak diri.' },
    ingat: ['Penasaran itu wajar, tapi tidak harus berujung mencoba.', 'Kalimat singkat dan tegas sudah cukup untuk menolak.', 'Kalau sudah terlanjur, cari bantuan lebih awal. Kamu tidak sendirian.'],
    story: [
      'Hai… hirup dulu udaranya. Segar, ya? Aku Labu.',
      'Dulu ada kabut manis datang ke hutan ini. Baunya seperti permen. “Coba sekali saja, biar keren,” bisiknya.',
      'Beberapa pohon mencobanya. Daunnya jadi kusam, dan mereka sulit berhenti. Aku memeluk mereka satu per satu sampai kabutnya pergi.'
    ],
    ready: ['Kabut seperti itu bisa datang lagi dengan bentuk lain.', 'Yuk, latih kata “tidak” sampai terasa ringan.'],
    outro: 'Tarik napas dalam-dalam. Itu rasanya memilih dirimu sendiri.',
    young: {
      learn: [
        { h: 'Kenapa berbahaya?', t: 'Rokok merusak paru-paru dan jantung. Vape juga berbahaya karena umumnya mengandung nikotin yang membuat ketagihan. Alkohol dan narkoba mengganggu otak yang masih tumbuh.' },
        { h: '“Keren” itu buatan', t: 'Iklan dan media sosial bisa membuat rokok dan vape terlihat keren atau dewasa. Kenyataannya, risikonya tidak ikut ditampilkan.' },
        { h: 'Latih kalimatmu', t: '“Tidak deh, aku tidak tertarik.” “Makasih, tapi aku tidak mau coba.” Lalu pergi. Kamu tidak perlu alasan panjang.' }
      ],
      challenge: { type: 'sort', prompt: 'Ini mitos atau fakta?', bins: ['Mitos', 'Fakta'], cards: [
        { t: 'Vape aman karena baunya manis.', bin: 0, fb: 'Baunya manis, tetapi uapnya mengandung zat yang mengiritasi paru-paru.' },
        { t: 'Nikotin bisa membuat ketagihan.', bin: 1, fb: 'Karena itu banyak orang sulit berhenti setelah mulai.' },
        { t: 'Merokok membuat kita jadi dewasa.', bin: 0, fb: 'Dewasa terlihat dari cara memilih dan bertanggung jawab.' },
        { t: 'Otak kita masih berkembang sampai umur 20-an.', bin: 1, fb: 'Karena itu otakmu perlu dijaga dari nikotin, alkohol, dan narkoba.' },
        { t: 'Aku boleh menolak tanpa menjelaskan alasannya.', bin: 1, fb: 'Benar. “Tidak” sudah kalimat yang lengkap.' }] },
      quiz: [
        { q: 'Kakak kelas menawarkan vape. “Coba aja, sekali doang.” Kamu bilang…', options: [
          { t: '“Tidak, makasih,” lalu pergi', ok: true, fb: 'Hebat! Singkat, tegas, dan aman.' },
          { t: '“Ya sudah, sekali saja, ya.”', fb: 'Banyak kebiasaan bermula dari sekali.' },
          { t: 'Diam dan tetap di sana', fb: 'Kalau tetap di sana, kamu bisa terus dibujuk. Lebih aman pergi.' }] },
        { q: 'Orang yang tidak kamu kenal memberi permen atau pil. “Ini bikin senang, deh.” Kamu…', options: [
          { t: 'Menerimanya dengan sopan, lalu menyimpannya di tas', fb: 'Kita tidak tahu isinya. Jangan diterima.' },
          { t: 'Mencoba sedikit', fb: 'Sedikit pun bisa berbahaya.' },
          { t: 'Menolak, menjauh, dan memberi tahu orang dewasa', ok: true, fb: 'Tepat! Kamu menjaga dirimu dan teman-temanmu.' }] },
        { q: 'Temanmu mengaku sudah pernah mencoba rokok dan ingin berhenti. Kamu…', options: [
          { t: 'Menjauhinya dulu sampai ia benar-benar berhenti merokok', fb: 'Ia sedang butuh dukungan.' },
          { t: 'Mengajaknya bercerita pada orang dewasa yang dipercaya', ok: true, fb: 'Bagus! Makin cepat dibantu, makin mudah berhenti.' },
          { t: 'Menceritakannya ke seluruh kelas', fb: 'Itu membuatnya malu dan takut meminta bantuan.' }] }
      ],
      reflect: { q: 'Alasanku menjaga diri dari rokok, vape, alkohol, dan narkoba…', ideas: ['Aku ingin sehat', 'Aku suka berolahraga', 'Aku punya cita-cita'] }
    },
    teen: {
      learn: [
        { h: 'Pintu masuknya', t: 'Penasaran, ingin terlihat dewasa, ingin diterima circle, dan meniru idola. Penelitian menemukan paparan iklan dan pengaruh teman meningkatkan kemungkinan merokok, sedangkan keterlibatan orang tua melindungi.' },
        { h: 'Risikonya nyata', t: 'Alkohol dan NAPZA mengganggu otak dan tubuh yang masih berkembang serta bisa menyebabkan ketergantungan. Dampaknya sampai ke sekolah, keluarga, kepercayaan, dan hukum di Indonesia.' },
        { h: 'Siapkan jalan keluar', t: 'Latih kalimat menolak sebelum situasinya datang, dan siapkan alasan untuk pergi. Kalau kamu atau teman sudah sulit berhenti, hubungi orang tua, guru BK, atau tenaga kesehatan lebih awal.' }
      ],
      challenge: { type: 'sort', prompt: 'Tekanan apa yang bekerja di sini?', bins: ['Ingin diterima', 'Penasaran', 'Citra media'], cards: [
        { t: '“Kita semua minum. Masa kamu sendiri yang tidak?”', bin: 0, fb: 'Kelompok dipakai sebagai alat tekan. Kamu tetap boleh berbeda.' },
        { t: '“Rasanya seperti apa, sih? Banyak yang membicarakan.”', bin: 1, fb: 'Penasaran bisa dijawab dengan mencari informasi, bukan mencoba.' },
        { t: 'Kreator favorit terlihat santai sambil memegang vape.', bin: 2, fb: 'Unggahan seperti itu membuatnya tampak biasa, tanpa menunjukkan risikonya.' },
        { t: '“Kalau ikut, kamu resmi jadi anak geng.”', bin: 0, fb: 'Pertemanan yang sehat tidak punya syarat seperti itu.' },
        { t: 'Iklan menghubungkan rokok dengan kebebasan.', bin: 2, fb: 'Ketergantungan justru kebalikan dari bebas.' }] },
      quiz: [
        { q: 'Di sebuah acara, seseorang menawarkan minuman beralkohol. “Biar seru, ikutan dong.” Respons terbaik?', options: [
          { t: 'Memegang gelasnya saja supaya tidak ditanya', fb: 'Kamu masih di dalam tekanan yang sama, dan lebih mudah tergoda.' },
          { t: '“Makasih, aku tidak minum,” lalu bergabung dengan teman lain atau pulang', ok: true, fb: 'Tepat. Tegas, tenang, dan punya jalan keluar.' },
          { t: 'Menceramahi semua orang di sana', fb: 'Tidak perlu berdebat. Menjaga dirimu lebih utama.' }] },
        { q: '“Ini bukan narkoba, cuma bikin rileks,” kata seorang kenalan. Apa yang paling bijak?', options: [
          { t: 'Percaya, karena ia sering memakainya dan terlihat baik-baik saja', fb: 'Efeknya tidak selalu terlihat, dan isinya tidak kamu ketahui.' },
          { t: 'Mencoba setengah dosis', fb: 'Tidak ada takaran aman untuk zat yang tidak dikenal.' },
          { t: 'Menolak, pergi, dan memberi tahu orang dewasa tepercaya', ok: true, fb: 'Ya. Kamu melindungi diri, kesehatan, dan masa depanmu.' }] },
        { q: 'Seorang teman mulai bergantung pada vape dan malu mengakuinya. Bantuan yang tepat?', options: [
          { t: 'Mendengarkan tanpa menghakimi, lalu menemaninya mencari bantuan', ok: true, fb: 'Betul. Ketergantungan butuh dukungan, bukan rasa malu.' },
          { t: 'Memintanya berhenti hari itu juga, kalau tidak kalian tidak berteman', fb: 'Ancaman membuatnya makin menutup diri.' },
          { t: 'Membiarkannya karena itu urusannya', fb: 'Kamu tidak harus menyelesaikannya sendiri, tapi kepedulianmu berarti.' }] }
      ],
      reflect: { q: 'Tulis kalimat penolakanmu sendiri dan satu alasan pribadi kenapa kamu memilih menjaga diri.', ideas: ['Aku lagi jaga kondisi fisik, jadi skip dulu', 'Ini bukan sesuatu yang mau kucoba', 'Aku menjaga mimpiku'] }
    }
  }
]);
