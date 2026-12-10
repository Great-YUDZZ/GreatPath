import type { Stage } from "@/lib/content/types";

/**
 * Python Stage 6 · OOP dan Error
 * class, method, inheritance, try/except, raise, challenge.
 */

export const pythonStage6: Stage = {
  id: "py-stage-6",
  title: "OOP dan Error",
  description:
    "Membuat tipe data sendiri dengan class, mewarisi perilaku, lalu menangani error dengan try/except.",
  icon: "filter-sliders",
  lessons: [
    {
      id: "py-6-1",
      slug: "class-dan-object",
      title: "Class dan Object",
      summary: "Membuat blueprint dengan __init__ lalu instansiasi object.",
      order: 1,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Class adalah blueprint. Object adalah hasil cetakannya. __init__ dijalankan otomatis saat object dibuat, dan self merujuk ke object itu sendiri.",
        },
        {
          type: "code",
          language: "python",
          code: `class Siswa:
    def __init__(self, nama, nilai):
        self.nama = nama
        self.nilai = nilai

    def lulus(self):
        return self.nilai >= 75

rina = Siswa("Rina", 90)
print(rina.nama)     # Rina
print(rina.lulus())  # True

budi = Siswa("Budi", 60)
print(budi.lulus())  # False`,
        },
        {
          type: "list",
          items: [
            "self.nama menyimpan atribut pada object.",
            "Method adalah fungsi di dalam class, parameter pertamanya self.",
            "Setiap object punya atributnya sendiri, rina.nilai tidak sama dengan budi.nilai.",
          ],
        },
      ],
      exercises: [
        {
          id: "py-6-1-ex1",
          title: "Class Siswa",
          instructions:
            "Buat class `Siswa` dengan __init__(nama, nilai) dan method `lulus()` yang mengembalikan True bila nilai >= 75.",
          starterCode: `# TODO: class Siswa\n`,
          solution: `class Siswa:\n    def __init__(self, nama, nilai):\n        self.nama = nama\n        self.nilai = nilai\n\n    def lulus(self):\n        return self.nilai >= 75`,
          tests: [
            {
              id: "t1",
              name: "Nilai 90 lulus",
              code: `s = Siswa("Rina", 90)\nassert s.lulus() is True, "90 harus lulus"`,
            },
            {
              id: "t2",
              name: "Nilai 60 tidak lulus",
              code: `s = Siswa("Budi", 60)\nassert s.lulus() is False, "60 tidak lulus"`,
            },
            {
              id: "t3",
              name: "Atribut tersimpan",
              code: `s = Siswa("Ale", 80)\nassert s.nama == "Ale" and s.nilai == 80, "Atribut harus tersimpan"`,
            },
          ],
          hints: [
            "class Siswa: lalu def __init__(self, nama, nilai):",
            "Simpan dengan self.nama = nama.",
            "Method lulus cukup return self.nilai >= 75.",
          ],
        },
        {
          id: "py-6-1-ex2",
          title: "Class Rekening",
          instructions:
            "Buat class `Rekening` dengan saldo awal 0, method `isi(jumlah)` menambah saldo, dan `tarik(jumlah)` mengurangi saldo.",
          starterCode: `# TODO: class Rekening\n`,
          solution: `class Rekening:\n    def __init__(self):\n        self.saldo = 0\n\n    def isi(self, jumlah):\n        self.saldo += jumlah\n\n    def tarik(self, jumlah):\n        self.saldo -= jumlah`,
          tests: [
            {
              id: "t1",
              name: "Isi lalu tarik",
              code: `r = Rekening()\nr.isi(100)\nr.tarik(30)\nassert r.saldo == 70, f"Saldo harus 70, dapat: {r.saldo}"`,
            },
            {
              id: "t2",
              name: "Saldo awal 0",
              code: `r = Rekening()\nassert r.saldo == 0, "Saldo awal harus 0"`,
            },
          ],
          hints: [
            "self.saldo = 0 di __init__.",
            "Method cukup mengubah self.saldo.",
          ],
        },
      ],
    },
    {
      id: "py-6-2",
      slug: "method-dan-str",
      title: "Method dan __str__",
      summary: "Method yang mengubah state dan representasi object yang enak dibaca.",
      order: 2,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Method bisa mengubah state object. __str__ menentukan bagaimana object tampil saat di-print.",
        },
        {
          type: "code",
          language: "python",
          code: `class Counter:
    def __init__(self):
        self.nilai = 0

    def tambah(self):
        self.nilai += 1

    def __str__(self):
        return f"Counter({self.nilai})"

c = Counter()
c.tambah()
c.tambah()
print(c)         # Counter(2)
print(c.nilai)   # 2`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Method khusus",
          text: "__str__ dipanggil oleh print() dan str(). Ada juga __len__, __eq__, dan lainnya, ditulis dengan dua underscore di kiri kanan.",
        },
      ],
      exercises: [
        {
          id: "py-6-2-ex1",
          title: "Counter",
          instructions:
            "Buat class `Counter` dengan atribut `nilai` mulai 0 dan method `tambah()` yang menambah 1.",
          starterCode: `# TODO: class Counter\n`,
          solution: `class Counter:\n    def __init__(self):\n        self.nilai = 0\n\n    def tambah(self):\n        self.nilai += 1`,
          tests: [
            {
              id: "t1",
              name: "Dua kali tambah",
              code: `c = Counter()\nc.tambah()\nc.tambah()\nassert c.nilai == 2, f"Harus 2, dapat: {c.nilai}"`,
            },
          ],
          hints: ["Inisialisasi self.nilai = 0.", "tambah cukup self.nilai += 1."],
        },
        {
          id: "py-6-2-ex2",
          title: "__str__ Produk",
          instructions:
            "Buat class `Produk` dengan __init__(nama, harga) dan __str__ yang menghasilkan `<nama>: Rp<harga>`. Contoh: Produk(\"Laptop\", 12000000) -> \"Laptop: Rp12000000\".",
          starterCode: `# TODO: class Produk dengan __str__\n`,
          solution: `class Produk:\n    def __init__(self, nama, harga):\n        self.nama = nama\n        self.harga = harga\n\n    def __str__(self):\n        return f"{self.nama}: Rp{self.harga}"`,
          tests: [
            {
              id: "t1",
              name: "Format string benar",
              code: `p = Produk("Laptop", 12000000)\nassert str(p) == "Laptop: Rp12000000", f"Dapat: {str(p)!r}"`,
            },
          ],
          hints: ["__str__ harus mengembalikan string.", "Pakai f-string di dalam __str__."],
        },
      ],
    },
    {
      id: "py-6-3",
      slug: "inheritance",
      title: "Inheritance",
      summary: "Class anak mewarisi atribut dan method dari class induk.",
      order: 3,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Inheritance memungkinkan class anak memakai (dan menimpa) perilaku class induk. super() memanggil implementasi induk.",
        },
        {
          type: "code",
          language: "python",
          code: `class Hewan:
    def __init__(self, nama):
        self.nama = nama

    def suara(self):
        return "..."

class Kucing(Hewan):
    def suara(self):
        return "Meong"

class Anjing(Hewan):
    def __init__(self, nama, ras):
        super().__init__(nama)
        self.ras = ras

    def suara(self):
        return "Guk"

print(Kucing("Tom").suara())  # Meong
a = Anjing("Bobby", "Poodle")
print(a.nama, a.ras, a.suara())  # Bobby Poodle Guk`,
        },
      ],
      exercises: [
        {
          id: "py-6-3-ex1",
          title: "Hewan dan Kucing",
          instructions:
            'Buat class `Hewan` dengan method `suara()` mengembalikan `"..."`, lalu class `Kucing(Hewan)` yang menimpa suara() menjadi `"Meong"`.',
          starterCode: `# TODO: Hewan dan Kucing\n`,
          solution: `class Hewan:\n    def suara(self):\n        return "..."\n\nclass Kucing(Hewan):\n    def suara(self):\n        return "Meong"`,
          tests: [
            {
              id: "t1",
              name: "Kucing meong",
              code: `assert Kucing().suara() == "Meong", "Kucing harus Meong"`,
            },
            {
              id: "t2",
              name: "Hewan dasar tetap ...",
              code: `assert Hewan().suara() == "...", "Hewan dasar harus ..."`,
            },
            {
              id: "t3",
              name: "Kucing adalah Hewan",
              code: `assert isinstance(Kucing(), Hewan), "Kucing harus turunan Hewan"`,
            },
          ],
          hints: [
            "class Kucing(Hewan): menulis induk di kurung.",
            "Method dengan nama sama otomatis menimpa.",
          ],
        },
        {
          id: "py-6-3-ex2",
          title: "Akun dan Admin",
          instructions:
            'Buat class `Akun` dengan __init__(username) dan class `Admin(Akun)` yang menambah atribut `level` (default 1) memakai super().__init__.',
          starterCode: `# TODO: Akun lalu Admin\n`,
          solution: `class Akun:\n    def __init__(self, username):\n        self.username = username\n\nclass Admin(Akun):\n    def __init__(self, username, level=1):\n        super().__init__(username)\n        self.level = level`,
          tests: [
            {
              id: "t1",
              name: "Admin punya username dan level",
              code: `a = Admin("yuda")\nassert a.username == "yuda" and a.level == 1, f"Dapat: {a.username}, {a.level}"`,
            },
          ],
          hints: [
            "super().__init__(username) memanggil init induk.",
            "Setelah itu set self.level.",
          ],
        },
      ],
    },
    {
      id: "py-6-4",
      slug: "try-except",
      title: "Try / Except",
      summary: "Menangkap error supaya program tidak crash.",
      order: 4,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Kode yang mungkin gagal dibungkus try. Kalau error terjadi, blok except menanganinya, bukan menghentikan program.",
        },
        {
          type: "code",
          language: "python",
          code: `try:
    hasil = 10 / 0
except ZeroDivisionError:
    hasil = None
    print("Tidak bisa bagi nol")

try:
    angka = int("abc")
except ValueError:
    print("Bukan angka")

# Menangani beberapa jenis error sekaligus
try:
    x = int("12") / 0
except (ValueError, ZeroDivisionError) as err:
    print("Gagal:", err)`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Jangan telan semua error",
          text: "except: tanpa tipe menangkap semuanya termasuk typo di kodemu sendiri. Tangkap jenis error yang memang kamu harapkan.",
        },
      ],
      exercises: [
        {
          id: "py-6-4-ex1",
          title: "Bagi aman",
          instructions:
            "Buat fungsi `bagi(a, b)` yang mengembalikan a / b, atau None bila terjadi ZeroDivisionError.",
          starterCode: `# TODO: try/except\n`,
          solution: `def bagi(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return None`,
          tests: [
            {
              id: "t1",
              name: "Bagi biasa",
              code: `assert bagi(10, 2) == 5, f"Dapat: {bagi(10, 2)!r}"`,
            },
            {
              id: "t2",
              name: "Bagi nol aman",
              code: `assert bagi(1, 0) is None, "Harus None, bukan crash"`,
            },
          ],
          hints: ["letakkan a / b di dalam try.", "except ZeroDivisionError: return None"],
        },
        {
          id: "py-6-4-ex2",
          title: "Parse angka",
          instructions:
            'Buat fungsi `parse_angka(teks)` yang mengembalikan int(teks), atau -1 bila ValueError. Contoh: parse_angka("12") = 12, parse_angka("abc") = -1.',
          starterCode: `# TODO: int di try, except ValueError\n`,
          solution: `def parse_angka(teks):\n    try:\n        return int(teks)\n    except ValueError:\n        return -1`,
          tests: [
            {
              id: "t1",
              name: "Angka valid",
              code: `assert parse_angka("12") == 12, f"Dapat: {parse_angka('12')!r}"`,
            },
            {
              id: "t2",
              name: "Teks bukan angka",
              code: `assert parse_angka("abc") == -1, f"Dapat: {parse_angka('abc')!r}"`,
            },
          ],
          hints: ["int('abc') melempar ValueError.", "Tangkap spesifik ValueError."],
        },
      ],
    },
    {
      id: "py-6-5",
      slug: "raise-dan-finally",
      title: "Raise dan Finally",
      summary: "Melempar error sendiri dan blok yang selalu dijalankan.",
      order: 5,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "raise melempar error secara sengaja, misalnya saat input tidak valid. finally dijalankan apapun yang terjadi, cocok untuk cleanup.",
        },
        {
          type: "code",
          language: "python",
          code: `def validasi_umur(umur):
    if umur < 0:
        raise ValueError("Umur tidak boleh negatif")
    return umur

try:
    validasi_umur(-5)
except ValueError as err:
    print("Error:", err)  # Error: Umur tidak boleh negatif

try:
    print("proses")
finally:
    print("selalu jalan")`,
        },
      ],
      exercises: [
        {
          id: "py-6-5-ex1",
          title: "Validasi umur",
          instructions:
            "Buat fungsi `validasi_umur(umur)` yang melempar ValueError bila umur < 0, selain itu mengembalikan umur.",
          starterCode: `# TODO: raise ValueError\n`,
          solution: `def validasi_umur(umur):\n    if umur < 0:\n        raise ValueError("Umur tidak boleh negatif")\n    return umur`,
          tests: [
            {
              id: "t1",
              name: "Umur valid lolos",
              code: `assert validasi_umur(17) == 17, "Umur valid harus dikembalikan"`,
            },
            {
              id: "t2",
              name: "Negatif melempar ValueError",
              code: `try:\n    validasi_umur(-1)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("Harus melempar ValueError")`,
            },
          ],
          hints: ["if umur < 0: raise ValueError(...)", "Kalau valid, return umur."],
        },
        {
          id: "py-6-5-ex2",
          title: "Finally selalu jalan",
          instructions:
            "Buat fungsi `proses()`, di dalamnya try dengan print(\"proses\") lalu finally yang mengeset variabel global `selesai` menjadi True. Panggil proses() sekali.",
          starterCode: `selesai = False\n\n# TODO: def proses dengan try/finally\n\nproses()\n`,
          solution: `selesai = False\n\ndef proses():\n    global selesai\n    try:\n        print("proses")\n    finally:\n        selesai = True\n\nproses()`,
          tests: [
            {
              id: "t1",
              name: "selesai jadi True",
              code: `assert selesai is True, "finally harus menyalakan selesai"`,
            },
          ],
          hints: [
            "finally selalu dijalankan, bahkan saat ada return atau error.",
            "Untuk mengubah variabel global di dalam fungsi butuh keyword global.",
          ],
        },
      ],
    },
    {
      id: "py-6-6",
      slug: "challenge-oop-error",
      title: "Challenge: OOP dan Error",
      summary: "Class dengan validasi stok dan fungsi pembagi yang aman.",
      order: 6,
      xpReward: 60,
      theory: [
        {
          type: "paragraph",
          text: "Gabungan OOP dan error handling: class yang menjaga datanya tetap valid, dan fungsi yang tidak pernah crash pada input aneh.",
        },
      ],
      exercises: [
        {
          id: "py-6-6-ex1",
          title: "StokBarang",
          instructions:
            'Buat class `StokBarang` dengan stok awal 0, method `tambah(n)` dan `kurangi(n)`. kurangi melempar ValueError("Stok tidak cukup") bila n melebihi stok.',
          starterCode: `# TODO: class StokBarang\n`,
          solution: `class StokBarang:\n    def __init__(self):\n        self.stok = 0\n\n    def tambah(self, n):\n        self.stok += n\n\n    def kurangi(self, n):\n        if n > self.stok:\n            raise ValueError("Stok tidak cukup")\n        self.stok -= n`,
          tests: [
            {
              id: "t1",
              name: "Tambah dan kurangi",
              code: `s = StokBarang()\ns.tambah(10)\ns.kurangi(4)\nassert s.stok == 6, f"Harus 6, dapat: {s.stok}"`,
            },
            {
              id: "t2",
              name: "Kurangi lebih dari stok",
              code: `s = StokBarang()\ns.tambah(3)\ntry:\n    s.kurangi(5)\nexcept ValueError:\n    pass\nelse:\n    raise AssertionError("Harus melempar ValueError")`,
            },
          ],
          hints: [
            "Cek dulu n > self.stok sebelum mengurangi.",
            "raise ValueError(\"Stok tidak cukup\")",
          ],
        },
        {
          id: "py-6-6-ex2",
          title: "safe_divide",
          instructions:
            'Buat fungsi `safe_divide(a, b, default=0)` yang mengembalikan a / b, atau default bila b == 0 atau input bukan angka. Contoh: safe_divide(10, 2) = 5, safe_divide(1, 0) = 0.',
          starterCode: `# TODO: tangkap ZeroDivisionError dan TypeError\n`,
          solution: `def safe_divide(a, b, default=0):\n    try:\n        return a / b\n    except (ZeroDivisionError, TypeError):\n        return default`,
          tests: [
            {
              id: "t1",
              name: "Pembagian biasa",
              code: `assert safe_divide(10, 2) == 5, f"Dapat: {safe_divide(10, 2)!r}"`,
            },
            {
              id: "t2",
              name: "Bagi nol pakai default",
              code: `assert safe_divide(1, 0) == 0, f"Dapat: {safe_divide(1, 0)!r}"`,
            },
            {
              id: "t3",
              name: "Default kustom",
              code: `assert safe_divide(1, 0, -1) == -1, f"Dapat: {safe_divide(1, 0, -1)!r}"`,
            },
            {
              id: "t4",
              name: "Input string tidak crash",
              code: `assert safe_divide("a", 2) == 0, f"Dapat: {safe_divide('a', 2)!r}"`,
            },
          ],
          hints: [
            "Tangkap (ZeroDivisionError, TypeError).",
            "Kembalikan parameter default, bukan angka 0 literal.",
          ],
        },
      ],
    },
  ],
};
