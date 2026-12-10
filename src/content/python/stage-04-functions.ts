import type { Stage } from "@/lib/content/types";

/**
 * Python Stage 4 · Fungsi dan Modul
 * def, parameter default, return banyak nilai, scope, lambda, challenge.
 */

export const pythonStage4: Stage = {
  id: "py-stage-4",
  title: "Fungsi dan Modul",
  description:
    "Membungkus logika jadi fungsi yang bisa dipakai ulang: parameter, return, scope, lambda, dan fungsi bawaan.",
  icon: "code-challenge",
  lessons: [
    {
      id: "py-4-1",
      slug: "definisi-fungsi",
      title: "Mendefinisikan Fungsi",
      summary: "def, parameter, return, dan memanggil fungsi.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Fungsi adalah blok kode bernama yang bisa dipanggil berulang. Ditulis dengan def, diberi parameter, dan hasilnya dikembalikan dengan return.",
        },
        {
          type: "code",
          language: "python",
          code: `def sapa(nama):
    return f"Halo, {nama}!"

hasil = sapa("Budi")
print(hasil)  # Halo, Budi!

def luas_persegi(sisi):
    return sisi * sisi

print(luas_persegi(4))  # 16`,
        },
        {
          type: "list",
          items: [
            "Parameter adalah input fungsi.",
            "return mengembalikan nilai sekaligus menghentikan fungsi.",
            "Fungsi tanpa return menghasilkan None.",
            "Definisi fungsi tidak langsung berjalan, ia baru berjalan saat dipanggil.",
          ],
        },
      ],
      exercises: [
        {
          id: "py-4-1-ex1",
          title: "Fungsi sapa",
          instructions:
            'Buat fungsi `sapa(nama)` yang mengembalikan `Halo, <nama>!`.',
          starterCode: `# TODO: definisikan sapa\n\nprint(sapa("Budi"))\n`,
          solution: `def sapa(nama):\n    return f"Halo, {nama}!"\n\nprint(sapa("Budi"))`,
          tests: [
            {
              id: "t1",
              name: "sapa('Budi')",
              code: `assert sapa("Budi") == "Halo, Budi!", f"Dapat: {sapa('Budi')!r}"`,
            },
            {
              id: "t2",
              name: "sapa('Rina')",
              code: `assert sapa("Rina") == "Halo, Rina!", f"Dapat: {sapa('Rina')!r}"`,
            },
          ],
          hints: ["def sapa(nama):", 'return f"Halo, {nama}!"'],
        },
        {
          id: "py-4-1-ex2",
          title: "Luas persegi",
          instructions: "Buat fungsi `luas_persegi(sisi)` yang mengembalikan sisi dikali sisi.",
          starterCode: `# TODO: definisikan luas_persegi\n`,
          solution: `def luas_persegi(sisi):\n    return sisi * sisi`,
          tests: [
            {
              id: "t1",
              name: "sisi 4",
              code: `assert luas_persegi(4) == 16, f"Dapat: {luas_persegi(4)!r}"`,
            },
            {
              id: "t2",
              name: "sisi 0.5",
              code: `assert luas_persegi(0.5) == 0.25, f"Dapat: {luas_persegi(0.5)!r}"`,
            },
          ],
          hints: ["Parameter sisi dipakai dua kali.", "return sisi * sisi"],
        },
        {
          id: "py-4-1-ex3",
          title: "Terbesar dari tiga",
          instructions:
            "Buat fungsi `terbesar(a, b, c)` yang mengembalikan nilai terbesar tanpa memakai max().",
          starterCode: `# TODO: pakai if atau bandingkan manual\n`,
          solution: `def terbesar(a, b, c):\n    hasil = a\n    if b > hasil:\n        hasil = b\n    if c > hasil:\n        hasil = c\n    return hasil`,
          tests: [
            {
              id: "t1",
              name: "Kasus umum",
              code: `assert terbesar(3, 9, 5) == 9, f"Dapat: {terbesar(3, 9, 5)!r}"`,
            },
            {
              id: "t2",
              name: "Nilai negatif",
              code: `assert terbesar(-4, -1, -9) == -1, f"Dapat: {terbesar(-4, -1, -9)!r}"`,
            },
          ],
          hints: [
            "Mulai dengan menganggap a yang terbesar.",
            "Bandingkan b dan c satu per satu.",
          ],
        },
      ],
    },
    {
      id: "py-4-2",
      slug: "parameter-default",
      title: "Parameter Default dan Keyword",
      summary: "Nilai default parameter dan memanggil dengan nama parameter.",
      order: 2,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Parameter bisa diberi nilai default. Argumen juga bisa dikirim dengan nama (keyword argument), jadi urutan tidak masalah.",
        },
        {
          type: "code",
          language: "python",
          code: `def sapa(nama, sapaan="Halo"):
    return f"{sapaan}, {nama}!"

print(sapa("Budi"))               # Halo, Budi!
print(sapa("Budi", "Selamat pagi")) # Selamat pagi, Budi!
print(sapa(nama="Rina", sapaan="Hai")) # Hai, Rina!`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Urutan parameter",
          text: "Parameter dengan default harus ditulis setelah parameter tanpa default. def f(a, b=1) valid, def f(a=1, b) tidak.",
        },
      ],
      exercises: [
        {
          id: "py-4-2-ex1",
          title: "Sapa dengan gaya",
          instructions:
            'Buat fungsi `sapa(nama, gaya="Halo")` yang mengembalikan `<gaya>, <nama>!`.',
          starterCode: `# TODO: parameter default\n`,
          solution: `def sapa(nama, gaya="Halo"):\n    return f"{gaya}, {nama}!"`,
          tests: [
            {
              id: "t1",
              name: "Default dipakai",
              code: `assert sapa("Budi") == "Halo, Budi!", f"Dapat: {sapa('Budi')!r}"`,
            },
            {
              id: "t2",
              name: "Gaya kustom",
              code: `assert sapa("Budi", "Hai") == "Hai, Budi!", f"Dapat: {sapa('Budi', 'Hai')!r}"`,
            },
            {
              id: "t3",
              name: "Keyword argument",
              code: `assert sapa(gaya="Yo", nama="Rina") == "Yo, Rina!", "Urutan keyword tidak boleh masalah"`,
            },
          ],
          hints: [
            "def sapa(nama, gaya=\"Halo\"):",
            "Pakai f-string untuk merangkai.",
          ],
        },
        {
          id: "py-4-2-ex2",
          title: "Pangkat dengan default",
          instructions:
            "Buat fungsi `pangkat(base, exp=2)` yang mengembalikan base ** exp.",
          starterCode: `# TODO: pangkat\n`,
          solution: `def pangkat(base, exp=2):\n    return base ** exp`,
          tests: [
            {
              id: "t1",
              name: "Default kuadrat",
              code: `assert pangkat(4) == 16, f"Dapat: {pangkat(4)!r}"`,
            },
            {
              id: "t2",
              name: "Pangkat tiga",
              code: `assert pangkat(2, 3) == 8, f"Dapat: {pangkat(2, 3)!r}"`,
            },
          ],
          hints: ["Operator pangkat di Python adalah **.", "exp punya default 2."],
        },
      ],
    },
    {
      id: "py-4-3",
      slug: "return-banyak-nilai",
      title: "Return Banyak Nilai",
      summary: "Mengembalikan tuple dan memanggil fungsi dari fungsi lain.",
      order: 3,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Fungsi bisa mengembalikan beberapa nilai sekaligus, yang dikemas jadi tuple, lalu di-unpack di pemanggil.",
        },
        {
          type: "code",
          language: "python",
          code: `def min_max(angka):
    return min(angka), max(angka)

terkecil, terbesar = min_max([3, 9, 1])
print(terkecil, terbesar)  # 1 9

def rata_rata(angka):
    if len(angka) == 0:
        return 0
    return sum(angka) / len(angka)`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Fungsi memanggil fungsi",
          text: "Fungsi kecil yang fokus lebih mudah digabung. rata_rata bisa memakai hasil fungsi lain, bukan menyalin logika.",
        },
      ],
      exercises: [
        {
          id: "py-4-3-ex1",
          title: "Min dan max sekaligus",
          instructions:
            "Buat fungsi `min_max(angka)` yang mengembalikan tuple (nilai terkecil, nilai terbesar).",
          starterCode: `# TODO: return dua nilai\n`,
          solution: `def min_max(angka):\n    return min(angka), max(angka)`,
          tests: [
            {
              id: "t1",
              name: "Unpack hasil",
              code: `kecil, besar = min_max([3, 9, 1])\nassert (kecil, besar) == (1, 9), f"Dapat: {(kecil, besar)!r}"`,
            },
            {
              id: "t2",
              name: "List satu elemen",
              code: `assert min_max([7]) == (7, 7), f"Dapat: {min_max([7])!r}"`,
            },
          ],
          hints: ["Tulis return min(angka), max(angka).", "Koma membuatnya menjadi tuple."],
        },
        {
          id: "py-4-3-ex2",
          title: "Rata-rata aman",
          instructions:
            "Buat fungsi `rata_rata(angka)` yang mengembalikan rata-rata, atau 0 bila list kosong.",
          starterCode: `# TODO: jaga kasus list kosong\n`,
          solution: `def rata_rata(angka):\n    if len(angka) == 0:\n        return 0\n    return sum(angka) / len(angka)`,
          tests: [
            {
              id: "t1",
              name: "List biasa",
              code: `assert rata_rata([80, 90, 70]) == 80, f"Dapat: {rata_rata([80, 90, 70])!r}"`,
            },
            {
              id: "t2",
              name: "List kosong",
              code: `assert rata_rata([]) == 0, "List kosong harus menghasilkan 0, bukan error"`,
            },
          ],
          hints: [
            "Cek len(angka) == 0 di awal.",
            "Setelah itu aman memakai sum(angka) / len(angka).",
          ],
        },
      ],
    },
    {
      id: "py-4-4",
      slug: "scope-variabel",
      title: "Scope Variabel",
      summary: "Bedanya variabel lokal di dalam fungsi dan variabel global.",
      order: 4,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Variabel yang dibuat di dalam fungsi hanya hidup di sana (lokal). Setiap pemanggilan fungsi mendapat variabel lokalnya sendiri.",
        },
        {
          type: "code",
          language: "python",
          code: `x = 10  # global

def baca_global():
    return x + 5  # boleh MEMBACA global

def buat_lokal():
    x = 100      # ini variabel lokal baru
    return x

print(baca_global())  # 15
print(buat_lokal())   # 100
print(x)              # 10, global tidak berubah`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Hindari global",
          text: "Lebih baik oper nilai lewat parameter dan kembalikan lewat return daripada mengubah variabel global di dalam fungsi.",
        },
      ],
      exercises: [
        {
          id: "py-4-4-ex1",
          title: "Baca global",
          instructions:
            "Diberikan `x = 10`. Buat fungsi `tambah_x(y)` yang mengembalikan x + y.",
          starterCode: `x = 10\n\n# TODO: fungsi membaca x global\n`,
          solution: `x = 10\n\ndef tambah_x(y):\n    return x + y`,
          tests: [
            {
              id: "t1",
              name: "tambah_x(5) = 15",
              code: `assert tambah_x(5) == 15, f"Dapat: {tambah_x(5)!r}"`,
            },
          ],
          hints: ["Fungsi boleh membaca variabel luar.", "return x + y"],
        },
        {
          id: "py-4-4-ex2",
          title: "Lokal itu segar tiap panggilan",
          instructions:
            "Buat fungsi `hitung()` yang membuat variabel lokal `counter = 0`, menambah 1, lalu mengembalikannya. Setiap panggilan harus mulai dari nol lagi.",
          starterCode: `# TODO: counter lokal di dalam fungsi\n`,
          solution: `def hitung():\n    counter = 0\n    counter += 1\n    return counter`,
          tests: [
            {
              id: "t1",
              name: "Selalu 1",
              code: `assert hitung() == 1 and hitung() == 1, "Counter lokal harus di-reset tiap panggilan"`,
            },
          ],
          hints: [
            "Buat counter di DALAM fungsi.",
            "Kalau counter dibuat di luar, nilainya akan menumpuk antar panggilan.",
          ],
        },
      ],
    },
    {
      id: "py-4-5",
      slug: "lambda-dan-sorted",
      title: "Lambda dan Fungsi Bawaan",
      summary: "Fungsi anonim sekali pakai untuk sorted, map, dan filter.",
      order: 5,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "lambda membuat fungsi kecil tanpa nama. Paling sering dipakai sebagai key pada sorted() atau argumen map/filter.",
        },
        {
          type: "code",
          language: "python",
          code: `kuadrat = lambda x: x * x
print(kuadrat(5))  # 25

angka = [5, 2, 9]
print(sorted(angka))              # [2, 5, 9]
print(sorted(angka, reverse=True)) # [9, 5, 2]

nama = ["Budi", "Rina", "Ale"]
print(sorted(nama, key=len))       # ['Ale', 'Budi', 'Rina']
print(sorted(nama, key=lambda n: n[-1]))  # urut huruf terakhir

print(list(map(lambda n: n * 2, angka)))  # [10, 4, 18]`,
        },
      ],
      exercises: [
        {
          id: "py-4-5-ex1",
          title: "Urutkan nama terpendek",
          instructions:
            "Diberikan `nama = [\"Budi\", \"Rina\", \"Ale\"]`. Urutkan berdasarkan panjang nama memakai sorted + key, simpan di `urut`.",
          starterCode: `nama = ["Budi", "Rina", "Ale"]\n\n# TODO: sorted dengan key\n`,
          solution: `nama = ["Budi", "Rina", "Ale"]\n\nurut = sorted(nama, key=len)`,
          tests: [
            {
              id: "t1",
              name: "Urutan benar",
              code: `assert urut == ["Ale", "Budi", "Rina"], f"Dapat: {urut!r}"`,
            },
          ],
          hints: ["key menerima fungsi.", "len adalah fungsi yang pas untuk panjang."],
        },
        {
          id: "py-4-5-ex2",
          title: "Map dengan lambda",
          instructions:
            "Diberikan `angka = [1, 2, 3]`. Buat `digandakan` berisi tiap angka dikali 2 memakai map + lambda.",
          starterCode: `angka = [1, 2, 3]\n\n# TODO: map lambda\n`,
          solution: `angka = [1, 2, 3]\n\ndigandakan = list(map(lambda n: n * 2, angka))`,
          tests: [
            {
              id: "t1",
              name: "Hasil [2, 4, 6]",
              code: `assert digandakan == [2, 4, 6], f"Dapat: {digandakan!r}"`,
            },
          ],
          hints: ["map mengembalikan iterator, bungkus list().", "map(lambda n: n * 2, angka)"],
        },
      ],
    },
    {
      id: "py-4-6",
      slug: "challenge-fungsi",
      title: "Challenge: Fungsi",
      summary: "Tulis fungsi is_prima, fizzbuzz, dan hitung_vokal.",
      order: 6,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Tiga challenge klasik yang biasa keluar saat belajar algoritma. Semua ditulis sebagai fungsi supaya bisa diuji dengan banyak input.",
        },
      ],
      exercises: [
        {
          id: "py-4-6-ex1",
          title: "is_prima",
          instructions:
            "Buat fungsi `is_prima(n)` yang mengembalikan True bila n bilangan prima (n > 1 dan hanya habis dibagi 1 dan dirinya).",
          starterCode: `# TODO: cek pembagi dari 2 sampai akar n\n`,
          solution: `def is_prima(n):\n    if n < 2:\n        return False\n    for i in range(2, int(n ** 0.5) + 1):\n        if n % i == 0:\n            return False\n    return True`,
          tests: [
            {
              id: "t1",
              name: "7 prima",
              code: `assert is_prima(7) is True, f"Dapat: {is_prima(7)!r}"`,
            },
            {
              id: "t2",
              name: "9 bukan prima",
              code: `assert is_prima(9) is False, f"Dapat: {is_prima(9)!r}"`,
            },
            {
              id: "t3",
              name: "1 bukan prima",
              code: `assert is_prima(1) is False, "1 bukan bilangan prima"`,
            },
            {
              id: "t4",
              name: "2 prima",
              code: `assert is_prima(2) is True, "2 adalah bilangan prima"`,
            },
          ],
          hints: [
            "n < 2 bukan prima.",
            "Cukup cek pembagi sampai akar n: int(n ** 0.5) + 1.",
            "Kalau habis dibagi, langsung return False.",
          ],
        },
        {
          id: "py-4-6-ex2",
          title: "fizzbuzz(n)",
          instructions:
            'Buat fungsi `fizzbuzz(n)` yang mengembalikan "FizzBuzz" bila kelipatan 15, "Fizz" kelipatan 3, "Buzz" kelipatan 5, selain itu str(n).',
          starterCode: `# TODO: if berurutan lalu return\n`,
          solution: `def fizzbuzz(n):\n    if n % 15 == 0:\n        return "FizzBuzz"\n    if n % 3 == 0:\n        return "Fizz"\n    if n % 5 == 0:\n        return "Buzz"\n    return str(n)`,
          tests: [
            {
              id: "t1",
              name: "15",
              code: `assert fizzbuzz(15) == "FizzBuzz", f"Dapat: {fizzbuzz(15)!r}"`,
            },
            {
              id: "t2",
              name: "9",
              code: `assert fizzbuzz(9) == "Fizz", f"Dapat: {fizzbuzz(9)!r}"`,
            },
            {
              id: "t3",
              name: "10",
              code: `assert fizzbuzz(10) == "Buzz", f"Dapat: {fizzbuzz(10)!r}"`,
            },
            {
              id: "t4",
              name: "7 jadi '7'",
              code: `assert fizzbuzz(7) == "7", f"Dapat: {fizzbuzz(7)!r}"`,
            },
          ],
          hints: [
            "Cek 15 paling dulu.",
            "return langsung keluar dari fungsi.",
            "str(n) mengubah angka jadi teks.",
          ],
        },
        {
          id: "py-4-6-ex3",
          title: "hitung_vokal",
          instructions:
            'Buat fungsi `hitung_vokal(kata)` yang mengembalikan jumlah huruf vokal (a, i, u, e, o). Contoh: hitung_vokal("greatpath") = 3.',
          starterCode: `# TODO: loop tiap huruf\n`,
          solution: `def hitung_vokal(kata):\n    jumlah = 0\n    for huruf in kata:\n        if huruf in "aiueo":\n            jumlah += 1\n    return jumlah`,
          tests: [
            {
              id: "t1",
              name: "greatpath = 3",
              code: `assert hitung_vokal("greatpath") == 3, f"Dapat: {hitung_vokal('greatpath')!r}"`,
            },
            {
              id: "t2",
              name: "xyz = 0",
              code: `assert hitung_vokal("xyz") == 0, f"Dapat: {hitung_vokal('xyz')!r}"`,
            },
            {
              id: "t3",
              name: "aeiou = 5",
              code: `assert hitung_vokal("aeiou") == 5, f"Dapat: {hitung_vokal('aeiou')!r}"`,
            },
          ],
          hints: [
            "Siapkan penghitung sebelum loop.",
            'if huruf in "aiueo": jumlah += 1',
          ],
        },
      ],
    },
  ],
};
