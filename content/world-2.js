/* WORLD 2 lessons. Sumber: Booklet Series 5–11. Bentuk datanya sama dengan content/world-1.js. */
CIRCLO.registerQuests([
  // ------------------------------------------------------------------ SERIES 5. WHAT IS SELF LOVE
  {
    id: 'w2-selflove', world: 2, title: 'What Is Self Love', source: { booklet: 'Series 5', status: 'verified' },
    npc: { name: 'Melati', role: 'Peri Ceri, penjaga Taman Hati', fairy: 'ceri', color: '#fbe3e6', accent: '#ff9fb4', pos: [11, 25] },
    badge: { name: 'Bunga Hati', icon: 'heart', desc: 'Menghargai diri, meski belum sempurna.' },
    ingat: ['Self love bukan merasa paling hebat. Self love adalah tetap menghargai diri meski belum sempurna.', '“Aku belum sempurna, dan itu tidak apa-apa. Aku akan terus belajar.”', 'Merawat diri dan berusaha berkembang adalah dua bentuk kasih sayang yang sama.'],
    story: [
      'Selamat datang di Taman Hati. Aku Melati. Bunga di sini mekar mengikuti cara kita memperlakukan diri sendiri.',
      'Dulu aku mengira menyayangi diri berarti menuruti semua keinginanku. Aku tidak mau menyiram, tidak mau bangun pagi. Tamanku malah layu.',
      'Dari situ aku belajar: menyayangi diri itu merawat, bukan membiarkan.'
    ],
    ready: ['Kadang yang terasa enak sebentar tidak sama dengan yang benar-benar baik untuk kita.', 'Yuk, bantu aku membedakannya.'],
    outro: 'Lihat, kuncup di dekatmu mulai mekar. Rawat dirimu pelan-pelan, ya.',
    young: {
      learn: [
        { h: 'Apa itu self love?', t: 'Self love adalah mencintai dan menghargai diri sendiri. Kita memperlakukan diri dengan hormat dan lembut, tapi tetap jujur.' },
        { h: 'Bukan egois, bukan paling hebat', t: 'Orang yang menyayangi diri justru lebih mudah peduli pada orang lain. Ia tidak perlu membuktikan bahwa ia paling hebat.' },
        { h: 'Merawat tubuh dan hati', t: 'Makan teratur, cukup bergerak, dan cukup istirahat adalah cara nyata menghargai diri. Mulai dari langkah kecil saja.' }
      ],
      challenge: { type: 'sort', prompt: 'Ini self love, atau hanya enak sebentar?', bins: ['Self love', 'Enak sebentar'], cards: [
        { t: 'Vania belum jago matematika. Ia menerimanya, lalu ikut belajar tambahan.', bin: 0, fb: 'Vania menerima diri sambil tetap berkembang. Itu self love.' },
        { t: 'Tania membeli barang baru setiap kali sedih.', bin: 1, fb: 'Rasanya lega sesaat, tapi sedihnya belum benar-benar diurus.' },
        { t: 'Ari tidur lebih awal karena tubuhnya lelah.', bin: 0, fb: 'Mendengarkan tubuh adalah cara menghargai diri.' },
        { t: 'Doni tidak mengerjakan tugas dan berkata, “Ini self care-ku.”', bin: 1, fb: 'Menghindari tanggung jawab bukan bentuk merawat diri.' }] },
      quiz: [
        { q: 'Apa arti self love yang paling tepat?', options: [
          { t: 'Menghargai diri meski belum sempurna', ok: true, fb: 'Tepat! Kamu tidak perlu sempurna untuk menghargai dirimu.' },
          { t: 'Merasa lebih hebat dari semua orang', fb: 'Merasa paling hebat berbeda dengan menyayangi diri.' },
          { t: 'Selalu mendapat apa yang kuinginkan', fb: 'Self love juga berarti bisa mengatur keinginan supaya tidak berlebihan.' }] },
        { q: 'Kamu salah menjawab di depan kelas. Kalimat mana yang penuh sayang?', options: [
          { t: '“Aku selalu bikin malu.”', fb: 'Kalimat ini menghukum dirimu untuk satu kesalahan kecil.' },
          { t: '“Aku belum sempurna, dan itu tidak apa-apa. Aku akan terus belajar.”', ok: true, fb: 'Bagus! Lembut, jujur, dan tetap mau belajar.' },
          { t: '“Mulai sekarang aku tidak akan menjawab lagi supaya tidak ditertawakan.”', fb: 'Kalau berhenti mencoba, kamu kehilangan kesempatan belajar.' }] },
        { q: 'Menerima diri berarti…', options: [
          { t: 'Berhenti berusaha', fb: 'Menerima diri dan berusaha bisa berjalan bersama.' },
          { t: 'Menyembunyikan semua kekurangan supaya tidak ada orang yang tahu', fb: 'Kekurangan tidak perlu disembunyikan. Semua orang punya.' },
          { t: 'Berhenti menyalahkan diri terus-menerus, sambil tetap berkembang', ok: true, fb: 'Betul! Dua-duanya adalah bentuk kasih sayang.' }] }
      ],
      reflect: { q: 'Satu hal kecil yang kulakukan minggu ini untuk menghargai diriku…', ideas: ['Tidur cukup', 'Minum air lebih banyak', 'Memuji usahaku sendiri'] }
    },
    teen: {
      learn: [
        { h: 'Lebih dari healing dan self reward', t: 'Self love terlihat dari sikap menghargai diri, percaya diri, dan mampu mengendalikan keinginan agar tidak berlebihan. Artinya memilih yang baik untukmu, bukan sekadar yang enak sesaat.' },
        { h: 'Self compassion', t: 'Self compassion adalah berbelas kasih pada diri sendiri. Penelitian pada remaja menemukan, makin mampu seseorang bersikap baik pada dirinya saat sulit, makin baik ia mengatur emosi.' },
        { h: 'Menerima sambil berkembang', t: 'Menerima diri bukan berarti berhenti berusaha. Berusaha berkembang juga bukan tanda kamu belum cukup baik. Saat gagal, tanyakan “apa yang bisa kupelajari?”, bukan “kenapa aku selalu gagal?”' }
      ],
      challenge: { type: 'sort', prompt: 'Self love yang sehat, atau hanya memakai namanya?', bins: ['Self love sehat', 'Hanya memakai namanya'], cards: [
        { t: '“Aku terima diriku apa adanya, jadi tidak perlu menjaga kesehatan,” padahal sebenarnya ia khawatir.', bin: 1, fb: 'Ini menghindari rasa khawatir. Menghargai diri mendorong kita merawatnya.' },
        { t: 'Beristirahat tanpa merasa bersalah, lalu kembali ke tujuannya.', bin: 0, fb: 'Istirahat dan tujuan bisa berjalan bersama.' },
        { t: 'Belanja setiap kali sedih supaya cepat lega.', bin: 1, fb: 'Lega sesaat belum tentu membantu menerima diri.' },
        { t: 'Mengakui belum jago di satu pelajaran, lalu mencari bantuan belajar.', bin: 0, fb: 'Ia menerima keadaan sekarang dan percaya dirinya layak berkembang.' }] },
      quiz: [
        { q: 'Mengapa “mampu mengendalikan keinginan” termasuk self love?', options: [
          { t: 'Karena keinginan itu buruk', fb: 'Punya keinginan itu wajar. Yang dilihat adalah dampaknya bagimu.' },
          { t: 'Karena self love memilih yang benar-benar baik, bukan hanya yang enak sesaat', ok: true, fb: 'Tepat. Ada kesadaran dalam memilih.' },
          { t: 'Karena kita harus keras pada diri sendiri, dan semua keinginan itu tanda lemah', fb: 'Mengendalikan diri tidak sama dengan menghukum diri.' }] },
        { q: 'Seseorang terus berusaha terlihat lebih hebat dari temannya. Dari mana sikap itu biasanya berasal?', options: [
          { t: 'Dari rasa tidak aman', ok: true, fb: 'Ya. Orang yang merasa cukup tidak perlu terus membuktikan diri.' },
          { t: 'Dari self love yang kuat', fb: 'Self love yang sehat justru membuat orang tenang dan mudah berempati.' },
          { t: 'Dari terlalu peduli pada orang lain', fb: 'Fokusnya justru pada membuktikan diri sendiri.' }] },
        { q: 'Usahamu belum berhasil. Respons mana yang menyeimbangkan menerima dan berkembang?', options: [
          { t: '“Ya sudah, aku memang begini.”', fb: 'Ada penerimaan, tapi pintu untuk berkembang tertutup.' },
          { t: '“Aku harus menghukum diriku supaya kapok dan tidak gagal lagi.”', fb: 'Menghukum diri membuat kita sibuk merasa bersalah, bukan belajar.' },
          { t: '“Aku kecewa. Apa yang bisa kupelajari dari ini?”', ok: true, fb: 'Tepat. Perasaanmu diakui, dan langkahmu tetap jalan.' }] }
      ],
      reflect: { q: 'Kalau temanmu memperlakukan dirinya seperti kamu memperlakukan dirimu, apakah kamu akan merasa itu wajar, atau kasihan padanya?', ideas: ['Aku terlalu keras saat salah', 'Aku sering lupa istirahat', 'Aku sudah mulai lebih lembut'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 6. ACCEPT YOUR IMPERFECTIONS
  {
    id: 'w2-accept', world: 2, title: 'Accept Your Imperfections', source: { booklet: 'Series 6', status: 'verified' },
    npc: { name: 'Rona', role: 'Peri Persik yang berbulu halus', fairy: 'persik', color: '#ffd9c4', accent: '#ffb3a6', pos: [33, 22] },
    badge: { name: 'Persik Apa Adanya', icon: 'mirror', desc: 'Berdamai dengan kekurangan dan terus mencoba.' },
    ingat: ['Tidak ada manusia yang sempurna.', '“Aku membuat kesalahan” berbeda dengan “aku adalah kegagalan”.', 'Ganti “aku tidak bisa” menjadi “aku sedang belajar”.'],
    story: [
      'Eh, jangan lihat dekat-dekat dulu! Kulitku berbulu… Eh, sudahlah. Aku Rona.',
      'Dulu aku menutupinya setiap hari. Aku ingin mulus seperti ceri. Aku bahkan tidak jadi ikut pesta taman, karena takut ada yang melihat.',
      'Ternyata yang paling banyak kehilangan pesta itu aku sendiri. Sekarang aku datang, dengan bulu halusku.'
    ],
    ready: ['Kalimat di kepala kita kadang terdengar seperti keputusan akhir. Padahal bisa diganti, lho.', 'Bantu aku menemukan kalimat yang membuka jalan, ya.'],
    outro: 'Kalau besok kamu salah lagi, ingat aku. Kita sama-sama masih belajar.',
    young: {
      learn: [
        { h: 'Tidak ada yang sempurna', t: 'Semua orang punya kekurangan dan pernah salah. Itu bukan tanda kamu gagal. Itu tanda kamu manusia.' },
        { h: 'Takut salah bisa membuat kita berhenti', t: 'Kadang kita menunda karena takut hasilnya jelek. Padahal cara berkembang adalah mencoba, dan mencoba berarti bisa salah.' },
        { h: 'Kalimat “sedang belajar”', t: '“Aku tidak bisa matematika” terdengar seperti akhir cerita. “Aku masih belajar matematika” membuka jalan baru.' }
      ],
      challenge: { type: 'sort', prompt: 'Kalimat ini menutup jalan atau membuka jalan?', bins: ['Menutup jalan', 'Membuka jalan'], cards: [
        { t: '“Aku tidak bisa bicara di depan orang.”', bin: 0, fb: 'Coba ganti: “Aku masih belajar bicara di depan orang.”' },
        { t: '“Aku masih belajar mengatur waktu.”', bin: 1, fb: 'Kalimat ini memberi ruang untuk berubah.' },
        { t: '“Gambarku jelek, aku berhenti saja.”', bin: 0, fb: 'Coba ganti: “Gambarku sedang berkembang.”' },
        { t: '“Aku salah satu soal. Aku coba lagi pelan-pelan.”', bin: 1, fb: 'Satu kesalahan, satu langkah kecil. Bagus!' }] },
      quiz: [
        { q: 'Bimo belum memulai tugasnya karena takut hasilnya tidak bagus. Apa saran yang baik?', options: [
          { t: 'Tunggu sampai ia yakin hasilnya sempurna', fb: 'Kalau menunggu sempurna, tugasnya bisa tidak pernah dimulai.' },
          { t: 'Mulai dari satu bagian kecil dulu', ok: true, fb: 'Betul! Langkah kecil lebih mudah dimulai.' },
          { t: 'Tidak usah dikerjakan', fb: 'Sayang sekali. Bimo jadi tidak sempat belajar.' }] },
        { q: 'Kamu menumpahkan air di meja teman. Apa pikiran yang paling tepat?', options: [
          { t: '“Aku membuat kesalahan. Aku minta maaf dan membersihkannya.”', ok: true, fb: 'Tepat! Yang salah adalah kejadiannya, dan bisa diperbaiki.' },
          { t: '“Aku memang orang yang payah.”', fb: 'Satu kejadian tidak menentukan siapa dirimu.' },
          { t: '“Aku pura-pura tidak tahu saja, mungkin ia tidak akan sadar.”', fb: 'Mengakui kesalahan memang tidak nyaman, tapi membuat masalah selesai.' }] },
        { q: 'Menerima kekurangan artinya…', options: [
          { t: 'Jadi malas', fb: 'Tidak. Kita tetap boleh dan bisa berkembang.' },
          { t: 'Berkembang dengan cara yang ramah pada diri sendiri', ok: true, fb: 'Yes! Tetap maju, tanpa menyiksa diri.' },
          { t: 'Mengejek diri sendiri supaya lucu', fb: 'Kalau terlalu sering, ejekan itu bisa kita percaya.' }] }
      ],
      reflect: { q: 'Aku tidak bisa … Aku ganti menjadi: aku sedang belajar …', ideas: ['Aku sedang belajar berhitung', 'Aku sedang belajar bicara di depan kelas', 'Aku sedang belajar rapi'] }
    },
    teen: {
      learn: [
        { h: 'Perfeksionisme punya harga', t: 'Ingin hasil bagus itu baik. Tapi kalau berlebihan, perfeksionisme berkaitan dengan harga diri yang rendah, tekanan psikologis, dan kebiasaan menunda karena takut hasilnya tidak sempurna.' },
        { h: 'Tanda-tandanya', t: 'Cemas berlebihan menjelang penilaian, sulit menikmati proses, sering menyalahkan diri, dan merasa tidak pernah cukup meski sudah berprestasi. Kamu tidak harus membuang standarmu. Buatlah lebih realistis.' },
        { h: 'Growth mindset', t: 'Kemampuan bisa dikembangkan lewat usaha dan strategi. Dengan cara pandang ini, kegagalan menunjukkan strategi yang perlu disesuaikan, bukan batas dirimu.' }
      ],
      challenge: { type: 'sort', prompt: 'Standar yang sehat, atau perfeksionisme berlebihan?', bins: ['Standar sehat', 'Berlebihan'], cards: [
        { t: 'Menghapus seluruh esai karena satu kalimat terasa kurang bagus.', bin: 1, fb: 'Satu kekurangan membuat seluruh usahanya terasa gagal.' },
        { t: 'Menargetkan nilai naik sedikit, lalu mengevaluasi cara belajar.', bin: 0, fb: 'Jelas, realistis, dan memberi ruang belajar.' },
        { t: 'Nilainya 95, tapi ia hanya memikirkan 5 poin yang hilang selama berhari-hari.', bin: 1, fb: 'Merasa tidak pernah cukup adalah salah satu tandanya.' },
        { t: 'Mengumpulkan karya tepat waktu dan mencatat satu hal untuk diperbaiki.', bin: 0, fb: 'Selesai, lalu berkembang. Itu standar yang ramah.' }] },
      quiz: [
        { q: 'Mengapa orang yang perfeksionis bisa sering menunda tugas?', options: [
          { t: 'Karena mereka malas', fb: 'Sering kali justru karena terlalu peduli pada hasilnya.' },
          { t: 'Karena takut hasilnya tidak sempurna', ok: true, fb: 'Ya. Rasa takut salah membuat memulai terasa berat.' },
          { t: 'Karena tugasnya terlalu mudah', fb: 'Bukan itu. Beratnya datang dari standar yang terlalu kaku.' }] },
        { q: '“Aku gagal seleksi. Berarti aku memang tidak berbakat.” Mana yang memisahkan kesalahan dari diri?', options: [
          { t: '“Aku gagal di seleksi ini. Persiapanku perlu diubah.”', ok: true, fb: 'Tepat. Kejadiannya spesifik, dan strateginya bisa disesuaikan.' },
          { t: '“Seleksinya pasti curang.”', fb: 'Menyalahkan hal lain juga menutup kesempatan belajar.' },
          { t: '“Aku tidak akan ikut seleksi apa pun lagi mulai sekarang.”', fb: 'Rasa takut gagal jadi mengambil keputusan untukmu.' }] },
        { q: 'Apa langkah berdamai dengan kekurangan yang paling membantu?', options: [
          { t: 'Hanya melihat jarak ke target akhir', fb: 'Itu membuat progresmu tidak terlihat.' },
          { t: 'Menetapkan target yang sempurna sejak awal supaya semangatnya tidak turun', fb: 'Target yang tidak realistis lebih sering membuat lelah.' },
          { t: 'Fokus pada satu perbaikan kecil dan mengingat progres yang sudah ada', ok: true, fb: 'Betul. Kecil, jelas, dan menghargai perjalananmu.' }] }
      ],
      reflect: { q: 'Tulis satu kalimat “aku tidak bisa” yang sering muncul di kepalamu, lalu ubah menjadi “aku sedang belajar”.', ideas: ['Aku sedang belajar public speaking', 'Aku sedang belajar mengatur waktu', 'Aku sedang belajar menerima hasil'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 7. BUILD YOUR CONFIDENCE
  {
    id: 'w2-confidence', world: 2, title: 'Build Your Confidence', source: { booklet: 'Series 7', status: 'verified' },
    npc: { name: 'Merona', role: 'Peri Tomat yang dulu hijau', fairy: 'tomat', color: '#ffd2c6', accent: '#ff9c86', pos: [36, -6] },
    badge: { name: 'Bendera Berani', icon: 'flag', desc: 'Tetap melangkah meski masih ragu.' },
    ingat: ['Percaya diri bukan bakat bawaan. Ia keterampilan yang bisa dilatih.', 'Rasa percaya diri sering muncul setelah kita bertindak.', 'Takut mencoba itu wajar. Jangan berhenti di situ.'],
    story: [
      'Hai! Aku Merona. Merah sekali, ya? Percaya atau tidak, dulu aku hijau dan suka bersembunyi di balik daun.',
      'Setiap diajak bernyanyi di taman, aku bilang, “Nanti saja kalau sudah berani.” Musim berganti, beraninya tidak datang-datang.',
      'Suatu hari aku bernyanyi satu baris saja. Suaraku gemetar. Tapi besoknya, dua baris terasa lebih mudah.'
    ],
    ready: ['Beraniku ternyata datang belakangan, setelah mencoba.', 'Sekarang bantu aku mengenali percaya diri yang sehat.'],
    outro: 'Tidak perlu langsung merah menyala. Sedikit demi sedikit juga matang.',
    young: {
      learn: [
        { h: 'Bisa dilatih', t: 'Percaya diri bukan bawaan lahir. Ia tumbuh lewat pengalaman dan latihan, seperti belajar naik sepeda.' },
        { h: 'Beda dengan sombong', t: 'Orang percaya diri tetap mau belajar dan menghargai orang lain. Orang sombong ingin selalu terlihat paling unggul.' },
        { h: 'Mulai dari yang kecil', t: 'Coba menyapa duluan atau bertanya satu kali di kelas. Lalu rayakan keberhasilan kecilmu.' }
      ],
      challenge: { type: 'sort', prompt: 'Ini percaya diri atau sombong?', bins: ['Percaya diri', 'Sombong'], cards: [
        { t: '“Aku yakin bisa mencoba. Kalau salah, tolong beri tahu, ya.”', bin: 0, fb: 'Yakin, dan tetap terbuka pada masukan.' },
        { t: '“Gambarmu jelek. Punyaku paling bagus!”', bin: 1, fb: 'Meremehkan orang lain adalah tanda sombong.' },
        { t: '“Latihanku berhasil. Kamu juga hebat tadi!”', bin: 0, fb: 'Ia bangga pada diri dan menghargai temannya.' },
        { t: '“Aku tidak perlu diajari siapa pun.”', bin: 1, fb: 'Sulit menerima masukan adalah tanda sombong.' }] },
      quiz: [
        { q: 'Lani ingin angkat tangan, tapi jantungnya berdebar. Apa yang bisa ia lakukan?', options: [
          { t: 'Menunggu sampai tidak takut sama sekali', fb: 'Rasa takutnya mungkin tidak hilang kalau hanya ditunggu.' },
          { t: 'Mencoba bertanya satu hal kecil', ok: true, fb: 'Bagus! Berani itu tetap mencoba meski berdebar.' },
          { t: 'Berpikir bahwa ia tidak mampu', fb: 'Berdebar bukan tanda tidak mampu. Ia hanya belum terbiasa.' }] },
        { q: 'Setelah kamu berhasil melakukan hal kecil, sebaiknya…', options: [
          { t: 'Merayakannya dan mencoba lagi', ok: true, fb: 'Yes! Keberhasilan kecil menumbuhkan rasa yakin.' },
          { t: 'Menganggapnya tidak penting', fb: 'Hal kecil yang berhasil adalah bahan utama percaya diri.' },
          { t: 'Langsung memilih target terbesar', fb: 'Pelan-pelan saja. Naik satu anak tangga dulu.' }] },
        { q: 'Kamu salah saat tampil. Apa pertanyaan yang membantu?', options: [
          { t: '“Kenapa aku selalu gagal?”', fb: 'Kata “selalu” membuatmu merasa buntu.' },
          { t: '“Siapa saja yang tadi menertawakanku?”', fb: 'Itu membuatmu sibuk memikirkan orang lain.' },
          { t: '“Apa yang bisa aku pelajari dari ini?”', ok: true, fb: 'Tepat! Kesalahan jadi petunjuk untuk percobaan berikutnya.' }] }
      ],
      reflect: { q: 'Hal kecil yang agak menantang dan ingin kucoba minggu ini…', ideas: ['Menyapa teman baru', 'Bertanya di kelas', 'Tampil di depan keluarga'] }
    },
    teen: {
      learn: [
        { h: 'Confidence yang sebenarnya', t: 'Confidence bukan yakin hasilnya pasti sempurna. Ia adalah percaya bahwa kamu bisa menghadapi hasilnya, berhasil atau belum. Naik turun di masa remaja itu wajar.' },
        { h: 'Fixed dan growth mindset', t: 'Fixed mindset menganggap kemampuan sudah tetap, jadi tantangan terasa mengancam. Growth mindset melihat kegagalan sebagai bagian dari proses yang strateginya bisa disesuaikan.' },
        { h: 'Tiga sumber keyakinan', t: 'Pengalaman berhasil menyelesaikan sesuatu (mastery experience), melihat orang lain berhasil (vicarious learning), dan dukungan orang sekitar. Mulailah dari tantangan yang risikonya kecil.' }
      ],
      challenge: { type: 'order', prompt: 'Susun tangga percaya diri. Ketuk sesuai urutan.', steps: ['Pilih tantangan yang risikonya kecil', 'Lakukan, meski masih ragu', 'Rayakan bagian yang berhasil', 'Catat satu hal untuk dibuat berbeda', 'Coba tantangan yang sedikit lebih besar'], hint: 'Pikirkan apa yang harus terjadi sebelum langkah ini.', done: 'Rasa yakin tumbuh setelah bertindak. Setiap putaran membuat tangga berikutnya terasa lebih dekat.' },
      quiz: [
        { q: 'Apa perbedaan confidence dan sombong?', options: [
          { t: 'Confidence berakar dari rasa cukup, sombong sering menutupi rasa tidak aman', ok: true, fb: 'Tepat. Karena itu orang yang percaya diri tetap bisa menerima kritik.' },
          { t: 'Confidence selalu terlihat dari suara yang keras, sedangkan sombong biasanya diam', fb: 'Orang yang tenang pun bisa sangat percaya diri.' },
          { t: 'Tidak ada bedanya', fb: 'Lihat cara mereka menerima masukan dan memperlakukan orang lain.' }] },
        { q: 'Bagaimana memilih role model yang membantu?', options: [
          { t: 'Pilih yang hasilnya paling mewah', fb: 'Hasil akhir saja tidak menunjukkan cara mencapainya.' },
          { t: 'Pilih yang prosesnya bisa kamu amati', ok: true, fb: 'Ya. Dari proses, kamu tahu langkah apa yang bisa ditiru.' },
          { t: 'Pilih yang tidak pernah gagal', fb: 'Orang yang terlihat tidak pernah gagal mungkin hanya tidak menceritakannya.' }] },
        { q: '“Kalau aku ikut debat lalu kalah, semua tahu aku tidak mampu.” Pola pikir apa ini?', options: [
          { t: 'Growth mindset', fb: 'Growth mindset melihat kekalahan sebagai informasi, bukan bukti ketidakmampuan.' },
          { t: 'Rasa percaya diri', fb: 'Kalimat ini justru menghindari tantangan.' },
          { t: 'Fixed mindset', ok: true, fb: 'Betul. Kegagalan dianggap penilaian akhir atas dirinya.' }] }
      ],
      reflect: { q: 'Kesempatan apa yang pernah kamu lewatkan karena ragu? Kalau datang lagi, apa langkah kecil pertamamu?', ideas: ['Mendaftar dulu', 'Berlatih dengan satu teman', 'Mengirim satu pesan'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 8. STOP COMPARING
  {
    id: 'w2-comparing', world: 2, title: 'Stop Comparing', source: { booklet: 'Series 8', status: 'verified' },
    npc: { name: 'Oyen', role: 'Peri Wortel yang tumbuh di bawah tanah', fairy: 'wortel', color: '#ffe0bd', accent: '#ffb36a', pos: [18, -18] },
    badge: { name: 'Langkahku Sendiri', icon: 'steps', desc: 'Membandingkan diri dengan dirimu yang kemarin.' },
    ingat: ['Yang kita lihat dari orang lain sering hanya potongan hasil akhirnya.', 'Bandingkan dirimu hari ini dengan dirimu kemarin.', 'Jumlah like bukan ukuran nilai dirimu.'],
    story: [
      'Ssst, lihat bunga-bunga di atas itu. Tinggi, ya? Aku Oyen. Dulu aku iri sekali pada mereka.',
      'Setiap hari aku mengintip dari dalam tanah. “Mereka sudah mekar, aku belum kelihatan.” Aku sampai lupa makan dan minum.',
      'Lalu ada yang menggali sedikit dan berkata, “Wah, akarmu sudah panjang!” Aku bertumbuh selama ini. Hanya tidak kelihatan dari atas.'
    ],
    ready: ['Kalau kamu membandingkan bab pertamamu dengan bab keseratus orang lain, itu tidak adil.', 'Coba periksa cerita-cerita ini bersamaku.'],
    outro: 'Akarmu sudah sampai mana hari ini? Hanya kamu yang bisa melihatnya. Hargai, ya.',
    young: {
      learn: [
        { h: 'Membandingkan diri', t: 'Kita kadang menilai diri dengan melihat orang lain: “Dia lebih pintar,” “Dia punya lebih banyak teman.” Semua orang pernah begitu.' },
        { h: 'Kita hanya melihat potongannya', t: 'Orang biasanya menunjukkan momen terbaiknya. Kita tidak melihat latihan, kegagalan, atau bantuan yang mereka dapat.' },
        { h: 'Lihat dirimu yang kemarin', t: 'Setiap orang mulai dari tempat berbeda. Lebih adil kalau kamu membandingkan dirimu hari ini dengan dirimu kemarin.' }
      ],
      challenge: { type: 'sort', prompt: 'Ini membandingkan dengan siapa?', bins: ['Dengan orang lain', 'Dengan diriku kemarin'], cards: [
        { t: '“Kenapa temanku sudah lancar berenang, aku belum?”', bin: 0, fb: 'Kita belum tahu kapan ia mulai berlatih.' },
        { t: '“Bulan lalu aku bisa membaca 5 halaman. Sekarang 10.”', bin: 1, fb: 'Kemajuanmu jadi terlihat jelas.' },
        { t: '“Fotonya dapat banyak like. Fotoku sedikit.”', bin: 0, fb: 'Jumlah like tidak mengukur nilai dirimu.' },
        { t: '“Dulu aku takut bertanya. Tadi aku berani.”', bin: 1, fb: 'Itu pertumbuhan yang pantas dirayakan.' }] },
      quiz: [
        { q: 'Kamu melihat teman memenangkan lomba gambar. Apa yang belum tentu terlihat?', options: [
          { t: 'Latihan dan kegagalannya sebelum menang', ok: true, fb: 'Benar! Kita hanya melihat hasil akhirnya.' },
          { t: 'Pialanya', fb: 'Pialanya justru yang paling mudah terlihat.' },
          { t: 'Gambarnya', fb: 'Gambarnya bisa kita lihat. Yang tersembunyi adalah prosesnya.' }] },
        { q: 'Kamu membuang sampah pada tempatnya, dan tidak ada yang melihat. Apakah tetap baik?', options: [
          { t: 'Tidak, karena tidak dipuji', fb: 'Hal baik tetap baik walau tanpa pujian.' },
          { t: 'Ya, karena itu nilai yang kupegang', ok: true, fb: 'Tepat! Kebaikan yang bertahan datang dari dalam dirimu.' },
          { t: 'Hanya kalau difoto dan diunggah', fb: 'Tidak perlu foto. Kamu sendiri tahu kamu melakukannya.' }] },
        { q: 'Ada orang yang membuatmu merasa cukup apa adanya. Pendapat siapa yang lebih layak kamu dengar?', options: [
          { t: 'Akun terkenal yang tidak mengenalku', fb: 'Mereka tidak tahu perjalananmu.' },
          { t: 'Siapa pun yang paling sering berkomentar', fb: 'Sering berkomentar belum tentu peduli.' },
          { t: 'Orang yang mengenal dan peduli padaku', ok: true, fb: 'Betul. Mereka melihat kebaikanmu, bukan hanya hasilmu.' }] }
      ],
      reflect: { q: 'Satu hal yang sekarang lebih baik dari diriku yang dulu…', ideas: ['Lebih berani bertanya', 'Lebih rapi', 'Lebih sabar pada adik'] }
    },
    teen: {
      learn: [
        { h: 'Social comparison', t: 'Kita bisa membandingkan ke atas (upward), yaitu dengan yang dianggap lebih unggul, atau ke bawah (downward), dengan yang dianggap kurang beruntung. Media sosial membuat keduanya jauh lebih sering.' },
        { h: 'Dari membandingkan ke butuh diakui', t: 'Ingin disukai itu wajar. Masalah muncul saat like atau pujian menjadi satu-satunya sumber rasa berharga. Penelitian menemukan kebiasaan membandingkan diri berkaitan dengan harga diri dan kebahagiaan yang lebih rendah.' },
        { h: 'Self worth dari dalam', t: 'Catat usahamu, ada yang memuji atau tidak. Kenali pendapatmu sendiri sebelum bertanya “orang lain bakal mikir apa?”. Orang yang peduli tetap menerimamu saat kalian berbeda pendapat.' }
      ],
      challenge: { type: 'sort', prompt: 'Rasa berharga ini datang dari luar atau dari dalam?', bins: ['Dari luar', 'Dari dalam'], cards: [
        { t: 'Menghapus unggahan karena like-nya sedikit.', bin: 0, fb: 'Nilainya ditentukan oleh respons orang lain.' },
        { t: 'Menulis usaha yang sudah dilakukan hari ini, walau tidak ada yang tahu.', bin: 1, fb: 'Kamu mengakui usahamu sendiri.' },
        { t: 'Mengubah gaya bicara dan selera supaya diterima satu grup.', bin: 0, fb: 'Pengakuan itu dibayar dengan menjauh dari diri sendiri.' },
        { t: 'Tetap menjadi relawan meski tidak pernah diunggah.', bin: 1, fb: 'Kebaikannya datang dari nilai yang dipegang.' }] },
      quiz: [
        { q: 'Setelah scrolling satu jam, mood-mu turun karena pencapaian teman-teman. Langkah mana yang paling membantu?', options: [
          { t: 'Mengingat bahwa itu potongan hasil, lalu kembali ke progresku', ok: true, fb: 'Tepat. Kamu menyadari polanya dan mengalihkan fokus.' },
          { t: 'Mengunggah sesuatu yang lebih hebat', fb: 'Siklus membandingkan dan mencari pengakuan jadi berputar lagi.' },
          { t: 'Mencari orang yang keadaannya lebih buruk supaya aku merasa lebih baik', fb: 'Itu downward comparison. Lega sesaat, tapi tetap membandingkan.' }] },
        { q: 'Kapan validasi dari orang lain mulai menjadi masalah?', options: [
          { t: 'Saat kita senang dipuji', fb: 'Senang dipuji itu wajar.' },
          { t: 'Saat kita bergantung penuh padanya untuk merasa berharga', ok: true, fb: 'Ya. Apalagi kalau sampai mengubah siapa dirimu.' },
          { t: 'Saat teman memberi masukan yang tidak sesuai dengan harapanku', fb: 'Masukan dari orang yang peduli bisa membantu.' }] },
        { q: '“Dia seumuranku dan sudah punya usaha.” Apa yang terlewat dari perbandingan ini?', options: [
          { t: 'Bahwa aku memang tertinggal', fb: 'Kesimpulan ini belum adil, karena prosesnya tidak terlihat.' },
          { t: 'Bahwa usahanya pasti bohong, karena seumuranku tidak mungkin bisa', fb: 'Tidak perlu merendahkan pencapaiannya.' },
          { t: 'Titik awal, dukungan, dan kegagalan yang tidak kulihat', ok: true, fb: 'Betul. Dua perjalanan yang berbeda sulit diukur dengan satu hasil.' }] }
      ],
      reflect: { q: 'Siapa atau akun mana yang paling sering kamu jadikan pembanding? Seberapa banyak kamu tahu tentang prosesnya?', ideas: ['Aku hanya tahu hasilnya', 'Aku akan mengurangi melihatnya', 'Aku mau fokus ke progresku'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 9. BE KIND TO YOURSELF
  {
    id: 'w2-kind', world: 2, title: 'Be Kind to Yourself', source: { booklet: 'Series 9', status: 'verified' },
    npc: { name: 'Labu', role: 'Peri Labu dengan pelukan hangat', fairy: 'labu', color: '#ffe0b8', accent: '#ffc27a', pos: [8, -40] },
    badge: { name: 'Suara Sahabat', icon: 'chat', desc: 'Berbicara baik kepada diri sendiri.' },
    ingat: ['Talk to yourself like someone you love.', '“Aku membuat kesalahan” berbeda dengan “aku adalah kesalahan”.', 'Bayangkan sahabatmu yang mengalaminya. Apa yang akan kamu katakan?'],
    story: [
      'Sini, sini, duduk dulu. Aku Labu. Aku besar dan bulat, jadi pelukanku muat untuk siapa saja.',
      'Tapi dulu ada satu orang yang tidak pernah kupeluk: diriku sendiri. Kalau menjatuhkan sesuatu, aku langsung bilang, “Dasar ceroboh!”',
      'Suatu hari temanku menjatuhkan hal yang sama. Aku bilang padanya, “Tidak apa-apa, semua orang pernah salah.” Aku jadi berpikir… kenapa pada diriku tidak begitu?'
    ],
    ready: ['Suara di kepala kita bisa jadi teman, bisa juga jadi pengejek.', 'Ayo kita ubah kalimat yang keras jadi kalimat sahabat.'],
    outro: 'Nah, sekarang peluk dirimu sebentar. Iya, sekarang. Aku tunggu.',
    young: {
      learn: [
        { h: 'Self talk', t: 'Self talk adalah cara kita bicara kepada diri sendiri. Kalimat di kepala bisa membuat hati lebih ringan atau lebih berat.' },
        { h: 'Seperti kepada sahabat', t: 'Kalau sahabatmu salah, kamu mungkin berkata, “Tidak apa-apa, coba lagi.” Kamu juga pantas mendengar kalimat itu.' },
        { h: 'Baik bukan berarti pura-pura', t: 'Kita tetap mengakui masalahnya. Bedanya, kita memakai kata yang membantu, bukan yang merendahkan.' }
      ],
      challenge: { type: 'sort', prompt: 'Ini suara sahabat atau suara pengejek?', bins: ['Suara sahabat', 'Suara pengejek'], cards: [
        { t: '“Aku bodoh banget, kok bisa salah.”', bin: 1, fb: 'Coba ganti: “Aku manusia, wajar kalau kadang salah.”' },
        { t: '“Kali ini belum berhasil. Aku bisa coba lagi.”', bin: 0, fb: 'Jujur dan menyemangati.' },
        { t: '“Tidak ada yang bisa aku lakukan dengan benar.”', bin: 1, fb: 'Coba ganti: “Aku sedang belajar. Satu kesalahan bukan segalanya.”' },
        { t: '“Aku lupa membawa buku. Besok kusiapkan dari malam.”', bin: 0, fb: 'Ada langkah ke depan, tanpa menghina diri.' }] },
      quiz: [
        { q: 'Nilai ulanganmu turun. Apa yang sebaiknya kamu katakan pada diri sendiri?', options: [
          { t: '“Aku memang tidak pintar.”', fb: 'Satu nilai tidak bisa menjelaskan seluruh dirimu.' },
          { t: '“Aku sedih. Nanti aku cari bagian yang belum kupahami.”', ok: true, fb: 'Bagus! Kamu mengakui perasaan dan memilih langkah.' },
          { t: '“Ah, tidak apa-apa. Nilai itu tidak penting sama sekali.”', fb: 'Berpura-pura tidak peduli membuat kita tidak sempat belajar.' }] },
        { q: 'Cara mudah untuk lebih baik pada diri sendiri adalah…', options: [
          { t: 'Membayangkan apa yang akan kukatakan pada sahabat', ok: true, fb: 'Tepat! Lalu katakan itu pada dirimu.' },
          { t: 'Tidak pernah mengakui salah', fb: 'Mengakui salah tetap penting supaya bisa belajar.' },
          { t: 'Mencari kesalahan orang lain supaya aku tidak terlalu sedih', fb: 'Itu tidak membuat hatimu lebih ringan.' }] },
        { q: 'Mana yang paling membantu setelah berbuat salah?', options: [
          { t: 'Mengingat-ingat terus kesalahannya', fb: 'Kalau diputar terus, kamu lelah tapi tidak berubah.' },
          { t: 'Marah pada semua hal tentang diriku', fb: 'Yang perlu diperbaiki satu hal saja, bukan seluruh dirimu.' },
          { t: 'Memilih satu hal untuk diperbaiki', ok: true, fb: 'Betul! Satu hal kecil lebih mudah dilakukan.' }] }
      ],
      reflect: { q: 'Satu kalimat baik yang ingin kukatakan pada diriku…', ideas: ['Kamu sudah berusaha', 'Tidak apa-apa, coba lagi', 'Aku bangga padamu'] }
    },
    teen: {
      learn: [
        { h: 'Evaluasi atau self criticism?', t: 'Evaluasi membantumu berkembang. Self criticism adalah menilai diri terlalu keras setelah salah. Penelitian menemukan kritik diri yang berlebihan berkaitan dengan sulitnya beradaptasi saat menghadapi situasi berat.' },
        { h: 'Self compassion bukan memanjakan diri', t: 'Kamu tidak memaklumi semua kesalahan. Kamu tetap mengevaluasi, hanya nadanya membangun, bukan menghakimi.' },
        { h: 'Belajar tanpa merendahkan diri', t: 'Pisahkan tindakan dari nilai dirimu. Fokus pada satu hal spesifik. Beri waktu untuk kecewa. Tutup dengan langkah ke depan.' }
      ],
      challenge: { type: 'order', prompt: 'Susun cara belajar dari kesalahan tanpa merendahkan diri.', steps: ['Beri waktu untuk merasa kecewa', 'Sebut kejadiannya: “Aku membuat kesalahan”', 'Pilih satu hal spesifik yang bisa diperbaiki', 'Tentukan langkah ke depan'], hint: 'Mulai dari perasaan, lalu kejadian, baru solusi.', done: 'Perasaanmu diakui, masalahnya jelas, dan evaluasinya ditutup dengan langkah, bukan penghakiman.' },
      quiz: [
        { q: 'Mana yang termasuk evaluasi membangun?', options: [
          { t: '“Presentasiku berantakan karena aku memang payah.”', fb: 'Ini menyerang seluruh diri, bukan tindakannya.' },
          { t: '“Bagian pembuka terlalu cepat. Lain kali aku latihan dengan timer.”', ok: true, fb: 'Tepat. Spesifik dan punya langkah.' },
          { t: '“Presentasiku sempurna, yang lain saja tidak paham.”', fb: 'Menolak evaluasi juga menutup kesempatan belajar.' }] },
        { q: 'Temanmu berkata, “Kalau aku lembut pada diri sendiri, nanti aku jadi malas.” Tanggapanmu?', options: [
          { t: '“Benar, kita harus keras pada diri sendiri supaya maju.”', fb: 'Kritik yang berlebihan justru membuat lebih sulit bangkit.' },
          { t: '“Lembut itu soal nadanya. Evaluasinya tetap ada.”', ok: true, fb: 'Ya. Sikap baik pada diri membantu bangkit lebih cepat.' },
          { t: '“Berarti tidak usah evaluasi.”', fb: 'Evaluasi tetap perlu supaya kita berkembang.' }] },
        { q: 'Apa arti self talk positif yang sebenarnya?', options: [
          { t: 'Meyakinkan diri bahwa semuanya baik-baik saja', fb: 'Self talk positif tidak menyangkal masalah.' },
          { t: 'Memuji diri setiap saat, walau sedang berbuat salah', fb: 'Pujian boleh, tapi intinya bukan itu.' },
          { t: 'Menyikapi masalah dengan bahasa yang membangun', ok: true, fb: 'Betul. Masalahnya diakui, bebannya tidak ditambah.' }] }
      ],
      reflect: { q: 'Tulis satu kalimat kritik yang sering muncul di kepalamu. Bagaimana kamu akan mengatakannya kepada sahabat?', ideas: ['Kamu manusia, wajar salah', 'Kali ini belum berhasil, coba lagi', 'Satu kesalahan bukan segalanya'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 10. EMOTIONS AND ANGER
  {
    id: 'w2-emotions', world: 2, title: 'Understanding My Emotions and My Anger', source: { booklet: 'Series 10', status: 'verified' },
    npc: { name: 'Ungu', role: 'Peri Terong yang tenang', fairy: 'terong', color: '#ead4f5', accent: '#cfa6f2', pos: [-36, -20] },
    badge: { name: 'Api yang Tenang', icon: 'flame', desc: 'Memberi jeda antara marah dan tindakan.' },
    ingat: ['Semua emosi boleh dirasakan. Yang kita pilih adalah responsnya.', 'Pause, think, choose.', '“Aku boleh marah, tapi aku yang memilih bagaimana meresponsnya.”'],
    story: [
      'Hari ini hatiku ungu tua. Tidak apa-apa. Aku Ungu, dan aku sudah berteman dengan semua warnaku.',
      'Dulu aku menyimpan marah di dalam kulitku yang tebal. Kupikir itu artinya kuat. Lalu suatu sore aku meledak, dan kata-kataku melukai teman.',
      'Marahku tidak salah. Caraku menyimpannya yang membuatnya meledak.'
    ],
    ready: ['Di antara pemicu dan tindakan, ada satu ruang kecil. Namanya jeda.', 'Kita latih bersama, ya.'],
    outro: 'Besok mungkin hatiku ungu muda. Apa pun warna hatimu, kamu boleh merasakannya.',
    young: {
      learn: [
        { h: 'Semua emosi boleh hadir', t: 'Senang, sedih, marah, takut, malu, bangga. Emosi adalah reaksi alami dan memberi tahu bahwa ada sesuatu yang perlu diperhatikan.' },
        { h: 'Kenali tandanya', t: 'Saat marah, jantung bisa berdebar, napas jadi cepat, dan tangan terasa tegang. Beri nama perasaanmu: “Aku lagi kecewa.”' },
        { h: 'Beri jeda', t: 'Hitung mundur dari sepuluh, tarik napas pelan, atau menjauh sebentar. Setelah tenang, baru bicara.' }
      ],
      challenge: { type: 'order', prompt: 'Kamu mulai marah. Susun langkahnya, ketuk sesuai urutan.', steps: ['Sadari tandanya: jantung berdebar', 'Berhenti dan hitung mundur dari sepuluh', 'Tarik napas pelan sampai tenang', 'Bicara baik-baik: “Aku merasa…”'], hint: 'Sebelum bicara, apa yang perlu tenang dulu?', done: 'Sadar, berhenti, tenang, lalu bicara. Marahnya tetap boleh ada, dan tidak ada yang terluka.' },
      quiz: [
        { q: 'Adikmu merusak gambarmu, dan kamu marah sekali. Apa yang dilakukan lebih dulu?', options: [
          { t: 'Membalas merusak mainannya supaya adil', fb: 'Marahmu wajar, tapi membalas membuat dua orang terluka.' },
          { t: 'Menjauh sebentar dan menarik napas', ok: true, fb: 'Betul! Jeda membantumu berpikir jernih.' },
          { t: 'Diam dan memendamnya selamanya', fb: 'Kalau dipendam terus, marah bisa menumpuk.' }] },
        { q: 'Kalimat mana yang menyampaikan perasaan dengan baik?', options: [
          { t: '“Kamu selalu bikin aku kesal!”', fb: 'Kalimat ini menyalahkan, jadi temanmu mungkin ikut marah.' },
          { t: '“Aku tidak mau berteman denganmu lagi!”', fb: 'Ini bisa kamu sesali setelah tenang.' },
          { t: '“Aku merasa kecewa waktu itu terjadi.”', ok: true, fb: 'Tepat! Kalimat “aku merasa” lebih mudah didengarkan.' }] },
        { q: 'Teman menangis karena sedih. Apa artinya?', options: [
          { t: 'Ia lemah', fb: 'Menangis saat sedih itu wajar dan sehat.' },
          { t: 'Ia sedang mengeluarkan perasaannya', ok: true, fb: 'Ya. Setiap orang punya cara berbeda menunjukkan perasaan.' },
          { t: 'Ia baperan', fb: 'Sebutan itu membuat orang takut jujur tentang perasaannya.' }] }
      ],
      reflect: { q: 'Hari ini perasaanku yang paling kuat adalah… dan yang membuatnya muncul…', ideas: ['Senang, karena bermain', 'Kesal, karena tidak didengar', 'Cemas, karena ada ulangan'] }
    },
    teen: {
      learn: [
        { h: 'Menekan bukan mengelola', t: 'Terus menahan emosi (expressive suppression) sering dianggap kuat, padahal bukan solusi jangka panjang. Yang lebih membantu adalah mengubah cara memandang situasinya (cognitive reappraisal), sambil tetap mengizinkan diri merasa.' },
        { h: 'Kenali tanda dan pemicumu', t: 'Tandanya bisa di tubuh, pikiran, dan perilaku: rahang tegang, pikiran menyalahkan, ingin menghindar. Pemicunya bisa rasa tidak adil, tidak didengar, tekanan akademik, konflik, atau situasi kompetitif seperti game.' },
        { h: 'Pause, think, choose', t: 'Beri jeda, pikirkan dengan jernih, lalu pilih respons. Setelah stabil, bicarakan dengan “aku merasa…”, jelaskan yang kamu butuhkan, dan pilih waktu saat kalian sama-sama tenang.' }
      ],
      challenge: { type: 'sort', prompt: 'Langkah ini termasuk yang mana?', bins: ['Pause', 'Think', 'Choose'], cards: [
        { t: 'Meletakkan ponsel dan berjalan sebentar sebelum membalas pesan.', bin: 0, fb: 'Jeda memberi ruang sebelum bereaksi.' },
        { t: '“Mungkin dia tidak bermaksud mengabaikanku. Apa kemungkinan lainnya?”', bin: 1, fb: 'Ini melihat situasi dari sudut lain.' },
        { t: 'Mengajak bicara: “Aku kecewa waktu rencananya berubah. Lain kali kabari aku, ya.”', bin: 2, fb: 'Respons yang dipilih, jelas, dan tidak menyerang.' },
        { t: 'Menarik napas beberapa kali sambil fokus pada embusannya.', bin: 0, fb: 'Tubuh yang tenang membantu pikiran jernih.' }] },
      quiz: [
        { q: 'Kalah di game online, kamu ingin mengetik kata kasar. Apa yang paling tepat?', options: [
          { t: 'Mengetik saja, semua orang juga begitu', fb: 'Situasi kompetitif memang memicu marah, tapi kamu tetap memilih responsnya.' },
          { t: 'Mengambil jeda, dan mencatat bahwa ini salah satu pemicuku', ok: true, fb: 'Tepat. Mengenali pemicu membuatmu lebih siap lain kali.' },
          { t: 'Memendamnya sampai selesai bermain, lalu marah ke orang rumah', fb: 'Emosi yang dipendam bisa meledak di tempat yang salah.' }] },
        { q: 'Apa beda menenangkan diri dan menunda kemarahan?', options: [
          { t: 'Tidak ada bedanya', fb: 'Kalau hanya ditunda, marahnya bisa meledak nanti.' },
          { t: 'Menenangkan diri berarti melupakan masalahnya, sedangkan menunda berarti tetap mengingatnya', fb: 'Masalahnya tetap dibicarakan, setelah lebih stabil.' },
          { t: 'Menenangkan diri benar-benar menurunkan emosi, misalnya dengan menulis atau berjalan kaki', ok: true, fb: 'Ya. Musik, jurnal, gerak ringan, dan bercerita bisa membantu.' }] },
        { q: 'Kamu dan temanmu sama-sama masih kesal. Kapan sebaiknya bicara?', options: [
          { t: 'Saat keduanya sudah tenang', ok: true, fb: 'Betul. Waktu yang tepat membuat pesanmu lebih mungkin didengar.' },
          { t: 'Sekarang juga, sebelum lupa', fb: 'Saat emosi tinggi, kita mudah saling menyalahkan.' },
          { t: 'Tidak usah pernah', fb: 'Memendam selamanya juga tidak menyelesaikan masalah.' }] }
      ],
      reflect: { q: 'Ingat satu momen marah belakangan ini. Apa jedanya, apa yang kamu pikirkan setelah tenang, dan respons apa yang ingin kamu pilih?', ideas: ['Aku akan hitung mundur dulu', 'Aku ingin bilang “aku merasa…”', 'Aku akan menulisnya di jurnal'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 11. KECEWA DAN GAGAL
  {
    id: 'w2-kecewa', world: 2, title: 'Menghadapi Kecewa dan Gagal', source: { booklet: 'Series 11', status: 'verified' },
    npc: { name: 'Bibit', role: 'Peri Bit yang suka melompat', fairy: 'bit', color: '#f8cfe0', accent: '#f29ac0', pos: [-40, 12] },
    badge: { name: 'Bangkit Lagi', icon: 'seed', desc: 'Belajar dari kegagalan dan mengambil langkah berikutnya.' },
    ingat: ['“Aku gagal di ujian ini” adalah kejadian. “Aku orang yang gagal” adalah label yang tidak adil.', 'Failure, lesson, next step.', 'Mencoba lagi adalah bukti kamu terus belajar.'],
    story: [
      'Hup! Aduh… jatuh lagi. Eh, halo! Aku Bibit. Aku sedang berlatih lompat melewati sungai kecil itu.',
      'Tahun lalu ada lomba lompat di taman ini. Aku berlatih berbulan-bulan, lalu jatuh di lompatan pertama. Aku malu sekali, sampai bersembunyi di dalam tanah.',
      'Setelah puas menangis, aku bertanya, “Apa yang bisa kuubah?” Ternyata ancang-ancangku terlalu pendek!'
    ],
    ready: ['Sedih dulu boleh. Setelah itu, kita cari pelajarannya.', 'Bantu aku menyusunnya, ya!'],
    outro: 'Hup! Kali ini sedikit lebih jauh! Kamu lihat, kan? Gagal kemarin ikut membantuku sampai ke sini.',
    young: {
      learn: [
        { h: 'Kecewa itu wajar', t: 'Kecewa datang saat kenyataan berbeda dari harapan. Hampir semua orang pernah merasakannya. Kamu boleh sedih dulu.' },
        { h: 'Gagal itu kejadian', t: '“Aku gagal di lomba ini” hanya tentang satu lomba. Itu tidak berarti kamu orang yang gagal.' },
        { h: 'Bangkit dengan langkah kecil', t: 'Istirahat sebentar, cari dukungan dari orang yang kamu percaya, lalu pilih satu langkah kecil ke depan.' }
      ],
      challenge: { type: 'order', prompt: 'Bibit gagal di lomba. Susun langkah bangkitnya.', steps: ['Memberi waktu untuk sedih', 'Bercerita pada orang yang dipercaya', 'Mencari satu hal yang bisa dipelajari', 'Mencoba lagi dengan langkah kecil'], hint: 'Sebelum mencoba lagi, apa yang perlu diurus dulu?', done: 'Perasaan dulu, dukungan, pelajaran, lalu langkah kecil. Kamu tidak perlu buru-buru baik-baik saja.' },
      quiz: [
        { q: 'Salma tidak lolos seleksi ekskul. Kalimat mana yang adil untuk dirinya?', options: [
          { t: '“Aku memang orang gagal. Percuma mencoba ekskul yang lain.”', fb: 'Itu label untuk seluruh diri. Padahal yang terjadi hanya satu seleksi.' },
          { t: '“Aku belum lolos kali ini. Aku akan berlatih presentasi.”', ok: true, fb: 'Tepat! Kejadiannya jelas, dan ada langkah berikutnya.' },
          { t: '“Aku tidak sedih, kok,” padahal ingin menangis', fb: 'Sedihnya tidak perlu ditutupi. Memberi ruang untuk sedih itu sehat.' }] },
        { q: 'Temanmu gagal dan menangis. Apa yang bisa kamu lakukan?', options: [
          { t: 'Menemaninya sebentar', ok: true, fb: 'Bagus! Kadang ditemani saja sudah menolong.' },
          { t: 'Menyuruhnya cepat berhenti menangis', fb: 'Orang butuh waktu yang berbeda-beda untuk tenang.' },
          { t: 'Membandingkannya dengan yang menang', fb: 'Itu membuatnya makin sedih.' }] },
        { q: 'Kamu berlatih keras, tapi belum menang. Apa yang tetap bisa disyukuri?', options: [
          { t: 'Tidak ada', fb: 'Coba ingat lagi. Pasti ada hal yang kamu pelajari.' },
          { t: 'Bahwa orang lain juga kalah, bukan cuma aku', fb: 'Kita tidak perlu senang atas kekalahan orang lain.' },
          { t: 'Usahaku dan kemampuan baru yang kudapat', ok: true, fb: 'Betul! Itu tetap milikmu, apa pun hasilnya.' }] }
      ],
      reflect: { q: 'Aku pernah kecewa karena… Dari situ aku belajar…', ideas: ['Kalah lomba, jadi tahu cara berlatih', 'Nilai turun, jadi tahu bagian yang sulit', 'Aku belajar meminta bantuan'] }
    },
    teen: {
      learn: [
        { h: 'Kejadian, bukan identitas', t: 'Kesalahan berpikir yang sering muncul adalah menyamakan hasil dengan diri. “Hasilnya tidak sesuai harapanku” itu spesifik dan sementara. “Aku orang yang gagal” adalah label permanen yang tidak adil.' },
        { h: 'Memberi ruang untuk sedih', t: 'Sedih, kecewa, atau marah setelah gagal tidak perlu buru-buru ditutupi. Penelitian mengaitkan penerimaan diri dengan optimisme, jadi memberi ruang bukan tanda menyerah.' },
        { h: 'Evaluasi secara objektif', t: 'Tanyakan: apa yang sebenarnya terjadi, faktor apa yang ada dalam kendaliku, dan strategi apa yang bisa disesuaikan? Kamu bisa kecewa pada hasil dan tetap bersyukur atas prosesnya.' }
      ],
      challenge: { type: 'sort', prompt: 'Failure, lesson, atau next step?', bins: ['Failure', 'Lesson', 'Next step'], cards: [
        { t: '“Aku tidak lolos seleksi ekskul.”', bin: 0, fb: 'Kejadiannya disebut apa adanya, tanpa label.' },
        { t: '“Aku belum cukup berlatih memperkenalkan diri.”', bin: 1, fb: 'Ini pelajaran yang ada dalam kendalimu.' },
        { t: '“Aku latihan presentasi 10 menit setiap hari.”', bin: 2, fb: 'Kecil, konkret, dan bisa dimulai.' },
        { t: '“Aku belajar terlalu mepet dengan hari ujian.”', bin: 1, fb: 'Evaluasi yang spesifik memberi arah perbaikan.' },
        { t: '“Mulai minggu depan, aku mencicil satu bab setiap dua hari.”', bin: 2, fb: 'Rencana yang jelas lebih mudah dijalankan.' }] },
      quiz: [
        { q: 'Kapan evaluasi berubah menjadi menyalahkan diri berlebihan?', options: [
          { t: 'Saat mencari strategi baru sebelum rasa sedihnya benar-benar hilang', fb: 'Itu justru evaluasi yang membangun.' },
          { t: 'Saat semua hal dianggap salahku, tanpa melihat faktanya', ok: true, fb: 'Tepat. Evaluasi yang sehat melihat kejadian secara objektif.' },
          { t: 'Saat mengakui kesalahan', fb: 'Mengakui kesalahan adalah bagian penting dari evaluasi.' }] },
        { q: 'Kamu butuh jeda setelah gagal. Bagaimana agar jedanya tetap sehat?', options: [
          { t: 'Memberi batas waktu, lalu mulai dari satu langkah kecil', ok: true, fb: 'Ya. Istirahatmu cukup, dan tidak berlarut-larut.' },
          { t: 'Langsung mencoba lagi hari itu juga', fb: 'Memaksa diri langsung baik-baik saja bisa membuatmu kelelahan.' },
          { t: 'Menunggu tanpa batas waktu sampai semangatnya datang sendiri', fb: 'Tanpa batas waktu, jeda mudah berubah menjadi berhenti.' }] },
        { q: 'Manakah contoh resiliensi?', options: [
          { t: 'Tidak pernah merasa sedih', fb: 'Orang yang resilien tetap bisa sedih.' },
          { t: 'Tidak pernah gagal', fb: 'Justru resiliensi terlihat setelah kegagalan.' },
          { t: 'Bangkit perlahan dan mencoba lagi dengan cara yang disesuaikan', ok: true, fb: 'Betul. Bertahan, belajar, lalu melangkah.' }] }
      ],
      reflect: { q: 'Pilih satu kejadian yang masih membekas. Apa failure, lesson, dan next step-nya?', ideas: ['Aku akan mulai lebih awal', 'Aku akan meminta masukan', 'Aku bersyukur sudah berani mencoba'] }
    }
  }
]);
