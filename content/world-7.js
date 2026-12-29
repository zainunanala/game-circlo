/* WORLD 7 lessons. Sumber: Booklet Series 28, 29, 30, dan 32. */
CIRCLO.registerQuests([
  // ------------------------------------------------------------------ SERIES 28. FIND YOUR DREAM
  {
    id: 'w7-dream', world: 7, title: 'Find Your Dream', source: { booklet: 'Series 28', status: 'verified' },
    npc: { name: 'Merona', role: 'Peri Tomat yang pernah berganti cita-cita', fairy: 'tomat', color: '#ffd2c6', accent: '#ff9c86', pos: [11, 25] },
    badge: { name: 'Papan Mimpi', icon: 'bulb', desc: 'Menjelajahi mimpi milik sendiri.' },
    ingat: ['Masa depan bukan sekadar ditunggu, tetapi dipersiapkan.', 'Bedakan dream milikmu dari pressure orang lain.', 'Cita-cita boleh berubah. Kamu tidak harus punya jawaban final sekarang.'],
    story: [
      'Hai! Kamu mau mendaftar? Isi dulu formulirnya: “Nanti mau jadi apa?” …Tenang, aku juga dulu bengong di situ.',
      'Waktu masih hijau, aku menulis “saus”. Karena semua tomat di keluargaku jadi saus. Setiap kali ditanya, aku ingin cepat-cepat ganti topik.',
      'Lalu aku mencoba kelas melukis dan lupa waktu. Sekarang aku membuat pewarna dari kulitku sendiri. Formulirnya sudah kuganti tiga kali, dan Akademi tidak pernah marah.'
    ],
    ready: ['Mimpi itu dijelajahi, bukan ditebak dalam sehari.', 'Yuk, buat papan mimpimu.'],
    outro: 'Formulirmu boleh kosong dulu. Yang penting kamu terus menjelajah!',
    young: {
      learn: [
        { h: 'Dari mana datangnya mimpi?', t: 'Dari hal yang membuatmu penasaran, pengalaman yang berkesan, dan hal yang kamu anggap penting, misalnya menolong orang atau mencipta sesuatu.' },
        { h: 'Mimpimu atau tekanan?', t: 'Mimpimu terasa menarik walau tidak ada yang memuji. Tekanan terasa seperti kewajiban supaya orang lain tidak kecewa.' },
        { h: 'Boleh berubah', t: 'Ingin jadi dokter hari ini dan pembuat film tahun depan? Tidak apa-apa. Itu tandanya kamu makin mengenal dirimu. Jenis pekerjaan juga banyak sekali.' }
      ],
      challenge: { type: 'pick', min: 3, prompt: 'My Dream Board. Pilih yang paling cocok untukmu, minimal tiga.', groups: [
        { label: 'Yang membuatku penasaran', items: ['Hewan dan alam', 'Teknologi', 'Menggambar dan musik', 'Olahraga', 'Cerita dan buku', 'Memasak'] },
        { label: 'Yang penting buatku', items: ['Menolong orang', 'Mencipta sesuatu', 'Belajar hal baru', 'Bekerja bersama tim'] },
        { label: 'Bidang yang ingin kukenal', items: ['Kesehatan', 'Pendidikan', 'Teknologi digital', 'Bisnis', 'Seni', 'Pelayanan publik'] }],
        resultTitle: 'Papan mimpimu hari ini', done: 'Papan ini boleh berubah kapan saja. Simpan dulu, lalu jelajahi satu per satu.' },
      quiz: [
        { q: 'Seseorang bertanya, “Nanti mau jadi apa?” dan kamu belum tahu. Jawabanmu?', options: [
          { t: 'Menyebut apa saja supaya cepat selesai', fb: 'Kamu tidak harus punya jawaban sekarang.' },
          { t: '“Aku masih menjelajahi beberapa hal.”', ok: true, fb: 'Itu jawaban yang jujur dan sah!' },
          { t: 'Merasa ada yang salah denganku', fb: 'Tidak ada yang salah. Banyak orang dewasa pun masih mencari.' }] },
        { q: 'Tahun lalu kamu ingin jadi pilot, sekarang ingin jadi guru. Artinya…', options: [
          { t: 'Aku plin-plan', fb: 'Bukan. Pengalaman baru bisa mengubah keinginan.' },
          { t: 'Mimpiku yang dulu salah dan membuang waktuku', fb: 'Tidak salah. Ia pernah membantumu mengenal diri.' },
          { t: 'Aku sedang tumbuh dan makin mengenal diriku', ok: true, fb: 'Betul sekali!' }] },
        { q: 'Kamu suka hewan. Apa langkah kecil untuk mengenal bidang itu?', options: [
          { t: 'Membaca buku atau menonton video tentang dokter hewan', ok: true, fb: 'Bagus! Mimpi besar bisa dimulai dari langkah kecil.' },
          { t: 'Menunggu sampai dewasa', fb: 'Kamu bisa mulai menjelajah sekarang.' },
          { t: 'Langsung memutuskan jadi dokter hewan untuk selamanya', fb: 'Tidak perlu buru-buru. Coba kenali dulu.' }] }
      ],
      reflect: { q: 'Kalau tidak takut gagal, aku ingin mencoba…', ideas: ['Membuat komik', 'Belajar coding', 'Tampil di panggung'] }
    },
    teen: {
      learn: [
        { h: 'Dream vs pressure', t: 'Dream membuatmu penasaran dan tetap menarik walau prosesnya sulit. Pressure terasa seperti beban dan hanya menarik di hasil akhirnya. Sumbernya bisa keluarga, teman, tren, atau gengsi sebuah profesi.' },
        { h: 'Empat panduan', t: 'Minat, kemampuan, nilai hidup, dan pengalaman. Pekerjaan yang sejalan dengan nilaimu biasanya terasa lebih bermakna dalam jangka panjang.' },
        { h: 'Dunia profesi itu luas', t: 'Kesehatan bukan hanya dokter: ada ahli gizi, fisioterapis, psikolog. Teknologi punya analis data dan ahli keamanan siber. Kematangan karier berkembang bertahap, jadi fokuslah menjelajah.' }
      ],
      challenge: { type: 'sort', prompt: 'Ini lebih terdengar seperti dream atau pressure?', bins: ['Dream', 'Pressure'], cards: [
        { t: '“Aku tetap ingin belajar desain, walau tidak ada yang menilai.”', bin: 0, fb: 'Dorongannya datang dari dalam.' },
        { t: '“Aku ambil jurusan itu supaya tidak mengecewakan siapa pun.”', bin: 1, fb: 'Harapan orang lain boleh didengar, tetapi suaramu juga perlu ada.' },
        { t: '“Sekelompokku pilih bidang itu semua, jadi aku ikut.”', bin: 1, fb: 'Ini tekanan teman. Cek kecocokannya denganmu.' },
        { t: '“Prosesnya berat, tapi aku penasaran terus.”', bin: 0, fb: 'Tetap menarik meski sulit adalah tanda yang kuat.' },
        { t: '“Profesinya lagi viral dan kelihatan keren.”', bin: 1, fb: 'Tren cepat berganti. Cari tahu kesehariannya dulu.' }] },
      quiz: [
        { q: 'Orang tua ingin kamu memilih bidang yang “terjamin”, sedangkan kamu tertarik bidang lain. Langkah yang sehat?', options: [
          { t: 'Diam-diam menuruti dan memendam kecewa', fb: 'Mereka jadi tidak tahu apa yang kamu rasakan.' },
          { t: 'Mendengarkan alasannya, lalu menjelaskan minatku dengan informasi yang kucari', ok: true, fb: 'Tepat. Dukungan orang tua berpengaruh, dan kesadaran dirimu juga berperan besar.' },
          { t: 'Menolak semua pendapat mereka', fb: 'Kekhawatiran mereka mungkin berisi pertimbangan yang berguna.' }] },
        { q: 'Mana alasan memilih profesi yang paling kokoh?', options: [
          { t: 'Paling sering disebut orang', fb: 'Populer belum tentu cocok.' },
          { t: 'Paling bergengsi dan paling ramai di media sosial', fb: 'Yang tampil di sana hanya sebagian ceritanya.' },
          { t: 'Sesuai minat, kemampuan, nilai, dan pengalamanku', ok: true, fb: 'Ya. Empat hal itu bisa menjadi panduan awal.' }] },
        { q: 'Umurmu 16 tahun dan belum yakin mau jadi apa. Sikap yang tepat?', options: [
          { t: 'Terus mencoba berbagai kegiatan dan mengenal beberapa bidang', ok: true, fb: 'Betul. Eksplorasi itu sendiri sudah langkah penting.' },
          { t: 'Segera mengikuti pilihan teman, karena umur segitu sudah terlambat', fb: 'Belum terlambat. Banyak orang dewasa masih menyesuaikan arahnya.' },
          { t: 'Memilih acak supaya lega', fb: 'Leganya sebentar. Beri dirimu waktu mengenal pilihan.' }] }
      ],
      reflect: { q: 'Career Explorer: pilih satu bidang yang menarik. Apa yang membuatmu tertarik, dan langkah kecil apa yang bisa kamu ambil minggu ini?', ideas: ['Membaca artikel tentang bidang itu', 'Mengobrol dengan orang yang bekerja di sana', 'Mencoba proyek kecil'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 29. WAKTUKU TANGGUNG JAWABKU
  {
    id: 'w7-waktu', world: 7, title: 'Waktuku Tanggung Jawabku', source: { booklet: 'Series 29', status: 'verified' },
    npc: { name: 'Ungu', role: 'Peri Terong, perawat jam menara', fairy: 'terong', color: '#ead4f5', accent: '#cfa6f2', pos: [36, -6] },
    badge: { name: 'Jam Menara', icon: 'clock', desc: 'Memulai sekarang dan mengatur waktu dengan seimbang.' },
    ingat: ['Menunda bukan selalu malas. Kenali alasannya.', 'Mulai sepuluh menit saja.', 'Jadwal yang baik juga punya waktu istirahat dan hobi.'],
    story: [
      'Pelan-pelan naik tangganya. Aku Ungu. Sekarang aku merawat jam besar ini.',
      'Hari pertama, aku diminta membersihkan seluruh menara. Besar sekali. “Nanti aja, deh,” kataku. Besoknya juga. Lusanya juga.',
      'Lalu aku berjanji hanya membersihkan satu roda gigi, sepuluh menit. Ternyata aku lanjut sampai tiga. Yang berat itu bukan menaranya, tapi memulainya.'
    ],
    ready: ['Jam ini tidak pernah memarahi siapa pun. Ia hanya terus berjalan.', 'Mari cari cara berjalan bersamanya.'],
    outro: 'Teng… teng… Itu waktunya kamu istirahat. Istirahat juga ada di jadwal, lho.',
    young: {
      learn: [
        { h: 'Kenapa kita menunda?', t: 'Bukan cuma karena malas. Kadang tugasnya terasa terlalu besar, kita takut hasilnya jelek, atau ada hal seru yang mengganggu, seperti ponsel.' },
        { h: 'Empat cara melawannya', t: 'Ingat tujuannya. Pecah jadi langkah kecil. Jauhkan gangguan. Kerjakan segera, jangan bilang “nanti”.' },
        { h: 'Jadwal yang seimbang', t: 'Beri waktu untuk sekolah, tugas, belajar, kegiatan, rumah, hobi, dan istirahat. Istirahat bukan membuang waktu.' }
      ],
      challenge: { type: 'order', prompt: 'Kamu punya tugas membuat poster untuk Jumat. Susun langkahnya.', steps: ['Ingat untuk apa posternya dibuat', 'Pecah tugas: cari ide, buat sketsa, warnai', 'Simpan ponsel di ruangan lain', 'Kerjakan bagian pertama sepuluh menit', 'Lanjutkan sedikit setiap hari sampai selesai'], hint: 'Rencana dulu, baru mulai mengerjakan.', done: 'Tugas besar terasa ringan setelah dipecah. Kamu bahkan punya waktu untuk memperbaikinya.' },
      quiz: [
        { q: 'PR-mu terasa banyak sekali sampai malas mulai. Apa yang membantu?', options: [
          { t: 'Mengerjakan satu soal dulu', ok: true, fb: 'Tepat! Satu soal membuka jalan ke soal berikutnya.' },
          { t: 'Menunggu besok supaya semangat', fb: 'Besok tugasnya masih sama, waktunya berkurang.' },
          { t: 'Memikirkannya sambil bermain ponsel', fb: 'Waktunya habis dan pikiranmu tetap berat.' }] },
        { q: 'Mana jadwal yang paling seimbang?', options: [
          { t: 'Belajar dari pulang sekolah sampai tengah malam', fb: 'Tubuh dan otakmu butuh istirahat.' },
          { t: 'Bermain dulu, tugas kalau sempat', fb: 'Biasanya tidak sempat, lalu panik.' },
          { t: 'Belajar, membantu di rumah, bermain, lalu tidur cukup', ok: true, fb: 'Bagus! Semua bagian penting dapat tempat.' }] },
        { q: 'Kamu baru ingat ada formulir yang harus ditandatangani orang tua. Kapan sebaiknya diberikan?', options: [
          { t: 'Nanti, pasti sempat', fb: 'Kata “nanti” sering membuat kita lupa.' },
          { t: 'Sekarang juga, mumpung ingat', ok: true, fb: 'Betul! Hal kecil lebih mudah kalau langsung dikerjakan.' },
          { t: 'Besok pagi saja, sebelum berangkat', fb: 'Bisa tertinggal di rumah.' }] }
      ],
      reflect: { q: 'Hal yang sering kutunda, dan langkah sepuluh menit pertamanya…', ideas: ['Merapikan kamar, mulai dari meja', 'Tugas menulis, mulai dari judul', 'Belajar, mulai dari satu halaman'] }
    },
    teen: {
      learn: [
        { h: 'Prokrastinasi punya akar', t: 'Penelitian pada remaja menemukan perfeksionisme berkaitan dengan menunda: takut hasilnya tidak sempurna. Intensitas media sosial yang tinggi juga berkaitan dengan menunda tugas.' },
        { h: 'Menang kecil', t: 'Berhasil menyelesaikan satu bagian (mastery experience) menumbuhkan keyakinan diri. Mulai sepuluh menit saja untuk mengalahkan rasa berat di awal, dan nyalakan mode fokus di ponselmu.' },
        { h: 'Tujuh area', t: 'Sekolah, tugas, belajar, organisasi, rumah, hobi, dan istirahat. Perkirakan durasi tiap kegiatan dan tentukan prioritas mingguan. Makin baik mengatur waktu, makin rendah kecenderungan menunda.' }
      ],
      challenge: { type: 'sort', prompt: 'Apa akar penundaannya?', bins: ['Takut tidak sempurna', 'Tugas terlalu besar', 'Distraksi'], cards: [
        { t: '“Kalau belum yakin bagus, lebih baik tidak kumulai.”', bin: 0, fb: 'Buat versi jelek dulu. Versi jelek bisa diperbaiki, halaman kosong tidak.' },
        { t: '“Makalah 15 halaman… mulai dari mana?”', bin: 1, fb: 'Pecah: topik, kerangka, satu subbab.' },
        { t: '“Cuma balas satu chat,” lalu satu jam hilang.', bin: 2, fb: 'Jauhkan ponsel atau pakai mode fokus.' },
        { t: '“Aku revisi kalimat pertama terus sejak tadi.”', bin: 0, fb: 'Selesaikan dulu, rapikan kemudian.' },
        { t: '“Materi ujiannya satu semester, aku bingung.”', bin: 1, fb: 'Daftar babnya, lalu pilih satu untuk hari ini.' }] },
      quiz: [
        { q: 'Kamu sudah satu jam “bersiap” mengerjakan tugas. Langkah paling efektif?', options: [
          { t: 'Memasang pengatur waktu sepuluh menit dan mengerjakan bagian termudah', ok: true, fb: 'Tepat. Setelah bergerak, melanjutkan terasa lebih ringan.' },
          { t: 'Merapikan meja, membeli camilan, dan menyusun daftar lagu supaya lebih siap', fb: 'Itu bisa jadi penundaan yang tampak produktif.' },
          { t: 'Menunggu tekanan deadline', fb: 'Kamu mungkin selesai, tapi dengan stres dan hasil terburu-buru.' }] },
        { q: 'Apa inti manajemen waktu yang baik?', options: [
          { t: 'Jadwal yang rapi, berwarna, dan terlihat penuh', fb: 'Rapi itu menyenangkan, tapi belum tentu realistis.' },
          { t: 'Mengisi setiap menit dengan kegiatan', fb: 'Tanpa jeda, jadwal mudah runtuh.' },
          { t: 'Memperkirakan durasi dan menentukan prioritas', ok: true, fb: 'Ya. Jadwal yang jujur lebih mudah dijalani.' }] },
        { q: 'Minggu ini kamu ada ujian, latihan band, dan janji membantu di rumah. Apa yang masuk akal?', options: [
          { t: 'Mengurangi waktu tidur seminggu ini, lalu menggantinya setelah semua selesai', fb: 'Kurang tidur justru menurunkan fokus belajarmu.' },
          { t: 'Menetapkan satu prioritas utama tiap hari dan tetap menyisakan istirahat', ok: true, fb: 'Betul. Itu inti Weekly Time Planner.' },
          { t: 'Membatalkan semuanya', fb: 'Tidak perlu semuanya. Pilih, geser, atau bicarakan.' }] }
      ],
      reflect: { q: 'Dari tujuh area itu, mana yang paling terabaikan minggu ini? Kapan kamu akan memberinya waktu?', ideas: ['Istirahat, mulai malam ini', 'Rumah, Sabtu pagi', 'Hobi, satu jam di hari Minggu'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 30. LEVEL UP YOUR STUDY
  {
    id: 'w7-study', world: 7, title: 'Level Up Your Study', source: { booklet: 'Series 30', status: 'verified' },
    npc: { name: 'Aksara', role: 'Peri Kumkuat, penjaga perpustakaan', fairy: 'jeruk', color: '#f5ead2', accent: '#ffd98a', pos: [8, -38] },
    badge: { name: 'Buku Terbuka', icon: 'book', desc: 'Belajar dengan cara yang tepat dan konsisten.' },
    ingat: ['Learn smart, not just hard.', 'Tutup bukumu, lalu ingat kembali. Itu active recall.', 'Sedikit setiap hari mengalahkan semalam suntuk.'],
    story: [
      'Ssst, ini perpustakaan. Tapi boleh tertawa pelan. Aku Aksara.',
      'Dulu aku membaca satu gulungan tiga kali sampai larut. Begitu gulungannya ditutup… kosong. Aku kira kepalaku yang rusak.',
      'Lalu seorang murid kecil bertanya, “Kak, isinya tentang apa?” Karena harus menjelaskan, aku baru benar-benar mengerti. Bukan kepalaku yang salah, tapi caranya.'
    ],
    ready: ['Belajar keras itu baik. Belajar dengan cara yang tepat lebih baik lagi.', 'Ayo coba beberapa jurusnya.'],
    outro: 'Sebelum pergi, tanpa melihat catatan: sebutkan satu hal yang kamu pelajari tadi. Nah, itu active recall!',
    young: {
      learn: [
        { h: 'Active recall', t: 'Tutup bukumu, lalu tulis atau ceritakan apa yang kamu ingat. Bisa juga dengan kartu tanya jawab. Ini lebih kuat daripada hanya membaca ulang.' },
        { h: 'Teknik Pomodoro', t: 'Pilih satu tugas, fokus 25 menit, lalu istirahat 5 menit. Setelah empat putaran, istirahat lebih lama, 15 sampai 30 menit.' },
        { h: 'Sedikit tapi rutin', t: 'Belajar 20–30 menit setiap hari lebih melekat daripada tiga jam di malam sebelum ujian. Coba berbagai cara: gambar, bicara, atau praktik.' }
      ],
      challenge: { type: 'order', prompt: 'Susun satu sesi belajar Pomodoro ditambah active recall.', steps: ['Pilih satu materi', 'Pasang waktu 25 menit dan jauhkan gangguan', 'Baca sambil mencari jawaban atas satu pertanyaan', 'Tutup buku, lalu sebutkan yang kuingat', 'Istirahat 5 menit'], hint: 'Pilih materi dulu. Istirahat datang di akhir putaran.', done: 'Satu putaran selesai! Kamu bisa mengulanginya beberapa kali, dengan jeda di antaranya.' },
      quiz: [
        { q: 'Kamu sudah membaca satu bab dua kali, tapi tetap lupa. Coba apa?', options: [
          { t: 'Membacanya untuk ketiga kali dengan suara lebih keras', fb: 'Membaca ulang saja kurang membantu mengingat.' },
          { t: 'Menutup buku dan menjelaskan isinya dengan kata-kataku', ok: true, fb: 'Tepat! Otakmu dilatih mengambil ingatan.' },
          { t: 'Berhenti karena aku tidak pintar', fb: 'Bukan soal pintar. Caranya saja yang perlu diganti.' }] },
        { q: 'Ujian tinggal seminggu. Rencana mana yang paling baik?', options: [
          { t: 'Belajar semalam suntuk sebelum ujian', fb: 'Otak lelah sulit mengingat.' },
          { t: 'Belajar hanya di hari Minggu selama enam jam', fb: 'Terlalu banyak sekaligus.' },
          { t: 'Belajar 30 menit setiap hari', ok: true, fb: 'Betul! Otak punya waktu menyimpannya.' }] },
        { q: 'Cara belajar temanmu tidak cocok untukmu. Artinya…', options: [
          { t: 'Aku boleh mencoba cara lain sampai menemukan yang pas', ok: true, fb: 'Yes! Metode belajar itu personal.' },
          { t: 'Aku kurang berusaha dan harus memaksakan cara itu terus', fb: 'Belum tentu. Kebutuhan tiap orang berbeda.' },
          { t: 'Temanku berbohong', fb: 'Caranya mungkin memang berhasil, tapi untuknya.' }] }
      ],
      reflect: { q: 'Cara belajar baru yang ingin kucoba minggu ini…', ideas: ['Kartu tanya jawab', 'Belajar 25 menit lalu istirahat', 'Menjelaskan ke adik atau teman'] }
    },
    teen: {
      learn: [
        { h: 'Metode mengalahkan durasi', t: 'Duduk berjam-jam tanpa strategi sering hanya membuat lelah. Membaca efektif berarti punya tujuan, misalnya mencari jawaban atas pertanyaan tertentu, bukan melewati kata demi kata.' },
        { h: 'Active recall dan Pomodoro', t: 'Memaksa otak mengingat memperkuat memori. Gabungkan: 25 menit memahami materi, lalu sebutkan poin utamanya tanpa melihat catatan. Setelah empat siklus, ambil jeda 15–30 menit.' },
        { h: 'Konsisten dan evaluasi', t: 'Belajar yang diberi jarak membantu mengingat lebih baik daripada sekaligus. Coba berbagai bentuk seperti diagram, rekaman suara, atau praktik, lalu evaluasi mana yang hasilnya paling terasa.' }
      ],
      challenge: { type: 'sort', prompt: 'Ini belajar aktif atau pasif?', bins: ['Aktif', 'Pasif'], cards: [
        { t: 'Membuat pertanyaan sendiri lalu menjawabnya tanpa catatan.', bin: 0, fb: 'Itu active recall.' },
        { t: 'Menandai hampir semua kalimat dengan stabilo.', bin: 1, fb: 'Terlihat rajin, tapi otak belum mengambil kembali informasinya.' },
        { t: 'Mengajarkan satu konsep ke teman.', bin: 0, fb: 'Bagian yang macet menunjukkan apa yang perlu dipelajari lagi.' },
        { t: 'Membaca catatan yang sama berulang kali.', bin: 1, fb: 'Terasa familier belum tentu benar-benar ingat.' },
        { t: 'Mengerjakan soal latihan, lalu memeriksa kesalahannya.', bin: 0, fb: 'Kesalahan memberi petunjuk yang jelas.' }] },
      quiz: [
        { q: 'Kombinasi mana yang paling kuat untuk ujian dua minggu lagi?', options: [
          { t: 'Merangkum semua bab dengan indah dalam satu hari penuh', fb: 'Rangkuman membantu, tapi perlu diulang dan diuji.' },
          { t: 'Sesi 25 menit tiap hari, ditutup dengan menguji diri', ok: true, fb: 'Tepat. Fokus, berjarak, dan aktif.' },
          { t: 'Belajar hanya saat mood bagus', fb: 'Rutinitas lebih bisa diandalkan daripada mood.' }] },
        { q: 'Saat sesi Pomodoro, ponselmu terus berbunyi. Apa yang dilakukan?', options: [
          { t: 'Mengeceknya sebentar setiap berbunyi', fb: 'Fokusmu harus dibangun ulang tiap kali terpotong.' },
          { t: 'Menambah durasi jadi dua jam', fb: 'Sumber gangguannya belum hilang.' },
          { t: 'Memindahkannya ke ruangan lain sampai waktu istirahat', ok: true, fb: 'Ya. 25 menit itu untuk satu tugas saja.' }] },
        { q: 'Metode yang kamu coba dua minggu terasa kurang efektif. Lalu?', options: [
          { t: 'Mengevaluasi dan mencoba kombinasi lain', ok: true, fb: 'Betul. Mencari yang pas adalah bagian dari belajar.' },
          { t: 'Menyimpulkan bahwa aku memang tidak berbakat', fb: 'Yang diuji metodenya, bukan nilaimu sebagai orang.' },
          { t: 'Mempertahankannya selamanya', fb: 'Kalau tidak membantu, tidak ada kewajiban meneruskannya.' }] }
      ],
      reflect: { q: 'Find Your Study Method: kombinasi apa yang ingin kamu coba, di mana, dan jam berapa?', ideas: ['Pomodoro plus active recall', 'Diagram berwarna lalu menjelaskan', 'Meja kamar, setelah magrib'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 32. SMART MONEY
  {
    id: 'w7-money', world: 7, title: 'Smart Money', source: { booklet: 'Series 32', status: 'verified' },
    npc: { name: 'Jali', role: 'Peri Jagung, bendahara akademi', fairy: 'jagung', color: '#fff0bd', accent: '#ffdf70', pos: [-40, 12] },
    badge: { name: 'Lumbung Kecil', icon: 'coin', desc: 'Membedakan kebutuhan dan keinginan, lalu menabung.' },
    ingat: ['Uang itu alat, bukan tujuan.', 'Kebutuhan dulu, baru keinginan.', 'Sisihkan sedikit di awal, secara rutin.'],
    story: [
      'Pop! Halo! Sebentar, aku sedang menghitung biji. Seratus dua, seratus tiga… Aku Jali, bendahara baru.',
      'Dulu setiap dapat biji, langsung kutukar permen awan. Besoknya aku butuh bibit untuk musim tanam, dan… lumbungku kosong.',
      'Sekarang setiap dapat sepuluh, satu kumasukkan lumbung dulu. Kecil, kan? Tapi tadi pagi aku hitung, sudah cukup untuk satu kebun!'
    ],
    ready: ['Bukan soal bijinya banyak atau sedikit. Soal tahu ke mana perginya.', 'Bantu aku memilah belanjaan, yuk!'],
    outro: 'Seratus empat! Terima kasih, ya. Eh… tadi sudah sampai berapa? Pop!',
    young: {
      learn: [
        { h: 'Kebutuhan dan keinginan', t: 'Kebutuhan adalah hal yang benar-benar perlu, seperti makan, alat tulis, dan ongkos sekolah. Keinginan membuat senang, tapi tidak apa-apa kalau belum ada.' },
        { h: 'Menabung', t: 'Sisihkan sedikit uang jajan sebelum dipakai. Tidak harus banyak. Yang penting rutin.' },
        { h: 'Belanja bijak', t: 'Buat rencana: untuk jajan, untuk ditabung, untuk hal yang kamu inginkan. Tunggu satu atau dua hari sebelum membeli barang yang tidak mendesak.' }
      ],
      challenge: { type: 'sort', prompt: 'Need or Want? Menurutmu ini kebutuhan atau keinginan?', bins: ['Need', 'Want'], cards: [
        { t: 'Makan siang di kantin sekolah.', bin: 0, fb: 'Tubuhmu butuh tenaga untuk belajar.' },
        { t: 'Baju baru, padahal baju lama masih bagus.', bin: 1, fb: 'Boleh diinginkan, tapi bisa ditunda.' },
        { t: 'Buku tulis dan pensil untuk sekolah.', bin: 0, fb: 'Kamu memerlukannya untuk belajar.' },
        { t: 'Skin atau item dalam game.', bin: 1, fb: 'Seru, tapi hidupmu baik-baik saja tanpanya. Tanya orang tua dulu.' },
        { t: 'Barang yang sedang tren di media sosial.', bin: 1, fb: 'Tunggu sehari dua hari. Masih ingin?' }] },
      quiz: [
        { q: 'Kamu mendapat uang jajan. Apa yang dilakukan lebih dulu?', options: [
          { t: 'Menyisihkan sedikit untuk ditabung', ok: true, fb: 'Tepat! Tabung di awal, bukan menunggu sisa.' },
          { t: 'Menghabiskannya, nanti dapat lagi', fb: 'Kalau tiba-tiba perlu, uangnya sudah tidak ada.' },
          { t: 'Meminjamkan semuanya kepada temanku', fb: 'Berbagi itu baik, tapi pikirkan kebutuhanmu juga.' }] },
        { q: 'Kamu ingin membeli mainan yang baru kamu lihat. Coba tanya dirimu…', options: [
          { t: '“Siapa saja yang sudah punya?”', fb: 'Itu soal orang lain, bukan kebutuhanmu.' },
          { t: '“Kalau tidak beli sekarang, apa ada masalah besar?”', ok: true, fb: 'Pertanyaan pintar! Kalau tidak, berarti itu keinginan.' },
          { t: '“Bagaimana caranya supaya aku cepat dibelikan hari ini?”', fb: 'Tunggu sebentar dulu, lalu pikirkan lagi.' }] },
        { q: 'Tabunganmu masih sedikit. Apa yang benar?', options: [
          { t: 'Percuma, berhenti saja', fb: 'Sedikit yang rutin lama-lama terkumpul.' },
          { t: 'Harus menabung banyak sekaligus, atau percuma', fb: 'Tidak harus banyak di awal.' },
          { t: 'Tidak apa-apa, yang penting rutin', ok: true, fb: 'Betul! Sedikit demi sedikit.' }] }
      ],
      reflect: { q: 'Sesuatu yang ingin kubeli dengan tabunganku sendiri…', ideas: ['Buku', 'Alat untuk hobiku', 'Hadiah untuk keluarga'] }
    },
    teen: {
      learn: [
        { h: 'Skill seumur hidup', t: 'Uang adalah alat untuk memenuhi kebutuhan dan menyiapkan masa depan. Uang jajan habis sering kali bukan karena kurang, tetapi karena tidak direncanakan.' },
        { h: 'Anggaran sederhana', t: 'Bagi uang mingguan ke beberapa pos: harian, tabungan, dan keinginan yang lebih besar. Catat pengeluaran supaya kamu tahu ke mana perginya.' },
        { h: 'Rem sebelum membeli', t: 'Penelitian menemukan uang saku lebih besar cenderung diikuti perilaku lebih konsumtif. Beri jeda satu atau dua hari. Kalau keinginannya hilang, berarti itu dorongan sesaat.' }
      ],
      challenge: { type: 'order', prompt: 'Uang jajan mingguanmu baru diterima. Susun langkah mengaturnya.', steps: ['Hitung kebutuhan minggu ini: makan, ongkos, sekolah', 'Sisihkan tabungan di awal', 'Tentukan sisa untuk keinginan', 'Catat pengeluaran setiap hari', 'Evaluasi di akhir minggu'], hint: 'Ketahui dulu yang wajib. Evaluasi baru bisa dilakukan setelah uangnya dipakai.', done: 'Anggaran tidak harus rumit. Kamu hanya perlu tahu uangmu pergi ke mana.' },
      quiz: [
        { q: 'Ponselmu benar-benar rusak dan dibutuhkan untuk sekolah. Menggantinya termasuk…', options: [
          { t: 'Keinginan, karena semua ponsel adalah keinginan', fb: 'Tergantung situasi dan alasannya.' },
          { t: 'Kebutuhan, tetapi modelnya bisa disesuaikan anggaran', ok: true, fb: 'Tepat. Fungsinya kebutuhan, model termahalnya keinginan.' },
          { t: 'Kebutuhan, jadi harus yang terbaru', fb: 'Yang kamu butuhkan adalah fungsinya, bukan gengsinya.' }] },
        { q: 'Ada diskon “hanya hari ini” untuk barang yang tidak kamu rencanakan. Sikap bijak?', options: [
          { t: 'Membeli, karena hemat 50%', fb: 'Tidak membeli berarti hemat 100%.' },
          { t: 'Meminjam uang teman supaya tidak terlewat', fb: 'Utang untuk keinginan sesaat menambah beban.' },
          { t: 'Memberi jeda dan mengecek anggaranku', ok: true, fb: 'Ya. Desakan waktu memang dirancang agar kamu tidak berpikir.' }] },
        { q: 'Uang sakumu bertambah. Apa yang paling menjaga keuanganmu?', options: [
          { t: 'Menaikkan tabungan lebih dulu, sebelum gaya hidup', ok: true, fb: 'Betul. Uang bertambah tidak otomatis membuat kita lebih teratur.' },
          { t: 'Lebih bebas jajan, karena uangnya sekarang lebih banyak', fb: 'Biasanya habis juga, hanya lebih cepat.' },
          { t: 'Berhenti mencatat karena sudah aman', fb: 'Justru saat uang bertambah, catatan makin berguna.' }] }
      ],
      reflect: { q: 'Pengeluaran apa yang paling sering membuat uangmu habis tanpa terasa? Bagaimana kamu akan mengaturnya?', ideas: ['Jajan kecil setiap hari', 'Barang yang sedang tren', 'Aku akan mulai mencatat'] }
    }
  }
]);
