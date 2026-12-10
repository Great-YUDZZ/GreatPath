import type { Stage } from "@/lib/content/types";

/**
 * Python Stage 2 · Logika dan Kontrol
 * Percabangan, boolean, while, for, break/continue, lalu challenge.
 */

export const pythonStage2: Stage = {
  id: "py-stage-2",
  title: "Logika dan Kontrol",
  description:
    "Mengambil keputusan dengan if, mengulang pekerjaan dengan while dan for, serta mengendalikan alur loop.",
  icon: "roadmap-path",
  lessons: [
    {
      id: "py-2-1",
      slug: "if-elif-else",
      title: "if, elif, else",
      summary: "Membuat program mengambil keputusan berdasarkan kondisi.",
      order: 1,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Percabangan membuat program memilih jalur yang berbeda. Python memakai if, elif (else if), dan else. Yang penting: blok di dalam if ditandai dengan indentasi 4 spasi.",
        },
        {
          type: "code",
          language: "python",
          code: `nilai = 85

if nilai >= 85:
    print("A")
elif nilai >= 70:
    print("B")
else:
    print("C")`,
        },
        {
          type: "list",
          items: [
            "Kondisi dievaluasi dari atas ke bawah, yang pertama True dijalankan.",
            "elif hanya dicek jika if sebelumnya False.",
            "else dijalankan bila tidak ada kondisi yang cocok.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Indentasi itu sintaks",
          text: "Python memakai indentasi untuk menentukan blok kode. Salah indentasi langsung error, jadi konsisten 4 spasi.",
        },
      ],
      exercises: [
        {
          id: "py-2-1-ex1",
          title: "Kategori umur",
          instructions:
            'Diberikan `umur = 20`. Buat variabel `kategori`: `"anak"` jika umur < 13, `"remaja"` jika < 18, selain itu `"dewasa"`.',
          starterCode: `umur = 20\n\n# TODO: tentukan kategori\nkategori = ...\n\nprint(kategori)\n`,
          solution: `umur = 20\n\nif umur < 13:\n    kategori = "anak"\nelif umur < 18:\n    kategori = "remaja"\nelse:\n    kategori = "dewasa"\n\nprint(kategori)`,
          tests: [
            {
              id: "t1",
              name: "Kategori benar untuk umur 20",
              code: `assert kategori == "dewasa", f"kategori harus 'dewasa', dapat: {kategori!r}"`,
            },
            {
              id: "t2",
              name: "Memakai percabangan",
              code: `assert isinstance(kategori, str), "kategori harus string"`,
            },
          ],
          hints: [
            "Urutan cek penting: cek umur < 13 dulu, lalu umur < 18.",
            'elif akan dicek hanya kalau if sebelumnya False.',
          ],
        },
        {
          id: "py-2-1-ex2",
          title: "Predikat nilai",
          instructions:
            'Diberikan `nilai = 72`. Buat `predikat`: "A" jika >= 85, "B" jika >= 70, "C" jika >= 55, selain itu "D".',
          starterCode: `nilai = 72\n\n# TODO: tentukan predikat\npredikat = ...\n\nprint(predikat)\n`,
          solution: `nilai = 72\n\nif nilai >= 85:\n    predikat = "A"\nelif nilai >= 70:\n    predikat = "B"\nelif nilai >= 55:\n    predikat = "C"\nelse:\n    predikat = "D"\n\nprint(predikat)`,
          tests: [
            {
              id: "t1",
              name: "Predikat untuk 72 adalah B",
              code: `assert predikat == "B", f"predikat harus 'B', dapat: {predikat!r}"`,
            },
          ],
          hints: [
            "72 tidak >= 85, tapi >= 70.",
            "Cek dari batas tertinggi ke terendah.",
          ],
        },
        {
          id: "py-2-1-ex3",
          title: "Ganjil atau genap",
          instructions:
            "Diberikan `angka = 7`. Simpan `hasil` berisi `\"ganjil\"` bila angka % 2 == 1, selain itu `\"genap\"`.",
          starterCode: `angka = 7\n\n# TODO: cek paritas\nhasil = ...\n\nprint(hasil)\n`,
          solution: `angka = 7\n\nif angka % 2 == 0:\n    hasil = "genap"\nelse:\n    hasil = "ganjil"\n\nprint(hasil)`,
          tests: [
            {
              id: "t1",
              name: "Hasil untuk 7 adalah ganjil",
              code: `assert hasil == "ganjil", f"hasil harus 'ganjil', dapat: {hasil!r}"`,
            },
            {
              id: "t2",
              name: "Tidak memakai input()",
              code: `assert "angka" in globals(), "variabel angka harus tetap ada"`,
            },
          ],
          hints: [
            "% adalah sisa bagi: 7 % 2 = 1.",
            "Bisa dicek angka % 2 == 0 untuk genap.",
          ],
        },
      ],
    },
    {
      id: "py-2-2",
      slug: "boolean-dan-perbandingan",
      title: "Boolean dan Perbandingan",
      summary: "Operator perbandingan, and, or, not, dan mengapa hasilnya True/False.",
      order: 2,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Perbandingan menghasilkan boolean (True/False). Operator logika menggabungkan beberapa kondisi.",
        },
        {
          type: "code",
          language: "python",
          code: `x = 10
print(x > 5)      # True
print(x == 10)    # True
print(x != 10)    # False

print(x > 5 and x < 20)  # True · dua-duanya harus True
print(x < 5 or x == 10)  # True · salah satu True cukup
print(not x == 10)       # False · membalik hasil`,
        },
        {
          type: "list",
          items: [
            "and butuh SEMUA kondisi True.",
            "or cukup SATU kondisi True.",
            "not membalik nilai boolean.",
            "0 < x < 100 adalah cara ringkas menulis dua perbandingan sekaligus.",
          ],
        },
      ],
      exercises: [
        {
          id: "py-2-2-ex1",
          title: "Boleh menyetir?",
          instructions:
            "Diberikan `umur = 20` dan `punya_sim = True`. Buat `boleh_nyetir` bernilai True hanya jika umur minimal 17 dan punya sim.",
          starterCode: `umur = 20\npunya_sim = True\n\n# TODO: kombinasi and\nboleh_nyetir = ...\n\nprint(boleh_nyetir)\n`,
          solution: `umur = 20\npunya_sim = True\n\nboleh_nyetir = umur >= 17 and punya_sim\n\nprint(boleh_nyetir)`,
          tests: [
            {
              id: "t1",
              name: "Hasilnya True",
              code: `assert boleh_nyetir is True, f"boleh_nyetir harus True, dapat: {boleh_nyetir!r}"`,
            },
            {
              id: "t2",
              name: "Bertipe boolean",
              code: `assert isinstance(boleh_nyetir, bool), "harus boolean, bukan string"`,
            },
          ],
          hints: [
            "Dua syarat terhubung dengan and.",
            "umur >= 17 and punya_sim",
          ],
        },
        {
          id: "py-2-2-ex2",
          title: "Nilai valid",
          instructions:
            "Diberikan `nilai = 85`. Buat `valid` bernilai True hanya jika 0 <= nilai <= 100.",
          starterCode: `nilai = 85\n\n# TODO: cek rentang\nvalid = ...\n\nprint(valid)\n`,
          solution: `nilai = 85\n\nvalid = 0 <= nilai <= 100\n\nprint(valid)`,
          tests: [
            {
              id: "t1",
              name: "valid True untuk 85",
              code: `assert valid is True, f"valid harus True, dapat: {valid!r}"`,
            },
          ],
          hints: [
            "Python mengizinkan perbandingan berantai: 0 <= nilai <= 100.",
            "Bisa juga ditulis 0 <= nilai and nilai <= 100.",
          ],
        },
        {
          id: "py-2-2-ex3",
          title: "Admin atau root",
          instructions:
            'Diberikan `username = "admin"`. Buat `is_staff` True jika username sama dengan "admin" ATAU "root".',
          starterCode: `username = "admin"\n\n# TODO: gunakan or\nis_staff = ...\n\nprint(is_staff)\n`,
          solution: `username = "admin"\n\nis_staff = username == "admin" or username == "root"\n\nprint(is_staff)`,
          tests: [
            {
              id: "t1",
              name: "is_staff True",
              code: `assert is_staff is True, f"is_staff harus True, dapat: {is_staff!r}"`,
            },
          ],
          hints: [
            "Gunakan or supaya salah satu kecocokan cukup.",
            'username == "admin" or username == "root"',
          ],
        },
      ],
    },
    {
      id: "py-2-3",
      slug: "while-loop",
      title: "While Loop",
      summary: "Mengulang selama kondisi masih benar, plus cara menghindari infinite loop.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "while mengulang blok kode selama kondisinya True. Pastikan ada sesuatu yang berubah di dalam loop supaya kondisinya akhirnya False.",
        },
        {
          type: "code",
          language: "python",
          code: `angka = 5
while angka > 0:
    print(angka)
    angka -= 1   # WAJIB: kalau tidak, loop tidak pernah berhenti
print("Go!")`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Infinite loop",
          text: "Kalau lupa mengubah variabel kondisi, loop berjalan selamanya. Di GreatPath, eksekusi otomatis dihentikan setelah beberapa detik.",
        },
      ],
      exercises: [
        {
          id: "py-2-3-ex1",
          title: "Hitung mundur",
          instructions:
            'Gunakan while untuk menampilkan angka 5, 4, 3, 2, 1 lalu "Go!", masing-masing satu baris.',
          starterCode: `angka = 5\n\n# TODO: while hitung mundur\n`,
          solution: `angka = 5\n\nwhile angka > 0:\n    print(angka)\n    angka -= 1\n\nprint("Go!")`,
          tests: [
            {
              id: "t1",
              name: "Urutan output benar",
              code: `lines = _gp_output.strip().splitlines()
assert lines == ["5", "4", "3", "2", "1", "Go!"], f"Dapat: {lines}"`,
            },
          ],
          hints: [
            "Kondisinya angka > 0.",
            "Jangan lupa angka -= 1 di dalam loop.",
            'print("Go!") ditaruh setelah loop, bukan di dalamnya.',
          ],
        },
        {
          id: "py-2-3-ex2",
          title: "Jumlah 1 sampai 10",
          instructions:
            "Hitung total 1 + 2 + ... + 10 memakai while. Simpan hasilnya di `jumlah`.",
          starterCode: `jumlah = 0\ni = 1\n\n# TODO: while sampai i > 10\n\nprint(jumlah)\n`,
          solution: `jumlah = 0\ni = 1\n\nwhile i <= 10:\n    jumlah += i\n    i += 1\n\nprint(jumlah)`,
          tests: [
            {
              id: "t1",
              name: "Jumlahnya 55",
              code: `assert jumlah == 55, f"jumlah harus 55, dapat: {jumlah!r}"`,
            },
          ],
          hints: [
            "Di dalam loop: jumlah += i lalu i += 1.",
            "Loop berhenti saat i > 10.",
          ],
        },
        {
          id: "py-2-3-ex3",
          title: "Hitung digit",
          instructions:
            "Diberikan `n = 1234`. Hitung berapa digit angka itu memakai while, simpan di `banyak_digit`.",
          starterCode: `n = 1234\nbanyak_digit = 0\n\n# TODO: bagi n dengan 10 terus sampai habis\n\nprint(banyak_digit)\n`,
          solution: `n = 1234\nbanyak_digit = 0\n\nwhile n > 0:\n    n //= 10\n    banyak_digit += 1\n\nprint(banyak_digit)`,
          tests: [
            {
              id: "t1",
              name: "Hasilnya 4 digit",
              code: `assert banyak_digit == 4, f"harus 4, dapat: {banyak_digit!r}"`,
            },
          ],
          hints: [
            "n //= 10 membuang digit terakhir: 1234 menjadi 123.",
            "Setiap pembagian, tambah penghitung.",
          ],
        },
      ],
    },
    {
      id: "py-2-4",
      slug: "for-loop-dan-range",
      title: "For Loop dan range()",
      summary: "Mengulang sejumlah pasti kali, iterasi string dan list.",
      order: 4,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "for mengulang untuk setiap item di dalam sesuatu yang bisa di-iterasi: range, string, list, dan lainnya.",
        },
        {
          type: "code",
          language: "python",
          code: `for i in range(5):     # 0 1 2 3 4
    print(i)

for i in range(1, 6):  # 1 2 3 4 5
    print(i)

for i in range(0, 10, 2):  # 0 2 4 6 8, langkah 2
    print(i)

for huruf in "abc":
    print(huruf)`,
        },
        {
          type: "list",
          items: [
            "range(n) mulai dari 0 sampai n-1.",
            "range(start, stop) mulai dari start sampai stop-1.",
            "range(start, stop, step) melompat sebesar step.",
          ],
        },
      ],
      exercises: [
        {
          id: "py-2-4-ex1",
          title: "Total 1 sampai 100",
          instructions:
            "Hitung 1 + 2 + ... + 100 dengan for dan range. Simpan di `total`.",
          starterCode: `total = 0\n\n# TODO: for i in range(...)\n\nprint(total)\n`,
          solution: `total = 0\n\nfor i in range(1, 101):\n    total += i\n\nprint(total)`,
          tests: [
            {
              id: "t1",
              name: "Totalnya 5050",
              code: `assert total == 5050, f"total harus 5050, dapat: {total!r}"`,
            },
          ],
          hints: [
            "range(1, 101) menghasilkan 1 sampai 100.",
            "Di dalam loop: total += i.",
          ],
        },
        {
          id: "py-2-4-ex2",
          title: "Pola bintang",
          instructions:
            "Tampilkan segitiga 4 baris: *, **, ***, **** (setiap baris satu print).",
          starterCode: `# TODO: for i in range(1, 5)\n`,
          solution: `for i in range(1, 5):\n    print("*" * i)`,
          tests: [
            {
              id: "t1",
              name: "Pola tepat",
              code: `lines = _gp_output.strip().splitlines()
assert lines == ["*", "**", "***", "****"], f"Dapat: {lines}"`,
            },
          ],
          hints: [
            '"*" * i menghasilkan bintang sejumlah i.',
            "Loop i dari 1 sampai 4.",
          ],
        },
        {
          id: "py-2-4-ex3",
          title: "Hitung vokal",
          instructions:
            'Diberikan `kata = "greatpath"`. Hitung jumlah huruf vokal (a, i, u, e, o) memakai for, simpan di `jumlah_vokal`.',
          starterCode: `kata = "greatpath"\njumlah_vokal = 0\n\n# TODO: iterasi tiap huruf\n\nprint(jumlah_vokal)\n`,
          solution: `kata = "greatpath"\njumlah_vokal = 0\n\nfor huruf in kata:\n    if huruf in "aiueo":\n        jumlah_vokal += 1\n\nprint(jumlah_vokal)`,
          tests: [
            {
              id: "t1",
              name: "Vokalnya 3",
              code: `assert jumlah_vokal == 3, f"harus 3, dapat: {jumlah_vokal!r}"`,
            },
          ],
          hints: [
            'Cek dengan: if huruf in "aiueo":',
            "greatpath berisi e, a, a = 3 vokal.",
          ],
        },
      ],
    },
    {
      id: "py-2-5",
      slug: "break-dan-continue",
      title: "Break dan Continue",
      summary: "Menghentikan loop lebih awal atau melewati satu iterasi.",
      order: 5,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "break keluar dari loop sepenuhnya. continue melewati sisa iterasi ini dan lanjut ke iterasi berikutnya.",
        },
        {
          type: "code",
          language: "python",
          code: `for i in range(10):
    if i == 5:
        break        # berhenti di 5
    print(i)         # 0 1 2 3 4

for i in range(6):
    if i % 2 == 0:
        continue     # lewati angka genap
    print(i)         # 1 3 5`,
        },
        {
          type: "callout",
          tone: "info",
          title: "while True + break",
          text: "Pola umum: loop tanpa kondisi lalu keluar dengan break ketika sesuatu terjadi. Cocok untuk pencarian.",
        },
      ],
      exercises: [
        {
          id: "py-2-5-ex1",
          title: "Cari kelipatan 7 pertama",
          instructions:
            "Cari bilangan pertama yang habis dibagi 7 pada range 30 sampai 100 memakai for + break. Simpan di `ketemu`.",
          starterCode: `ketemu = None\n\n# TODO: for i in range(30, 101) + break\n\nprint(ketemu)\n`,
          solution: `ketemu = None\n\nfor i in range(30, 101):\n    if i % 7 == 0:\n        ketemu = i\n        break\n\nprint(ketemu)`,
          tests: [
            {
              id: "t1",
              name: "Hasilnya 35",
              code: `assert ketemu == 35, f"harus 35, dapat: {ketemu!r}"`,
            },
          ],
          hints: [
            "30 bukan kelipatan 7, 35 kelipatan 7 pertama setelahnya.",
            "break setelah menyimpan hasil.",
          ],
        },
        {
          id: "py-2-5-ex2",
          title: "Jumlah bilangan ganjil",
          instructions:
            "Jumlahkan semua bilangan ganjil dari 1 sampai 20 memakai for + continue (lewati yang genap). Simpan di `jumlah`.",
          starterCode: `jumlah = 0\n\n# TODO: for i in range(1, 21)\n\nprint(jumlah)\n`,
          solution: `jumlah = 0\n\nfor i in range(1, 21):\n    if i % 2 == 0:\n        continue\n    jumlah += i\n\nprint(jumlah)`,
          tests: [
            {
              id: "t1",
              name: "Jumlahnya 100",
              code: `assert jumlah == 100, f"harus 100, dapat: {jumlah!r}"`,
            },
          ],
          hints: [
            "1 + 3 + ... + 19 = 100.",
            "if i % 2 == 0: continue",
          ],
        },
        {
          id: "py-2-5-ex3",
          title: "Bagi dua sampai kecil",
          instructions:
            "Diberikan `nilai = 100`. Pakai while untuk membagi dua terus sampai kurang dari 5. Hitung berapa kali pembagian terjadi di `langkah`.",
          starterCode: `nilai = 100\nlangkah = 0\n\n# TODO: while nilai >= 5\n\nprint(langkah)\n`,
          solution: `nilai = 100\nlangkah = 0\n\nwhile nilai >= 5:\n    nilai //= 2\n    langkah += 1\n\nprint(langkah)`,
          tests: [
            {
              id: "t1",
              name: "Langkahnya 5",
              code: `assert langkah == 5, f"harus 5, dapat: {langkah!r}"`,
            },
            {
              id: "t2",
              name: "Nilai akhir di bawah 5",
              code: `assert nilai < 5, f"nilai akhir harus < 5, dapat: {nilai!r}"`,
            },
          ],
          hints: [
            "100 -> 50 -> 25 -> 12 -> 6 -> 3, lima pembagian.",
            "Kondisi while nilai >= 5.",
          ],
        },
      ],
    },
    {
      id: "py-2-6",
      slug: "challenge-logika",
      title: "Challenge: Logika",
      summary: "FizzBuzz, pola, dan faktorial. Praktek murni dari semua materi stage 2.",
      order: 6,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Lesson ini tanpa materi baru. Gunakan if, for, dan while yang sudah kamu pelajari untuk menyelesaikan tiga challenge klasik.",
        },
        {
          type: "callout",
          tone: "success",
          title: "FizzBuzz",
          text: "Untuk angka 1 sampai 15: tampilkan angka biasa, tapi kelipatan 3 jadi Fizz, kelipatan 5 jadi Buzz, kelipatan 3 dan 5 jadi FizzBuzz.",
        },
      ],
      exercises: [
        {
          id: "py-2-6-ex1",
          title: "FizzBuzz 1 sampai 15",
          instructions:
            'Tampilkan FizzBuzz untuk angka 1 sampai 15 (inklusif), satu baris per angka. Aturan: kelipatan 3 dan 5 -> "FizzBuzz", hanya 3 -> "Fizz", hanya 5 -> "Buzz", selain itu angkanya.',
          starterCode: `for i in range(1, 16):\n    # TODO: aturan FizzBuzz\n    pass\n`,
          solution: `for i in range(1, 16):\n    if i % 15 == 0:\n        print("FizzBuzz")\n    elif i % 3 == 0:\n        print("Fizz")\n    elif i % 5 == 0:\n        print("Buzz")\n    else:\n        print(i)`,
          tests: [
            {
              id: "t1",
              name: "Output FizzBuzz tepat",
              code: `lines = _gp_output.strip().splitlines()
expected = ["1", "2", "Fizz", "4", "Buzz", "Fizz", "7", "8", "Fizz", "Buzz", "11", "Fizz", "13", "14", "FizzBuzz"]
assert lines == expected, f"Dapat: {lines}"`,
            },
          ],
          hints: [
            "Cek kelipatan 15 (3 dan 5) paling dulu.",
            "Urutan if, elif, elif, else penting.",
          ],
        },
        {
          id: "py-2-6-ex2",
          title: "Segitiga bintang terbalik",
          instructions:
            "Tampilkan pola segitiga terbalik 5 baris: *****, ****, ***, **, *.",
          starterCode: `# TODO: loop dari 5 turun ke 1\n`,
          solution: `for i in range(5, 0, -1):\n    print("*" * i)`,
          tests: [
            {
              id: "t1",
              name: "Pola tepat",
              code: `lines = _gp_output.strip().splitlines()
assert lines == ["*****", "****", "***", "**", "*"], f"Dapat: {lines}"`,
            },
          ],
          hints: [
            "range(5, 0, -1) menghasilkan 5, 4, 3, 2, 1.",
            '"*" * i mencetak i bintang.',
          ],
        },
        {
          id: "py-2-6-ex3",
          title: "Faktorial",
          instructions:
            "Hitung 5! (5 x 4 x 3 x 2 x 1) memakai loop, simpan di `faktorial`.",
          starterCode: `n = 5\nfaktorial = 1\n\n# TODO: loop kalikan\n\nprint(faktorial)\n`,
          solution: `n = 5\nfaktorial = 1\n\nfor i in range(1, n + 1):\n    faktorial *= i\n\nprint(faktorial)`,
          tests: [
            {
              id: "t1",
              name: "Hasilnya 120",
              code: `assert faktorial == 120, f"harus 120, dapat: {faktorial!r}"`,
            },
          ],
          hints: [
            "Mulai dari 1, lalu kalikan 2, 3, 4, 5.",
            "range(1, n + 1) memberi 1 sampai 5.",
          ],
        },
      ],
    },
  ],
};
