/* WORLD 3 lessons. Sumber: Booklet Series 14–18. */
CIRCLO.registerQuests([
  // ------------------------------------------------------------------ SERIES 14. FAMILY
  {
    id: 'w3-family', world: 3, title: 'Family Your Support System', source: { booklet: 'Series 14', status: 'verified' },
    npc: { name: 'Limau dan Lemon', role: 'Peri kakak beradik', fairy: ['limau', 'lemon'], color: '#dcecf5', accent: '#8fd3ff', pos: [11, 25] },
    badge: { name: 'Rumah Hangat', icon: 'home', desc: 'Merawat komunikasi dan membantu di rumah.' },
    ingat: ['Aturan yang terasa cerewet sering kali adalah cara orang tua menjaga.', 'Boleh berbeda pendapat, asal disampaikan dengan sopan.', 'Komunikasi yang sehat berjalan dua arah.'],
    story: [
      'Halo! Aku Limau. Dan aku Lemon! Kami bersaudara, tumbuh di pohon yang sama, dan… ya, sering berdebat.',
      'Kemarin Ibu Pohon melarang kami bermain di tebing. Limau langsung membentak. Lemon ngambek seharian.',
      'Malamnya angin kencang datang, dan tebing itu longsor sedikit. Baru kami paham kenapa Ibu melarang. Coba kalau kami bertanya dulu.'
    ],
    ready: ['Kami tetap boleh tidak setuju. Tapi caranya bisa lebih baik.', 'Bantu kami memilih, ya? Biar tidak berdebat lagi. Sedikit saja.'],
    outro: 'Terima kasih! Limau, giliranmu mencuci piring. Eh, bukannya giliran Lemon?',
    young: {
      learn: [
        { h: 'Penjaga pertamamu', t: 'Sejak kamu lahir, orang tua atau wali bertanggung jawab menjaga dan merawatmu. Aturan mereka sering kali adalah cara melindungi.' },
        { h: 'Boleh berbeda pendapat', t: 'Menghargai orang tua bukan berarti selalu setuju. Dengarkan alasannya, lalu sampaikan pendapatmu dengan nada tenang.' },
        { h: 'Membantu di rumah', t: 'Mencuci piring sendiri, merapikan tempat tidur, atau menyiram tanaman adalah bukti kepedulian. Tidak perlu menunggu disuruh.' }
      ],
      challenge: { type: 'sort', prompt: 'Cara ini menghargai keluarga atau belum?', bins: ['Menghargai', 'Belum menghargai'], cards: [
        { t: 'Bertanya, “Kenapa aku belum boleh, Bu?” dengan nada tenang.', bin: 0, fb: 'Bertanya membantu kita memahami alasannya.' },
        { t: 'Membanting pintu saat ditegur.', bin: 1, fb: 'Kesal itu wajar. Tenangkan diri dulu, lalu bicara.' },
        { t: 'Mencuci gelas sendiri setelah minum.', bin: 0, fb: 'Hal kecil yang meringankan pekerjaan di rumah.' },
        { t: 'Bertanya, “Hari ini Ayah capek, ya?”', bin: 0, fb: 'Menanyakan kabar juga bagian dari komunikasi dua arah.' },
        { t: 'Bermain ponsel saat diajak bicara.', bin: 1, fb: 'Coba letakkan ponsel dulu dan dengarkan.' }] },
      quiz: [
        { q: 'Kamu ingin pulang lebih sore, tapi orang tua belum mengizinkan. Apa yang sebaiknya dilakukan?', options: [
          { t: 'Pergi diam-diam dan pulang sebelum mereka menyadarinya nanti', fb: 'Mereka bisa khawatir, dan kepercayaan mereka berkurang.' },
          { t: 'Mendengarkan alasannya, lalu menyampaikan usulku dengan sopan', ok: true, fb: 'Tepat! Kamu berpendapat dan tetap menghargai.' },
          { t: 'Ngambek supaya diizinkan', fb: 'Kalau ngambek, mereka tidak tahu apa yang sebenarnya kamu butuhkan.' }] },
        { q: 'Kapan waktu yang baik untuk membicarakan masalah?', options: [
          { t: 'Saat suasana sedang tenang', ok: true, fb: 'Betul! Saat tenang, semua lebih mudah mendengarkan.' },
          { t: 'Saat sama-sama marah', fb: 'Saat marah, kata-kata mudah melukai.' },
          { t: 'Tidak perlu dibicarakan', fb: 'Kalau dipendam, mereka tidak tahu kamu sedang kesulitan.' }] },
        { q: 'Mana cara sederhana berterima kasih kepada keluarga?', options: [
          { t: 'Menunggu hari ulang tahun mereka', fb: 'Tidak perlu menunggu. Hari biasa juga bisa.' },
          { t: 'Hanya kalau mereka memberiku hadiah yang kusukai', fb: 'Banyak hal kecil setiap hari yang layak disyukuri.' },
          { t: 'Mengucapkannya untuk hal kecil, dan ikut membantu', ok: true, fb: 'Bagus! Kata dan tindakan saling melengkapi.' }] }
      ],
      reflect: { q: 'Satu hal kecil yang ingin kulakukan untuk keluargaku minggu ini…', ideas: ['Mencuci piringku sendiri', 'Bertanya kabar', 'Mengucapkan terima kasih'] }
    },
    teen: {
      learn: [
        { h: 'Kenapa terasa lebih menantang?', t: 'Di usia remaja, kamu ingin lebih mandiri dan punya pendapat sendiri. Orang tua masih merasa perlu menjaga dan mengarahkan. Gesekan di antara keduanya wajar terjadi.' },
        { h: 'Kualitas di atas jumlah', t: 'Yang menentukan bukan seberapa sering kalian berinteraksi, tapi seberapa terbuka, hangat, dan jujur komunikasinya. Pola seperti ini mendukung kesehatan mentalmu.' },
        { h: 'Dua arah', t: 'Ceritakan hal kecil tanpa menunggu ditanya. Bicarakan masalah langsung saat suasana tenang. Tanyakan juga cerita mereka. Mereka pun sedang belajar memahami caramu tumbuh.' }
      ],
      challenge: { type: 'order', prompt: 'Kamu tidak setuju dengan keputusan orang tua. Susun percakapan yang sehat.', steps: ['Tunggu sampai suasana tenang', 'Dengarkan alasan mereka lebih dulu', 'Sampaikan pendapatmu dengan nada tenang', 'Cari kesepakatan bersama', 'Ucapkan terima kasih sudah mau mendengar'], hint: 'Apa yang perlu kamu tahu sebelum menyampaikan ini?', done: 'Hasilnya belum tentu persis seperti maumu. Tapi kepercayaan di antara kalian bertambah.' },
      quiz: [
        { q: 'Ibu sering menanyakan dengan siapa kamu pergi. Sudut pandang mana yang membantu?', options: [
          { t: '“Ibu tidak percaya padaku sama sekali.”', fb: 'Mungkin terasa begitu, tapi coba tanyakan dulu alasannya.' },
          { t: '“Ini mungkin cara Ibu menjaga. Aku bisa cerita, dan bilang aku ingin dipercaya.”', ok: true, fb: 'Tepat. Kamu memahami niatnya dan tetap menyampaikan kebutuhanmu.' },
          { t: '“Lebih aman kalau aku berbohong, supaya Ibu tidak perlu khawatir dan tidak bertanya terus.”', fb: 'Kalau ketahuan, kepercayaan akan lebih sulit dibangun.' }] },
        { q: 'Mana contoh komunikasi dua arah?', options: [
          { t: 'Orang tua bicara, anak diam mendengarkan', fb: 'Itu satu arah. Suaramu juga perlu hadir.' },
          { t: 'Menceritakan semuanya ke teman, tidak pernah ke rumah', fb: 'Teman bisa membantu, tapi keluargamu jadi tidak tahu keadaanmu.' },
          { t: 'Bercerita tentang harimu, lalu bertanya tentang hari mereka', ok: true, fb: 'Ya. Kedua pihak berbagi dan mendengarkan.' }] },
        { q: 'Mengapa membantu pekerjaan rumah punya arti besar?', options: [
          { t: 'Karena meringankan beban keluarga dan melatih tanggung jawab', ok: true, fb: 'Betul. Dampaknya terasa untuk keluarga dan dirimu.' },
          { t: 'Karena supaya diberi uang', fb: 'Boleh saja diberi imbalan, tapi intinya kepedulian dan tanggung jawab.' },
          { t: 'Karena anak tidak punya pilihan selain menuruti semua perintah', fb: 'Membantu lebih bermakna saat datang dari kesadaran.' }] }
      ],
      reflect: { q: 'Satu hal yang ingin kamu ceritakan kepada orang tua atau walimu, tapi belum sempat atau belum berani…', ideas: ['Tentang tekanan di sekolah', 'Tentang cita-citaku', 'Aku ingin mulai dengan hal kecil'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 15. PERTEMANAN SEHAT
  {
    id: 'w3-friends', world: 3, title: 'Pertemanan Sehat', source: { booklet: 'Series 15', status: 'verified' },
    npc: { name: 'Jali', role: 'Peri Jagung yang punya banyak teman', fairy: 'jagung', color: '#fff0bd', accent: '#ffdf70', pos: [36, -6] },
    badge: { name: 'Tongkol Setia', icon: 'link', desc: 'Mengenali dan merawat pertemanan yang sehat.' },
    ingat: ['Respect, trust, support, honesty, listening, boundaries.', 'Teman yang jujur menegur dengan cara yang baik.', 'Kamu berhak punya circle yang membuatmu berkembang.'],
    story: [
      'Pop! Halo, teman baru! Aku Jali. Satu tongkolku berisi banyak biji, dan semuanya berpegangan.',
      'Tapi aku pernah punya teman yang membuatku capek. Setiap habis bermain, aku merasa kecil. Kalau aku sedih, katanya cuma bercanda.',
      'Aku pikir teman memang begitu. Lalu aku bertemu teman lain yang bertanya, “Kamu nyaman, tidak?” Oh… ternyata berteman bisa seringan ini.'
    ],
    ready: ['Pertemanan yang sehat ada tandanya. Yang tidak sehat juga.', 'Coba kita kenali bersama!'],
    outro: 'Hari ini aku dapat satu biji baru di tongkolku. Kamu! Pop!',
    young: {
      learn: [
        { h: 'Enam pondasi pertemanan', t: 'Respect (menghargai), trust (percaya), support (mendukung), honesty (jujur), listening (mendengarkan), dan boundaries (menghormati batas).' },
        { h: 'Kepercayaan dari hal kecil', t: 'Menepati janji, menjaga cerita teman, dan bersikap baik di depan maupun di belakangnya.' },
        { h: 'Kalau pertemanan membuatmu terluka', t: 'Teman yang mengejek lalu berkata “cuma bercanda”, memaksa, atau mengatur semuanya itu tidak sehat. Bicarakan, dan minta bantuan orang dewasa kalau sulit.' }
      ],
      challenge: { type: 'sort', prompt: 'Ini tanda pertemanan sehat atau tidak sehat?', bins: ['Sehat', 'Tidak sehat'], cards: [
        { t: 'Tetap menemani saat kamu gagal.', bin: 0, fb: 'Support berarti hadir saat senang maupun susah.' },
        { t: 'Mengejekmu, lalu bilang, “Cuma bercanda.”', bin: 1, fb: 'Kalau kamu terluka, itu bukan sekadar bercanda.' },
        { t: 'Marah kalau kamu bermain dengan teman lain.', bin: 1, fb: 'Teman yang sehat memberi ruang untuk berteman dengan siapa saja.' },
        { t: 'Menegurmu dengan baik saat kamu salah.', bin: 0, fb: 'Itu honesty. Ia peduli padamu.' },
        { t: 'Berhenti saat kamu bilang tidak nyaman.', bin: 0, fb: 'Ia menghormati batasmu.' }] },
      quiz: [
        { q: 'Temanmu menceritakan rahasia. Apa yang dilakukan teman yang bisa dipercaya?', options: [
          { t: 'Menceritakannya ke satu orang saja, asal ia berjanji tidak menyebarkannya', fb: 'Satu orang pun sudah membuka rahasianya.' },
          { t: 'Menjaganya. Kalau ada yang membahayakan, minta bantuan orang dewasa', ok: true, fb: 'Tepat! Menjaga cerita itu penting, dan keselamatan teman lebih penting lagi.' },
          { t: 'Memakainya untuk bercanda', fb: 'Itu bisa sangat melukai.' }] },
        { q: 'Temanmu bercerita sambil sedih. Mana yang disebut listening?', options: [
          { t: 'Memperhatikan dan membiarkannya selesai bercerita', ok: true, fb: 'Betul! Ia jadi merasa didengar.' },
          { t: 'Membalas chat sambil mengangguk', fb: 'Ia bisa merasa tidak dianggap penting.' },
          { t: 'Langsung bercerita tentang pengalamanku yang mirip', fb: 'Tunggu dulu. Sekarang giliran temanmu.' }] },
        { q: 'Ada teman yang sering memaksamu. Kamu sudah bicara, tapi ia mengulanginya. Lalu?', options: [
          { t: 'Menuruti saja, karena lebih baik begitu daripada ditinggal', fb: 'Kamu tidak perlu membayar pertemanan dengan rasa tidak nyaman.' },
          { t: 'Membalas memaksa', fb: 'Membalas tidak membuat pertemanan jadi sehat.' },
          { t: 'Memberi jarak pelan-pelan dan bercerita ke orang dewasa', ok: true, fb: 'Bagus! Menjaga jarak bukan berarti jahat.' }] }
      ],
      reflect: { q: 'Sebagai teman, aku sudah… dan aku ingin lebih…', ideas: ['Sudah menepati janji', 'Ingin lebih mendengarkan', 'Ingin lebih berani jujur'] }
    },
    teen: {
      learn: [
        { h: 'Trust dan respect', t: 'Kepercayaan dibangun dari konsistensi kecil: menepati janji dan tidak membocorkan cerita. Respect berarti menghargai pilihan teman tanpa memaksanya setuju atau merendahkannya.' },
        { h: 'Peer pressure', t: 'Tekanan untuk selalu mengikuti kehendak teman berkaitan dengan kepercayaan diri yang lebih rendah. Teman yang baik menghormati “tidak” dan “aku belum nyaman ngomongin itu”.' },
        { h: 'Kalau polanya tidak sehat', t: 'Sadari polanya, bicarakan bila aman, lalu beri jarak bertahap jika terus berulang. Tidak harus drastis. Cari dukungan orang tua atau guru BK kalau terasa berat.' }
      ],
      challenge: { type: 'sort', prompt: 'Pondasi mana yang terlihat dari cerita ini?', bins: ['Trust', 'Honesty', 'Boundaries'], cards: [
        { t: 'Rani tidak meneruskan cerita Sinta, walau yang lain penasaran.', bin: 0, fb: 'Cerita Sinta aman di tangan Rani.' },
        { t: 'Yoga berkata, “Menurutku candaanmu tadi menyakiti Dito.”', bin: 1, fb: 'Ia berani menyampaikan hal penting yang tidak nyaman.' },
        { t: 'Mira menerima ketika temannya ingin sendiri dulu.', bin: 2, fb: 'Ia menghormati ruang temannya.' },
        { t: 'Bagas selalu datang sesuai janji.', bin: 0, fb: 'Konsistensi kecil menumbuhkan kepercayaan.' },
        { t: 'Naya berhenti bertanya saat temannya belum nyaman bercerita.', bin: 2, fb: 'Mendengar “belum” sama pentingnya dengan mendengar cerita.' }] },
      quiz: [
        { q: 'Kamu merasa relate dengan beberapa tanda pertemanan tidak sehat. Apa langkah awal yang tepat?', options: [
          { t: 'Langsung memutus pertemanan tanpa bicara', fb: 'Tidak harus drastis, kecuali kamu merasa tidak aman.' },
          { t: 'Memperhatikan polanya: kapan aku merasa direndahkan atau dipaksa', ok: true, fb: 'Tepat. Dengan melihat polanya, keputusanmu lebih jernih.' },
          { t: 'Menganggapnya wajar karena sudah lama berteman', fb: 'Lamanya pertemanan tidak membuat perlakuan buruk jadi wajar.' }] },
        { q: 'Teman satu circle meraih prestasi, dan kamu sedikit iri. Respons yang merawat pertemanan?', options: [
          { t: 'Memberi selamat dengan tulus, dan mengakui rasa iri itu pada diri sendiri', ok: true, fb: 'Ya. Rasa irinya manusiawi, dan kamu tetap memilih mendukung.' },
          { t: 'Mencari kekurangannya', fb: 'Itu menggerogoti pertemanan dan dirimu sendiri.' },
          { t: 'Diam dan menjauh dulu sampai ia sadar sendiri bahwa aku sedang tidak nyaman', fb: 'Ia mungkin bertanya-tanya apa yang salah.' }] },
        { q: 'Teman curhat dan berkata, “Aku cuma ingin didengar.” Apa yang paling tepat?', options: [
          { t: 'Memberi lima solusi supaya cepat selesai', fb: 'Solusinya mungkin bagus, tapi belum itu yang ia butuhkan.' },
          { t: 'Bilang masalahmu lebih berat', fb: 'Perasaannya jadi terasa diperkecil.' },
          { t: 'Mendengarkan tanpa buru-buru menghakimi', ok: true, fb: 'Betul. Hadir sepenuhnya sudah merupakan bantuan.' }] }
      ],
      reflect: { q: 'Pilih satu pertemanan. Apakah perlu dibicarakan, diberi jarak, atau justru lebih kamu syukuri? Kenapa?', ideas: ['Lebih kusyukuri', 'Perlu kubicarakan baik-baik', 'Aku ingin memberi jarak dulu'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 16. BERANI PUNYA BATAS
  {
    id: 'w3-batas', world: 3, title: 'Berani Punya Batas', source: { booklet: 'Series 16', status: 'verified' },
    npc: { name: 'Legi', role: 'Peri Blewah berkulit tebal, berhati lembut', fairy: 'blewah', color: '#ffe3c2', accent: '#ffc58a', pos: [8, -38] },
    badge: { name: 'Pagar Ramah', icon: 'shield', desc: 'Berani berkata tidak dengan jelas dan sopan.' },
    ingat: ['Bilang tidak bukan berarti jahat atau egois.', 'Batasmu ada lima: waktu, privasi, fisik, komunikasi, dan emosional.', 'Kalimat singkat, jelas, dan sopan sudah cukup.'],
    story: [
      'Oh, hai. Ketuk dulu pagarnya, ya. Nah, silakan masuk. Aku Legi.',
      'Dulu aku tidak punya pagar. Semua orang boleh datang kapan saja, meminta apa saja, dan aku selalu bilang iya. Aku takut dibilang tidak asyik.',
      'Lama-lama aku habis. Lalu kubuat pagar kecil ini. Anehnya, teman yang baik malah lebih sering datang. Mereka tahu cara mengetuk.'
    ],
    ready: ['Pagar bukan untuk mengusir. Pagar memberi tahu apa yang nyaman untukku.', 'Yuk, kenali pagarmu sendiri.'],
    outro: 'Kapan pun kamu perlu berkata tidak, ingat pagarku. Kecil, jelas, dan ramah.',
    young: {
      learn: [
        { h: 'Apa itu batas?', t: 'Batas adalah tanda tentang apa yang nyaman dan tidak nyaman untukmu. Punya batas bukan berarti menjauhi semua orang.' },
        { h: 'Tubuhmu milikmu', t: 'Kamu boleh menolak sentuhan yang membuatmu tidak nyaman, dari siapa pun, termasuk kerabat atau teman dekat. Ceritakan pada orang dewasa yang kamu percaya.' },
        { h: 'Cara bilang tidak', t: '“Makasih sudah ngajak, tapi aku tidak bisa ikut.” Singkat, jelas, sopan. Kamu tidak perlu alasan panjang.' }
      ],
      challenge: { type: 'sort', prompt: 'Boleh bilang iya kalau mau, atau sebaiknya bilang tidak?', bins: ['Boleh kalau mau', 'Bilang tidak'], cards: [
        { t: 'Teman mengajak mengerjakan tugas bersama besok sore.', bin: 0, fb: 'Kalau kamu mau dan sempat, boleh saja.' },
        { t: 'Teman mengajak bolos jam terakhir.', bin: 1, fb: 'Ajakan melanggar aturan boleh ditolak dengan tegas.' },
        { t: 'Teman memaksa membuka chat pribadimu.', bin: 1, fb: 'Isi ponselmu adalah batas privasimu.' },
        { t: 'Seseorang memaksa memelukmu padahal kamu tidak nyaman.', bin: 1, fb: 'Katakan tidak, menjauh, dan ceritakan pada orang dewasa yang kamu percaya.' },
        { t: 'Teman menawarkan bekalnya untuk dicicipi.', bin: 0, fb: 'Kamu bebas memilih. Tidak mau juga tidak apa-apa.' }] },
      quiz: [
        { q: 'Temanmu mengajak main sampai malam, padahal besok ada ujian. Kamu bilang…', options: [
          { t: '“Iya deh,” walau sebenarnya aku ingin belajar di rumah', fb: 'Kebutuhanmu juga penting. Kamu boleh menolak.' },
          { t: '“Makasih, tapi malam ini aku belajar. Lain kali, ya.”', ok: true, fb: 'Bagus! Jelas dan tetap ramah.' },
          { t: '“Kamu mengganggu saja!”', fb: 'Kamu boleh menolak tanpa menyerang.' }] },
        { q: 'Ada orang yang menyentuhmu, lalu menyuruhmu merahasiakannya. Apa yang harus dilakukan?', options: [
          { t: 'Menyimpannya supaya tidak ada yang marah', fb: 'Rahasia seperti ini tidak perlu kamu jaga. Itu bukan salahmu.' },
          { t: 'Menunggu sampai terjadi lagi supaya aku lebih yakin dulu', fb: 'Jangan menunggu. Ceritakan sekarang supaya kamu aman.' },
          { t: 'Segera menceritakannya pada orang dewasa yang kupercaya', ok: true, fb: 'Tepat. Terus ceritakan sampai ada yang menolong. Kamu juga bisa menghubungi SAPA 129.' }] },
        { q: 'Kamu menolak ajakan, dan temanmu tetap baik padamu. Artinya…', options: [
          { t: 'Ia menghormati batasku', ok: true, fb: 'Betul! Teman yang baik tetap menghargaimu.' },
          { t: 'Ia tidak peduli', fb: 'Justru ia peduli, karena tidak memaksamu.' },
          { t: 'Aku harus minta maaf berkali-kali', fb: 'Tidak perlu. Menolak dengan sopan sudah cukup.' }] }
      ],
      reflect: { q: 'Kalimat “tidak” yang ingin kulatih…', ideas: ['Makasih, tapi aku tidak bisa', 'Aku tidak nyaman', 'Tolong berhenti'] }
    },
    teen: {
      learn: [
        { h: 'Kenapa sulit bilang tidak?', t: 'Keinginan diterima kelompok, rasa bersalah, takut dianggap tidak asyik, dan kebiasaan menurut sejak kecil. Itu bukan kelemahan pribadi. Itu pola yang bisa dilatih ulang.' },
        { h: 'Lima jenis batas', t: 'Waktu (istirahat dan belajar), privasi (cerita dan isi ponsel), fisik (tubuh dan jarak), komunikasi (kapan membalas), dan emosional (tidak terus menjadi tempat pelampiasan).' },
        { h: 'Tegas dan tetap hangat', t: 'Latih kalimatmu, tawarkan alternatif bila mau, dan cari teman yang sepemikiran. Batas berlaku untuk situasi tertentu dan bisa disesuaikan. “Aku tidak ingin” sudah alasan yang sah.' }
      ],
      challenge: { type: 'sort', prompt: 'Batas mana yang sedang diuji?', bins: ['Waktu', 'Privasi', 'Emosional'], cards: [
        { t: '“Udahlah, kita kan sahabat. Lihat chat-mu, dong.”', bin: 1, fb: 'Bersahabat tidak berarti semua isi ponsel harus dibuka.' },
        { t: 'Diajak begadang main game, padahal besok ujian.', bin: 0, fb: 'Kamu berhak menjaga waktu belajar dan istirahat.' },
        { t: 'Teman curhat setiap malam sampai larut dan kamu kelelahan.', bin: 2, fb: 'Kamu bisa peduli dan tetap bilang, “Aku butuh istirahat dulu.”' },
        { t: 'Ditanya terus soal masalah keluarga di depan banyak orang.', bin: 1, fb: 'Kamu tidak wajib menceritakan semuanya ke semua orang.' }] },
      quiz: [
        { q: 'Teman-teman mengajak bolos. “Gitu doang takut, tidak asyik ah.” Respons yang paling kuat?', options: [
          { t: '“Aku tidak ikut yang itu, tapi mau kalau nanti sore ngerjain tugas bareng.”', ok: true, fb: 'Tepat. Tegas, tenang, dan menawarkan alternatif.' },
          { t: '“Maaf banget, maaf ya, aku sebenarnya mau, tapi…”', fb: 'Permintaan maaf berlebihan membuat penolakanmu terdengar ragu.' },
          { t: 'Ikut sekali saja supaya tidak diejek', fb: 'Tekanan sering berulang kalau sekali berhasil.' }] },
        { q: 'Kerabat memaksa memelukmu dan berkata, “Kan cuma peluk doang.” Apa yang benar?', options: [
          { t: 'Aku harus menerima, karena menolak keluarga itu tidak sopan', fb: 'Hubungan keluarga tidak menghapus hakmu atas tubuhmu.' },
          { t: 'Aku berhak menolak, dan bisa meminta bantuan orang dewasa lain', ok: true, fb: 'Ya. Rasa tidak nyamanmu sudah alasan yang cukup.' },
          { t: 'Aku harus menjelaskan alasanku panjang lebar', fb: 'Tidak perlu. “Aku tidak nyaman” sudah jelas.' }] },
        { q: 'Mana pernyataan yang tepat tentang batasan?', options: [
          { t: 'Batasan membuat kita jadi dingin dan tertutup', fb: 'Batas yang sehat justru membantu kita tetap dekat.' },
          { t: 'Batasan harus sama untuk semua orang dan semua situasi', fb: 'Batas bisa berbeda sesuai situasi dan kenyamanan.' },
          { t: 'Batasan membantu kita dekat tanpa mengorbankan diri', ok: true, fb: 'Betul. Hubungan yang baik saling menghormati batas.' }] }
      ],
      reflect: { q: 'Batas mana yang paling sulit kamu jaga? Tulis satu kalimat penolakan yang akan kamu latih.', ideas: ['Aku butuh waktu buat diriku dulu', 'Aku tidak nyaman kalau harus begitu', 'Aku menghargaimu, tapi untuk ini aku bilang tidak'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 17. BICARA BUKAN SEKADAR KATA
  {
    id: 'w3-bicara', world: 3, title: 'Bicara Bukan Sekadar Kata', source: { booklet: 'Series 17', status: 'verified' },
    npc: { name: 'Merona', role: 'Peri Tomat yang sering disalahpahami', fairy: 'tomat', color: '#ffd2c6', accent: '#ff9c86', pos: [-40, 12] },
    badge: { name: 'Jembatan Kata', icon: 'voice', desc: 'Menyampaikan maksud dengan jelas dan mau mendengarkan.' },
    ingat: ['Yang kita maksud dan yang orang tangkap bisa berbeda.', 'Mendengarkan sama pentingnya dengan berbicara.', 'Kalau ragu, tanyakan. Jangan menebak.'],
    story: [
      'Halo, aku Merona. Kemarin aku mengirim surat daun ke sahabatku. Isinya cuma satu huruf: “P”.',
      'Ia menunggu lanjutannya sampai malam. Ia kira aku marah. Aku kira ia tidak peduli. Kami sama-sama diam seharian.',
      'Padahal aku cuma mau bilang, “Pinjam payung, ya?” Aduh… satu huruf bisa sepanjang itu ceritanya.'
    ],
    ready: ['Sejak itu aku belajar menulis pesan yang utuh.', 'Bantu aku memperbaiki pesan-pesanku, ya.'],
    outro: 'Halo! Aku Merona. Aku mau bilang terima kasih karena kamu sudah membantuku hari ini. Nah, jelas, kan?',
    young: {
      learn: [
        { h: 'Dengarkan dulu', t: 'Saat teman bicara, letakkan ponselmu dan lihat ke arahnya. Setelah itu ulangi intinya: “Jadi maksudmu…”, supaya kamu yakin tidak salah paham.' },
        { h: 'Bicara dengan jelas', t: 'Sampaikan intinya di awal. Pakai “aku merasa…” atau “menurutku…”. Nada suara dan gerak tubuhmu ikut berbicara.' },
        { h: 'Pesan yang utuh', t: 'Di chat, orang tidak mendengar nadamu. Tulis sapaan dan maksudmu dalam satu pesan, bukan hanya “P”. Baca ulang sebelum mengirim.' }
      ],
      challenge: { type: 'sort', prompt: 'Pesan ini sudah jelas atau belum?', bins: ['Sudah jelas', 'Belum jelas'], cards: [
        { t: '“P”', bin: 1, fb: 'Penerimanya bingung dan harus menunggu. Tulis langsung maksudmu.' },
        { t: '“Bu, aku pulang telat sekitar jam 5. Ada tugas kelompok di sekolah.”', bin: 0, fb: 'Ada jamnya dan ada alasannya. Ibu jadi tenang.' },
        { t: '“pulang telat”', bin: 1, fb: 'Jam berapa? Kenapa? Orang di rumah bisa khawatir.' },
        { t: '“Makasih sudah ngajak, tapi aku tidak bisa ikut kali ini, ya.”', bin: 0, fb: 'Jelas, sopan, dan tetap hangat.' },
        { t: '“Selamat sore, Bu. Saya Rian dari kelas 8B. Boleh bertanya soal tugas IPA?”', bin: 0, fb: 'Ada salam, nama, dan maksud. Cocok untuk guru.' }] },
      quiz: [
        { q: 'Temanmu bercerita, tapi kamu belum mengerti maksudnya. Apa yang sebaiknya dilakukan?', options: [
          { t: 'Pura-pura paham saja', fb: 'Nanti kamu bisa salah menanggapi.' },
          { t: 'Bertanya bagian mana yang membuatku bingung', ok: true, fb: 'Tepat! Bertanya bukan tanda kurang pintar.' },
          { t: 'Menebak sendiri artinya supaya ia tidak kesal', fb: 'Tebakan kita sering meleset.' }] },
        { q: 'Teman membalas pesanmu hanya dengan satu emoji senyum. Artinya apa?', options: [
          { t: 'Pasti ia menyindir, karena balasannya singkat', fb: 'Belum tentu. Satu emoji bisa punya banyak arti.' },
          { t: 'Pasti ia sangat senang', fb: 'Bisa jadi, tapi belum pasti juga.' },
          { t: 'Belum tentu. Kalau ragu, aku tanyakan', ok: true, fb: 'Betul! Lihat isi percakapannya, lalu tanyakan.' }] },
        { q: 'Kamu punya ide yang berbeda dari kelompokmu. Mana yang paling baik?', options: [
          { t: '“Aku punya ide lain. Boleh kusampaikan dulu?”', ok: true, fb: 'Bagus! Berani berpendapat dan tetap sopan.' },
          { t: '“Terserah deh, aku ikut saja apa kata kalian.”', fb: 'Kelompokmu jadi tidak tahu bahwa kamu punya ide.' },
          { t: '“Ide kalian jelek.”', fb: 'Itu menyerang orangnya, bukan membahas idenya.' }] }
      ],
      reflect: { q: 'Pesan yang pernah membuat orang salah paham, dan cara memperbaikinya…', ideas: ['Aku akan menulis lebih lengkap', 'Aku akan menyapa dulu', 'Aku akan bertanya kalau ragu'] }
    },
    teen: {
      learn: [
        { h: 'Mendengarkan aktif', t: 'Beri perhatian penuh pada kata dan bahasa tubuh lawan bicara, tanpa sibuk menyiapkan balasan. Keterampilan ini berkaitan dengan empati yang lebih baik dalam pertemanan.' },
        { h: 'Jelas tanpa menyerang', t: 'Letakkan inti pesan di awal dan gunakan “menurutku”. Pertanyaan yang spesifik dan terbuka, seperti “menurutmu bagaimana?”, membuat obrolan lebih dalam.' },
        { h: 'Sesuaikan dengan lawan bicara', t: 'Santai dengan teman, lebih formal dengan guru, lengkap dan jujur dengan orang tua. Itu bukan standar ganda, melainkan kepekaan sosial. Hindari mengirim pesan larut malam kecuali mendesak.' }
      ],
      challenge: { type: 'order', prompt: 'Kamu merasa temanmu salah paham dengan pesanmu. Susun langkah meluruskannya.', steps: ['Tahan dulu asumsi negatif', 'Ajak bicara secepatnya, lebih baik langsung', 'Jelaskan maksudmu dengan “aku”', 'Dengarkan bagaimana ia menangkapnya', 'Ulangi intinya untuk memastikan'], hint: 'Mana yang perlu terjadi sebelum langkah ini?', done: 'Salah paham yang diluruskan lebih awal jarang berubah menjadi masalah besar.' },
      quiz: [
        { q: 'Kamu ingin bertanya tugas ke guru lewat chat pukul 23.00. Apa yang paling tepat?', options: [
          { t: 'Mengirim “P” dulu untuk mengecek apakah guru masih bangun', fb: 'Pesannya tidak jelas, dan jamnya kurang pantas.' },
          { t: 'Menyiapkan pesan lengkap, lalu mengirimnya esok hari di jam yang wajar', ok: true, fb: 'Ya. Isi dan waktunya sama-sama menghargai penerima.' },
          { t: 'Mengirim beberapa pesan pendek berturut-turut', fb: 'Satu pesan utuh lebih mudah dipahami.' }] },
        { q: 'Kata-kata teman menyinggungmu. Mana cara yang jelas dan tidak menyerang?', options: [
          { t: 'Diam lalu menjauh tanpa penjelasan', fb: 'Ia mungkin tidak pernah tahu apa yang salah.' },
          { t: '“Kamu memang selalu kasar dan tidak pernah memikirkan orang lain.”', fb: 'Kata “selalu” terdengar seperti tuduhan.' },
          { t: '“Kata-katamu tadi menyinggungku. Aku cuma mau kamu tahu.”', ok: true, fb: 'Tepat. Jujur, singkat, dan membuka jalan untuk memperbaiki.' }] },
        { q: 'Mengapa chat lebih mudah disalahpahami daripada bicara langsung?', options: [
          { t: 'Karena nada suara dan ekspresi wajah tidak ikut terkirim', ok: true, fb: 'Betul. Untuk hal penting, bicara langsung lebih aman.' },
          { t: 'Karena orang yang memakai chat biasanya tidak jujur', fb: 'Bukan orangnya. Yang hilang adalah nada dan ekspresinya.' },
          { t: 'Karena pesan tertulis selalu lebih pendek daripada obrolan langsung', fb: 'Pesan panjang pun bisa salah ditangkap.' }] }
      ],
      reflect: { q: 'Dalam berkomunikasi, mana yang paling ingin kamu latih: mendengarkan, berpendapat, atau bertanya? Kenapa?', ideas: ['Mendengarkan tanpa menyela', 'Berani menyampaikan pendapat', 'Bertanya sebelum menyimpulkan'] }
    }
  },

  // ------------------------------------------------------------------ SERIES 18. BELAJAR MEMAHAMI
  {
    id: 'w3-memahami', world: 3, title: 'Belajar Memahami', source: { booklet: 'Series 18', status: 'verified' },
    npc: { name: 'Ungu', role: 'Peri Terong yang pendiam', fairy: 'terong', color: '#ead4f5', accent: '#cfa6f2', pos: [-36, -20] },
    badge: { name: 'Telinga Hati', icon: 'ear', desc: 'Mencoba memahami sebelum menilai.' },
    ingat: ['Kita melihat perilakunya, tapi belum tentu tahu ceritanya.', 'Dengarkan dan akui perasaannya sebelum memberi solusi.', 'Menghargai perbedaan tidak berarti harus selalu setuju.'],
    story: [
      '… Oh. Halo. Maaf, aku tadi melamun. Aku Ungu.',
      'Waktu pertama pindah ke pulau ini, aku jarang bicara. Penghuni lain berbisik, “Terong itu sombong, ya.”',
      'Lalu Jali duduk di sampingku dan bertanya, “Kamu kangen rumah?” Tidak ada yang pernah menebak itu. Aku langsung menangis.'
    ],
    ready: ['Orang yang diam belum tentu sombong. Orang yang tertawa belum tentu senang.', 'Mari belajar menebak dengan lebih lembut.'],
    outro: 'Terima kasih sudah mau tahu ceritaku. Lain kali, aku ingin mendengar ceritamu.',
    young: {
      learn: [
        { h: 'Apa itu empati?', t: 'Empati adalah mencoba memahami apa yang orang lain rasakan, walau kita tidak mengalaminya sendiri.' },
        { h: 'Reaksi orang berbeda-beda', t: 'Saat sedih, ada yang menangis, ada yang diam, ada yang bercanda. Semuanya boleh. Jangan cepat berkata, “Kamu berlebihan.”' },
        { h: 'Hargai perbedaan', t: 'Penampilan, latar belakang, minat, kemampuan, dan pendapat tiap orang bisa berbeda. Itu bukan alasan untuk mengejek atau menjauhi.' }
      ],
      challenge: { type: 'sort', prompt: 'Kalimat ini memahami atau menghakimi?', bins: ['Memahami', 'Menghakimi'], cards: [
        { t: '“Kedengarannya itu berat buat kamu.”', bin: 0, fb: 'Kamu mengakui perasaannya dulu.' },
        { t: '“Dia tidak menyapa. Pasti sombong.”', bin: 1, fb: 'Bisa saja ia lelah atau tidak melihatmu.' },
        { t: '“Mungkin ia sedang punya masalah. Aku tanya, ah.”', bin: 0, fb: 'Kamu membuka kemungkinan lain.' },
        { t: '“Gitu saja kok nangis.”', bin: 1, fb: 'Cara orang bersedih berbeda-beda.' },
        { t: '“Makananmu berbeda, ya. Ceritakan, dong!”', bin: 0, fb: 'Rasa ingin tahu yang ramah membuat orang nyaman.' }] },
      quiz: [
        { q: 'Ada teman baru yang selalu duduk sendirian saat istirahat. Apa yang mungkin ia rasakan?', options: [
          { t: 'Ia tidak suka dan tidak mau kenal kita semua', fb: 'Itu terlalu cepat disimpulkan.' },
          { t: 'Mungkin canggung atau rindu teman lamanya', ok: true, fb: 'Bisa jadi! Coba sapa dan ajak duduk bersama.' },
          { t: 'Ia merasa paling hebat', fb: 'Kita belum tahu ceritanya.' }] },
        { q: 'Temanmu bercerita bahwa ia sedih. Apa yang dikatakan lebih dulu?', options: [
          { t: '“Harusnya kamu begini saja.”', fb: 'Solusi bisa menunggu. Ia ingin dipahami dulu.' },
          { t: '“Aku pernah lebih parah, tapi biasa saja.”', fb: 'Perasaannya jadi terasa kecil.' },
          { t: '“Aku dengar. Pasti rasanya tidak enak.”', ok: true, fb: 'Tepat! Ia merasa dipahami.' }] },
        { q: 'Temanmu suka hal yang menurutmu membosankan. Sikapmu?', options: [
          { t: 'Menghargai pilihannya, walau aku tidak suka', ok: true, fb: 'Betul! Minat boleh berbeda.' },
          { t: 'Memberi tahu bahwa hobinya itu kurang keren', fb: 'Itu bisa membuatnya malu pada hal yang ia sukai.' },
          { t: 'Ikut pura-pura suka', fb: 'Tidak perlu berpura-pura. Cukup menghargai.' }] }
      ],
      reflect: { q: 'Aku pernah terlalu cepat menilai seseorang. Mungkin sebenarnya ia…', ideas: ['Sedang lelah', 'Sedang punya masalah', 'Malu untuk memulai'] }
    },
    teen: {
      learn: [
        { h: 'Otak kita cepat menilai', t: 'Kita cenderung menjelaskan perilaku orang dari sifatnya dan lupa pada situasinya. Istilahnya Fundamental Attribution Error. Kesimpulan secepat itu sering meleset.' },
        { h: 'Validasi sebelum solusi', t: 'Mulailah dengan “kedengarannya berat buat kamu”. Tidak buru-buru menghakimi adalah kunci empati, dan empati yang lebih tinggi berkaitan dengan lebih sedikit perilaku bullying.' },
        { h: 'Menghargai, bukan harus setuju', t: 'Kamu boleh berkata, “Aku punya pandangan berbeda, boleh kujelaskan?” Bahas pendapatnya, bukan pribadinya. Kalau menyangkut nilai yang penting, kamu tetap boleh menjaga batas.' }
      ],
      challenge: { type: 'sort', prompt: 'Perbedaan apa yang perlu dihargai di sini?', bins: ['Latar belakang', 'Kemampuan', 'Pendapat'], cards: [
        { t: 'Dewi selalu buru-buru pulang karena membantu usaha keluarganya.', bin: 0, fb: 'Keadaan keluarganya membentuk kebiasaannya.' },
        { t: 'Raka butuh waktu lebih lama untuk memahami rumus.', bin: 1, fb: 'Lebih lambat bukan berarti kurang berusaha.' },
        { t: 'Sinta tidak setuju dengan keputusan kelompok.', bin: 2, fb: 'Pandangan berbeda bisa memperkaya, asal disampaikan dengan tenang.' },
        { t: 'Teman baru merayakan hari besar yang berbeda darimu.', bin: 0, fb: 'Agama dan budaya adalah bagian dari latar belakang.' },
        { t: 'Bima cepat menguasai alat musik, sedangkan kamu belum.', bin: 1, fb: 'Kemampuan berbeda bukan alasan untuk merendahkan siapa pun, termasuk dirimu.' }] },
      quiz: [
        { q: 'Teman yang biasanya sabar tiba-tiba mudah marah. Respons paling empatik?', options: [
          { t: 'Membalas marahnya supaya ia sadar', fb: 'Itu menambah panas tanpa tahu penyebabnya.' },
          { t: 'Bertanya saat tenang, “Belakangan kamu kelihatan berat. Mau cerita?”', ok: true, fb: 'Tepat. Kamu memperhatikan perubahan dan membuka pintu.' },
          { t: 'Memberi tahu teman lain bahwa sifat aslinya akhirnya keluar juga sekarang', fb: 'Kamu menilai sifatnya, padahal belum tahu situasinya.' }] },
        { q: 'Mana yang termasuk menghargai perbedaan pendapat?', options: [
          { t: 'Mengubah nilai yang kupegang supaya sama', fb: 'Menghargai tidak menuntut kamu mengubah keyakinanmu.' },
          { t: 'Menganggap semua pendapat pasti benar', fb: 'Kamu tetap boleh tidak sependapat.' },
          { t: 'Mengakui haknya untuk berbeda, lalu menyampaikan pandanganku dengan sopan', ok: true, fb: 'Ya. Hormat pada orangnya, terbuka membahas pendapatnya.' }] },
        { q: 'Seorang teman terlihat tenang setelah kabar buruk. Kesimpulan yang adil?', options: [
          { t: 'Ia mungkin punya cara sendiri menghadapi perasaannya', ok: true, fb: 'Betul. Tenang di luar belum tentu tidak merasakan apa-apa.' },
          { t: 'Ia kurang peduli, karena orang yang sedih pasti menangis', fb: 'Reaksi yang berbeda bukan bukti tidak peduli.' },
          { t: 'Ia pasti sudah baik-baik saja', fb: 'Belum tentu. Kamu bisa menanyakan kabarnya.' }] }
      ],
      reflect: { q: 'Ingat satu situasi ketika kamu menilai seseorang terlalu cepat. Apa yang mungkin sebenarnya ia alami saat itu?', ideas: ['Ia sedang tertekan', 'Ia tidak bermaksud begitu', 'Aku belum pernah menanyakannya'] }
    }
  }
]);
