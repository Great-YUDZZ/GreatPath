import type { Stage } from "@/lib/content/types";

/**
 * Python Stage 1 · Dasar Python
 * Lima lesson pertama: print, variabel, string, angka, dan satu challenge.
 */

export const pythonStage1: Stage = {
  id: "py-stage-1",
  title: "Dasar Python",
  description:
    "Kenalan dengan Python: menampilkan teks, menyimpan nilai di variabel, mengolah string dan angka, lalu menutup stage dengan challenge mini.",
  icon: "book-lesson",
  lessons: [
    {
      id: "py-1-1",
      slug: "hello-greatpath",
      title: "Hello, GreatPath!",
      summary: "Menjalankan kode pertamamu dan menampilkan teks dengan print().",
      order: 1,
      xpReward: 30,
      theory: [
        {
          type: "paragraph",
          text: "Selamat datang di GreatPath! Python adalah bahasa yang populer karena sintaksnya bersih dan mudah dibaca. Program pertamamu cukup satu baris:",
        },
        {
          type: "code",
          language: "python",
          code: `print("Halo, dunia!")`,
        },
        {
          type: "paragraph",
          text: "print() adalah fungsi bawaan Python untuk menampilkan sesuatu ke layar. Teks di dalam kurung disebut string dan wajib dibungkus tanda kutip, boleh kutip ganda atau tunggal.",
        },
        {
          type: "list",
          items: [
            "print(\"Halo\") dan print('Halo') hasilnya sama.",
            "Python peka huruf besar-kecil: Print bukan print.",
            "Setiap perintah biasanya ditulis di barisnya sendiri.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Komentar",
          text: "Baris yang diawali # adalah komentar. Python mengabaikannya. Komentar dipakai untuk catatan supaya kode mudah dipahami orang lain, termasuk dirimu nanti.",
        },
        {
          type: "code",
          language: "python",
          code: `# Ini komentar, tidak dijalankan
print("Halo")  # komentar di akhir baris juga boleh`,
        },
      ],
      exercises: [
        {
          id: "py-1-1-ex1",
          title: "Sapaan pertama",
          instructions: "Tampilkan teks `Halo, GreatPath!` menggunakan `print()`.",
          starterCode: `# Tulis kode pertamamu di sini\n`,
          solution: `print("Halo, GreatPath!")`,
          tests: [
            {
              id: "t1",
              name: "Output tepat sesuai",
              code: `assert _gp_output.strip() == "Halo, GreatPath!", f"Output harus 'Halo, GreatPath!', dapat: {_gp_output!r}"`,
            },
          ],
          hints: [
            'Gunakan print("...") dengan teks di dalam tanda kutip.',
            "Perhatikan tanda kutip penutup dan tanda seru di akhir teks.",
          ],
        },
        {
          id: "py-1-1-ex2",
          title: "Dua baris sapaan",
          instructions:
            "Tampilkan dua baris: pertama `Halo!`, kedua `Aku sedang belajar Python.`",
          starterCode: `# Gunakan dua baris print()\n`,
          solution: `print("Halo!")\nprint("Aku sedang belajar Python.")`,
          tests: [
            {
              id: "t1",
              name: "Dua baris output benar",
              code: `lines = [line.strip() for line in _gp_output.strip().splitlines()]
assert lines == ["Halo!", "Aku sedang belajar Python."], f"Output belum tepat: {lines}"`,
            },
          ],
          hints: [
            "Setiap print() menghasilkan satu baris.",
            "Urutan baris penting: Halo! dulu, baru kalimat kedua.",
          ],
        },
        {
          id: "py-1-1-ex3",
          title: "Komentar pertama",
          instructions:
            "Tulis satu komentar (diawali `#`) berisi `latihan komentar`, lalu tampilkan `Selesai!`.",
          starterCode: `# TODO: tulis komentar dan print\n`,
          solution: `# latihan komentar\nprint("Selesai!")`,
          tests: [
            {
              id: "t1",
              name: "Output benar",
              code: `assert _gp_output.strip() == "Selesai!", f"Dapat: {_gp_output!r}"`,
            },
          ],
          hints: [
            "Komentar tidak menghasilkan output apa pun.",
            'Baris kedua berisi print("Selesai!").',
          ],
        },
        {
          id: "py-1-1-quiz1",
          kind: "quiz",
          title: "Tebak output",
          instructions: "Apa yang ditampilkan kode berikut?",
          codeContext: `print("2 + 3")`,
          options: [
            { id: "a", text: "5" },
            { id: "b", text: "2 + 3" },
            { id: "c", text: "23" },
            { id: "d", text: "Error" },
          ],
          correctOptionId: "b",
          explanation:
            'Teks di dalam tanda kutip dicetak apa adanya. Python tidak menghitung "2 + 3" karena itu string, bukan ekspresi angka.',
          hints: [
            "Perhatikan tanda kutipnya.",
            "Angka di dalam string tidak dijumlahkan.",
          ],
        },
      ],
    },
    {
      id: "py-1-2",
      slug: "variabel-dan-tipe-data",
      title: "Variabel dan Tipe Data",
      summary: "Menyimpan nilai di variabel dan mengenal tipe data dasar Python.",
      order: 2,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Variabel adalah nama yang menunjuk ke sebuah nilai. Gunakan tanda = untuk mengisinya, lalu panggil namanya kapan saja.",
        },
        {
          type: "code",
          language: "python",
          code: `nama = "Yuda"
umur = 17
tinggi = 172.5
suka_coding = True

print(nama)   # Yuda
print(umur)   # 17`,
        },
        {
          type: "list",
          items: [
            "str: teks, contoh \"halo\".",
            "int: bilangan bulat, contoh 42.",
            "float: bilangan desimal, contoh 3.14.",
            "bool: True atau False.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "cek tipe",
          text: "type(nilai) memberi tahu tipe sebuah nilai. Contoh: type(10) menghasilkan <class 'int'>.",
        },
        {
          type: "code",
          language: "python",
          code: `x = 10
print(type(x))        # <class 'int'>
x = "sepuluh"
print(type(x))        # <class 'str'> · variabel boleh berganti isi`,
        },
      ],
      exercises: [
        {
          id: "py-1-2-ex1",
          title: "Biodata variabel",
          instructions:
            'Buat tiga variabel: `nama` berisi namamu (string), `umur` berisi umurmu (int), dan `tinggi` berisi tinggimu dalam cm (float). Lalu tampilkan ketiganya dengan `print()`.',
          starterCode: `# TODO: isi ketiga variabel di bawah\nnama = ...\numur = ...\ntinggi = ...\n\nprint(nama)\nprint(umur)\nprint(tinggi)\n`,
          solution: `nama = "Yuda"\numur = 17\ntinggi = 172.5\n\nprint(nama)\nprint(umur)\nprint(tinggi)`,
          tests: [
            {
              id: "t1",
              name: "nama adalah string",
              code: `assert isinstance(nama, str) and len(nama) > 0, "nama harus string dan tidak kosong"`,
            },
            {
              id: "t2",
              name: "umur adalah int",
              code: `assert isinstance(umur, int) and not isinstance(umur, bool), "umur harus int (tanpa tanda kutip)"`,
            },
            {
              id: "t3",
              name: "tinggi adalah float",
              code: `assert isinstance(tinggi, float), "tinggi harus float, contoh 172.5"`,
            },
            {
              id: "t4",
              name: "Ketiga variabel ditampilkan",
              code: `lines = _gp_output.strip().splitlines()
assert len(lines) >= 3, "print ketiga variabel"`,
            },
          ],
          hints: [
            "String memakai tanda kutip, int tanpa tanda kutip.",
            "Tinggi seperti 172.5 otomatis bertipe float.",
            "Jangan hapus baris print yang sudah disiapkan.",
          ],
        },
        {
          id: "py-1-2-ex2",
          title: "Tukar isi variabel",
          instructions:
            "Diberikan `a = 3` dan `b = 7`. Tukar isinya supaya `a` bernilai 7 dan `b` bernilai 3, lalu tampilkan keduanya.",
          starterCode: `a = 3\nb = 7\n\n# TODO: tukar isi a dan b\n\nprint(a, b)\n`,
          solution: `a = 3\nb = 7\n\na, b = b, a\n\nprint(a, b)`,
          tests: [
            {
              id: "t1",
              name: "a sekarang 7",
              code: `assert a == 7, f"a harus 7, dapat {a!r}"`,
            },
            {
              id: "t2",
              name: "b sekarang 3",
              code: `assert b == 3, f"b harus 3, dapat {b!r}"`,
            },
          ],
          hints: [
            "Python bisa menukar dua variabel sekaligus: a, b = b, a.",
            "Alternatif manual butuh variabel sementara, tapi cara sekaligus jauh lebih ringkas.",
          ],
        },
      ],
    },
    {
      id: "py-1-3",
      slug: "string-dan-f-string",
      title: "String dan f-string",
      summary: "Menggabungkan teks, menggunakan metode string, dan menyisipkan nilai dengan f-string.",
      order: 3,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "String bisa digabung dengan +, dan f-string memudahkan penyisipan nilai ke dalam teks. Cukup awali string dengan huruf f, lalu tulis variabel di dalam kurung kurawal.",
        },
        {
          type: "code",
          language: "python",
          code: `nama = "Sari"
umur = 20
print("Halo, " + nama)         # Halo, Sari
print(f"Halo, {nama}! Umur {umur}")  # f-string lebih rapi`,
        },
        {
          type: "paragraph",
          text: "Beberapa metode string yang sering dipakai:",
        },
        {
          type: "list",
          items: [
            "teks.upper() dan teks.lower(): ubah kapitalisasi.",
            "teks.strip(): hapus spasi di awal dan akhir.",
            "teks.replace(\"a\", \"b\"): ganti bagian teks.",
            "len(teks): panjang teks.",
          ],
        },
        {
          type: "code",
          language: "python",
          code: `kota = "  Denpasar  "
print(kota.strip().upper())  # DENPASAR
print(len("GreatPath"))     # 9`,
        },
      ],
      exercises: [
        {
          id: "py-1-3-ex1",
          title: "Kartu perkenalan",
          instructions:
            "Diberikan `nama = \"Budi\"` dan `kota = \"Denpasar\"`. Buat variabel `perkenalan` berisi `Halo, aku Budi dari Denpasar.` menggunakan f-string. Lalu tampilkan.",
          starterCode: `nama = "Budi"\nkota = "Denpasar"\n\n# TODO: buat perkenalan dengan f-string\nperkenalan = ...\n\nprint(perkenalan)\n`,
          solution: `nama = "Budi"\nkota = "Denpasar"\n\nperkenalan = f"Halo, aku {nama} dari {kota}."\n\nprint(perkenalan)`,
          tests: [
            {
              id: "t1",
              name: "Isi perkenalan tepat",
              code: `assert perkenalan == "Halo, aku Budi dari Denpasar.", f"Dapat: {perkenalan!r}"`,
            },
            {
              id: "t2",
              name: "Ditampilkan ke layar",
              code: `assert _gp_output.strip() == perkenalan, "print perkenalan yang sudah dibuat"`,
            },
          ],
          hints: [
            'Pola: f"Halo, aku {nama} dari {kota}."',
            "Perhatikan titik di akhir kalimat.",
          ],
        },
        {
          id: "py-1-3-ex2",
          title: "Rapikan judul",
          instructions:
            "Diberikan `judul = \"  belajar python itu seru  \"`. Buat variabel `judul_rapi` berisi judul tanpa spasi tepi dan setiap kata berawalan huruf kapital. Lalu tampilkan.",
          starterCode: `judul = "  belajar python itu seru  "\n\n# TODO: strip lalu title()\njudul_rapi = ...\n\nprint(judul_rapi)\n`,
          solution: `judul = "  belajar python itu seru  "\n\njudul_rapi = judul.strip().title()\n\nprint(judul_rapi)`,
          tests: [
            {
              id: "t1",
              name: "Judul rapi",
              code: `assert judul_rapi == "Belajar Python Itu Seru", f"Dapat: {judul_rapi!r}"`,
            },
          ],
          hints: [
            "strip() menghapus spasi di kedua ujung.",
            "title() mengubah awal setiap kata jadi kapital.",
            "Metode bisa dirantai: judul.strip().title().",
          ],
        },
      ],
    },
    {
      id: "py-1-4",
      slug: "angka-dan-operator",
      title: "Angka dan Operator",
      summary: "Aritmetika, pembagian, modulus, dan urutan operasi di Python.",
      order: 4,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Python mendukung semua operator aritmetika dasar, plus beberapa yang khas:",
        },
        {
          type: "code",
          language: "python",
          code: `print(7 + 3)    # 10
print(7 - 3)    # 4
print(7 * 3)    # 21
print(7 / 3)    # 2.333...  (selalu float)
print(7 // 3)   # 2         (pembagian bulat)
print(7 % 3)    # 1         (sisa bagi / modulus)
print(2 ** 10)  # 1024      (pangkat)`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Urutan operasi",
          text: "Kurung dulu, lalu pangkat, kali/bagi, terakhir tambah/kurang. Kalau ragu, pakai kurung supaya jelas.",
        },
        {
          type: "code",
          language: "python",
          code: `rata_rata = (80 + 90 + 75) / 3
print(rata_rata)  # 81.666...`,
        },
      ],
      exercises: [
        {
          id: "py-1-4-ex1",
          title: "Luas persegi panjang",
          instructions:
            "Diberikan `panjang = 8` dan `lebar = 5`. Hitung luas dan simpan di variabel `luas`, lalu keliling di `keliling`.",
          starterCode: `panjang = 8\nlebar = 5\n\n# TODO: hitung luas dan keliling\nluas = ...\nkeliling = ...\n\nprint(luas, keliling)\n`,
          solution: `panjang = 8\nlebar = 5\n\nluas = panjang * lebar\nkeliling = 2 * (panjang + lebar)\n\nprint(luas, keliling)`,
          tests: [
            {
              id: "t1",
              name: "Luas benar",
              code: `assert luas == 40, f"luas harus 40, dapat {luas!r}"`,
            },
            {
              id: "t2",
              name: "Keliling benar",
              code: `assert keliling == 26, f"keliling harus 26, dapat {keliling!r}"`,
            },
          ],
          hints: [
            "Luas = panjang * lebar.",
            "Keliling = 2 * (panjang + lebar).",
          ],
        },
        {
          id: "py-1-4-ex2",
          title: "Bagi kue rata",
          instructions:
            "Ada `jumlah_kue = 17` dan `jumlah_anak = 5`. Hitung `dapat` (bagian bulat tiap anak) dan `sisa` (kue yang tersisa) memakai // dan %.",
          starterCode: `jumlah_kue = 17\njumlah_anak = 5\n\n# TODO: pakai // dan %\ndapat = ...\nsisa = ...\n\nprint(dapat, sisa)\n`,
          solution: `jumlah_kue = 17\njumlah_anak = 5\n\ndapat = jumlah_kue // jumlah_anak\nsisa = jumlah_kue % jumlah_anak\n\nprint(dapat, sisa)`,
          tests: [
            {
              id: "t1",
              name: "Bagian per anak benar",
              code: `assert dapat == 3, f"dapat harus 3, dapat {dapat!r}"`,
            },
            {
              id: "t2",
              name: "Sisa benar",
              code: `assert sisa == 2, f"sisa harus 2, dapat {sisa!r}"`,
            },
          ],
          hints: [
            "17 // 5 menghasilkan berapa bagian utuh.",
            "17 % 5 menghasilkan sisanya.",
          ],
        },
        {
          id: "py-1-4-ex3",
          title: "Rata-rata nilai",
          instructions:
            "Diberikan tiga nilai: `n1 = 80`, `n2 = 90`, `n3 = 75`. Hitung rata-ratanya di variabel `rata_rata` (hasil harus desimal).",
          starterCode: `n1 = 80\nn2 = 90\nn3 = 75\n\n# TODO: hitung rata-rata\nrata_rata = ...\n\nprint(rata_rata)\n`,
          solution: `n1 = 80\nn2 = 90\nn3 = 75\n\nrata_rata = (n1 + n2 + n3) / 3\n\nprint(rata_rata)`,
          tests: [
            {
              id: "t1",
              name: "Rata-rata benar",
              code: `assert abs(rata_rata - 81.66666666666667) < 1e-9, f"Dapat: {rata_rata!r}"`,
            },
            {
              id: "t2",
              name: "Hasilnya desimal",
              code: `assert isinstance(rata_rata, float), "Pakai / agar hasilnya float, bukan //"`,
            },
          ],
          hints: [
            "Jumlahkan ketiga nilai dulu, baru bagi jumlah nilainya.",
            "Gunakan / bukan // supaya hasilnya desimal.",
          ],
        },
      ],
    },
    {
      id: "py-1-5",
      slug: "challenge-dasar",
      title: "Challenge: Dasar-Dasar",
      summary: "Campuran semua materi stage 1: praktik tanpa teori, langsung kerjakan.",
      order: 5,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Tidak ada materi baru di lesson ini. Ini challenge untuk menguji pemahamanmu tentang print, variabel, string, dan angka. Baca instruksi tiap soal dengan teliti.",
        },
        {
          type: "callout",
          tone: "success",
          title: "Tips",
          text: "Kalau bingung, cek lagi hint atau buka lesson sebelumnya. Yang penting jangan menyerah di percobaan pertama.",
        },
      ],
      exercises: [
        {
          id: "py-1-5-ex1",
          title: "Konversi suhu",
          instructions:
            "Diberikan `suhu_celsius = 25`. Hitung suhu Fahrenheit dengan rumus `celsius * 9 / 5 + 32`, simpan di `suhu_fahrenheit`, lalu tampilkan kalimat `25 derajat Celsius = 77.0 derajat Fahrenheit` memakai f-string.",
          starterCode: `suhu_celsius = 25\n\n# TODO: konversi dan tampilkan\nsuhu_fahrenheit = ...\n`,
          solution: `suhu_celsius = 25\n\nsuhu_fahrenheit = suhu_celsius * 9 / 5 + 32\n\nprint(f"{suhu_celsius} derajat Celsius = {suhu_fahrenheit} derajat Fahrenheit")`,
          tests: [
            {
              id: "t1",
              name: "Nilai Fahrenheit benar",
              code: `assert suhu_fahrenheit == 77.0, f"Dapat: {suhu_fahrenheit!r}"`,
            },
            {
              id: "t2",
              name: "Kalimat ditampilkan",
              code: `assert "77.0" in _gp_output and "25" in _gp_output, f"Output: {_gp_output!r}"`,
            },
          ],
          hints: [
            "Operasi dikerjakan dari kiri ke kanan: celsius * 9 dulu, baru / 5, lalu + 32.",
            'f"{suhu_celsius} derajat Celsius = {suhu_fahrenheit} derajat Fahrenheit"',
          ],
        },
        {
          id: "py-1-5-ex2",
          title: "Struk belanja",
          instructions:
            "Diberikan `harga = 15000`, `jumlah = 3`, dan `diskon = 0.1`. Hitung total bayar: harga dikali jumlah, lalu dipotong diskon 10%. Simpan di `total`, lalu tampilkan `Total bayar: Rp40500.0`.",
          starterCode: `harga = 15000\njumlah = 3\ndiskon = 0.1\n\n# TODO: hitung total setelah diskon\ntotal = ...\n`,
          solution: `harga = 15000\njumlah = 3\ndiskon = 0.1\n\ntotal = harga * jumlah * (1 - diskon)\n\nprint(f"Total bayar: Rp{total}")`,
          tests: [
            {
              id: "t1",
              name: "Total benar",
              code: `assert total == 40500.0, f"Dapat: {total!r}"`,
            },
            {
              id: "t2",
              name: "Total ditampilkan",
              code: `assert "40500.0" in _gp_output, f"Output: {_gp_output!r}"`,
            },
          ],
          hints: [
            "Subtotal = harga * jumlah.",
            "Harga setelah diskon = subtotal * (1 - diskon).",
          ],
        },
        {
          id: "py-1-5-ex3",
          title: "Kartu profil",
          instructions:
            'Diberikan `nama = "Rina"`, `umur = 21`, dan `hobi = "membaca"`. Tampilkan tiga baris: `Nama: Rina`, `Umur: 21`, `Hobi: membaca`.',
          starterCode: `nama = "Rina"\numur = 21\nhobi = "membaca"\n\n# TODO: tampilkan tiga baris\n`,
          solution: `nama = "Rina"\numur = 21\nhobi = "membaca"\n\nprint(f"Nama: {nama}")\nprint(f"Umur: {umur}")\nprint(f"Hobi: {hobi}")`,
          tests: [
            {
              id: "t1",
              name: "Tiga baris tepat",
              code: `lines = _gp_output.strip().splitlines()
assert lines == ["Nama: Rina", "Umur: 21", "Hobi: membaca"], f"Dapat: {lines}"`,
            },
          ],
          hints: [
            "Gunakan satu print per baris.",
            "f-string membuat format lebih mudah.",
          ],
        },
      ],
    },
  ],
};
