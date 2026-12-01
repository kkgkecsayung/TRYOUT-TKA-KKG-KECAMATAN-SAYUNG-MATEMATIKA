/*
 * Bank soal Tryout TKA SD - Matematika Paket 2
 * 30 soal disusun berdasarkan kisi-kisi terbaru TKA SD (Bilangan, Pengukuran & Geometri, Aljabar/Pola, Data & Peluang).
 *
 * Struktur mengikuti questions.js Paket 1:
 * - single: jawaban tunggal; answer adalah indeks opsi (mulai dari 0)
 * - multiple: pilihan ganda kompleks; answer adalah array indeks opsi
 * - true_false: answer berisi "Benar"/"Salah" untuk tiap pernyataan
 * - passageTitle dan passage: judul dan bacaan/stimulus yang ditampilkan bersama soal terkait
 *
 * File ini disiapkan sebagai bank soal Paket 2.
 * Jangan mengganti questions.js Paket 1 dengan file ini.
 */
window.TRYOUT_QUESTIONS_PAKET_2 = [
  {
    "id": 1,
    "type": "single",
    "text": "Hasil dari 4.525 - 1.875 + 2.350 adalah...",
    "options": [
      "4.900",
      "5.000",
      "5.100",
      "5.200"
    ],
    "answer": 1,
    "explanation": "Operasi penjumlahan dan pengurangan setingkat, dikerjakan dari kiri ke kanan: (4.525 - 1.875) + 2.350 = 2.650 + 2.350 = 5.000."
  },
  {
    "id": 2,
    "type": "single",
    "text": "Suhu udara di puncak gunung pada pagi hari adalah -4°C. Saat siang hari, suhunya naik sebesar 13°C. Ketika malam tiba, suhu kembali turun 7°C. Suhu udara di puncak gunung pada malam hari adalah...",
    "options": [
      "-2°C",
      "2°C",
      "4°C",
      "16°C"
    ],
    "answer": 1,
    "explanation": "Suhu awal = -4°C. Naik 13°C menjadi -4 + 13 = 9°C. Turun 7°C menjadi 9 - 7 = 2°C."
  },
  {
    "id": 3,
    "type": "true_false",
    "text": "Perhatikan pernyataan mengenai operasi hitung campuran bilangan cacah berikut!",
    "statements": [
      {
        "statement": "Hasil dari 120 + 80 : 4 × 5 adalah 250.",
        "answer": "Salah"
      }
    ],
    "answer": [
      "Salah"
    ],
    "explanation": "Pembagian dan perkalian didahulukan dari kiri: 80 : 4 = 20, lalu 20 × 5 = 100. Terakhir dijumlahkan: 120 + 100 = 220 (bukan 250)."
  },
  {
    "id": 4,
    "type": "multiple",
    "text": "Tentukan pecahan-pecahan berikut yang nilainya setara dengan 3/4! (Jawaban benar lebih dari satu)",
    "options": [
      "0,75",
      "75%",
      "9/16",
      "15/20"
    ],
    "answer": [
      0,
      1,
      3
    ],
    "explanation": "3/4 = 0,75 = 75%. Jika pembilang dan penyebut dikali 5 menjadi 15/20. Sedangkan 9/16 tidak senilai dengan 3/4."
  },
  {
    "id": 5,
    "type": "single",
    "passageTitle": "Persediaan Beras Toko Makmur",
    "passage": "Toko Makmur memiliki persediaan beras sebanyak 2,5 kuintal. Pada hari Senin, terjual 3/4 kuintal beras. Pada hari Selasa, terjual lagi 65 kg beras. Untuk menambah stok, pemilik toko membeli lagi 1,2 kuintal beras pada hari Rabu.",
    "text": "Sisa persediaan beras di Toko Makmur pada hari Rabu setelah penambahan stok adalah...",
    "options": [
      "210 kg",
      "220 kg",
      "230 kg",
      "240 kg"
    ],
    "answer": 2,
    "explanation": "Konversi ke kg (1 kuintal = 100 kg): Awal = 250 kg. Terjual Senin = 3/4 × 100 = 75 kg. Terjual Selasa = 65 kg. Tambah stok = 120 kg. Sisa = 250 - 75 - 65 + 120 = 230 kg."
  },
  {
    "id": 6,
    "type": "single",
    "passageTitle": "Persediaan Beras Toko Makmur",
    "passage": "Toko Makmur memiliki persediaan beras sebanyak 2,5 kuintal. Pada hari Senin, terjual 3/4 kuintal beras. Pada hari Selasa, terjual lagi 65 kg beras. Untuk menambah stok, pemilik toko membeli lagi 1,2 kuintal beras pada hari Rabu.",
    "text": "Jika seluruh sisa beras pada hari Rabu akan dikemas ke dalam kantong plastik berukuran 5 kg, berapa banyak kantong plastik yang dibutuhkan?",
    "options": [
      "44 kantong",
      "45 kantong",
      "46 kantong",
      "48 kantong"
    ],
    "answer": 2,
    "explanation": "Sisa beras = 230 kg. Banyak kantong plastik = 230 kg : 5 kg = 46 kantong."
  },
  {
    "id": 7,
    "type": "true_false",
    "text": "Perhatikan sifat-sifat kelipatan dan faktor bilangan berikut!",
    "statements": [
      {
        "statement": "Kelipatan Persekutuan Terkecil (KPK) dari 18 dan 24 adalah 72.",
        "answer": "Benar"
      }
    ],
    "answer": [
      "Benar"
    ],
    "explanation": "Faktorisasi prima: 18 = 2 × 3² dan 24 = 2³ × 3. KPK = 2³ × 3² = 8 × 9 = 72."
  },
  {
    "id": 8,
    "type": "multiple",
    "text": "Ibu memiliki 36 kue bolu dan 48 kue lapis yang akan dimasukkan ke dalam beberapa kotak dengan jumlah dan jenis yang sama banyak. Manakah pernyataan yang benar? (Jawaban benar lebih dari satu)",
    "options": [
      "Jumlah kotak terbanyak yang dapat dibuat Ibu adalah 12 kotak.",
      "Setiap kotak berisi 4 kue bolu.",
      "Setiap kotak berisi 4 kue lapis.",
      "Total kue di dalam setiap kotak adalah 7 buah."
    ],
    "answer": [
      0,
      2,
      3
    ],
    "explanation": "FPB dari 36 dan 48 adalah 12 (jumlah kotak maksimal). Isi tiap kotak: kue bolu = 36 : 12 = 3 buah; kue lapis = 48 : 12 = 4 buah. Total per kotak = 3 + 4 = 7 buah."
  },
  {
    "id": 9,
    "type": "single",
    "text": "Perbandingan umur Ayah dan umur Riko adalah 7 : 2. Jika selisih umur mereka adalah 30 tahun, maka umur Riko 3 tahun yang akan datang adalah...",
    "options": [
      "12 tahun",
      "15 tahun",
      "18 tahun",
      "42 tahun"
    ],
    "answer": 1,
    "explanation": "Selisih perbandingan = 7 - 2 = 5. Umur Riko sekarang = (2/5) × 30 = 12 tahun. Umur Riko 3 tahun lagi = 12 + 3 = 15 tahun."
  },
  {
    "id": 10,
    "type": "single",
    "text": "Jarak antara Kota A dan Kota B pada peta adalah 6 cm. Jika skala peta tersebut 1 : 1.500.000, maka jarak sebenarnya kedua kota adalah...",
    "options": [
      "9 km",
      "90 km",
      "900 km",
      "9.000 km"
    ],
    "answer": 1,
    "explanation": "Jarak sebenarnya = Jarak peta × Skala = 6 cm × 1.500.000 = 9.000.000 cm = 90 km."
  },
  {
    "id": 11,
    "type": "multiple",
    "passageTitle": "Perjalanan Kereta Api",
    "passage": "Sebuah kereta api berangkat dari Stasiun Tugu pukul 07.15 menuju Stasiun Gambir yang berjarak 510 km. Kereta tersebut melaju dengan kecepatan rata-rata 85 km/jam tanpa berhenti.",
    "text": "Berdasarkan informasi tersebut, manakah pernyataan yang tepat? (Jawaban benar lebih dari satu)",
    "options": [
      "Waktu tempuh perjalanan kereta api adalah 6 jam.",
      "Kereta api tiba di Stasiun Gambir pada pukul 13.15.",
      "Dalam waktu 2 jam, kereta api telah menempuh jarak 170 km.",
      "Kereta api tiba di tujuan pada pukul 14.15."
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Waktu = Jarak : Kecepatan = 510 : 85 = 6 jam. Waktu tiba = 07.15 + 6 jam = 13.15. Jarak dalam 2 jam = 85 × 2 = 170 km."
  },
  {
    "id": 12,
    "type": "true_false",
    "text": "Perhatikan pola bilangan berikut: 3, 7, 13, 21, 31, ...",
    "statements": [
      {
        "statement": "Bilangan ke-7 pada pola bilangan bertingkat tersebut adalah 57.",
        "answer": "Benar"
      }
    ],
    "answer": [
      "Benar"
    ],
    "explanation": "Selisih antar suku bertambah 2 secara berturut-turut (+4, +6, +8, +10, +12, +14). Suku ke-5 = 31, suku ke-6 = 31 + 12 = 43, suku ke-7 = 43 + 14 = 57."
  },
  {
    "id": 13,
    "type": "single",
    "text": "Sebuah taman berbentuk lingkaran memiliki diameter 28 meter. Di sekeliling taman tersebut akan ditanami pohon pucuk merah dengan jarak antar pohon 4 meter. Banyak pohon yang dibutuhkan adalah... (π = 22/7)",
    "options": [
      "11 pohon",
      "22 pohon",
      "44 pohon",
      "88 pohon"
    ],
    "answer": 1,
    "explanation": "Keliling lingkaran = π × d = (22/7) × 28 = 88 meter. Banyak pohon = Keliling : jarak = 88 : 4 = 22 pohon."
  },
  {
    "id": 14,
    "type": "single",
    "text": "Sebuah bangun gabungan terdiri dari persegi dengan panjang sisi 14 cm dan setengah lingkaran yang menempel tepat pada salah satu sisinya. Luas gabungan bangun datar tersebut adalah... (π = 22/7)",
    "options": [
      "196 cm²",
      "273 cm²",
      "350 cm²",
      "427 cm²"
    ],
    "answer": 1,
    "explanation": "Luas persegi = 14 × 14 = 196 cm². Jari-jari setengah lingkaran (r) = 14 : 2 = 7 cm. Luas setengah lingkaran = 1/2 × (22/7) × 7 × 7 = 77 cm². Luas gabungan = 196 + 77 = 273 cm²."
  },
  {
    "id": 15,
    "type": "multiple",
    "text": "Perhatikan ciri-ciri bangun datar berikut!\n1) Memiliki 4 sisi sama panjang.\n2) Sudut-sudut yang berhadapan sama besar.\n3) Kedua diagonalnya berpotongan tegak lurus dan tidak sama panjang.\n4) Memiliki 2 simetri lipat.\n\nManakah pernyataan yang benar mengenai bangun datar tersebut? (Jawaban benar lebih dari satu)",
    "options": [
      "Bangun datar yang dimaksud adalah belah ketupat.",
      "Bangun datar yang dimaksud adalah persegi.",
      "Rumus luasnya adalah 1/2 × diagonal 1 × diagonal 2.",
      "Semua sudutnya membentuk sudut siku-siku (90°)."
    ],
    "answer": [
      0,
      2
    ],
    "explanation": "Ciri-ciri tersebut adalah sifat khusus dari belah ketupat (diagonal tidak sama panjang dan sudut tidak harus 90°). Luas belah ketupat dihitung dengan 1/2 × d1 × d2."
  },
  {
    "id": 16,
    "type": "true_false",
    "passageTitle": "Akuarium Kaca Budi",
    "passage": "Budi memiliki sebuah akuarium berbentuk balok dengan ukuran panjang 60 cm, lebar 40 cm, dan tinggi 50 cm. Akuarium tersebut diisi air hingga 3/4 bagian dari tingginya.",
    "text": "Tentukan kebenaran pernyataan berikut berdasarkan ukuran akuarium Budi!",
    "statements": [
      {
        "statement": "Volume air yang berada di dalam akuarium Budi adalah 90 liter.",
        "answer": "Benar"
      }
    ],
    "answer": [
      "Benar"
    ],
    "explanation": "Volume penuh = 60 × 40 × 50 = 120.000 cm³ = 120 liter. Volume air = 3/4 × 120 liter = 90 liter."
  },
  {
    "id": 17,
    "type": "single",
    "passageTitle": "Akuarium Kaca Budi",
    "passage": "Budi memiliki sebuah akuarium berbentuk balok dengan ukuran panjang 60 cm, lebar 40 cm, dan tinggi 50 cm. Akuarium tersebut diisi air hingga 3/4 bagian dari tingginya.",
    "text": "Berapa liter air lagi yang dibutuhkan Budi agar akuarium tersebut terisi penuh?",
    "options": [
      "20 liter",
      "30 liter",
      "40 liter",
      "60 liter"
    ],
    "answer": 1,
    "explanation": "Kekurangan air = 1 - 3/4 = 1/4 bagian. 1/4 × 120 liter = 30 liter (atau 120 liter - 90 liter = 30 liter)."
  },
  {
    "id": 18,
    "type": "single",
    "text": "Sebuah kaleng susu berbentuk tabung memiliki jari-jari alas 7 cm dan tinggi 20 cm. Volume kaleng susu tersebut adalah... (π = 22/7)",
    "options": [
      "1.540 cm³",
      "2.156 cm³",
      "3.080 cm³",
      "6.160 cm³"
    ],
    "answer": 2,
    "explanation": "Volume tabung = π × r² × t = (22/7) × 7 × 7 × 20 = 154 × 20 = 3.080 cm³."
  },
  {
    "id": 19,
    "type": "multiple",
    "text": "Perhatikan sifat-sifat bangun ruang prisma tegak segitiga! Manakah pernyataan yang benar? (Jawaban benar lebih dari satu)",
    "options": [
      "Memiliki 5 buah sisi (2 sisi segitiga dan 3 sisi persegi panjang).",
      "Memiliki 9 buah rusuk.",
      "Memiliki 6 buah titik sudut.",
      "Memiliki 1 buah titik puncak."
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Prisma segitiga memiliki 5 sisi, 9 rusuk, dan 6 titik sudut. Bangun ruang yang memiliki 1 titik puncak adalah limas atau kerucut."
  },
  {
    "id": 20,
    "type": "single",
    "text": "Pada bidang koordinat Kartesius, titik A(-3, 2), B(4, 2), dan C(4, -3) merupakan tiga titik sudut dari sebuah persegi panjang ABCD. Koordinat titik D adalah...",
    "options": [
      "(-3, -3)",
      "(3, -3)",
      "(-3, 3)",
      "(-4, -3)"
    ],
    "answer": 0,
    "explanation": "Agar membentuk persegi panjang, absis (x) titik D harus sama dengan titik A (-3), dan ordinat (y) titik D harus sama dengan titik C (-3). Jadi koordinat D adalah (-3, -3)."
  },
  {
    "id": 21,
    "type": "single",
    "text": "Hasil pencerminan dari titik P(5, -4) terhadap sumbu-Y adalah...",
    "options": [
      "(-5, -4)",
      "(5, 4)",
      "(-5, 4)",
      "(-4, 5)"
    ],
    "answer": 0,
    "explanation": "Pencerminan titik (x, y) terhadap sumbu-Y menghasilkan bayangan (-x, y). Maka bayangan P(5, -4) adalah P'(-5, -4)."
  },
  {
    "id": 22,
    "type": "true_false",
    "text": "Perhatikan sudut yang terbentuk pada jarum jam dinding!",
    "statements": [
      {
        "statement": "Besar sudut terkecil yang dibentuk oleh jarum panjang dan jarum pendek pada pukul 04.00 adalah 120°.",
        "answer": "Benar"
      }
    ],
    "answer": [
      "Benar"
    ],
    "explanation": "Setiap pergeseran 1 angka pada jam bernilai 360° : 12 = 30°. Pada pukul 04.00, jarak jarum pendek (angka 4) dan jarum panjang (angka 12) adalah 4 langkah, sehingga 4 × 30° = 120°."
  },
  {
    "id": 23,
    "type": "single",
    "text": "Sebuah segitiga memiliki besar dua sudut masing-masing 45° dan 65°. Jenis segitiga tersebut berdasarkan besar sudutnya adalah...",
    "options": [
      "Segitiga siku-siku",
      "Segitiga tumpul",
      "Segitiga lancip",
      "Segitiga sama sisi"
    ],
    "answer": 2,
    "explanation": "Jumlah sudut segitiga = 180°. Sudut ketiga = 180° - (45° + 65°) = 70°. Karena ketiga sudutnya kurang dari 90° (45°, 65°, 70°), maka termasuk segitiga lancip."
  },
  {
    "id": 24,
    "type": "single",
    "passageTitle": "Data Panen Buah Desa Sukamaju",
    "passage": "Hasil panen buah di Desa Sukamaju selama tahun 2025 tercatat sebagai berikut: Mangga 45 ton, Jeruk 30 ton, Pisang 50 ton, Rambutan 25 ton, dan Durian 30 ton.",
    "text": "Rata-rata (mean) hasil panen buah di Desa Sukamaju adalah...",
    "options": [
      "34 ton",
      "35 ton",
      "36 ton",
      "38 ton"
    ],
    "answer": 2,
    "explanation": "Total hasil panen = 45 + 30 + 50 + 25 + 30 = 180 ton. Banyak jenis buah = 5. Rata-rata = 180 : 5 = 36 ton."
  },
  {
    "id": 25,
    "type": "multiple",
    "passageTitle": "Data Panen Buah Desa Sukamaju",
    "passage": "Hasil panen buah di Desa Sukamaju selama tahun 2025 tercatat sebagai berikut: Mangga 45 ton, Jeruk 30 ton, Pisang 50 ton, Rambutan 25 ton, dan Durian 30 ton.",
    "text": "Manakah pernyataan yang tepat berdasarkan data panen di atas? (Jawaban benar lebih dari satu)",
    "options": [
      "Modus hasil panen buah adalah Pisang.",
      "Selisih hasil panen tertinggi dan terendah adalah 25 ton.",
      "Persentase panen Mangga dari seluruh hasil panen adalah 25%.",
      "Median dari data hasil panen tersebut adalah 30 ton."
    ],
    "answer": [
      0,
      1,
      2,
      3
    ],
    "explanation": "Modus (terbanyak) = Pisang (50 ton). Selisih = 50 - 25 = 25 ton. Persentase Mangga = (45/180) × 100% = 25%. Data urut: 25, 30, 30, 45, 50 -> Median (nilai tengah) = 30 ton."
  },
  {
    "id": 26,
    "type": "single",
    "text": "Nilai ulangan Matematika 8 siswa kelas VI adalah sebagai berikut: 80, 75, 90, 85, 70, 95, 85, 80. Median dari data nilai tersebut adalah...",
    "options": [
      "80",
      "82,5",
      "85",
      "87,5"
    ],
    "answer": 1,
    "explanation": "Urutkan data dari terkecil: 70, 75, 80, 80, 85, 85, 90, 95. Karena jumlah data genap (8), median adalah rata-rata data ke-4 dan ke-5: (80 + 85) : 2 = 82,5."
  },
  {
    "id": 27,
    "type": "true_false",
    "text": "Perhatikan percobaan pelemparan sebuah dadu bermata 6 (angka 1 sampai 6) berikut!",
    "statements": [
      {
        "statement": "Peluang munculnya mata dadu bilangan prima pada sekali pelemparan adalah 1/2.",
        "answer": "Benar"
      }
    ],
    "answer": [
      "Benar"
    ],
    "explanation": "Ruang sampel dadu = {1, 2, 3, 4, 5, 6} (n(S) = 6). Mata dadu prima = {2, 3, 5} (n(A) = 3). Peluang = 3/6 = 1/2."
  },
  {
    "id": 28,
    "type": "single",
    "text": "Di dalam sebuah kotak terdapat 5 bola merah, 3 bola biru, dan 2 bola kuning. Jika diambil satu bola secara acak, peluang terambilnya bola berwarna biru adalah...",
    "options": [
      "0,2",
      "0,3",
      "0,5",
      "0,7"
    ],
    "answer": 1,
    "explanation": "Total bola = 5 + 3 + 2 = 10 bola. Banyak bola biru = 3. Peluang = 3/10 = 0,3."
  },
  {
    "id": 29,
    "type": "single",
    "text": "Harga sebuah tas sekolah adalah Rp160.000,00. Toko memberikan diskon sebesar 15% untuk pembelian tas tersebut. Uang yang harus dibayarkan pembeli setelah mendapat diskon adalah...",
    "options": [
      "Rp24.000,00",
      "Rp136.000,00",
      "Rp144.000,00",
      "Rp145.000,00"
    ],
    "answer": 1,
    "explanation": "Besar diskon = 15% × Rp160.000 = Rp24.000. Harga bayar = Rp160.000 - Rp24.000 = Rp136.000,00."
  },
  {
    "id": 30,
    "type": "multiple",
    "text": "Rina menabung di bank sebesar Rp800.000,00 dengan bunga tunggal 6% per tahun. Manakah pernyataan yang benar mengenai tabungan Rina? (Jawaban benar lebih dari satu)",
    "options": [
      "Bunga tabungan Rina selama 1 tahun adalah Rp48.000,00.",
      "Bunga tabungan Rina selama 6 bulan adalah Rp24.000,00.",
      "Total tabungan Rina setelah 1 tahun menjadi Rp848.000,00.",
      "Bunga tabungan Rina setiap bulannya adalah Rp6.000,00."
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Bunga 1 tahun = 6% × Rp800.000 = Rp48.000. Bunga per bulan = Rp48.000 : 12 = Rp4.000. Bunga 6 bulan = 6 × Rp4.000 = Rp24.000. Total 1 tahun = Rp800.000 + Rp48.000 = Rp848.000."
  }
];
