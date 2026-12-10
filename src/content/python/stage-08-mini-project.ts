import type { Stage } from "@/lib/content/types";

/**
 * Python Stage 8 · Mini Project
 * Project kecil yang menggabungkan semua: analisis teks, parser struk,
 * inventori, dan TodoList berbasis class.
 */

export const pythonStage8: Stage = {
  id: "py-stage-8",
  title: "Mini Project",
  description:
    "Empat project kecil yang menggabungkan fungsi, struktur data, class, dan error handling jadi program utuh.",
  icon: "certificate-award",
  lessons: [
    {
      id: "py-8-1",
      slug: "project-analisis-teks",
      title: "Project: Analisis Teks",
      summary: "Menghitung statistik dan kata terpopuler dari sebuah teks.",
      order: 1,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Project pertama: alat analisis teks. Kita gabungkan split, dict, sorted, dan f-string.",
        },
        {
          type: "code",
          language: "python",
          code: `teks = "aku suka python karena python itu jelas"
kata = teks.split()
print(len(kata))            # jumlah kata
print(set(kata))            # kata unik
print(max(kata, key=len))    # kata terpanjang`,
        },
      ],
      exercises: [
        {
          id: "py-8-1-ex1",
          title: "analisis_teks",
          instructions:
            "Buat fungsi `analisis_teks(teks)` yang mengembalikan dict dengan key `jumlah_kata`, `kata_unik`, dan `rata_panjang` (rata-rata panjang kata, 0 bila kosong).",
          starterCode: `# TODO: kembalikan dict statistik\n`,
          solution: `def analisis_teks(teks):
    kata = teks.split()
    if not kata:
        return {"jumlah_kata": 0, "kata_unik": 0, "rata_panjang": 0}
    total_panjang = sum(len(k) for k in kata)
    return {
        "jumlah_kata": len(kata),
        "kata_unik": len(set(kata)),
        "rata_panjang": total_panjang / len(kata),
    }`,
          tests: [
            {
              id: "t1",
              name: "Kalimat contoh",
              code: `hasil = analisis_teks("aku suka python karena python itu jelas")\nassert hasil["jumlah_kata"] == 7, f"jumlah_kata: {hasil}"\nassert hasil["kata_unik"] == 6, f"kata_unik: {hasil}"`,
            },
            {
              id: "t2",
              name: "Teks kosong aman",
              code: `hasil = analisis_teks("")\nassert hasil["jumlah_kata"] == 0 and hasil["rata_panjang"] == 0, f"Harus aman: {hasil}"`,
            },
          ],
          hints: [
            "split() memecah teks jadi list kata.",
            "set(kata) untuk kata unik.",
            "Jaga kasus teks kosong supaya tidak bagi nol.",
          ],
        },
        {
          id: "py-8-1-ex2",
          title: "top_kata",
          instructions:
            "Buat fungsi `top_kata(teks, n=3)` yang mengembalikan list tuple (kata, jumlah) paling sering muncul, urut dari terbanyak. Contoh: top_kata(\"a b a\") -> [(\"a\", 2), (\"b\", 1)].",
          starterCode: `# TODO: hitung frekuensi lalu urutkan\n`,
          solution: `def top_kata(teks, n=3):
    frekuensi = {}
    for k in teks.split():
        frekuensi[k] = frekuensi.get(k, 0) + 1
    urut = sorted(frekuensi.items(), key=lambda item: item[1], reverse=True)
    return urut[:n]`,
          tests: [
            {
              id: "t1",
              name: "Urutan frekuensi",
              code: `assert top_kata("a b a c a b") == [("a", 3), ("b", 2), ("c", 1)], f"Dapat: {top_kata('a b a c a b')}"`,
            },
            {
              id: "t2",
              name: "Parameter n",
              code: `assert top_kata("a b a", 1) == [("a", 2)], f"Dapat: {top_kata('a b a', 1)}"`,
            },
          ],
          hints: [
            "Hitung frekuensi seperti lesson dictionary.",
            "sorted(dict.items(), key=lambda item: item[1], reverse=True)",
            "Ambil [:n] di akhir.",
          ],
        },
      ],
    },
    {
      id: "py-8-2",
      slug: "project-struk-belanja",
      title: "Project: Struk Belanja",
      summary: "Menghitung total belanja dari list item dan menerapkan diskon.",
      order: 2,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Struk belanja cocok untuk melatih list of dict, akumulator, dan aturan bisnis sederhana seperti diskon.",
        },
        {
          type: "code",
          language: "python",
          code: `items = [
    {"nama": "Buku", "harga": 50000, "qty": 2},
    {"nama": "Pena", "harga": 5000, "qty": 3},
]
subtotal = sum(item["harga"] * item["qty"] for item in items)
print(subtotal)  # 115000`,
        },
      ],
      exercises: [
        {
          id: "py-8-2-ex1",
          title: "hitung_total",
          instructions:
            'Buat fungsi `hitung_total(items)` menerima list dict `{"nama", "harga", "qty"}` dan mengembalikan total harga dikali qty. Contoh data ada di starter code.',
          starterCode: `items = [
    {"nama": "Buku", "harga": 50000, "qty": 2},
    {"nama": "Pena", "harga": 5000, "qty": 3},
]

# TODO: loop dan jumlahkan
`,
          solution: `items = [
    {"nama": "Buku", "harga": 50000, "qty": 2},
    {"nama": "Pena", "harga": 5000, "qty": 3},
]

def hitung_total(items):
    total = 0
    for item in items:
        total += item["harga"] * item["qty"]
    return total`,
          tests: [
            {
              id: "t1",
              name: "Total 115000",
              code: `assert hitung_total(items) == 115000, f"Dapat: {hitung_total(items)}"`,
            },
            {
              id: "t2",
              name: "List kosong",
              code: `assert hitung_total([]) == 0, "List kosong harus 0"`,
            },
          ],
          hints: [
            "Akses dengan item[\"harga\"] dan item[\"qty\"].",
            "Gunakan akumulator total.",
          ],
        },
        {
          id: "py-8-2-ex2",
          title: "Total setelah diskon",
          instructions:
            "Buat fungsi `total_bayar(items)` yang menghitung total, lalu memberi diskon 10% bila total lebih dari 100000. Kembalikan nilai akhirnya.",
          starterCode: `# TODO: pakai hitung_total lalu atur diskon\n`,
          solution: `def hitung_total(items):
    total = 0
    for item in items:
        total += item["harga"] * item["qty"]
    return total

def total_bayar(items):
    total = hitung_total(items)
    if total > 100000:
        total = total * 0.9
    return total`,
          tests: [
            {
              id: "t1",
              name: "Dapat diskon",
              code: `items = [{"nama": "Buku", "harga": 50000, "qty": 3}]\nassert total_bayar(items) == 135000.0, f"Dapat: {total_bayar(items)}"`,
            },
            {
              id: "t2",
              name: "Tidak dapat diskon",
              code: `items = [{"nama": "Pena", "harga": 5000, "qty": 2}]\nassert total_bayar(items) == 10000, f"Dapat: {total_bayar(items)}"`,
            },
          ],
          hints: [
            "Hitung subtotal dulu, baru cek > 100000.",
            "Diskon 10% berarti dikali 0.9.",
          ],
        },
      ],
    },
    {
      id: "py-8-3",
      slug: "project-inventori",
      title: "Project: Inventori",
      summary: "Mengelola stok barang dengan dict dan membuat laporan.",
      order: 3,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Inventori adalah contoh sempurna untuk dict: nama barang sebagai key, jumlah stok sebagai value.",
        },
        {
          type: "code",
          language: "python",
          code: `stok = {"apel": 10, "jeruk": 2}

def tambah(stok, barang, n):
    stok[barang] = stok.get(barang, 0) + n

tambah(stok, "apel", 5)
print(stok)  # {'apel': 15, 'jeruk': 2}`,
        },
      ],
      exercises: [
        {
          id: "py-8-3-ex1",
          title: "Tambah dan kurangi stok",
          instructions:
            "Buat fungsi `ubah_stok(stok, barang, delta)` yang menambah stok (bisa negatif untuk mengurangi), tidak boleh di bawah 0. Kembalikan stok setelah diubah.",
          starterCode: `# TODO: jaga stok minimal 0\n`,
          solution: `def ubah_stok(stok, barang, delta):
    stok[barang] = max(0, stok.get(barang, 0) + delta)
    return stok`,
          tests: [
            {
              id: "t1",
              name: "Tambah stok baru",
              code: `s = {}\nubah_stok(s, "apel", 5)\nassert s["apel"] == 5, f"Dapat: {s}"`,
            },
            {
              id: "t2",
              name: "Tidak negatif",
              code: `s = {"apel": 2}\nubah_stok(s, "apel", -10)\nassert s["apel"] == 0, f"Harus 0, dapat: {s}"`,
            },
          ],
          hints: [
            "stok.get(barang, 0) aman untuk barang baru.",
            "max(0, ...) mencegah nilai negatif.",
          ],
        },
        {
          id: "py-8-3-ex2",
          title: "Laporan stok menipis",
          instructions:
            "Buat fungsi `stok_menipis(stok, batas=5)` yang mengembalikan list nama barang dengan stok di bawah batas, urut alfabet. Contoh: {\"apel\": 2, \"jeruk\": 9} -> [\"apel\"].",
          starterCode: `# TODO: filter lalu urutkan\n`,
          solution: `def stok_menipis(stok, batas=5):
    hasil = [barang for barang, jumlah in stok.items() if jumlah < batas]
    return sorted(hasil)`,
          tests: [
            {
              id: "t1",
              name: "Filter benar",
              code: `assert stok_menipis({"apel": 2, "jeruk": 9}) == ["apel"], f"Dapat: {stok_menipis({'apel': 2, 'jeruk': 9})}"`,
            },
            {
              id: "t2",
              name: "Urut alfabet",
              code: `assert stok_menipis({"mangga": 1, "apel": 2}) == ["apel", "mangga"], "Harus urut alfabet"`,
            },
            {
              id: "t3",
              name: "Batas kustom",
              code: `assert stok_menipis({"a": 4}, batas=5) == ["a"], f"Dapat: {stok_menipis({'a': 4}, batas=5)}"`,
            },
          ],
          hints: [
            "Loop stok.items() dan cek jumlah < batas.",
            "sorted() di akhir supaya rapi.",
          ],
        },
      ],
    },
    {
      id: "py-8-4",
      slug: "project-todo-list",
      title: "Project: TodoList",
      summary: "Project penutup: class TodoList dengan tambah, selesai, dan daftar.",
      order: 4,
      xpReward: 65,
      theory: [
        {
          type: "paragraph",
          text: "Project terakhir stage Python: TodoList berbasis class. Gabungan list of dict, method, dan validasi index.",
        },
        {
          type: "code",
          language: "python",
          code: `class TodoList:
    def __init__(self):
        self.items = []

    def tambah(self, judul):
        self.items.append({"judul": judul, "selesai": False})

    def daftar_aktif(self):
        return [item["judul"] for item in self.items if not item["selesai"]]`,
        },
        {
          type: "callout",
          tone: "success",
          title: "Selamat",
          text: "Kalau kamu sampai di sini, kamu sudah memakai semua konsep dasar Python: variabel, kontrol, struktur data, fungsi, class, dan error handling.",
        },
      ],
      exercises: [
        {
          id: "py-8-4-ex1",
          title: "TodoList dasar",
          instructions:
            "Lengkapi class `TodoList`: `tambah(judul)` menambah item baru (selesai False), `selesai(index)` menandai item selesai, `daftar_aktif()` mengembalikan judul yang belum selesai.",
          starterCode: `class TodoList:\n    def __init__(self):\n        self.items = []\n\n    # TODO: tambah, selesai, daftar_aktif\n`,
          solution: `class TodoList:
    def __init__(self):
        self.items = []

    def tambah(self, judul):
        self.items.append({"judul": judul, "selesai": False})

    def selesai(self, index):
        if 0 <= index < len(self.items):
            self.items[index]["selesai"] = True

    def daftar_aktif(self):
        return [item["judul"] for item in self.items if not item["selesai"]]`,
          tests: [
            {
              id: "t1",
              name: "Tambah lalu daftar",
              code: `t = TodoList()\nt.tambah("belajar")\nt.tambah("latihan")\nassert t.daftar_aktif() == ["belajar", "latihan"], f"Dapat: {t.daftar_aktif()}"`,
            },
            {
              id: "t2",
              name: "Selesai menghilang dari aktif",
              code: `t = TodoList()\nt.tambah("a")\nt.tambah("b")\nt.selesai(0)\nassert t.daftar_aktif() == ["b"], f"Dapat: {t.daftar_aktif()}"`,
            },
            {
              id: "t3",
              name: "Index tidak valid tidak crash",
              code: `t = TodoList()\nt.tambah("a")\nt.selesai(5)\nassert t.daftar_aktif() == ["a"], "Index salah harus diabaikan"`,
            },
          ],
          hints: [
            "Item berupa dict {judul, selesai}.",
            "Cek 0 <= index < len(self.items) sebelum mengubah.",
            "List comprehension untuk daftar aktif.",
          ],
        },
        {
          id: "py-8-4-ex2",
          title: "Statistik TodoList",
          instructions:
            "Tambahkan method `statistik()` pada class `TodoList` yang mengembalikan dict `{\"total\": ..., \"selesai\": ..., \"aktif\": ...}`.",
          starterCode: `class TodoList:\n    def __init__(self):\n        self.items = []\n\n    def tambah(self, judul):\n        self.items.append({"judul": judul, "selesai": False})\n\n    def selesai(self, index):\n        if 0 <= index < len(self.items):\n            self.items[index]["selesai"] = True\n\n    # TODO: statistik()\n`,
          solution: `class TodoList:
    def __init__(self):
        self.items = []

    def tambah(self, judul):
        self.items.append({"judul": judul, "selesai": False})

    def selesai(self, index):
        if 0 <= index < len(self.items):
            self.items[index]["selesai"] = True

    def statistik(self):
        selesai = sum(1 for item in self.items if item["selesai"])
        return {
            "total": len(self.items),
            "selesai": selesai,
            "aktif": len(self.items) - selesai,
        }`,
          tests: [
            {
              id: "t1",
              name: "Statistik setelah satu selesai",
              code: `t = TodoList()\nt.tambah("a")\nt.tambah("b")\nt.selesai(0)\nassert t.statistik() == {"total": 2, "selesai": 1, "aktif": 1}, f"Dapat: {t.statistik()}"`,
            },
            {
              id: "t2",
              name: "List kosong",
              code: `t = TodoList()\nassert t.statistik() == {"total": 0, "selesai": 0, "aktif": 0}, f"Dapat: {t.statistik()}"`,
            },
          ],
          hints: [
            "sum(1 for item in self.items if item[\"selesai\"]) menghitung yang selesai.",
            "aktif = total - selesai.",
          ],
        },
      ],
    },
  ],
};
