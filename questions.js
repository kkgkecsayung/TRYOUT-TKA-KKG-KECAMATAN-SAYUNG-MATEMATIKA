/*
 * Bank soal Tryout TKA SD - Matematika
 * 30 soal berdasarkan Kerangka Asesmen TKA SD Pusmendik Kemendikdasmen.
 *
 * Cakupan Materi:
 * - Bilangan (Nomor 1 - 12)
 * - Geometri dan Pengukuran (Nomor 13 - 24)
 * - Data dan Penggunaannya (Nomor 25 - 30)
 *
 * Struktur:
 * - single: jawaban tunggal; answer adalah indeks opsi (mulai dari 0)
 * - multiple: pilihan ganda kompleks; answer adalah array indeks opsi
 * - true_false: answer berisi "Benar"/"Salah" untuk tiap pernyataan
 *
 * Catatan: karena kunci jawaban disertakan di sisi klien untuk pembahasan,
 * jangan menganggap file ini sebagai sumber penilaian yang aman untuk ujian berisiko tinggi.
 */
window.TRYOUT_QUESTIONS = [
  {
    "id": 1,
    "type": "single",
    "text": "Ibu membeli 2 1/2 kg tepung terigu. Sebanyak 1,25 kg digunakan untuk membuat kue bolu, dan 3/4 kg digunakan untuk membuat gorengan. Sisa tepung terigu Ibu sekarang adalah ....",
    "options": [
      "0,25 kg",
      "0,50 kg",
      "0,75 kg",
      "1,00 kg"
    ],
    "answer": 1,
    "explanation": "Ubah semua ke bentuk desimal: 2 1/2 = 2,5 kg dan 3/4 = 0,75 kg. Sisa tepung = 2,5 - 1,25 - 0,75 = 0,50 kg."
  },
  {
    "id": 2,
    "type": "single",
    "text": "Urutan pecahan berikut dari yang nilainya paling kecil ke paling besar adalah ....",
    "options": [
      "65%; 0,7; 3/4; 4/5",
      "0,7; 65%; 4/5; 3/4",
      "3/4; 4/5; 65%; 0,7",
      "65%; 3/4; 0,7; 4/5"
    ],
    "answer": 0,
    "explanation": "Ubah ke bentuk desimal: 65% = 0,65; 0,7 = 0,70; 3/4 = 0,75; 4/5 = 0,80. Urutan dari terkecil adalah 65%; 0,7; 3/4; 4/5."
  },
  {
    "id": 3,
    "type": "single",
    "text": "Dalam rangka tahun ajaran baru, Toko Buku Ceria memberikan diskon 15% untuk pembelian paket alat tulis. Jika harga paket alat tulis sebelum diskon adalah Rp80.000,00, uang yang harus dibayar Rina adalah ....",
    "options": [
      "Rp12.000,00",
      "Rp65.000,00",
      "Rp68.000,00",
      "Rp72.000,00"
    ],
    "answer": 2,
    "explanation": "Besar diskon = 15% × Rp80.000 = Rp12.000. Harga setelah diskon = Rp80.000 - Rp12.000 = Rp68.000,00."
  },
  {
    "id": 4,
    "type": "single",
    "text": "Perpustakaan SD Harapan menerima sumbangan buku bacaan untuk 3 kelas, yaitu Kelas 6A sebanyak 28 siswa, Kelas 6B sebanyak 32 siswa, dan Kelas 6C sebanyak 36 siswa. Setiap siswa mendapatkan 3 buku. Jika 1 kardus berisi 24 buku, banyak kardus buku yang dibutuhkan adalah ....",
    "options": [
      "10 kardus",
      "11 kardus",
      "12 kardus",
      "14 kardus"
    ],
    "answer": 2,
    "explanation": "Total siswa = 28 + 32 + 36 = 96 siswa. Total buku = 96 × 3 = 288 buku. Banyak kardus = 288 : 24 = 12 kardus."
  },
  {
    "id": 5,
    "type": "single",
    "text": "Lampu hias A menyala setiap 6 detik sekali, lampu hias B menyala setiap 8 detik sekali, dan lampu hias C menyala setiap 12 detik sekali. Jika ketiga lampu menyala bersamaan pada pukul 19.15.00, ketiga lampu akan menyala bersamaan lagi pada pukul ....",
    "options": [
      "19.15.12",
      "19.15.24",
      "19.15.36",
      "19.15.48"
    ],
    "answer": 1,
    "explanation": "KPK dari 6, 8, dan 12 adalah 24. Jadi, ketiga lampu menyala bersamaan lagi 24 detik kemudian, yaitu pukul 19.15.24."
  },
  {
    "id": 6,
    "type": "single",
    "text": "Bu Sari menyiapkan paket sembako yang terdiri atas 48 kg beras, 64 bungkus mi instan, dan 80 botol minyak goreng. Ketiga barang tersebut akan dikemas ke dalam kantong sebanyak-banyaknya dengan isi setiap jenis barang sama banyak. Banyak mi instan dalam setiap kantong adalah ....",
    "options": [
      "3 bungkus",
      "4 bungkus",
      "5 bungkus",
      "16 bungkus"
    ],
    "answer": 1,
    "explanation": "FPB dari 48, 64, dan 80 adalah 16 (jumlah kantong). Banyak mi instan per kantong = 64 : 16 = 4 bungkus."
  },
  {
    "id": 7,
    "type": "single",
    "text": "Hasil dari 1.250 + 450 : 15 × 4 - 370 adalah ....",
    "options": [
      "1.000",
      "1.120",
      "1.250",
      "1.340"
    ],
    "answer": 0,
    "explanation": "Kerjakan pembagian dan perkalian terlebih dahulu dari kiri: 450 : 15 = 30, lalu 30 × 4 = 120. Kemudian 1.250 + 120 - 370 = 1.000."
  },
  {
    "id": 8,
    "type": "single",
    "text": "Perbandingan uang tabungan Dani dan Eko adalah 3 : 5. Jika selisih uang tabungan mereka adalah Rp180.000,00, jumlah uang tabungan Dani dan Eko adalah ....",
    "options": [
      "Rp270.000,00",
      "Rp450.000,00",
      "Rp540.000,00",
      "Rp720.000,00"
    ],
    "answer": 3,
    "explanation": "Selisih perbandingan = 5 - 3 = 2 bagian = Rp180.000, maka 1 bagian = Rp90.000. Jumlah perbandingan = 3 + 5 = 8 bagian. Jumlah uang = 8 × Rp90.000 = Rp720.000,00."
  },
  {
    "id": 9,
    "type": "single",
    "text": "Paman memiliki kebun seluas 2,4 hektar. Sebanyak 3/8 bagian ditanami jagung, 25% ditanami singkong, dan sisanya ditanami kacang tanah. Luas kebun yang ditanami kacang tanah adalah ....",
    "options": [
      "0,6 hektar",
      "0,9 hektar",
      "1,2 hektar",
      "1,5 hektar"
    ],
    "answer": 1,
    "explanation": "Jagung = 3/8 = 37,5%. Singkong = 25%. Sisa untuk kacang tanah = 100% - (37,5% + 25%) = 37,5% = 3/8 bagian. Luas = 3/8 × 2,4 = 0,9 hektar."
  },
  {
    "id": 10,
    "type": "multiple",
    "text": "Pilihan Ganda Kompleks — pilih semua pernyataan yang benar. Pada kegiatan Lari Sehat sejauh 10 km, Andi telah menempuh 0,4 bagian jarak, Beni menempuh 60% jarak, Citra menempuh 3/5 bagian jarak, dan Dika telah berlari sejauh 4.500 meter. Pernyataan yang benar adalah ....",
    "options": [
      "Jarak yang ditempuh Beni dan Citra sama jauh.",
      "Andi telah menempuh jarak sejauh 4 km.",
      "Dika menempuh jarak paling jauh di antara keempat anak.",
      "Sisa jarak yang harus ditempuh Dika adalah 5,5 km."
    ],
    "answer": [
      0,
      1,
      3
    ],
    "explanation": "Andi = 0,4 × 10 km = 4 km. Beni = 60% × 10 km = 6 km. Citra = 3/5 × 10 km = 6 km. Dika = 4.500 m = 4,5 km (sisa 5,5 km). Jadi opsi 0, 1, dan 3 benar."
  },
  {
    "id": 11,
    "type": "multiple",
    "text": "Pilihan Ganda Kompleks — pilih semua jawaban yang benar. Pecahan yang senilai dengan 0,36 adalah ....",
    "options": [
      "36%",
      "9/25",
      "18/50",
      "3/6"
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "0,36 = 36/100 = 36%. Jika disederhanakan dibagi 2 menjadi 18/50, dan dibagi 4 menjadi 9/25."
  },
  {
    "id": 12,
    "type": "true_false",
    "text": "Kategori Benar-Salah — tentukan kebenaran pernyataan terkait bilangan 36 dan 48 berikut.",
    "statements": [
      {
        "statement": "Faktor persekutuan terbesar (FPB) dari 36 dan 48 adalah 12.",
        "answer": "Benar"
      },
      {
        "statement": "Kelipatan persekutuan terkecil (KPK) dari 36 dan 48 adalah 96.",
        "answer": "Salah"
      },
      {
        "statement": "Bilangan 6 dan 12 merupakan faktor persekutuan dari 36 dan 48.",
        "answer": "Benar"
      }
    ],
    "answer": [
      "Benar",
      "Salah",
      "Benar"
    ],
    "explanation": "36 = 2² × 3² dan 48 = 2⁴ × 3. FPB = 2² × 3 = 12 (Benar). KPK = 2⁴ × 3² = 144, bukan 96 (Salah). 6 dan 12 habis membagi 36 dan 48 (Benar)."
  },
  {
    "id": 13,
    "type": "single",
    "text": "Sebuah taman berbentuk persegi panjang memiliki panjang 24 meter dan lebar 16 meter. Di sekeliling taman tersebut akan dipasang lampu taman dengan jarak antar lampu 4 meter. Banyak lampu yang dibutuhkan adalah ....",
    "options": [
      "18 buah",
      "20 buah",
      "24 buah",
      "96 buah"
    ],
    "answer": 1,
    "explanation": "Keliling taman = 2 × (24 + 16) = 80 meter. Banyak lampu = Keliling : jarak = 80 : 4 = 20 buah."
  },
  {
    "id": 14,
    "type": "single",
    "text": "Perhatikan sifat-sifat bangun datar berikut: (1) Memiliki empat sisi sama panjang, (2) Sudut-sudut yang berhadapan sama besar, (3) Kedua diagonalnya berpotongan tegak lurus dan tidak sama panjang. Bangun datar yang dimaksud adalah ....",
    "options": [
      "Persegi",
      "Persegi panjang",
      "Belah ketupat",
      "Trapesium sama kaki"
    ],
    "answer": 2,
    "explanation": "Belah ketupat memiliki 4 sisi sama panjang, sudut berhadapan sama besar, serta kedua diagonal berpotongan tegak lurus dengan panjang berbeda."
  },
  {
    "id": 15,
    "type": "single",
    "text": "Sebuah wadah penampungan air berbentuk balok memiliki ukuran panjang 80 cm, lebar 50 cm, dan tinggi 60 cm. Wadah tersebut baru terisi air 3/4 bagian. Volume air yang diperlukan agar wadah terisi penuh adalah ....",
    "options": [
      "60 liter",
      "180 liter",
      "240 liter",
      "300 liter"
    ],
    "answer": 0,
    "explanation": "Volume total balok = 80 × 50 × 60 = 240.000 cm³ = 240 liter. Sisa bagian yang kosong = 1 - 3/4 = 1/4 bagian. Air yang diperlukan = 1/4 × 240 = 60 liter."
  },
  {
    "id": 16,
    "type": "single",
    "text": "Ayah mengendarai sepeda motor dari Kota A ke Kota B yang berjarak 90 km dengan kecepatan rata-rata 45 km/jam. Jika Ayah berangkat pukul 07.40 dan beristirahat di jalan selama 15 menit, Ayah akan tiba di Kota B pada pukul ....",
    "options": [
      "09.40",
      "09.55",
      "10.05",
      "10.15"
    ],
    "answer": 1,
    "explanation": "Waktu tempuh = Jarak : Kecepatan = 90 : 45 = 2 jam. Total waktu perjalanan = 2 jam + 15 menit. Waktu tiba = 07.40 + 02.15 = 09.55."
  },
  {
    "id": 17,
    "type": "single",
    "text": "Sebuah truk mengangkut 2,4 ton beras, 12 kuintal gula pasir, dan 450 kg tepung terigu. Berat seluruh muatan truk tersebut adalah ....",
    "options": [
      "3.050 kg",
      "3.650 kg",
      "4.050 kg",
      "4.250 kg"
    ],
    "answer": 2,
    "explanation": "2,4 ton = 2.400 kg; 12 kuintal = 1.200 kg. Total muatan = 2.400 + 1.200 + 450 = 4.050 kg."
  },
  {
    "id": 18,
    "type": "single",
    "text": "Besar sudut terkecil yang dibentuk oleh jarum panjang dan jarum pendek pada jam dinding yang menunjukkan pukul 04.00 adalah ....",
    "options": [
      "60°",
      "90°",
      "120°",
      "150°"
    ],
    "answer": 2,
    "explanation": "Setiap pergeseran 1 angka pada jam bernilai 30°. Pada pukul 04.00, jarum menunjuk angka 12 dan 4 (berjarak 4 angka), sehingga sudutnya 4 × 30° = 120°."
  },
  {
    "id": 19,
    "type": "single",
    "text": "Sebuah papan reklame berbentuk segitiga sama kaki memiliki panjang alas 18 dm dan tinggi 12 dm. Luas papan reklame tersebut adalah ....",
    "options": [
      "54 dm²",
      "108 dm²",
      "144 dm²",
      "216 dm²"
    ],
    "answer": 1,
    "explanation": "Luas segitiga = 1/2 × alas × tinggi = 1/2 × 18 × 12 = 108 dm²."
  },
  {
    "id": 20,
    "type": "single",
    "text": "Jarak antara rumah Dika dan sekolah pada denah adalah 6 cm. Jika skala denah tersebut 1 : 25.000, jarak sebenarnya antara rumah Dika dan sekolah adalah ....",
    "options": [
      "150 meter",
      "1,5 km",
      "15 km",
      "150 km"
    ],
    "answer": 1,
    "explanation": "Jarak sebenarnya = 6 cm × 25.000 = 150.000 cm = 1.500 meter = 1,5 km."
  },
  {
    "id": 21,
    "type": "single",
    "text": "Sebuah roda sepeda memiliki jari-jari 28 cm. Jika roda tersebut berputar penuh sebanyak 10 kali, jarak lintasan yang ditempuh sepeda adalah .... (π = 22/7)",
    "options": [
      "176 cm",
      "880 cm",
      "1.760 cm",
      "2.464 cm"
    ],
    "answer": 2,
    "explanation": "Keliling roda = 2 × 22/7 × 28 = 176 cm. Jarak lintasan 10 putaran = 176 × 10 = 1.760 cm."
  },
  {
    "id": 22,
    "type": "multiple",
    "text": "Pilihan Ganda Kompleks — pilih semua pernyataan yang benar mengenai bangun ruang kubus.",
    "options": [
      "Memiliki 6 sisi berbentuk persegi yang sama luas.",
      "Memiliki 12 rusuk yang sama panjang.",
      "Memiliki 8 titik sudut.",
      "Memiliki 6 diagonal ruang."
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Kubus memiliki 6 sisi berbentuk persegi kongruen, 12 rusuk sama panjang, dan 8 titik sudut. Jumlah diagonal ruang kubus adalah 4, bukan 6."
  },
  {
    "id": 23,
    "type": "multiple",
    "text": "Pilihan Ganda Kompleks — pilih semua jawaban yang benar. Sebatang pipa air sepanjang 4,5 meter dipotong menjadi dua bagian. Potongan pertama panjangnya 185 cm. Pernyataan yang tepat adalah ....",
    "options": [
      "Panjang pipa mula-mula adalah 450 cm.",
      "Panjang potongan pipa kedua adalah 265 cm.",
      "Potongan pipa pertama lebih panjang daripada potongan kedua.",
      "Selisih panjang kedua potongan pipa adalah 80 cm."
    ],
    "answer": [
      0,
      1,
      3
    ],
    "explanation": "Panjang awal = 4,5 m = 450 cm. Potongan kedua = 450 - 185 = 265 cm (lebih panjang dari potongan pertama). Selisih = 265 - 185 = 80 cm."
  },
  {
    "id": 24,
    "type": "true_false",
    "text": "Kategori Benar-Salah — tentukan apakah pernyataan berikut sesuai dengan konsep luas dan keliling bangun datar.",
    "statements": [
      {
        "statement": "Persegi dengan panjang sisi 12 cm memiliki keliling 48 cm.",
        "answer": "Benar"
      },
      {
        "statement": "Persegi panjang berukuran 16 cm × 9 cm memiliki luas yang sama dengan persegi bersisi 12 cm.",
        "answer": "Benar"
      },
      {
        "statement": "Jika panjang sisi sebuah persegi diperbesar menjadi 2 kali lipat, luasnya juga menjadi 2 kali lipat.",
        "answer": "Salah"
      }
    ],
    "answer": [
      "Benar",
      "Benar",
      "Salah"
    ],
    "explanation": "Keliling persegi = 4 × 12 = 48 cm (Benar). Luas persegi panjang = 16 × 9 = 144 cm² dan luas persegi = 12 × 12 = 144 cm² (Benar). Jika sisi 2 kali lipat, luas menjadi 2 × 2 = 4 kali lipat (Salah)."
  },
  {
    "id": 25,
    "type": "single",
    "text": "Data penjualan buku tulis di Koperasi Sekolah selama 5 hari adalah sebagai berikut: Senin 35 buku, Selasa 42 buku, Rabu 30 buku, Kamis 48 buku, dan Jumat 45 buku. Rata-rata penjualan buku tulis setiap hari adalah ....",
    "options": [
      "38 buku",
      "40 buku",
      "42 buku",
      "45 buku"
    ],
    "answer": 1,
    "explanation": "Jumlah seluruh penjualan = 35 + 42 + 30 + 48 + 45 = 200 buku. Rata-rata = 200 : 5 = 40 buku."
  },
  {
    "id": 26,
    "type": "single",
    "text": "Hasil pendataan ekstrakurikuler yang diikuti 120 siswa kelas 6 menunjukkan: Pramuka 45 siswa, Futsal 30 siswa, Tari 25 siswa, dan sisanya mengikuti Paduan Suara. Modus dari data kegiatan ekstrakurikuler tersebut adalah ....",
    "options": [
      "Pramuka",
      "Futsal",
      "Tari",
      "Paduan Suara"
    ],
    "answer": 0,
    "explanation": "Paduan suara = 120 - (45 + 30 + 25) = 20 siswa. Data dengan frekuensi terbanyak (modus) adalah Pramuka (45 siswa)."
  },
  {
    "id": 27,
    "type": "single",
    "text": "Data berat badan (dalam kg) 9 siswa kelas 6 adalah: 34, 38, 35, 40, 36, 35, 39, 37, 36. Median dari data berat badan tersebut adalah ....",
    "options": [
      "35 kg",
      "36 kg",
      "37 kg",
      "38 kg"
    ],
    "answer": 1,
    "explanation": "Urutkan data dari terkecil: 34, 35, 35, 36, 36, 37, 38, 39, 40. Data tengah (urutan ke-5 dari 9 data) adalah 36 kg."
  },
  {
    "id": 28,
    "type": "single",
    "text": "Diagram lingkaran menunjukkan hobi 200 siswa SD Nusantara: Membaca 30%, Olahraga 40%, Melukis 15%, dan sisanya Musik. Banyak siswa yang memiliki hobi Musik adalah ....",
    "options": [
      "15 siswa",
      "25 siswa",
      "30 siswa",
      "45 siswa"
    ],
    "answer": 2,
    "explanation": "Persentase Musik = 100% - (30% + 40% + 15%) = 15%. Banyak siswa = 15% × 200 = 30 siswa."
  },
  {
    "id": 29,
    "type": "multiple",
    "text": "Pilihan Ganda Kompleks — pilih semua pernyataan yang benar. Data nilai ulangan Matematika 8 siswa adalah: 70, 80, 85, 75, 90, 80, 95, 85. Pernyataan yang sesuai dengan data tersebut adalah ....",
    "options": [
      "Selisih nilai tertinggi dan terendah adalah 25.",
      "Rata-rata nilai kedelapan siswa adalah 82,5.",
      "Banyak siswa yang mendapat nilai di atas 80 ada 4 orang.",
      "Nilai terendah yang diperoleh siswa adalah 75."
    ],
    "answer": [
      0,
      1,
      2
    ],
    "explanation": "Nilai tertinggi = 95, terendah = 70 (selisih 25). Total nilai = 660, rata-rata = 660 : 8 = 82,5. Nilai di atas 80 yaitu 85, 90, 95, 85 (ada 4 siswa)."
  },
  {
    "id": 30,
    "type": "true_false",
    "text": "Kategori Benar-Salah — tentukan kebenaran pernyataan berdasarkan data jumlah pengunjung perpustakaan berikut: Senin (24), Selasa (30), Rabu (28), Kamis (36), Jumat (22).",
    "statements": [
      {
        "statement": "Kenaikan jumlah pengunjung tertinggi terjadi pada hari Kamis.",
        "answer": "Benar"
      },
      {
        "statement": "Total pengunjung perpustakaan selama lima hari adalah 140 siswa.",
        "answer": "Benar"
      },
      {
        "statement": "Jumlah pengunjung pada hari Rabu lebih banyak daripada hari Selasa.",
        "answer": "Salah"
      }
    ],
    "answer": [
      "Benar",
      "Benar",
      "Salah"
    ],
    "explanation": "Kenaikan dari Rabu (28) ke Kamis (36) adalah +8 siswa, tertinggi dibanding hari lain (Benar). Total = 24 + 30 + 28 + 36 + 22 = 140 (Benar). Rabu (28) lebih sedikit dari Selasa (30) (Salah)."
  }
];
