# CIRCLO: Journey of Growth

Game petualangan 3D edukatif berbasis web untuk usia 10–18 tahun. Tanpa proses build dan tanpa server khusus.

- **Main:** buka `http://localhost/gamecirclo/` (Laragon aktif), atau klik dua kali `index.html`.
- **Mode peninjau:** `http://localhost/gamecirclo/?dev=1` membuka semua dunia, semua baju, karakter rare, semua aksesori, dan tombol untuk melihat ending dari World Map (Dunia 8).
- **Memeriksa layar loading:** tambahkan `?loading=pagi`, `siang`, `sore`, atau `malam`. Tanpa itu, gambarnya mengikuti waktu di dalam game.

## Status isi

| Bagian | Status |
|---|---|
| Dunia 1: 4 pelajaran | Lengkap, dari Booklet Series 1–4 |
| Dunia 2: 7 pelajaran | Lengkap, dari Booklet Series 5–11 |
| Dunia 3: 5 pelajaran | Lengkap, dari Booklet Series 14–18 |
| Dunia 4: 3 pelajaran | Lengkap, dari Booklet Series 19, 20, dan 27 |
| Dunia 5: 4 pelajaran | Lengkap, dari Booklet Series 23–26 |
| Dunia 6: 4 pelajaran | Lengkap, dari Booklet Series 12, 13, 21, dan 22 |
| Dunia 7: 4 pelajaran | Lengkap, dari Booklet Series 28, 29, 30, dan 32 |
| Dunia 8: 1 pelajaran | Lengkap, dari Booklet Series 31 |
| Materi Kelip dan Pucuk: 32 topik | Semua sesuai booklet |
| Ending | Berfungsi. Terbuka otomatis setelah semua pelajaran di delapan dunia selesai |

Setiap pelajaran mencatat asalnya di `source`, misalnya `{ booklet: 'Series 5', status: 'verified' }`. Isi booklet diringkas dan ditulis ulang untuk dua tingkat usia, jadi penulis booklet tetap perlu membacanya sebelum dipakai siswa. Di `content/materi.js`, topik yang sudah sesuai booklet bertanda `verified: true`. Catatan materi draf di Settings hilang jika semua topik sudah bertanda.

Yang berbeda dari booklet dan perlu disetujui penulis:

- Saran menghubungi orang dewasa tepercaya, konselor, atau SAPA 129 pada topik keluarga, batas diri, kegagalan, bullying, cyberbullying, dan jaga diri.
- Series 21: versi 10–13 tahun hanya membahas keamanan tubuh, rahasia yang tidak aman, dan konten yang tidak sesuai usia. Pelecehan seksual, pacaran, dan pornografi hanya disebut di versi 14–18, tanpa rincian.
- Series 31: lama tidur ditulis 8–9 jam (14–18) dan sekitar 9 jam (10–13), bukan 7–9 jam. Anjuran bergerak 60 menit sehari diambil dari Fun Fact booklet itu.
- Series 30: gaya belajar ditulis sebagai cara yang boleh dicoba, bukan jenis tetap yang dimiliki seseorang.


## Struktur

```
index.html            urutan pemuatan skrip
content/worlds.js     8 dunia: warna, cerita, topik, aksesori
content/world-1.js    pelajaran Dunia 1. Dunia lain ada di world-2.js sampai world-8.js
content/wardrobe.js   pilihan avatar: kulit, rambut, baju, celana, ekspresi
content/closet.js     pilihan tambahan: gender, setelan, luaran, sepatu, sayap, tongkat
content/hadiah.js     karakter rare dan baju yang terkunci
content/fairies.js    peri buah dan sayur
content/kawan.js      delapan Kawan Lumora
content/batik.js      baju batik dan adat Jawa (gratis)
content/materi.js     materi singkat yang dibawakan Kelip dan Pucuk
content/cerita.js     cerita bercabang (10 pelajaran)
js/loading.js         layar loading pagi, siang, sore, dan malam
js/fabric.js          gambar kain dan motif
js/gear.js            bentuk pakaian, sepatu, sayap, tongkat
js/batik.js           motif batik, kebaya, beskap, jarik, blangkon
js/kawan.js           bentuk Kawan Lumora
js/rare.js            bentuk dan gambar karakter rare
js/fairies.js         tubuh peri, Kelip, dan Pucuk
js/avatar.js          tubuh avatar dan ekspresi wajah
js/mapart.js          peta Lumora, peta sekitar, dan warna lima musim
js/core.js            penyimpanan dan aturan progres
js/scenery.js         reruntuhan awal, danau, gazebo, pohon khusus, kelopak, awan, gunung, dan air terjun jauh
js/world.js           pembuat dunia dari definisi di worlds.js, musim, waktu, dan cahaya
js/growth.js          perubahan dunia setelah pelajaran selesai, dan peri tamu di cerita
js/models.js          NPC, monumen, benda
js/ui.js              menu, HUD, dialog, langkah pelajaran, peta
js/game.js            kontrol, kamera, pelajaran, ending
js/audio.js           musik, efek suara, dan suara alam (disintesis, tanpa berkas audio)
lib/, assets/fonts/   Three.js r147 (MIT), Marcellus, Nunito, Fondamento (OFL)
```

