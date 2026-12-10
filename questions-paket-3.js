/*
 * Bank soal Tryout TKA SD - Matematika Paket 3
 * 30 soal disusun berdasarkan kisi-kisi terbaru TKA SD Kemendikdasmen (BSKAP No. 047/H/AN/2025).
 * Mencakup elemen: Bilangan, Geometri & Pengukuran, Pola/Aljabar, serta Data & Peluang.
 *
 * Struktur mengikuti questions.js Paket 1 & Paket 2:
 * - single: jawaban tunggal; answer adalah indeks opsi (mulai dari 0)
 * - multiple: pilihan ganda kompleks; answer adalah array indeks opsi
 * - true_false: answer berisi "Benar"/"Salah" untuk tiap pernyataan
 * - passageTitle dan passage: judul dan bacaan/stimulus yang ditampilkan bersama soal terkait
 *
 * File ini disiapkan sebagai bank soal Paket 3 (berbeda konteks dan variasi dari Paket 2).
 * Termasuk 4 soal HOTS pada nomor 9, 17, 23, dan 30.
 */
window.TRYOUT_QUESTIONS_PAKET_3 = [
  {
    "id": 1,
    "type": "single",
    "text": "Hasil dari 3.600 : 15 + 24 × 18 adalah...",
    "options": [
      "652",
      "672",
      "712",
      "732"
    ],
    "answer": 1,
    "explanation": "Kerjakan pembagian dan perkalian terlebih dahulu: (3.600 : 15) = 240 dan (24 × 18) = 432. Kemudian jumlahkan: 240 + 432 = 672."
  },
  {
    "id": 2,
    "type": "single",
    "text": "Dalam sebuah kompetisi sains, setiap jawaban benar diberi skor 4, jawaban salah diberi skor -2, dan soal tidak dijawab diberi skor -1. Dari 40 soal yang diberikan, Dinda berhasil menjawab 31 soal dengan benar dan 5 soal tidak dijawab. Total skor yang diperoleh Dinda adalah...",
    "options": [
      "107",
      "111",
      "115",
      "119"
    ],
    "answer": 1,
    "explanation": "Banyak soal salah = 40 - (31 + 5) = 4 soal. Total skor = (31 × 4) + (4 × -2) + (5 × -1) = 124 - 8 - 5 = 111."
  },
  {
    "id": 3,
    "type": "single",
    "text": "Urutan pecahan berikut dari yang terbesar hingga terkecil yang paling tepat adalah...",
    "options": [
      "7/8 ; 82% ; 0,85 ; 4/5",
      "7/8 ; 0,85 ; 82% ; 4/5",
      "0,85 ; 7/8 ; 82% ; 4/5",
      "4/5 ; 82% ; 0,85 ; 7/8"
    ],
    "answer": 1,
    "explanation": "Ubah ke bentuk desimal: 7/8 = 0,875; 0,85 = 0,850; 82% = 0,820; 4/5 = 0,800. Jadi urutan dari yang terbesar adalah 7/8 ; 0,85 ; 82% ; 4/5."
  },
  {
    "id": 4,
    "type": "multiple",
    "passageTitle": "Hasil Panen Ikan Lele Pak Hendra",
    "passage": "Pak Hendra memiliki dua kolam ikan lele. Pada masa panen kali ini, kolam pertama menghasilkan 1,45 kuintal ikan lele, sedangkan kolam kedua menghasilkan 1 3/5 kuintal ikan lele. Sebanyak 225 kg ikan lele langsung dijual ke pedagang pasar, dan sisanya dibagikan kepada tetangga sekitar.",
    "text": "Berdasarkan informasi panen tersebut, manakah pernyataan yang benar? (Jawaban benar lebih dari satu)",
    "options": [
      "Hasil panen kolam kedua adalah 160 kg.",
      "Total hasil panen dari kedua kolam adalah 305 kg.",
      "Sisa ikan lele yang dibagikan kepada tetangga sebanyak 80 kg.",
      "Hasil panen kolam pertama lebih banyak dibandingkan kolam kedua."
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Kolam 1 = 1,45 × 100 = 145 kg. Kolam 2 = 1,6 × 100 = 160 kg (Benar). Total panen = 145 + 160 = 305 kg (Benar). Sisa dibagikan = 305 - 225 = 80 kg (Benar). Kolam 1 lebih sedikit dari kolam 2 (Salah)."
  },
  {
    "id": 5,
    "type": "single",
    "text": "Tiga orang petugas perpustakaan memiliki jadwal piket merapikan rak buku. Kak Sinta bertugas setiap 4 hari sekali, Kak Bayu setiap 6 hari sekali, dan Kak Lala setiap 8 hari sekali. Jika pada tanggal 3 Maret 2026 mereka bertugas bersama-sama, pada tanggal berapa mereka akan bertugas bersama-sama lagi berikutnya?",
    "options": [
      "24 Maret 2026",
      "27 Maret 2026",
      "29 Maret 2026",
      "31 Maret 2026"
    ],
    "answer": 1,
    "explanation": "KPK dari 4, 6, dan 8: 4 = 2², 6 = 2 × 3, 8 = 2³. KPK = 2³ × 3 = 24 hari. Bertugas bersama lagi = 3 Maret + 24 hari = 27 Maret 2026."
  },
  {
    "id": 6,
    "type": "true_false",
    "text": "Perhatikan pernyataan mengenai faktor dan kelipatan bilangan berikut!",
    "statements": [
      {
        "statement": "Faktor Persekutuan Terbesar (FPB) dari 42, 63, dan 84 adalah 21.",
        "answer": "Benar"
      },
      {
        "statement": "Bilangan prima yang terletak di antara 20 dan 30 ada sebanyak 3 bilangan.",
        "answer": "Salah"
      }
    ],
    "answer": [
      "Benar",
      "Salah"
    ],
    "explanation": "42 = 2 × 3 × 7, 63 = 3² × 7, 84 = 2² × 3 × 7 -> FPB = 3 × 7 = 21 (Benar). Bilangan prima antara 20 dan 30 hanya ada 2, yaitu 23 dan 29 (Salah)."
  },
  {
    "id": 7,
    "type": "single",
    "text": "Uang saku Nabila dan Putri berbanding 4 : 7. Jika jumlah uang saku mereka berdua adalah Rp132.000,00, berapakah selisih uang saku mereka?",
    "options": [
      "Rp24.000,00",
      "Rp36.000,00",
      "Rp48.000,00",
      "Rp84.000,00"
    ],
    "answer": 1,
    "explanation": "Jumlah rasio = 4 + 7 = 11. Selisih rasio = 7 - 4 = 3. Selisih uang = (3/11) × Rp132.000 = 3 × Rp12.000 = Rp36.000,00."
  },
  {
    "id": 8,
    "type": "single",
    "text": "Sebuah denah gedung olahraga digambar menggunakan skala 1 : 400. Jika panjang lapangan pada denah adalah 12 cm dan lebarnya 7,5 cm, berapakah luas sebenarnya lapangan olahraga tersebut?",
    "options": [
      "360 m²",
      "720 m²",
      "1.440 m²",
      "3.600 m²"
    ],
    "answer": 2,
    "explanation": "Panjang sebenarnya = 12 cm × 400 = 4.800 cm = 48 m. Lebar sebenarnya = 7,5 cm × 400 = 3.000 cm = 30 m. Luas sebenarnya = 48 m × 30 m = 1.440 m²."
  },
  {
    "id": 9,
    "type": "multiple",
    "passageTitle": "Promo Paket Alat Tulis Koperasi Sekolah (HOTS)",
    "passage": "Koperasi Sekolah menyediakan dua pilihan paket pembelian buku tulis menjelang tahun ajaran baru:\n- Paket Hemat A: Berisi 10 buku tulis seharga Rp42.000,00.\n- Paket Super B: Berisi 15 buku tulis seharga Rp66.000,00 dengan potongan harga langsung 10% di kasir.\n\nGaluh membutuhkan tepat 30 buku tulis untuk perlengkapan belajarnya.",
    "text": "Berdasarkan penawaran tersebut, manakah pernyataan yang tepat? (Jawaban benar lebih dari satu)",
    "options": [
      "Harga satuan buku pada Paket Hemat A adalah Rp4.200,00.",
      "Harga bayar 1 paket Super B setelah potongan adalah Rp59.400,00.",
      "Membeli 3 paket Hemat A lebih murah dibandingkan membeli 2 paket Super B.",
      "Selisih biaya untuk mendapatkan 30 buku tulis antara kedua pilihan paket adalah Rp7.200,00."
    ],
    "answer": [
      0,
      1,
      3
    ],
    "explanation": "Harga 1 buku Paket A = 42.000 : 10 = Rp4.200 (Benar). Harga 1 Paket B setelah diskon 10% = 66.000 - 6.600 = Rp59.400 (Benar). Untuk 30 buku: 3 Paket A = 3 × 42.000 = Rp126.000; sedangkan 2 Paket B = 2 × 59.400 = Rp118.800 (Paket B lebih murah, sehingga opsi C Salah). Selisih biaya = 126.000 - 118.800 = Rp7.200 (Benar)."
  },
  {
    "id": 10,
    "type": "single",
    "text": "Sebuah mobil tangki mengalirkan bahan bakar ke tangki penyimpanan SPBU dengan debit 45 liter/menit. Jika pengisian berlangsung selama 1 jam 20 menit hingga tangki penuh, berapa kiloliter (kl) volume bahan bakar yang dialirkan?",
    "options": [
      "3,6 kl",
      "5,4 kl",
      "36 kl",
      "3.600 kl"
    ],
    "answer": 0,
    "explanation": "Waktu = 1 jam 20 menit = 80 menit. Volume = Debit × Waktu = 45 liter/menit × 80 menit = 3.600 liter. Karena 1 kl = 1.000 liter, maka 3.600 liter = 3,6 kl."
  },
  {
    "id": 11,
    "type": "true_false",
    "text": "Perhatikan barisan konfigurasi batang korek api membentuk pola persegi berderet: Pola ke-1 menggunakan 4 batang, Pola ke-2 menggunakan 7 batang, Pola ke-3 menggunakan 10 batang, dan seterusnya.",
    "statements": [
      {
        "statement": "Banyak batang korek api yang diperlukan untuk membuat Pola ke-12 adalah 37 batang.",
        "answer": "Benar"
      },
      {
        "statement": "Selisih banyak batang korek api antara Pola ke-10 dan Pola ke-6 adalah 15 batang.",
        "answer": "Salah"
      }
    ],
    "answer": [
      "Benar",
      "Salah"
    ],
    "explanation": "Rumus pola ke-n: Un = 3n + 1. U12 = 3(12) + 1 = 37 batang (Benar). Selisih U10 dan U6 = (10 - 6) × 3 = 12 batang, bukan 15 batang (Salah)."
  },
  {
    "id": 12,
    "type": "single",
    "text": "Sebuah lintasan lari berbentuk persegi panjang memiliki ukuran panjang 85 meter dan lebar 45 meter. Jika Fajar berlari mengelilingi lintasan tersebut sebanyak 3 putaran penuh, berapa jarak total yang ditempuh Fajar?",
    "options": [
      "260 meter",
      "390 meter",
      "520 meter",
      "780 meter"
    ],
    "answer": 3,
    "explanation": "Keliling 1 putaran = 2 × (85 + 45) = 2 × 130 = 260 meter. Jarak 3 putaran = 3 × 260 = 780 meter."
  },
  {
    "id": 13,
    "type": "single",
    "text": "Sebuah taplak meja berbentuk persegi memiliki panjang sisi 28 cm. Tepat di tengah taplak tersebut terdapat hiasan bordir berbentuk lingkaran dengan diameter yang sama dengan panjang sisi taplak. Luas bagian taplak meja di luar hiasan bordir lingkaran adalah... (π = 22/7)",
    "options": [
      "168 cm²",
      "216 cm²",
      "616 cm²",
      "784 cm²"
    ],
    "answer": 0,
    "explanation": "Luas persegi = 28 × 28 = 784 cm². Jari-jari lingkaran (r) = 28 : 2 = 14 cm. Luas lingkaran = (22/7) × 14 × 14 = 616 cm². Luas di luar lingkaran = 784 - 616 = 168 cm²."
  },
  {
    "id": 14,
    "type": "multiple",
    "text": "Perhatikan sifat-sifat bangun datar trapesium sama kaki berikut! Manakah pernyataan yang benar? (Jawaban benar lebih dari satu)",
    "options": [
      "Memiliki tepat sepasang sisi sejajar yang tidak sama panjang.",
      "Memiliki sepasang sisi miring yang sama panjang.",
      "Memiliki dua pasang sudut yang sama besar.",
      "Kedua diagonalnya berpotongan tegak lurus."
    ],
    "answer": [
      0,
      1,
      2
    ],
"explanation": "Trapesium sama kaki memiliki sepasang sisi sejajar berbeda panjang, sepasang sisi kaki sama panjang, dan dua pasang sudut berdekatan (sudut alas dan sudut atas) sama besar. Diagonalnya sama panjang tetapi tidak berpotongan tegak lurus."
},
{
"id": 15,
"type": "single",
"text": "Sebuah atap gazebo berbentuk limas segiempat beraturan dengan panjang sisi alas persegi 6 meter dan tinggi limas 4 meter. Volume ruang udara di bawah atap gazebo tersebut adalah...",
"options": [
"36 m³",
"48 m³",
"72 m³",
"144 m³"
],
"answer": 1,
"explanation": "Volume limas = 1/3 × Luas alas × tinggi = 1/3 × (6 × 6) × 4 = 1/3 × 36 × 4 = 12 × 4 = 48 m³."
},
{
"id": 16,
"type": "single",
"text": "Sebuah kardus pembungkus kado berbentuk balok memiliki panjang 30 cm, lebar 20 cm, dan tinggi 15 cm. Berapa luas minimal kertas kado yang dibutuhkan untuk membungkus seluruh permukaan luar kardus tersebut?",
"options": [
"1.350 cm²",
"2.700 cm²",
"4.500 cm²",
"9.000 cm²"
],
"answer": 1,
"explanation": "Luas permukaan balok = 2 × ((p × l) + (p × t) + (l × t)) = 2 × ((30 × 20) + (30 × 15) + (20 × 15)) = 2 × (600 + 450 + 300) = 2 × 1.350 = 2.700 cm²."
},
{
"id": 17,
"type": "true_false",
"passageTitle": "Pengemasan Kotak Jus Buah (HOTS)",
"passage": "Sebuah pabrik minuman mengemas jus buah ke dalam kotak kecil berbentuk balok berukuran panjang 6 cm, lebar 4 cm, dan tinggi 10 cm. Kotak-kotak jus tersebut akan disusun rapi ke dalam kardus besar berbentuk balok dengan ukuran bagian dalam panjang 36 cm, lebar 24 cm, dan tinggi 20 cm hingga penuh tanpa ruang kosong.",
"text": "Tentukan Benar atau Salah untuk pernyataan berikut terkait pengemasan jus tersebut!",
"statements": [
{
"statement": "Volume satu kotak jus kecil adalah 240 ml.",
"answer": "Benar"
},
{
"statement": "Jumlah maksimal kotak jus kecil yang dapat dimuat dalam satu kardus besar adalah 72 kotak.",
"answer": "Benar"
},
{
"statement": "Total volume jus dalam satu kardus besar penuh adalah 18 liter.",
"answer": "Salah"
}
],
"answer": [
"Benar",
"Benar",
"Salah"
],
"explanation": "Volume 1 kotak = 6 × 4 × 10 = 240 cm³ = 240 ml (Benar). Banyak kotak per kardus = (36:6) × (24:4) × (20:10) = 6 × 6 × 2 = 72 kotak (Benar). Total volume = 72 × 240 ml = 17.280 ml = 17,28 liter, bukan 18 liter (Salah)."
},
{
"id": 18,
"type": "single",
"text": "Sebuah topi ulang tahun berbentuk kerucut memiliki diameter alas 14 cm dan tinggi 24 cm. Volume ruang di dalam topi ulang tahun tersebut adalah... (π = 22/7)",
"options": [
"1.232 cm³",
"1.848 cm³",
"3.696 cm³",
"4.928 cm³"
],
"answer": 0,
"explanation": "Jari-jari (r) = 14 : 2 = 7 cm. Volume kerucut = 1/3 × π × r² × t = 1/3 × (22/7) × 7 × 7 × 24 = 154 × 8 = 1.232 cm³."
},
{
"id": 19,
"type": "multiple",
"text": "Perhatikan konversi satuan luas dan waktu berikut! Manakah persamaan yang bernilai benar? (Jawaban benar lebih dari satu)",
"options": [
"2,5 hektar + 1.500 m² = 26.500 m²",
"45 are - 1.200 m² = 3.300 m²",
"3 jam 25 menit + 1 jam 50 menit = 5 jam 15 menit",
"2 abad + 3 dasawarsa = 203 tahun"
],
"answer": [
0,
1,
2
],
"explanation": "2,5 ha = 25.000 m² + 1.500 m² = 26.500 m² (Benar). 45 are = 4.500 m² - 1.200 m² = 3.300 m² (Benar). 3 jam 25 menit + 1 jam 50 menit = 4 jam 75 menit = 5 jam 15 menit (Benar). 2 abad (200 th) + 3 dasawarsa (30 th) = 230 tahun, bukan 203 tahun (Salah)."
},
{
"id": 20,
"type": "single",
"text": "Pada bidang koordinat Kartesius, titik K(-2, -1), L(5, -1), dan M(3, 4) dihubungkan dengan titik N sehingga membentuk bangun datar jajar genjang KLMN. Koordinat titik N yang tepat adalah...",
"options": [
"(-4, 4)",
"(-3, 4)",
"(-2, 4)",
"(0, 4)"
],
"answer": 0,
"explanation": "Panjang sisi alas KL = 5 - (-2) = 7 satuan mendatar. Karena NM sejajar dan sama panjang dengan KL, serta ordinat N sama dengan M (y = 4), maka absis N = 3 - 7 = -4. Jadi koordinat N adalah (-4, 4)."
},
{
"id": 21,
"type": "single",
"text": "Sebuah bangun datar segiempat PQRS dicerminkan terhadap sumbu-X. Jika salah satu titik sudutnya adalah Q(-6, 5), maka koordinat bayangan titik Q' hasil pencerminan tersebut adalah...",
"options": [
"(6, 5)",
"(-6, -5)",
"(6, -5)",
"(5, -6)"
],
"answer": 1,
"explanation": "Pencerminan titik (x, y) terhadap sumbu-X menghasilkan bayangan (x, -y). Maka bayangan titik Q(-6, 5) adalah Q'(-6, -5)."
},
{
"id": 22,
"type": "true_false",
"text": "Perhatikan sifat sudut pada bangun datar segiempat berikut!",
"statements": [
{
"statement": "Jumlah seluruh sudut dalam pada bangun trapesium sembarang adalah 360°.",
"answer": "Benar"
},
{
"statement": "Pada belah ketupat ABCD, jika besar sudut A adalah 65°, maka besar sudut B yang berdekatan dengannya adalah 125°.",
"answer": "Salah"
}
],
"answer": [
"Benar",
"Salah"
],
"explanation": "Setiap segiempat memiliki jumlah sudut dalam 360° (Benar). Dua sudut berdekatan pada belah ketupat berjumlah 180°, sehingga sudut B = 180° - 65° = 115°, bukan 125° (Salah)."
},
{
"id": 23,
"type": "single",
"passageTitle": "Visualisasi Tumpukan Kubus Satuan (HOTS)",
"passage": "Arka menyusun beberapa kubus satuan yang identik di sudut ruangan yang berdinding tegak lurus sehingga membentuk bangun bertingkat:\n- Lapisan paling bawah (lantai 1) terdiri dari 3 baris dan 3 kolom penuh.\n- Lapisan kedua (lantai 2) menutupi bagian belakang dengan 2 baris dan 3 kolom.\n- Lapisan paling atas (lantai 3) hanya diletakkan 2 kubus di pojok kiri belakang.",
"text": "Jika seluruh bagian luar tumpukan kubus tersebut (termasuk bagian bawah dan sisi yang menempel dinding) akan dicat warna biru, berapa banyak kubus satuan yang tepat digunakan Arka untuk membuat susunan tersebut?",
"options": [
"15 kubus",
"16 kubus",
"17 kubus",
"18 kubus"
],
"answer": 2,
"explanation": "Hitung banyak kubus tiap lapisan: Lapisan 1 = 3 × 3 = 9 kubus. Lapisan 2 = 2 × 3 = 6 kubus. Lapisan 3 = 2 kubus. Total kubus satuan yang digunakan = 9 + 6 + 2 = 17 kubus."
},
{
"id": 24,
"type": "single",
"passageTitle": "Diagram Lingkaran Profesi Orang Tua Siswa",
"passage": "Sebuah diagram lingkaran menyajikan data pekerjaan orang tua dari 120 siswa kelas VI SD Harapan Bangsa dengan rincian sudut pusat sebagai berikut:\n- Wiraswasta: 135°\n- Pegawai Swasta: 90°\n- PNS: 60°\n- Petani: sisanya",
"text": "Berapa banyak orang tua siswa yang bekerja sebagai Petani?",
"options": [
"20 orang",
"25 orang",
"30 orang",
"35 orang"
],
"answer": 1,
"explanation": "Besar sudut Petani = 360° - (135° + 90° + 60°) = 360° - 285° = 75°. Banyak orang tua Petani = (75° / 360°) × 120 = 75 / 3 = 25 orang."
},
{
"id": 25,
"type": "multiple",
"passageTitle": "Diagram Lingkaran Profesi Orang Tua Siswa",
"passage": "Sebuah diagram lingkaran menyajikan data pekerjaan orang tua dari 120 siswa kelas VI SD Harapan Bangsa dengan rincian sudut pusat sebagai berikut:\n- Wiraswasta: 135°\n- Pegawai Swasta: 90°\n- PNS: 60°\n- Petani: 75°",
"text": "Manakah pernyataan yang benar berdasarkan diagram lingkaran tersebut? (Jawaban benar lebih dari satu)",
"options": [
"Banyak orang tua yang bekerja sebagai Wiraswasta adalah 45 orang.",
"Seperempat dari seluruh orang tua siswa bekerja sebagai Pegawai Swasta.",
"Selisih banyak orang tua yang bekerja sebagai Wiraswasta dan PNS adalah 25 orang.",
"Modus pekerjaan orang tua siswa adalah Pegawai Swasta."
],
"answer": [
0,
1,
2
],
"explanation": "Wiraswasta = (135°/360°) × 120 = 45 orang (Benar). Pegawai Swasta = 90°/360° = 1/4 bagian = 30 orang (Benar). PNS = (60°/360°) × 120 = 20 orang, selisih dengan Wiraswasta = 45 - 20 = 25 orang (Benar). Modus adalah Wiraswasta (Salah)."
},
{
"id": 26,
"type": "single",
"text": "Data berat badan (dalam kg) 11 pemain inti tim sepak bola sekolah tercatat sebagai berikut: 42, 45, 40, 44, 48, 42, 46, 43, 45, 42, 47. Modus dan median dari data berat badan tersebut berturut-turut adalah...",
"options": [
"42 kg dan 43 kg",
"42 kg dan 44 kg",
"44 kg dan 45 kg",
"45 kg dan 44 kg"
],
"answer": 1,
"explanation": "Urutkan data: 40, 42, 42, 42, 43, 44, 45, 45, 46, 47, 48. Nilai yang paling sering muncul (modus) adalah 42 (muncul 3 kali). Median dari 11 data berada pada urutan ke-6, yaitu 44."
},
{
"id": 27,
"type": "true_false",
"text": "Dalam sebuah kantong terdapat 12 kartu bernomor 1 sampai 12. Sebuah kartu diambil secara acak dengan mata tertutup.",
"statements": [
{
"statement": "Peluang terambilnya kartu bernomor kelipatan 3 adalah 1/3.",
"answer": "Benar"
},
{
"statement": "Peluang terambilnya kartu bernomor faktor dari 12 lebih kecil daripada peluang terambilnya kartu bilangan genap.",
"answer": "Salah"
}
],
"answer": [
"Benar",
"Salah"
],
"explanation": "Kelipatan 3 = {3, 6, 9, 12} -> 4/12 = 1/3 (Benar). Faktor dari 12 = {1, 2, 3, 4, 6, 12} ada 6 kartu (peluang 6/12), sama besar dengan bilangan genap {2, 4, 6, 8, 10, 12} yang juga 6 kartu (Salah)."
},
{
"id": 28,
"type": "single",
"text": "Sebuah lempeng pemutar (spinner) dibagi menjadi 8 juring sama besar yang diberi warna: 3 juring merah, 2 juring kuning, 2 juring hijau, dan 1 juring biru. Jika panah pemutar diputar satu kali, peluang panah berhenti pada warna selain merah adalah...",
"options": [
"3/8",
"1/2",
"5/8",
"3/4"
],
"answer": 2,
"explanation": "Total juring = 8. Banyak juring selain merah = 2 kuning + 2 hijau + 1 biru = 5 juring. Peluang = 5/8."
},
{
"id": 29,
"type": "single",
"text": "Data penjualan beras (dalam kg) di Toko Berkah selama 6 hari berturut-turut adalah 48 kg, 52 kg, 45 kg, 60 kg, 55 kg, dan 70 kg. Rata-rata penjualan beras setiap harinya adalah...",
"options": [
"52 kg",
"54 kg",
"55 kg",
"56 kg"
],
"answer": 2,
"explanation": "Jumlah penjualan = 48 + 52 + 45 + 60 + 55 + 70 = 330 kg. Rata-rata = 330 : 6 hari = 55 kg."
},
{
"id": 30,
"type": "single",
"passageTitle": "Evaluasi Nilai Rata-Rata Kelas (HOTS)",
"passage": "Nilai rata-rata ulangan harian IPA dari 18 siswa kelas VI-A adalah 80. Ketika nilai 2 siswa yang mengikuti ujian susulan digabungkan, rata-rata kelas meningkat menjadi 81. Diketahui selisih nilai kedua siswa susulan tersebut adalah 8 poin.",
"text": "Berapakah nilai tertinggi di antara kedua siswa yang mengikuti ujian susulan tersebut?",
"options": [
"86",
"90",
"92",
"94"
],
"answer": 3,
"explanation": "Total nilai 18 siswa = 18 × 80 = 1.440. Total nilai 20 siswa = 20 × 81 = 1.620. Jumlah nilai 2 siswa susulan = 1.620 - 1.440 = 180. Misal nilai terendah = x dan tertinggi = x + 8, maka x + (x + 8) = 180 -> 2x = 172 -> x = 86. Nilai tertinggi = 86 + 8 = 94."
}
];
