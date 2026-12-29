/* WORLD 4 lessons. Sumber: Booklet Series 19, 20, dan 27. */
CIRCLO.registerQuests([
  // ------------------------------------------------------------------ SERIES 19. BULLYING
  {
    id: 'w4-bullying', world: 4, title: 'Bullying, It’s Not a Joke', source: { booklet: 'Series 19', status: 'verified' },
    npc: { name: 'Bara', role: 'Peri Ciplukan, penyala obor lembah', fairy: 'ciplukan', color: '#f6d9c0', accent: '#ff9a5c', pos: [11, 25] },
    badge: { name: 'Obor Pembela', icon: 'hand', desc: 'Bisa membedakan candaan dari perundungan, dan berani mencari bantuan.' },
    ingat: ['Bercanda itu menyenangkan kalau semua orang bisa tertawa bersama.', 'Kalau kamu dirundung, itu bukan salahmu.', 'Melapor bukan tukang adu. Itu langkah yang bijak dan berani.'],
    story: [
      'Selamat datang di Lembah Keberanian. Aku Bara. Dengarkan… gemanya pelan hari ini.',
      'Dulu ada yang memanggilku “buah bungkus” setiap pagi. Semua tertawa. Kalau aku minta berhenti, jawabnya, “Santai, kan cuma becanda.”',
      'Lama-lama aku tidak keluar rumah. Sampai seorang teman menyalakan obor dan berkata, “Ini bukan candaan. Ayo kita cari bantuan.” Obor itu yang kujaga sekarang.'
    ],
    ready: ['Tidak semua ledekan itu perundungan. Tapi perundungan sering bersembunyi di balik kata “bercanda”.', 'Mari kita belajar membedakannya.'],
    outro: 'Satu obor lagi menyala. Kalau kamu butuh teman untuk melapor, ingat lembah ini.',
    young: {
      learn: [
        { h: 'Bercanda atau menyakiti?', t: 'Bercanda membuat semua orang tertawa. Bullying terjadi berulang kali, menyasar orang yang sulit membela diri, dan tetap dilakukan walau sudah diminta berhenti.' },
        { h: 'Bentuknya banyak', t: 'Fisik: memukul atau merusak barang. Verbal: mengejek dan mengancam. Sosial: mengucilkan dan menyebar gosip. Digital: menghina lewat chat atau foto.' },
        { h: 'Kalau kamu mengalaminya', t: 'Itu bukan salahmu. Menjauhlah ke tempat aman, lalu ceritakan pada orang tua atau guru: apa yang terjadi, kapan, dan siapa saja. Kalau belum ditanggapi, ceritakan ke orang dewasa lain.' }
      ],
      challenge: { type: 'sort', prompt: 'Joke atau Hurt? Ini candaan atau menyakiti?', bins: ['Joke', 'Hurt'], cards: [
        { t: 'Sekelompok teman saling memberi julukan lucu, dan semuanya ikut tertawa.', bin: 0, fb: 'Setara dan semua nyaman. Kalau ada yang mulai tidak suka, berhenti.' },
        { t: 'Seorang anak dipanggil dengan julukan yang ia benci, padahal sudah minta berhenti.', bin: 1, fb: 'Berulang dan ia tidak nyaman. Itu bullying.' },
        { t: 'Beberapa akun mengirim hinaan setiap malam sampai ia takut membuka ponsel.', bin: 1, fb: 'Ini perundungan lewat dunia digital.' },
        { t: 'Dua sahabat saling menggoda soal kebiasaan konyol, dan keduanya senang.', bin: 0, fb: 'Keduanya sama-sama nyaman.' },
        { t: 'Semua diminta menjauhi satu anak supaya ia sendirian.', bin: 1, fb: 'Mengucilkan dengan sengaja juga bullying.' }] },
      quiz: [
        { q: 'Kamu diejek setiap hari oleh anak yang sama. Apa yang benar?', options: [
          { t: 'Itu terjadi karena penampilanku', fb: 'Tidak ada penampilan yang membuat seseorang pantas dirundung.' },
          { t: 'Itu bukan salahku, dan aku boleh meminta bantuan', ok: true, fb: 'Betul. Yang bertanggung jawab adalah pelakunya.' },
          { t: 'Aku harus diam supaya tidak dianggap tukang adu', fb: 'Melapor adalah cara menjaga dirimu.' }] },
        { q: 'Kamu sudah bercerita ke satu guru, tapi belum ada perubahan. Lalu?', options: [
          { t: 'Berhenti bercerita, karena berarti tidak ada yang peduli', fb: 'Jangan berhenti. Masih ada orang lain yang bisa menolong.' },
          { t: 'Membalas dengan memukul', fb: 'Itu bisa membahayakanmu dan memperburuk keadaan.' },
          { t: 'Bercerita ke orang tua, guru BK, atau orang dewasa lain', ok: true, fb: 'Tepat! Teruslah bercerita sampai ada yang membantu.' }] },
        { q: 'Kamu merasa akan disakiti secara fisik. Apa yang pertama dilakukan?', options: [
          { t: 'Menjauh dan mencari orang dewasa terdekat', ok: true, fb: 'Ya. Keselamatanmu nomor satu.' },
          { t: 'Menghadapinya sendirian supaya terlihat berani', fb: 'Berani tidak berarti harus sendirian.' },
          { t: 'Merekamnya dari dekat', fb: 'Jangan mendekati bahaya. Selamatkan diri dulu.' }] }
      ],
      reflect: { q: 'Kalau aku atau temanku dirundung, orang yang akan kucari adalah…', ideas: ['Orang tua atau waliku', 'Wali kelas atau guru BK', 'Kerabat yang kupercaya'] }
    },
    teen: {
      learn: [
        { h: 'Dua ciri utama', t: 'Repeated harm: terjadi berulang. Power imbalance: korban sulit membela diri karena kalah jumlah, kekuatan, atau pengaruh. Kalau keduanya ada, itu bullying, walau pelakunya menyebutnya candaan.' },
        { h: 'Empat bentuk', t: 'Fisik, verbal, sosial, dan cyberbullying. Bentuk verbal paling sering ditemukan. Mengucilkan dan menghasut orang agar menjauhi seseorang juga termasuk.' },
        { h: 'Bantuan yang nyata', t: 'Ceritakan pada orang dewasa tepercaya: kapan, siapa, dan apa yang terjadi. Untuk yang digital, simpan bukti dulu. Dukungan sosial membantu korban membangun lagi rasa percaya dirinya. Ada juga layanan SAPA 129.' }
      ],
      challenge: { type: 'sort', prompt: 'Bentuk bullying mana yang terjadi?', bins: ['Verbal', 'Sosial', 'Fisik'], cards: [
        { t: 'Seseorang menghina bentuk tubuh temannya setiap jam olahraga.', bin: 0, fb: 'Kata-kata yang diulang bisa melukai sangat dalam.' },
        { t: 'Satu anak sengaja tidak pernah dimasukkan ke kelompok, dan yang lain dihasut ikut menjauh.', bin: 1, fb: 'Pengucilan adalah bullying sosial. Bentuk ini sering tidak terlihat.' },
        { t: 'Tas seorang siswa disembunyikan dan bukunya dirusak berkali-kali.', bin: 2, fb: 'Merusak atau mengambil barang termasuk bullying fisik.' },
        { t: 'Rumor buruk disebarkan supaya seseorang kehilangan teman.', bin: 1, fb: 'Yang diserang adalah hubungan sosialnya.' },
        { t: 'Seseorang terus diancam, “Awas kalau lapor.”', bin: 0, fb: 'Ancaman adalah alasan tambahan untuk segera mencari bantuan.' }] },
      quiz: [
        { q: 'Dua teman setara bertengkar sekali, lalu berbaikan. Apakah itu bullying?', options: [
          { t: 'Ya, semua pertengkaran adalah bullying', fb: 'Pertengkaran sesekali antara pihak yang setara adalah konflik.' },
          { t: 'Bukan, karena tidak berulang dan tidak ada ketimpangan kekuatan', ok: true, fb: 'Tepat. Konflik tetap perlu diselesaikan, tetapi caranya berbeda.' },
          { t: 'Bukan, karena bullying hanya berupa kekerasan fisik', fb: 'Kesimpulannya mendekati, alasannya keliru. Bullying juga bisa verbal, sosial, dan digital.' }] },
        { q: 'Teman yang dirundung berkata, “Mungkin memang salahku.” Kamu menjawab…', options: [
          { t: '“Coba ubah sikapmu dulu. Mungkin nanti mereka berhenti dengan sendirinya.”', fb: 'Itu memindahkan tanggung jawab dari pelaku ke korban.' },
          { t: '“Sudah, lupakan saja.”', fb: 'Perasaannya jadi terasa tidak penting.' },
          { t: '“Perasaanmu wajar, tapi ini bukan salahmu. Ayo cari bantuan bersama.”', ok: true, fb: 'Ya. Kamu mengakui perasaannya dan meluruskan siapa yang bertanggung jawab.' }] },
        { q: 'Kamu menerima pesan hinaan berulang. Urutan yang paling membantu?', options: [
          { t: 'Simpan bukti lengkap, tunjukkan ke orang dewasa, lalu blokir dan laporkan', ok: true, fb: 'Betul. Bukti yang tersimpan membuat bantuan lebih mudah.' },
          { t: 'Hapus semua pesannya supaya cepat lupa, lalu buat akun baru tanpa bercerita', fb: 'Tanpa bukti, laporanmu lebih sulit ditindaklanjuti.' },
          { t: 'Balas dengan hinaan yang sama', fb: 'Biasanya itu memperpanjang masalah.' }] }
      ],
      reflect: { q: 'Menurutmu, apa yang membedakan candaan sehat dari bullying? Pernahkah kamu berada di salah satunya, sebagai apa?', ideas: ['Apakah semua orang tertawa', 'Apakah berhenti saat diminta', 'Aku pernah diam saat melihatnya'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 20. BERANI JADI DIRI SENDIRI
  {
    id: 'w4-diri', world: 4, title: 'Berani Jadi Diri Sendiri', source: { booklet: 'Series 20', status: 'verified' },
    npc: { name: 'Bibit', role: 'Peri Bit bersuara kecil', fairy: 'bit', color: '#f8cfe0', accent: '#f29ac0', pos: [36, -6] },
    badge: { name: 'Warna Sendiri', icon: 'star', desc: 'Berani berbeda dari tekanan teman.' },
    ingat: ['Teman yang tepat tidak memaksamu menjadi orang lain.', 'Tekanan bisa terang-terangan, bisa juga halus.', 'Tanyakan dulu: aku benar-benar mau, atau cuma ikut-ikutan?'],
    story: [
      'Hop! Hai, aku Bibit. Suaraku kecil, jadi mendekatlah sedikit.',
      'Waktu itu semua temanku mengecat daunnya jadi emas. Tidak ada yang menyuruhku. Tapi aku takut kelihatan aneh, jadi aku ikut.',
      'Catnya gatal sekali! Saat hujan menghapusnya, sahabatku bilang, “Nah, ini dia Bibit yang aku kenal.” Ternyata ia suka warnaku sejak dulu.'
    ],
    ready: ['Tidak ada yang memaksaku, tapi rasanya tetap seperti dipaksa.', 'Itu ada namanya, lho. Mau tahu?'],
    outro: 'Hop, hop! Tetap jadi warnamu sendiri, ya. Lembah ini jadi lebih indah.',
    young: {
      learn: [
        { h: 'Apa itu peer pressure?', t: 'Peer pressure adalah tekanan untuk mengikuti teman, walau kamu sebenarnya tidak mau. Ada juga yang baik, misalnya ikut rajin belajar bersama.' },
        { h: 'Jelas dan halus', t: 'Yang jelas: “Kalau tidak ikut, kamu bukan teman kita.” Yang halus: tidak ada yang menyuruh, tapi kamu merasa harus sama supaya tidak dianggap aneh.' },
        { h: 'Cara menjawab', t: 'Tarik napas dan tanya dirimu, “Aku mau, tidak?” Kalau tidak, bilang dengan tenang: “Aku tidak ikut yang itu. Gimana kalau kita main bola saja?”' }
      ],
      challenge: { type: 'sort', prompt: 'Tekanan ini jelas atau halus?', bins: ['Jelas', 'Halus'], cards: [
        { t: '“Kalau tidak ikut bolos, kamu bukan geng kita!”', bin: 0, fb: 'Diucapkan langsung. Jawab dengan tegas dan tenang.' },
        { t: 'Semua teman punya tas baru, dan kamu merasa harus punya juga.', bin: 1, fb: 'Tidak ada yang menyuruh, tapi kamu merasakannya.' },
        { t: '“Kasih contekan, atau kita tidak berteman lagi.”', bin: 0, fb: 'Itu ancaman. Teman yang baik tidak begitu.' },
        { t: 'Kamu ikut tertawa saat teman diejek, padahal tidak setuju.', bin: 1, fb: 'Takut berbeda membuat kita ikut tanpa sadar.' }] },
      quiz: [
        { q: 'Teman-temanmu memakai barang yang sedang tren. Kamu merasa harus membelinya. Apa yang ditanyakan dulu?', options: [
          { t: '“Aku benar-benar mau, atau cuma takut berbeda?”', ok: true, fb: 'Pertanyaan yang bagus! Jawabannya milikmu sendiri.' },
          { t: '“Bagaimana caranya beli secepat mungkin sebelum habis?”', fb: 'Berhenti sebentar dulu sebelum memutuskan.' },
          { t: '“Siapa yang belum punya selain aku?”', fb: 'Itu membuatmu sibuk membandingkan diri.' }] },
        { q: 'Sahabatmu memaksa minta contekan. Jawaban yang tegas dan baik?', options: [
          { t: '“Ya sudah, sekali ini saja, asal jangan bilang siapa-siapa.”', fb: 'Kalau sekali berhasil, biasanya akan diminta lagi.' },
          { t: '“Kamu pemalas!”', fb: 'Kamu bisa menolak tanpa menyerang.' },
          { t: '“Aku tidak mau nyontek, tapi aku mau belajar bareng.”', ok: true, fb: 'Mantap! Menolak dan tetap peduli.' }] },
        { q: 'Kamu menolak ajakan, dan temanmu tetap baik padamu. Itu tanda apa?', options: [
          { t: 'Ia tidak peduli', fb: 'Justru sebaliknya.' },
          { t: 'Ia teman yang menghargaimu', ok: true, fb: 'Betul! Itu circle yang sehat.' },
          { t: 'Lain kali aku harus menurut', fb: 'Tidak perlu. Ia sudah menerima pilihanmu.' }] }
      ],
      reflect: { q: 'Hal tentang diriku yang ingin tetap kujaga, walau berbeda dari teman-teman…', ideas: ['Hobiku', 'Caraku berpakaian', 'Kejujuranku'] }
    },
    teen: {
      learn: [
        { h: 'Explicit dan subtle', t: 'Explicit pressure diucapkan langsung: diajak, dibujuk, atau dipaksa. Subtle pressure tidak diucapkan, tapi membuatmu diam-diam mengubah selera atau pendapat agar sama dengan mayoritas.' },
        { h: 'Kenapa kita ingin diterima?', t: 'Masa remaja adalah masa mencari identitas, jadi ingin diterima itu alami dan bukan tanda lemah. Namun konformitas berlebihan bisa membuatmu kehilangan kendali atas pilihan sendiri dan terus cemas.' },
        { h: 'Cara mengatakan tidak', t: 'Untuk yang eksplisit, jawab tegas dan tenang tanpa debat panjang. Untuk yang halus, sadari dulu dorongannya. Tawarkan alternatif, dan cari satu teman yang sepemikiran.' }
      ],
      challenge: { type: 'sort', prompt: 'Explicit, subtle, atau justru tekanan yang positif?', bins: ['Explicit', 'Subtle', 'Positif'], cards: [
        { t: '“Kalau tidak ikut bolos, berarti kamu bukan bagian dari geng ini.”', bin: 0, fb: 'Coba jawab: “Aku tidak ikut yang itu.” Lalu berhenti di situ.' },
        { t: 'Kamu ingin membeli barang tren karena takut dianggap ketinggalan.', bin: 1, fb: 'Tidak ada yang meminta. Beri jeda dan tanyakan apa yang kamu mau.' },
        { t: 'Circle-mu rajin belajar, dan kamu ikut terdorong.', bin: 2, fb: 'Pengaruh teman juga bisa mengangkatmu.' },
        { t: 'Kamu mengirim emoji tertawa saat teman diejek, padahal tidak setuju.', bin: 1, fb: 'Diam-diam ikut arus. Lain kali, tidak ikut bereaksi pun sudah berarti.' },
        { t: '“Kalau tidak bantu nyontek, kita tidak temenan lagi.”', bin: 0, fb: 'Itu ancaman. Pertemananmu tidak perlu dibayar dengan kejujuran.' }] },
      quiz: [
        { q: 'Apa cara terbaik menghadapi subtle pressure?', options: [
          { t: 'Memutus semua pertemanan yang pernah membuatku merasa tertekan', fb: 'Tidak perlu sejauh itu. Mulai dari menyadari dorongannya.' },
          { t: 'Mengabaikan perasaan itu', fb: 'Kalau tidak disadari, ia terus memengaruhi pilihanmu.' },
          { t: 'Menyadarinya, lalu bertanya apakah ini benar-benar keinginanku', ok: true, fb: 'Tepat. Kesadaran memberi ruang untuk memilih.' }] },
        { q: 'Mana penolakan yang paling asertif?', options: [
          { t: '“Aku tidak ikut yang itu. Mau ngerjain PR bareng saja?”', ok: true, fb: 'Ya. Jelas, tenang, dan menawarkan alternatif.' },
          { t: '“Hmm… lihat nanti, deh. Aku belum tahu bisa atau tidaknya.”', fb: 'Jawaban menggantung membuka ruang untuk terus dibujuk.' },
          { t: '“Kalian semua payah.”', fb: 'Itu agresif, bukan asertif.' }] },
        { q: 'Kamu sering mengubah pendapat supaya sama dengan circle. Apa risikonya?', options: [
          { t: 'Tidak ada, itu tanda kompak', fb: 'Kompak tidak menuntut semua orang berpikir sama.' },
          { t: 'Aku makin jauh dari pilihan yang sebenarnya kuinginkan', ok: true, fb: 'Betul. Mulai dari menyampaikan satu pendapat kecil yang jujur.' },
          { t: 'Aku jadi pemimpin kelompok', fb: 'Mengikuti terus tidak membangun kepemimpinan.' }] }
      ],
      reflect: { q: 'Kapan terakhir kali kamu ikut sesuatu supaya diterima? Kalau terulang, apa yang ingin kamu katakan atau lakukan?', ideas: ['Aku akan memberi jeda dulu', 'Aku akan menawarkan hal lain', 'Aku akan mencari satu teman yang sepemikiran'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 27. CYBERBULLYING
  {
    id: 'w4-cyber', world: 4, title: 'Cyberbullying', source: { booklet: 'Series 27', status: 'verified' },
    npc: { name: 'Labu', role: 'Peri Labu yang menampung gema', fairy: 'labu', color: '#ffe0b8', accent: '#ffc27a', pos: [-40, 12] },
    badge: { name: 'Jempol Bijak', icon: 'phone', desc: 'Tahu cara melindungi diri dan menolong korban di dunia digital.' },
    ingat: ['Jempolmu punya dampak. Pikirkan perasaan orang yang membacanya.', 'Jangan balas. Simpan bukti, blokir dan laporkan, lalu cerita.', 'Saksi yang peduli bisa membuat perbedaan nyata.'],
    story: [
      'Ssst… kamu dengar itu? Gema di sini tidak pernah tidur. Aku Labu.',
      'Seseorang meneriakkan ejekan ke tebing, satu kali saja. Tapi gemanya kembali malam-malam, berulang-ulang, bahkan sampai ke rumah orang yang diejek.',
      'Pelakunya sudah lupa. Yang diejek tidak. Lalu ada yang duduk di sampingnya dan berkata, “Aku dengar itu. Aku di sini.”'
    ],
    ready: ['Komentar di internet bekerja seperti gema lembah ini.', 'Kamu bisa menjadi orang yang duduk di samping itu.'],
    outro: 'Coba bisikkan hal baik ke tebing itu. Biar gemanya yang ini saja yang berulang.',
    young: {
      learn: [
        { h: 'Apa itu cyberbullying?', t: 'Perundungan lewat ponsel atau internet: pesan menghina, grup untuk mengejek, gosip, menyebar foto tanpa izin, atau akun palsu.' },
        { h: 'Kenapa terasa berat?', t: 'Ia bisa datang kapan saja, bahkan di rumah. Banyak orang bisa melihatnya, pelakunya kadang tidak diketahui, dan kontennya bisa muncul lagi.' },
        { h: 'Yang bisa kamu lakukan', t: 'Jangan membalas. Ambil screenshot. Blokir dan laporkan akunnya. Lalu tunjukkan pada orang tua atau guru. Kamu tidak harus menghadapinya sendirian.' }
      ],
      challenge: { type: 'order', prompt: 'Kamu menerima pesan jahat berkali-kali. Susun langkahmu.', steps: ['Tenangkan diri dan jangan membalas', 'Ambil screenshot, lengkap dengan nama akun dan tanggal', 'Blokir dan laporkan akunnya', 'Tunjukkan pada orang dewasa yang kupercaya', 'Lakukan hal yang membuatku merasa lebih baik'], hint: 'Bukti harus aman sebelum akunnya diblokir.', done: 'Kalau kamu takut atau bingung, kamu boleh langsung bercerita pada orang dewasa lebih dulu. Mereka bisa membantu semuanya.' },
      quiz: [
        { q: 'Di grup kelas, foto lucu temanmu disebarkan tanpa izinnya. Kamu…', options: [
          { t: 'Mengirim satu emoji tertawa saja, karena semua orang juga melakukannya', fb: 'Emoji pun ikut menyakiti, karena ia merasa ditertawakan ramai-ramai.' },
          { t: 'Tidak ikut menyebarkan, menghiburnya, dan memberi tahu orang dewasa', ok: true, fb: 'Hebat! Kamu menghentikan gemanya.' },
          { t: 'Menyimpannya untuk nanti', fb: 'Foto itu bukan milikmu. Lebih baik jangan disimpan.' }] },
        { q: 'Kamu kesal dan ingin menulis komentar jahat. Apa yang membantu?', options: [
          { t: 'Memakai akun lain supaya tidak ada yang tahu itu aku', fb: 'Tanpa nama pun, kata-katanya tetap menyakiti.' },
          { t: 'Menulisnya lalu cepat dihapus', fb: 'Sudah bisa terbaca atau difoto layarnya.' },
          { t: 'Berhenti sejenak dan membayangkan perasaan pembacanya', ok: true, fb: 'Tepat! Jeda kecil menyelamatkan banyak hati.' }] },
        { q: 'Teman bercerita bahwa ia diancam akun tak dikenal, dan minta kamu merahasiakannya. Kamu…', options: [
          { t: 'Menemaninya bercerita pada orang dewasa', ok: true, fb: 'Betul. Kalau menyangkut keselamatan, meminta bantuan lebih penting.' },
          { t: 'Merahasiakannya karena sudah janji', fb: 'Ancaman terlalu berat untuk disimpan berdua.' },
          { t: 'Membalas akun itu untuknya', fb: 'Itu bisa membuat ancamannya bertambah.' }] }
      ],
      reflect: { q: 'Satu komentar baik yang ingin kukirim untuk seseorang hari ini…', ideas: ['Karyamu bagus', 'Terima kasih sudah membantuku', 'Aku senang berteman denganmu'] }
    },
    teen: {
      learn: [
        { h: 'Berbeda dari konflik biasa', t: 'Terjadi kapan saja tanpa jeda, disaksikan banyak orang, pelakunya bisa anonim, dan jejaknya bertahan lewat screenshot. Karena itu tidak cukup hanya “berbaikan”.' },
        { h: 'Kenali dampaknya', t: 'Psikologis: cemas, sedih berkepanjangan, merasa tidak berharga. Akademik: sulit konsentrasi, enggan ke sekolah. Sosial: menarik diri. Kalau kamu melihat tandanya pada diri atau teman, segera cari dukungan.' },
        { h: 'Peran saksi', t: 'Jangan bereaksi atau menyebarkan. Laporkan kontennya, hubungi korban secara pribadi, dan dorong ia bercerita pada orang dewasa. Menegur pelaku boleh kalau aman, dan tidak harus jadi langkah pertama.' }
      ],
      challenge: { type: 'sort', prompt: 'What would you do? Tindakan saksi ini menolong atau memperburuk?', bins: ['Menolong', 'Memperburuk'], cards: [
        { t: 'Mengirim pesan pribadi: “Aku lihat itu, dan aku di sini kalau kamu butuh cerita.”', bin: 0, fb: 'Korban tahu ia tidak sendirian.' },
        { t: 'Mengirim emoji tertawa di unggahan yang mengejek seseorang.', bin: 1, fb: 'Itu juga bentuk keterlibatan.' },
        { t: 'Melaporkan unggahan lewat fitur platform, walau bukan korbannya.', bin: 0, fb: 'Laporan dari saksi juga membantu.' },
        { t: 'Tetap diam di grup yang dibuat khusus untuk mengolok-olok satu orang.', bin: 1, fb: 'Diam bisa dibaca sebagai setuju. Keluar dan laporkan.' },
        { t: 'Membagikan ulang foto memalukan dengan tulisan “kasihan banget”.', bin: 1, fb: 'Niatnya peduli, tetapi fotonya jadi makin tersebar.' }] },
      quiz: [
        { q: 'Kamu dihina di kolom komentar. Mengapa sebaiknya tidak membalas dengan cara yang sama?', options: [
          { t: 'Karena berarti kamu mengaku salah', fb: 'Tidak membalas bukan mengaku salah.' },
          { t: 'Karena biasanya hanya memperpanjang konflik', ok: true, fb: 'Ya. Energimu lebih berguna untuk menyimpan bukti dan mencari bantuan.' },
          { t: 'Karena korban tidak boleh berbuat apa-apa selain bersabar', fb: 'Korban punya banyak pilihan: bukti, blokir, lapor, dan cerita.' }] },
        { q: 'Sahabatmu menerima pesan mengancam dan memintamu diam. Mana yang paling bertanggung jawab?', options: [
          { t: 'Menghormati permintaannya sepenuhnya', fb: 'Rahasia berhenti berlaku saat keselamatan terancam.' },
          { t: 'Mengumumkan pesan itu di media sosial supaya pelakunya malu dan berhenti', fb: 'Itu bisa menambah tekanan dan memancing pelaku.' },
          { t: 'Menjelaskan bahwa aku khawatir, lalu menemaninya ke orang dewasa tepercaya', ok: true, fb: 'Tepat. Kamu jujur padanya dan menjaga keselamatannya.' }] },
        { q: 'Apa yang perlu ada dalam bukti cyberbullying?', options: [
          { t: 'Isi pesan, tanggal, dan nama akun', ok: true, fb: 'Betul. Simpan di tempat aman sebelum memblokir akunnya.' },
          { t: 'Hanya ingatanmu tentang kejadiannya', fb: 'Ingatan penting, tetapi bukti tertulis lebih kuat.' },
          { t: 'Balasan yang membuat pelaku marah', fb: 'Tidak perlu memancing.' }] }
      ],
      reflect: { q: 'Pernahkah kamu menjadi saksi cyberbullying? Apa yang kamu lakukan, dan apa yang ingin kamu lakukan lain kali?', ideas: ['Dulu aku diam, sekarang aku ingin melapor', 'Aku ingin menghubungi korbannya', 'Aku ingin lebih hati-hati berkomentar'] }
    }
  }
]);