## Menambah pelajaran

1. Tambahkan nama topiknya di `topics` dalam `content/worlds.js`, dan materi singkatnya di `content/materi.js`.
2. Salin satu pelajaran di berkas dunia itu, misalnya `content/world-4.js`, lalu ganti `id`, `title`, `npc.pos`, dan isinya. `title` harus sama persis dengan nama topik.

Tidak ada kode lain yang perlu diubah. NPC, penanda, peta, lencana, jurnal, dan syarat kelulusan mengikuti data.

Isi satu pelajaran:

| Kolom | Isi |
|---|---|
| `npc` | nama, peran, `fairy` (id dari `content/fairies.js`), warna, posisi `[x, z]` |
| `story`, `ready`, `outro` | dialog NPC |
| `ingat` | tiga kalimat untuk diingat, tampil di jurnal |
| `young`, `teen` | versi 10–13 dan 14–18, masing-masing berisi `learn`, `challenge`, `quiz`, `reflect` |
| `badge` | nama, ikon (`mirror`, `stone`, `compass`, `seed`, `book`, `orb`, `heart`, `flag`, `steps`, `chat`, `flame`, `home`, `link`, `shield`, `calendar`, `wing`, `voice`, `ear`, `hand`, `star`, `phone`, `scale`, `pause`, `foot`, `search`, `key`, `leaf`, `bulb`, `clock`, `coin`, `pulse`), keterangan |

Jenis `challenge`: `pick` (pilih yang sesuai diri, tanpa jawaban salah), `sort` (kelompokkan cerita), `compass` (kompas minat), `order` (susun urutan). Jenis baru bisa ditambahkan ke `CIRCLO.challenges` di `js/ui.js`.

Posisi `[x, z]`: tengah pulau `[0, 0]`, pemain mulai di `[2, 45]`, daerah aman sekitar radius 46. Hindari sungai di sekitar `x = -22` (berkelok 7 satuan).

Dunia terbuka berurutan setelah semua topik di dunia sebelumnya selesai: lewat pelajarannya, atau lewat materi Kelip dan Pucuk jika pelajarannya belum ada. Tidak ada tugas mengumpulkan benda.

Subjudul game ada di `tagline` dalam `js/core.js` dan `<title>` di `index.html`.

## Cerita bercabang

Ada di `content/cerita.js`, dengan kunci id pelajaran. Cerita dimainkan setelah kisah pembuka peri dan sebelum materi. Setiap cerita punya 3–5 akhir. Pemain boleh kembali ke pilihan terakhir atau langsung lanjut, dan cerita tidak memengaruhi nilai. Situasinya mengikuti skenario dan pembahasan booklet, sedangkan tokoh dan percakapannya ditulis untuk game ini, jadi penulis booklet perlu membacanya. Cara menulis babak dijelaskan di awal berkas. Pelajaran tanpa cerita tetap berjalan seperti biasa.

## Dunia yang ikut berubah

Setiap pelajaran yang selesai menumbuhkan bunga, kupu-kupu, dan benda khas dunia itu di sekitar perinya, beserta jalur bunga ke arah Tugu. Jika semua pelajaran di satu dunia selesai, muncul lingkaran di sekeliling Tugu. Benda khas tiap dunia diatur di `THINGS` dalam `js/growth.js`. Perubahan mengikuti progres yang tersimpan, jadi pelajaran yang sudah selesai langsung tampak.

## XP, baju hadiah, dan karakter rare

- **XP:** 100 per pelajaran, 10 untuk setiap jawaban kuis yang tepat di percobaan pertama, 10 per materi Kelip dan Pucuk, dan 200 jika semua pelajaran di satu dunia selesai. Angkanya diatur di `xpRule` dalam `js/core.js`. XP selalu dihitung dari progres yang tersimpan, jadi progres lama ikut dihitung. Ada 15 level.
- **Baju terkunci:** sekitar 1 dari 3 setelan, atasan, luaran, dan bawahan. Setiap pelajaran membuka satu setelan atau beberapa baju lepas. Pembagiannya dihitung otomatis di `content/hadiah.js`. Sepatu, rambut, sayap, tongkat, dan hiasan tetap terbuka.
- **Karakter rare:** enam karakter (Ikan Mas, Apel Hijau, Dino Kecil) terbuka setelah semua pelajaran selesai. Datanya di `content/hadiah.js`, bentuknya di `js/rare.js`.
- Baju yang sudah dipakai sebelum fitur ini ada tetap menjadi milik pemain. Memulai petualangan baru mengunci hadiahnya lagi.

