/* WORLD 1 lessons.
   Sumber: Booklet Series 1–4. Isinya diringkas dan disesuaikan untuk dua tingkat usia. */
CIRCLO.registerQuests([
  // ------------------------------------------------------------------ 1. WHO AM I
  {
    id: 'w1-who', world: 1, title: 'Who Am I', source: { booklet: 'Series 1', status: 'verified' },
    npc: { name: 'Nara', role: 'Peri Stroberi, penjaga cermin', fairy: 'stroberi', color: '#f3e4c8', accent: '#ffd590', pos: [11, 25] },
    badge: { name: 'Cermin Jernih', icon: 'mirror', desc: 'Berani melihat dan mengenal diri sendiri.' },
    ingat: ['“Aku adalah hal-hal yang kusukai, dan juga hal-hal yang masih kupelajari.”', '“Aku anak di rumah, teman di sekolah, dan tetap aku di mana pun.”', '“Kata orang tentang aku bisa kudengar. Tapi aku yang mengenal diriku paling dekat.”'],
    story: [
      'Oh, halo! Selamat datang, pengelana. Aku Nara, penjaga cermin di padang ini.',
      'Dulu cermin besar itu memantulkan setiap orang apa adanya. Lalu orang-orang mulai bertanya, “Aku harus jadi seperti siapa?” Sejak itu, cerminnya retak.',
      'Aku punya satu pertanyaan sederhana, tapi jawabannya bisa seumur hidup: Who are you? Siapa kamu?'
    ],
    ready: ['Pendapat orang tentang kita bisa kita dengar. Tapi kitalah yang paling dekat mengenal diri sendiri.', 'Sekarang giliranmu. Kita susun cerminmu sendiri, yuk.'],
    outro: 'Cerminnya utuh lagi. Dan yang terpantul di sana bukan orang lain. Itu kamu.',
    young: {
      learn: [
        { h: 'Mengenal diri itu proses', t: 'Kalau kamu belum tahu semua tentang dirimu, itu wajar. Dirimu dibentuk oleh pengalaman dan orang-orang di sekitarmu, dan terus berkembang.' },
        { h: 'Kamu punya banyak sisi', t: 'Ada diri fisik (tubuhmu), diri pribadi (sifatmu), diri sosial (kamu bersama orang lain), dan nilai yang kamu anggap penting.' },
        { h: 'Jangan beri label permanen', t: '“Aku pendiam” atau “aku tidak kreatif” bisa berubah. Coba hal baru, lalu tanyakan: apa yang aku suka? Mau kulakukan lagi?' }
      ],
      challenge: { type: 'pick', prompt: 'Susun cerminmu! Pilih kata yang terasa “aku banget”.', min: 4, resultTitle: 'Cerminku',
        groups: [
          { label: 'Aku orangnya…', items: ['Ceria', 'Tenang', 'Penasaran', 'Suka bercanda', 'Hati-hati', 'Berani mencoba'] },
          { label: 'Aku senang…', items: ['Menggambar', 'Bermain di luar', 'Membaca', 'Musik', 'Membantu orang', 'Membuat sesuatu'] },
          { label: 'Bagiku penting…', items: ['Keluarga', 'Teman', 'Jujur', 'Belajar', 'Berbagi', 'Ibadah'] }
        ], done: 'Tidak ada cermin yang salah. Kamu boleh menambah atau mengganti isinya kapan saja.' },
      quiz: [
        { q: 'Raka suka menari, tapi teman-temannya suka sepak bola. Apa yang sebaiknya Raka ingat?', options: [
          { t: 'Kesukaan boleh berbeda. Raka tetap bisa berteman.', ok: true, fb: 'Tepat! Berbeda kesukaan tidak membuat seseorang aneh. Itu bagian dari dirinya.' },
          { t: 'Raka harus berhenti menari dan ikut sepak bola supaya diterima.', fb: 'Teman yang baik tidak meminta kita membuang hal yang kita sukai. Coba pikirkan lagi, ya.' },
          { t: 'Raka tidak boleh berteman dengan mereka.', fb: 'Berbeda hobi bukan alasan untuk menjauh. Kita tetap bisa saling menghargai.' }] },
        { q: 'Manakah yang membantumu mengenal diri sendiri?', options: [
          { t: 'Meniru cara berpakaian, bicara, dan semua kesukaan idolaku', fb: 'Punya idola itu boleh, tapi meniru semuanya bisa membuat kita lupa apa yang kita suka sendiri.' },
          { t: 'Memperhatikan apa yang membuatku senang, sedih, dan semangat', ok: true, fb: 'Betul! Perasaanmu memberi petunjuk tentang siapa dirimu.' },
          { t: 'Menunggu orang lain memberi tahu', fb: 'Pendapat orang lain bisa membantu, tapi kamu juga perlu mengamati dirimu sendiri.' }] },
        { q: 'Sinta dulu pemalu. Sekarang ia berani bercerita di depan kelas. Artinya…', options: [
          { t: 'Sinta berpura-pura', fb: 'Belum tentu. Orang memang bisa tumbuh dan belajar hal baru.' },
          { t: 'Sinta bukan dirinya lagi', fb: 'Sinta tetap Sinta. Ia hanya bertambah satu sisi baru.' },
          { t: 'Sinta sedang bertumbuh', ok: true, fb: 'Yes! Diri kita bisa berkembang, dan itu hal yang wajar.' }] }
      ],
      reflect: { q: 'Satu hal yang aku suka dari diriku adalah…', ideas: ['Aku mudah tersenyum', 'Aku suka mencoba', 'Aku sayang keluargaku'] }
    },
    teen: {
      learn: [
        { h: 'Dirimu berlapis', t: 'Ada diri fisik, diri pribadi (kepribadian), diri sosial (peranmu di keluarga dan pertemanan), dan nilai yang kamu pegang. Tidak semuanya harus sudah jelas sekarang.' },
        { h: 'Self-awareness', t: 'Ini kemampuan mengenali apa yang kamu pikirkan, rasakan, yakini, dan anggap penting, sambil terbuka pada masukan. Di usia remaja, pengaruh teman sebaya makin besar, jadi kemampuan ini makin berguna.' },
        { h: 'Cara mulai kenalan', t: 'Coba hal baru sedikit demi sedikit, lakukan refleksi, dengarkan masukan lalu saring sendiri, dan jangan memberi label permanen. Saat bingung, bicaralah dengan orang tua atau guru.' }
      ],
      challenge: { type: 'pick', prompt: 'Susun cerminmu. Pilih yang benar-benar terasa kamu, bukan yang terdengar keren.', min: 5, resultTitle: 'Cerminku',
        groups: [
          { label: 'Nilai yang kupegang', items: ['Kejujuran', 'Kebebasan', 'Keluarga', 'Keadilan', 'Iman', 'Kepedulian'] },
          { label: 'Saat jadi diri sendiri, aku…', items: ['Banyak bertanya', 'Lebih suka mengamati', 'Senang memimpin', 'Menciptakan sesuatu', 'Mendengarkan orang', 'Mencari tantangan'] },
          { label: 'Yang masih kupelajari', items: ['Berkata tidak', 'Mengatur waktu', 'Percaya diri', 'Mengelola emosi', 'Meminta bantuan', 'Konsisten'] }
        ], done: 'Perhatikan: bagian “masih kupelajari” sama pentingnya dengan yang lain. Dirimu bukan proyek yang harus selesai hari ini.' },
      quiz: [
        { q: 'Kayla, 15 tahun, ikut ekskul basket karena sahabatnya. Ternyata ia lebih menikmati ruang musik, tapi takut dibilang tidak konsisten. Apa yang paling tepat?', options: [
          { t: 'Bertahan di basket, karena berhenti di tengah jalan berarti ia tidak setia pada sahabatnya', fb: 'Memilih jalan karena takut omongan orang membuat kita makin jauh dari diri sendiri.' },
          { t: 'Menyadari bahwa ini langkah awal mengenal diri dengan lebih jujur, lalu mencoba musik', ok: true, fb: 'Tepat. Menyadari apa yang kamu nikmati bukan tanda tidak konsisten.' },
          { t: 'Berhenti dari semua kegiatan', fb: 'Kegiatan justru ruang aman untuk mencoba dan melihat kapan kamu paling “hidup”.' }] },
        { q: 'Seorang guru berkata, “Kamu memang tidak berbakat bicara.” Cara berpikir yang paling sehat adalah…', options: [
          { t: 'Itu pasti benar, karena guru lebih tahu tentang bakatku daripada diriku sendiri', fb: 'Masukan orang dewasa layak dipertimbangkan, tapi satu kalimat tidak menentukan siapa kamu.' },
          { t: 'Itu satu pendapat tentang kemampuanku saat ini, bukan tentang siapa aku', ok: true, fb: 'Ya. Kamu memisahkan kemampuan saat ini dari identitasmu, dan membuka ruang untuk berkembang.' },
          { t: 'Semua kritik harus diabaikan', fb: 'Kalau semua kritik ditolak, kita kehilangan informasi yang bisa berguna. Pilah, jangan buang semuanya.' }] },
        { q: 'Kamu berbeda di rumah, di sekolah, dan di media sosial. Apa kesimpulan yang paling tepat?', options: [
          { t: 'Aku pasti palsu di salah satunya', fb: 'Belum tentu. Menyesuaikan cara bersikap dengan tempatnya itu wajar.' },
          { t: 'Peranku bisa berbeda, asal nilai dasarku tetap kujaga', ok: true, fb: 'Betul. Yang perlu diperhatikan adalah saat sebuah peran memaksamu melanggar nilaimu sendiri.' },
          { t: 'Aku harus bersikap persis sama di mana pun dan dengan siapa pun', fb: 'Itu sulit dan tidak perlu. Berbicara dengan nenek dan dengan sahabat memang berbeda.' }] }
      ],
      reflect: { q: 'Kapan terakhir kali kamu merasa benar-benar menjadi dirimu sendiri? Apa yang sedang kamu lakukan?', ideas: ['Saat bersama orang yang menerimaku', 'Saat mengerjakan hal yang kusuka', 'Aku masih mencarinya'] }
    }
  },

  // ------------------------------------------------------------------ 2. MY STRENGTHS
  {
    id: 'w1-strengths', world: 1, title: 'My Strengths', source: { booklet: 'Series 2', status: 'verified' },
    npc: { name: 'Teguh', role: 'Peri Buah Naga, penjaga batu', fairy: 'naga', color: '#dcd3b4', accent: '#ffcf7a', pos: [36, -6] },
    badge: { name: 'Batu Penjuru', icon: 'stone', desc: 'Mengenali kekuatan yang ada di dalam diri.' },
    ingat: ['Batu kecil bisa menahan seluruh tangga. Kekuatan tidak selalu tampak besar.', '“Aku mendengarkan sampai temanku selesai bercerita.” Itu juga kekuatan.', 'Pernah jatuh lalu bangkit lagi juga tanda kekuatan.'],
    story: [
      'Hmm… pelan-pelan saja, tidak perlu lari. Aku Teguh. Kelopakku memang bersisik, tapi hatiku tidak, kok.',
      'Dulu aku sedih karena kulitku keras dan bersisik, tidak halus seperti peri lain. Sampai suatu hari badai datang, dan peri-peri kecil berlindung di balik kelopakku.',
      'Sejak itu aku berhenti bertanya “kenapa aku tidak seperti mereka” dan mulai bertanya “apa yang aku punya?”'
    ],
    ready: ['Ternyata kekuatan banyak bentuknya, ya.', 'Sekarang bantu aku mengenali kekuatan dalam cerita teman-teman ini.'],
    outro: 'Kekuatanmu mungkin terasa biasa bagimu, karena kamu memakainya setiap hari. Bagi orang lain, itu tempat berteduh.',
    young: {
      learn: [
        { h: 'Apa itu kekuatan diri?', t: 'Kekuatan bisa berupa rasa ingin tahu, kebaikan hati, keberanian mencoba, kejujuran, atau mau memaafkan. Bukan hanya nilai rapor atau piala.' },
        { h: 'Pintar itu banyak jenisnya', t: 'Ada yang pandai berhitung, ada yang pandai musik, olahraga, berteman, atau merawat hewan dan tanaman. Semuanya sama-sama berharga.' },
        { h: 'Cara menemukannya', t: 'Ingat kegiatan yang sering berhasil kamu lakukan, atau yang terasa mudah bagimu. Tanyakan juga pada orang terdekat, tapi tetap kamu yang menentukan.' }
      ],
      challenge: { type: 'sort', prompt: 'Kekuatan apa yang terlihat dari cerita ini?', bins: ['Peduli', 'Tekun', 'Kreatif'], cards: [
        { t: 'Lala terus berlatih naik sepeda walau jatuh tiga kali.', bin: 1, fb: 'Tidak mudah menyerah adalah tanda tekun.' },
        { t: 'Beni menemani teman baru yang makan sendirian.', bin: 0, fb: 'Memperhatikan perasaan orang lain itu tanda peduli.' },
        { t: 'Tari membuat mainan dari kardus bekas.', bin: 2, fb: 'Mengubah barang biasa jadi hal baru itu kreatif.' },
        { t: 'Ucok merapikan tugasnya sampai selesai, sedikit demi sedikit.', bin: 1, fb: 'Menyelesaikan sampai akhir butuh ketekunan.' },
        { t: 'Mia bertanya, “Kamu tidak apa-apa?” saat melihat temannya murung.', bin: 0, fb: 'Pertanyaan kecil yang tulus adalah bentuk kepedulian.' }] },
      quiz: [
        { q: 'Dito tidak pernah juara kelas, tapi teman-teman selalu merasa tenang di dekatnya. Artinya…', options: [
          { t: 'Dito tidak punya kekuatan', fb: 'Kekuatan bukan hanya soal juara. Coba lihat apa yang dirasakan teman-temannya.' },
          { t: 'Dito punya kekuatan membuat orang nyaman', ok: true, fb: 'Benar! Membuat orang merasa aman adalah kekuatan yang berharga.' },
          { t: 'Dito harus jadi juara dulu, baru punya kekuatan', fb: 'Tidak perlu menunggu juara untuk punya kekuatan.' }] },
        { q: 'Cara yang baik untuk menemukan kekuatanmu adalah…', options: [
          { t: 'Mengingat kegiatan yang membuatku bangga', ok: true, fb: 'Tepat! Rasa bangga sering menunjuk ke kekuatanmu.' },
          { t: 'Mencari kekurangan teman supaya aku terlihat hebat', fb: 'Kekurangan orang lain tidak memberi tahu apa pun tentang kekuatanmu.' },
          { t: 'Menunggu dapat piala', fb: 'Banyak kekuatan yang tidak pernah mendapat piala, tapi tetap nyata.' }] },
        { q: 'Kamu pandai menggambar, dan temanmu kesulitan membuat poster. Kamu bisa…', options: [
          { t: 'Memamerkan gambarku supaya ia kagum', fb: 'Bangga itu boleh. Tapi kekuatan terasa lebih indah saat dipakai untuk membantu.' },
          { t: 'Diam saja', fb: 'Tidak wajib membantu, tapi ini kesempatan bagus memakai kekuatanmu.' },
          { t: 'Menawarkan bantuan dan mengajarinya', ok: true, fb: 'Great! Kekuatanmu tumbuh saat dibagikan.' }] }
      ],
      reflect: { q: 'Kekuatan yang aku punya dan ingin aku pakai minggu ini…', ideas: ['Sabar', 'Suka menolong', 'Pandai bercerita', 'Tidak mudah menyerah'] }
    },
    teen: {
      learn: [
        { h: 'Character strengths', t: 'Kekuatan karakter adalah kualitas positif seperti rasa ingin tahu, kejujuran, keberanian, dan kebaikan hati. Penelitian pada remaja mengaitkannya dengan kesejahteraan dan kebahagiaan.' },
        { h: 'Akademik dan nonakademik', t: 'Howard Gardner menjelaskan banyak jenis kecerdasan: linguistik, logika, visual, kinestetik, musikal, interpersonal, intrapersonal, naturalis, hingga eksistensial. Tidak ada yang lebih keren dari yang lain.' },
        { h: 'Jebakan membandingkan', t: 'Kekuatanmu tidak kehilangan nilai karena ada orang yang lebih menonjol di bidang yang sama. Penelitian menemukan, makin sering membandingkan diri, makin rendah harga diri. Kekuatan itu personal, bukan kompetisi.' }
      ],
      challenge: { type: 'sort', prompt: 'Kekuatan apa yang paling terlihat dari cerita ini?', bins: ['Akademik', 'Keterampilan', 'Karakter'], cards: [
        { t: 'Devan telaten memperbaiki barang elektronik sejak kecil.', bin: 1, fb: 'Bukan pelajaran sekolah, tapi butuh ketelitian dan kesabaran yang tidak dimiliki semua orang.' },
        { t: 'Alya cepat memahami pola dalam soal matematika.', bin: 0, fb: 'Kekuatan akademik juga berharga. Hanya saja, ia bukan satu-satunya.' },
        { t: 'Rio mengakui kesalahannya walau tidak ada yang tahu.', bin: 2, fb: 'Kejujuran adalah kekuatan karakter.' },
        { t: 'Sari bisa menenangkan dan menyusun acara bersama banyak orang.', bin: 1, fb: 'Mengelola kegiatan dan memahami orang lain adalah keterampilan nyata.' },
        { t: 'Fajar memaafkan temannya dan tetap mau bekerja sama.', bin: 2, fb: 'Kemampuan memaafkan termasuk kekuatan karakter.' }] },
      quiz: [
        { q: '“Aku nggak punya kelebihan. Teman-temanku semua berprestasi.” Tanggapan mana yang paling membantu?', options: [
          { t: '“Cari lomba yang gampang biar punya piala.”', fb: 'Ini masih menyamakan kekuatan dengan piala. Padahal kekuatan jauh lebih luas.' },
          { t: '“Coba ingat, kapan orang lain merasa terbantu olehmu?”', ok: true, fb: 'Pertanyaan ini mengajak mencari bukti nyata, bukan membandingkan diri.' },
          { t: '“Jangan sedih, mereka juga punya banyak kekurangan, kok.”', fb: 'Niatnya baik, tapi menghibur diri dengan kekurangan orang lain tidak membantu mengenali diri.' }] },
        { q: 'Kamu suka menari. Lalu kamu melihat video teman yang jauh lebih mahir, dan merasa kekuatanmu tidak ada artinya. Apa yang terjadi?', options: [
          { t: 'Social comparison. Kekuatanku tetap bernilai walau ada yang lebih menonjol', ok: true, fb: 'Tepat. Menyadarinya membantumu kembali ke perkembanganmu sendiri.' },
          { t: 'Itu bukti bahwa aku harus pindah ke bidang lain yang belum banyak saingannya', fb: 'Kekuatan bukan kompetisi. Kamu tidak perlu jadi yang terbaik untuk melanjutkannya.' },
          { t: 'Aku harus mencari kelemahan temanku', fb: 'Merendahkan orang lain tidak menambah kekuatanmu.' }] },
        { q: 'Mana pernyataan yang paling tepat tentang kekuatan diri?', options: [
          { t: 'Kekuatan itu bawaan lahir dan tidak bisa bertambah', fb: 'Sebagian memang terasa alami, tapi kekuatan berkembang lewat latihan dan pengalaman.' },
          { t: 'Kekuatan bisa muncul di banyak bidang dan berkembang seiring karakter, motivasi, dan dukungan', ok: true, fb: 'Ya. Mungkin ia belum terlihat hanya karena belum sempat digali.' },
          { t: 'Kekuatan harus diakui banyak orang', fb: 'Pengakuan itu menyenangkan, tapi kekuatan tetap ada walau tidak ada yang bertepuk tangan.' }] }
      ],
      reflect: { q: 'Ceritakan satu momen saat kamu berhasil melewati hal sulit. Kekuatan apa yang kamu pakai?', ideas: ['Ketekunan', 'Berani meminta bantuan', 'Tetap tenang', 'Humor'] }
    }
  },

  // ------------------------------------------------------------------ 3. INTEREST & HOBBIES
  {
    id: 'w1-interest', world: 1, title: 'Discover Your Interest and Hobbies', source: { booklet: 'Series 3', status: 'verified' },
    npc: { name: 'Kelana', role: 'Peri Belimbing, pengejar angin', fairy: 'belimbing', color: '#ffdcb8', accent: '#ffb27a', pos: [-40, 12] },
    badge: { name: 'Kompas Angin', icon: 'compass', desc: 'Mengikuti rasa penasaran untuk menemukan minat.' },
    ingat: ['“Hal apa yang membuatmu lupa melihat jam?”', '“Kamu boleh mencoba, lalu berkata: ternyata ini bukan untukku.”', '“Hobi tidak harus jadi juara. Ia boleh sekadar membuatmu bahagia.”'],
    story: [
      'Hap! Ups, maaf, hampir menabrakmu! Aku Kelana. Aku tidak pernah diam lama-lama.',
      'Aku pernah mencoba memancing awan, melukis hujan, bahkan menjadi penyanyi. Jangan tanya soal nyanyinya.',
      'Orang bilang aku tidak jelas. Padahal aku sedang mencari. Kalau tidak mencoba, bagaimana aku tahu apa yang kusuka?'
    ],
    ready: ['Minat setiap orang bisa menunjuk ke arah yang berbeda.', 'Ayo kita lihat ke mana kompasmu menunjuk. Pilih saja yang paling membuatmu semangat!'],
    outro: 'Kompas itu bukan perintah, ya. Ia cuma bilang, “Mungkin seru ke arah sana.” Kakimu yang memutuskan.',
    young: {
      learn: [
        { h: 'Minat dan hobi', t: 'Minat adalah rasa tertarik yang datang dari dalam dirimu, bukan karena disuruh. Hobi adalah kegiatan nyata yang kamu lakukan di waktu luang karena kamu menikmatinya.' },
        { h: 'Suka tidak harus jago', t: 'Kamu boleh suka musik walau suaramu belum bagus. Minat adalah titik awal, bukan syarat harus sudah hebat.' },
        { h: 'Ikuti rasa penasaran', t: 'Perhatikan apa yang sering kamu tanyakan dan apa yang membuatmu lupa melihat jam. Lalu coba langsung. Minat boleh berubah.' }
      ],
      challenge: { type: 'compass', prompt: 'Kompas Minat: pilih yang paling seru buatmu.', rounds: [
        { q: 'Hari Minggu, kamu ingin…', options: [{ t: 'Menggambar atau membuat kerajinan', tag: 'kreasi' }, { t: 'Bermain bola atau bersepeda', tag: 'gerak' }, { t: 'Mencari tahu cara kerja sesuatu', tag: 'jelajah' }, { t: 'Main bersama teman-teman', tag: 'sosial' }] },
        { q: 'Di acara sekolah, kamu ingin…', options: [{ t: 'Menghias panggung', tag: 'kreasi' }, { t: 'Ikut lomba lari', tag: 'gerak' }, { t: 'Mengurus percobaan sains', tag: 'jelajah' }, { t: 'Menyambut tamu', tag: 'sosial' }] },
        { q: 'Kamu dapat kotak ajaib. Isinya…', options: [{ t: 'Cat dan alat musik', tag: 'kreasi' }, { t: 'Sepatu yang bisa melompat tinggi', tag: 'gerak' }, { t: 'Teropong dan peta', tag: 'jelajah' }, { t: 'Undangan untuk semua orang', tag: 'sosial' }] }],
        tags: { kreasi: ['Kreasi', 'Kamu senang membuat sesuatu. Coba menggambar, menulis cerita, atau musik.'], gerak: ['Gerak', 'Tubuhmu suka beraksi. Coba olahraga, tari, atau bela diri.'], jelajah: ['Jelajah', 'Kamu penuh rasa ingin tahu. Coba sains, berkebun, atau membaca.'], sosial: ['Sosial', 'Kamu bersemangat bersama orang lain. Coba pramuka atau kegiatan sosial.'] } },
      quiz: [
        { q: 'Nina mencoba bermain gitar, tapi setelah sebulan ia merasa kurang suka. Nina sebaiknya…', options: [
          { t: 'Merasa gagal', fb: 'Tidak cocok bukan berarti gagal. Nina jadi tahu satu hal baru tentang dirinya.' },
          { t: 'Mencoba kegiatan lain yang membuatnya penasaran', ok: true, fb: 'Betul! Mencoba adalah cara menemukan minat.' },
          { t: 'Tidak mau mencoba apa pun lagi supaya tidak kecewa', fb: 'Sayang sekali kalau berhenti mencari. Mungkin minatnya ada di tempat lain.' }] },
        { q: 'Dodi suka menulis cerita, tapi tulisannya belum rapi. Apakah menulis tetap minatnya?', options: [
          { t: 'Ya, karena ia memang tertarik melakukannya', ok: true, fb: 'Betul! Minat berbeda dengan kemampuan. Kemampuan bisa diasah.' },
          { t: 'Tidak, harus jago dulu', fb: 'Tidak perlu jago dulu. Minat adalah titik awalnya.' },
          { t: 'Tidak, kalau ia belum pernah menang lomba menulis', fb: 'Hobi dilakukan karena kita menikmatinya, bukan karena piala.' }] },
        { q: 'Teman menertawakan hobimu merajut. Kamu bisa berpikir…', options: [
          { t: 'Aku harus ganti hobi', fb: 'Kalau kamu suka dan tidak merugikan siapa pun, kamu tidak perlu berhenti.' },
          { t: 'Hobiku membuatku senang dan tidak merugikan orang lain', ok: true, fb: 'Tepat! Hobi tidak harus disukai semua orang.' },
          { t: 'Aku akan menertawakan hobi mereka juga supaya kami impas', fb: 'Membalas hanya membuat dua orang sedih. Kita bisa saling menghargai.' }] }
      ],
      reflect: { q: 'Satu hal baru yang ingin kucoba bulan ini…', ideas: ['Memasak', 'Menulis cerita', 'Olahraga baru', 'Belajar alat musik'] }
    },
    teen: {
      learn: [
        { h: 'Minat, hobi, dan bakat itu berbeda', t: 'Minat adalah dorongan dari dalam. Hobi adalah kegiatan konkret di waktu luang atas keinginan sendiri. Bakat adalah kemampuan yang bisa diasah lewat latihan. Kamu boleh berminat tanpa harus sudah jago.' },
        { h: 'Curiosity sebagai pintu masuk', t: 'Topik apa yang langsung kamu klik? Pertanyaan apa yang kamu cari sendiri jawabannya? Kegiatan apa yang membuatmu lupa jam, padahal tidak ada yang meminta?' },
        { h: 'Benar-benar mencoba', t: 'Ikut kegiatan baru, praktikkan satu tutorial, atau sisihkan waktu di akhir pekan tanpa target harus jago. Kalau kamu “harus suka” karena tren, itu belum tentu minatmu.' }
      ],
      challenge: { type: 'compass', prompt: 'Kompas Minat: jawab dengan spontan, bukan dengan yang terdengar paling hebat.', rounds: [
        { q: 'Saat lupa waktu, biasanya aku sedang…', options: [{ t: 'Membuat karya: tulisan, desain, musik, video', tag: 'kreasi' }, { t: 'Bergerak atau berlatih fisik', tag: 'gerak' }, { t: 'Membongkar masalah atau meneliti sesuatu', tag: 'jelajah' }, { t: 'Mengobrol atau mengurus kegiatan bersama', tag: 'sosial' }] },
        { q: 'Dalam proyek kelompok, aku tertarik pada…', options: [{ t: 'Konsep dan tampilannya', tag: 'kreasi' }, { t: 'Bagian yang praktik langsung', tag: 'gerak' }, { t: 'Riset dan datanya', tag: 'jelajah' }, { t: 'Koordinasi dan presentasinya', tag: 'sosial' }] },
        { q: 'Video yang sering kutonton sampai habis…', options: [{ t: 'Proses pembuatan karya', tag: 'kreasi' }, { t: 'Olahraga dan petualangan', tag: 'gerak' }, { t: 'Penjelasan sains atau teknologi', tag: 'jelajah' }, { t: 'Kisah hidup orang', tag: 'sosial' }] },
        { q: 'Kalau dapat satu bulan bebas, aku akan…', options: [{ t: 'Menyelesaikan satu karya', tag: 'kreasi' }, { t: 'Mendaki atau berlatih rutin', tag: 'gerak' }, { t: 'Mendalami satu topik', tag: 'jelajah' }, { t: 'Menjadi relawan', tag: 'sosial' }] }],
        tags: { kreasi: ['Kreasi', 'Kamu tertarik mewujudkan ide. Langkah kecil: selesaikan satu karya sederhana minggu ini.'], gerak: ['Gerak', 'Kamu belajar lewat tubuh dan praktik. Langkah kecil: coba satu latihan baru.'], jelajah: ['Jelajah', 'Kamu digerakkan rasa ingin tahu. Langkah kecil: tulis satu pertanyaan dan cari jawabannya.'], sosial: ['Sosial', 'Kamu bersemangat lewat hubungan. Langkah kecil: ikut satu kegiatan komunitas.'] } },
      quiz: [
        { q: 'Semua temanmu ikut klub yang sama. Kamu ragu, karena sebenarnya penasaran dengan klub lain. Keputusan yang paling matang?', options: [
          { t: 'Ikut klub yang sama dengan teman, daripada harus sendirian di klub lain', fb: 'Kebersamaan itu penting, tapi kamu tetap bisa berteman walau beda klub.' },
          { t: 'Mencoba sesi klub yang membuatku penasaran sebelum memutuskan', ok: true, fb: 'Ya. Mencoba langsung memberimu informasi yang nyata, bukan tebakan.' },
          { t: 'Tidak ikut klub apa pun', fb: 'Menghindar terasa aman, tapi rasa penasaranmu tetap tidak terjawab.' }] },
        { q: '“Aku sudah tiga kali ganti hobi. Aku pasti orang yang tidak konsisten.” Cara pandang yang lebih adil adalah…', options: [
          { t: 'Setiap percobaan memberi petunjuk tentang apa yang kucari', ok: true, fb: 'Tepat. Yang penting adalah belajar dari tiap percobaan, bukan jumlah gantinya.' },
          { t: 'Aku seharusnya bertahan di hobi pertama, walau tidak suka lagi', fb: 'Bertahan tanpa alasan bukan konsisten, melainkan memaksa.' },
          { t: 'Berarti aku tidak punya minat', fb: 'Justru kamu punya rasa penasaran. Itu bahan utama minat.' }] },
        { q: 'Keluarga bertanya, “Nanti mau jadi apa?” Kamu belum yakin, tapi sedang suka mengedit video. Mana sikap yang paling sehat?', options: [
          { t: 'Harus segera memutuskan karier dari hobi itu supaya keluarga tidak bertanya lagi', fb: 'Belum perlu buru-buru. Minat bisa bertambah atau bergeser.' },
          { t: 'Mengembangkannya sedikit demi sedikit, sambil tetap terbuka pada hal lain', ok: true, fb: 'Tepat. Keterampilan yang kamu latih tetap berguna di bidang apa pun.' },
          { t: 'Berhenti, karena belum tentu jadi pekerjaan', fb: 'Hobi juga memberi ruang mengenal diri dan mengisi waktu luang dengan berarti.' }] }
      ],
      reflect: { q: 'Kalau tidak ada yang menilai, kegiatan apa yang ingin kamu coba? Apa langkah terkecil untuk memulainya?', ideas: ['Menonton tutorial pertama', 'Bertanya pada teman', 'Menyisihkan 15 menit'] }
    }
  },

  // ------------------------------------------------------------------ 4. POTENTIAL & SKILLS
  {
    id: 'w1-potential', world: 1, title: 'Know Your Potential and Skills', source: { booklet: 'Series 4', status: 'verified' },
    npc: { name: 'Kiki', role: 'Peri Kiwi yang sabar', fairy: 'kiwi', color: '#e4efcf', accent: '#c9ec9a', pos: [8, -38] },
    badge: { name: 'Benih Bertumbuh', icon: 'seed', desc: 'Percaya bahwa kemampuan bisa bertumbuh.' },
    ingat: ['“Benih tidak tahu ia akan jadi pohon. Ia hanya tumbuh sedikit hari ini.”', '“Belum bisa itu berbeda dengan tidak bisa.”', '“Bahkan pohon tinggi butuh hujan. Minta bantuan itu bagian dari tumbuh.”'],
    story: [
      'Halo… maaf suaraku kecil. Aku Kiki. Dulu aku cuma biji hitam di tengah buah kiwi. Sekarang sudah sedikit bertunas!',
      'Teman-temanku sudah jadi pohon tinggi. Kadang aku berpikir, mungkin aku memang tidak bisa tumbuh.',
      'Lalu ada yang bilang, “Kamu bukan tidak bisa. Kamu belum bisa.” Satu kata itu mengubah semuanya. Belum. Not yet.'
    ],
    ready: ['“Belum bisa” itu berbeda dengan “tidak bisa”. Aku suka sekali kalimat itu.', 'Bantu aku mengelompokkan kemampuan ini, ya?'],
    outro: 'Lihat, daunku bertambah satu! Potensimu juga begitu. Tidak terdengar, tapi sedang tumbuh.',
    young: {
      learn: [
        { h: 'Potensi dan keterampilan', t: 'Potensi adalah gambaran ke mana kamu bisa berkembang. Keterampilan atau skill adalah kemampuan yang sudah mulai terbentuk sekarang.' },
        { h: 'Tiga macam kemampuan', t: 'Ada yang sudah bisa kamu lakukan sendiri, ada yang sedang kamu pelajari dengan bantuan, dan ada yang belum pernah kamu coba.' },
        { h: 'Skill ada di mana-mana', t: 'Tugas kelompok melatih kerja sama. Memasak melatih ketelitian. Menggambar melatih ketekunan. Kamu mungkin sudah punya skill tanpa sadar.' }
      ],
      challenge: { type: 'sort', prompt: 'Kemampuan ini ada di tahap mana?', bins: ['Sudah bisa', 'Sedang dipelajari', 'Belum dicoba'], cards: [
        { t: 'Aku bisa merapikan buku pelajaran sendiri.', bin: 0, fb: 'Kemampuan yang dilakukan tanpa bantuan, sekecil apa pun, pantas dicatat.' },
        { t: 'Aku bisa berenang kalau ditemani pelatih.', bin: 1, fb: 'Masih butuh bimbingan artinya sedang dipelajari.' },
        { t: 'Aku penasaran bermain catur, tapi belum pernah mencobanya.', bin: 2, fb: 'Mungkin ada potensi di sana. Beri kesempatan!' },
        { t: 'Aku mulai bisa memasak telur, dibantu Kakak.', bin: 1, fb: 'Hasilnya boleh belum sempurna. Kamu sedang bertumbuh.' }] },
      quiz: [
        { q: 'Gilang belum bisa berenang. Kalimat mana yang membantunya?', options: [
          { t: '“Aku memang tidak bisa.”', fb: 'Kalimat ini menutup pintu. Coba tambahkan satu kata ajaib.' },
          { t: '“Aku belum bisa, jadi aku akan berlatih.”', ok: true, fb: 'Yes! Kata “belum” membuka kesempatan untuk belajar.' },
          { t: '“Berenang itu tidak penting, jadi tidak perlu belajar.”', fb: 'Kadang kita berkata begitu karena takut gagal. Tidak apa-apa takut, tapi tetap boleh mencoba.' }] },
        { q: 'Mana yang termasuk skill yang bisa dilatih?', options: [
          { t: 'Berbicara di depan kelas', ok: true, fb: 'Betul! Berbicara di depan orang bisa dilatih pelan-pelan.' },
          { t: 'Warna mata', fb: 'Warna mata adalah bawaan, bukan keterampilan.' },
          { t: 'Tanggal lahir', fb: 'Tanggal lahir tidak bisa dilatih, ya.' }] },
        { q: 'Gambarmu belum sebagus temanmu. Apa yang bisa kamu lakukan?', options: [
          { t: 'Berhenti menggambar', fb: 'Kalau berhenti, benihnya tidak sempat tumbuh.' },
          { t: 'Bertanya cara ia berlatih, lalu mencoba lagi', ok: true, fb: 'Hebat! Teman bisa jadi tempat belajar, bukan saingan.' },
          { t: 'Bilang gambarnya jelek supaya aku merasa lebih baik', fb: 'Itu melukai temanmu dan tidak membuat gambarmu berkembang.' }] }
      ],
      reflect: { q: 'Aku belum bisa …, tapi aku akan mulai dengan …', ideas: ['Belum bisa berenang, mulai belajar mengapung', 'Belum lancar membaca, mulai 10 menit sehari'] }
    },
    teen: {
      learn: [
        { h: 'Tiga lapis kemampuan', t: 'Apa yang sudah bisa kamu lakukan sendiri, apa yang sedang kamu pelajari dengan bimbingan, dan apa yang berpotensi tapi belum pernah kamu coba. Gagasan ini mirip zona perkembangan proksimal dari Vygotsky.' },
        { h: 'Dari mana potensi tumbuh', t: 'Dari minat, kekuatan, pengalaman, dan kebiasaan belajar. Keyakinanmu bertambah lewat pengalaman berhasil (mastery experience), melihat orang lain berhasil (vicarious learning), dan dukungan sekitar.' },
        { h: 'Hard skill dan soft skill', t: 'Hard skill bersifat teknis dan bisa diukur, seperti menulis script atau mengedit video. Soft skill berkaitan dengan cara berinteraksi, berkomunikasi, dan bekerja sama. Keduanya sama penting.' }
      ],
      challenge: { type: 'sort', prompt: 'Hard skill atau soft skill?', bins: ['Hard skill', 'Soft skill'], cards: [
        { t: 'Mengedit video untuk tugas kelas.', bin: 0, fb: 'Teknis, bisa dipelajari secara spesifik, dan bisa diukur.' },
        { t: 'Membagi tugas kelompok supaya semua terlibat.', bin: 1, fb: 'Ini kerja sama dan kepemimpinan.' },
        { t: 'Menulis kode program sederhana.', bin: 0, fb: 'Keterampilan teknis yang terus bisa diasah.' },
        { t: 'Menyampaikan pendapat dengan jelas saat diskusi.', bin: 1, fb: 'Komunikasi sering terlatih di kelas dan organisasi.' }] },
      quiz: [
        { q: 'Kamu diminta mengisi kolom “keterampilan” di formulir dan mendadak blank. Langkah yang paling membantu?', options: [
          { t: 'Menulis “tidak ada”', fb: 'Kemungkinan besar kamu sudah punya, hanya belum kamu sadari sebagai skill.' },
          { t: 'Mencatat hal yang bisa kulakukan sendiri, lalu mencari keterampilan di baliknya', ok: true, fb: 'Tepat. Misalnya memasak menunjukkan ketelitian dan manajemen waktu.' },
          { t: 'Menyalin jawaban teman yang terdengar paling bagus, supaya formulirnya tidak kosong', fb: 'Kemampuan setiap orang berbeda. Jawabannya ada di pengalamanmu.' }] },
        { q: 'Mana kombinasi hard skill dan soft skill yang tepat?', options: [
          { t: 'Hard skill: empati. Soft skill: coding.', fb: 'Terbalik. Coding bersifat teknis, sedangkan empati soal hubungan.' },
          { t: 'Hard skill: menyunting video. Soft skill: bekerja sama.', ok: true, fb: 'Betul. Keduanya saling melengkapi, misalnya saat membuat film bersama tim.' },
          { t: 'Hard skill: percaya diri. Soft skill: bahasa Inggris.', fb: 'Bahasa asing adalah hard skill, dan percaya diri lebih dekat ke soft skill.' }] },
        { q: 'Hasil satu tes bakat terasa tidak cocok denganmu. Apa yang sebaiknya dilakukan?', options: [
          { t: 'Berhenti mencoba bidang yang kusukai', fb: 'Satu tes atau satu penilaian tidak menentukan seluruh potensimu.' },
          { t: 'Menjadikannya bahan pertimbangan, lalu tetap mencoba dan meminta masukan', ok: true, fb: 'Ya. Masukan membantu, tapi kamu tetap penilai utama dirimu.' },
          { t: 'Mengulang tes yang sama berkali-kali sampai hasilnya sesuai dengan keinginanku', fb: 'Pengalaman nyata memberi petunjuk yang lebih kaya daripada mengejar hasil tes.' }] }
      ],
      reflect: { q: 'Pilih satu skill yang ingin kamu kembangkan. Apa target kecilmu untuk 7 hari ke depan, dan siapa yang bisa memberi masukan?', ideas: ['Public speaking, latihan 5 menit sehari', 'Menulis satu halaman setiap malam', 'Belajar mengatur waktu'] }
    }
  }
]);