## Avatar

Pilihan ada di `content/wardrobe.js` dan `content/closet.js`, lalu otomatis muncul di menu Character. Bentuk atau motif yang benar-benar baru perlu digambar dengan kode: motif di `js/fabric.js`, bentuk di `js/gear.js`, ekspresi di `js/avatar.js`.

Gender (perempuan, laki-laki) hanya menentukan tampilan awal. Semua pakaian bisa dipakai siapa saja.

Motif baju dan celana adalah gambar asli untuk CIRCLO, tanpa logo merek atau karakter berlisensi.

## Tempat

Setiap dunia dimulai di Reruntuhan Awal dan punya dua tempat khusus. Isinya diatur di `PLACES` dalam `js/scenery.js`: `danau`, `gazebo` (`victoria`, `rotunda`, `pergola`, `paviliun`), `pohon`, `padang` (warna bunga), dan `laut` (`menara` atau `terjun` di kejauhan). Jenis pohon ada di `POHON`; `banyak` mengatur jumlah kelopak yang terbang. Semua bentuknya dibuat sendiri dengan kode. Di kualitas rendah, daun dan kelopaknya lebih sedikit. Kelopak bergerak lebih pelan jika perangkat meminta gerakan dikurangi.

## Terbang

Tombol `G` atau tombol sayap membuat avatar lepas landas. Avatar melayang di tempat sampai pemain mendarat. Di udara: `Spasi` naik, `Q` turun, `Shift` melaju, `G` mendarat. Di layar sentuh: tahan Naik atau Turun, ketuk Turun sekali untuk mendarat. Batas tinggi diatur di `CEILING` dalam `js/game.js`. Avatar tidak bisa terbang melewati tepi pulau.

## Musim

Ada lima musim: `semi`, `panas`, `hujan`, `gugur`, `dingin`. Musim berganti otomatis setelah satu hari di dalam game (8 menit bermain), atau lewat tombol di layar permainan dan di peta. Pergantian otomatis bisa dimatikan di Settings. Musim hanya mengubah suasana dan tidak memengaruhi pelajaran.

## Waktu

Satu hari terdiri dari `pagi`, `siang`, `sore`, dan `malam`, masing-masing 2 menit bermain (`PART_LENGTH` di `js/game.js`). Waktu berhenti saat menu, dialog, atau pelajaran terbuka. Ganti waktu lewat jam di bawah peta kecil atau tombol `T`. Pergantian otomatis bisa dimatikan di Settings. Warna langit dan cahaya diatur di `TIMES` dalam `js/world.js`, sedangkan warna gambar loading di `LIGHT` dalam `js/loading.js`.

## Suara

Semua suara dibuat dengan kode di `js/audio.js`, tanpa rekaman dan tanpa suara dari game lain. Setiap efek ada di daftar `S`, misalnya `benar` dan `salah` untuk jawaban soal. Suara langkah mengikuti permukaan tanah, dan suara alam mengikuti waktu, musim, dan jarak ke laut.

## Peta dan pendamping

- Peta kecil selalu tampil saat bermain. Tekan `N` atau klik peta kecil untuk membuka peta sekitar.
- Tekan `K` atau klik gambar Kelip untuk membuka materi. Kelip dan Pucuk bisa diistirahatkan di Settings.

## Panah navigasi dan Kawan Lumora

- Tekan `C` atau tombol kompas untuk membuka daftar NPC, lalu pilih satu. Nama di peta sekitar juga bisa diklik. Panah merah muda menunjuk ke NPC yang dipilih dan hilang setelah pemain sampai.
- Tanpa pilihan, panah emas menunjuk ke pelajaran berikutnya. Panah bisa dimatikan di Settings.
- Kawan Lumora ada satu di setiap dunia. Mereka membagikan satu poin materi booklet dari `content/materi.js`, lalu menawarkan materinya. Data dan dialognya di `content/kawan.js`.

## Batik Jawa

Sepuluh setelan batik di `content/batik.js` terbuka sejak awal, tanpa XP. Berkas ini dimuat setelah `content/hadiah.js` supaya tidak ikut terkunci dan tidak mengubah pembagian baju hadiah. Motifnya digambar dengan kode di `js/batik.js`.

## Data pemain

Progres dan jurnal refleksi hanya disimpan di browser perangkat (`localStorage`). Tidak ada data yang dikirim ke mana pun. Di perangkat yang dipakai bersama, pengguna berikutnya bisa membaca jurnal tersebut sampai petualangan baru dimulai.
#   g a m e - c i r c l o  
 # game-circlo
# game-circlo
