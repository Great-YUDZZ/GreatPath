import type { Stage } from "@/lib/content/types";

/**
 * Python Stage 3 · Struktur Data
 * list, slicing, tuple, dict, set, lalu challenge olah data.
 */

export const pythonStage3: Stage = {
  id: "py-stage-3",
  title: "Struktur Data",
  description:
    "Menyimpan banyak nilai sekaligus: list, tuple, dictionary, dan set, plus operasi yang paling sering dipakai.",
  icon: "code-challenge",
  lessons: [
    {
      id: "py-3-1",
      slug: "list-dasar",
      title: "List Dasar",
      summary: "Membuat list, mengakses dengan index, menambah dan mengubah isi.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "List adalah kumpulan nilai berurutan yang bisa diubah. Ditulis dengan tanda kurung siku dan dipisahkan koma.",
        },
        {
          type: "code",
          language: "python",
          code: `buah = ["apel", "jeruk", "pisang"]
print(buah[0])   # apel, index mulai dari 0
print(buah[-1])  # pisang, index negatif dari belakang
print(len(buah)) # 3

buah.append("mangga")   # tambah di akhir
buah[0] = "melon"      # ganti elemen
print(buah)            # ['melon', 'jeruk', 'pisang', 'mangga']`,
        },
        {
          type: "list",
          items: [
            "angka = [3, 1, 4] · list boleh berisi angka, string, bahkan campuran.",
            "Index di luar jangkauan menghasilkan IndexError.",
            "sum(), max(), dan min() bekerja pada list angka.",
          ],
        },
      ],
      exercises: [
        {
          id: "py-3-1-ex1",
          title: "Tambah dan ganti",
          instructions:
            'Diberikan `buah = ["apel", "jeruk", "pisang"]`. Tambahkan `"mangga"` di akhir, lalu ganti elemen pertama jadi `"melon"`.',
          starterCode: `buah = ["apel", "jeruk", "pisang"]\n\n# TODO: append dan ganti elemen pertama\n\nprint(buah)\n`,
          solution: `buah = ["apel", "jeruk", "pisang"]\n\nbuah.append("mangga")\nbuah[0] = "melon"\n\nprint(buah)`,
          tests: [
            {
              id: "t1",
              name: "Isi list tepat",
              code: `assert buah == ["melon", "jeruk", "pisang", "mangga"], f"Dapat: {buah!r}"`,
            },
          ],
          hints: [
            "append menambah di akhir.",
            "buah[0] = ... mengganti elemen pertama.",
          ],
        },
        {
          id: "py-3-1-ex2",
          title: "Statistik sederhana",
          instructions:
            "Diberikan `angka = [3, 1, 4, 1, 5]`. Hitung `total`, `terbesar`, dan `terkecil`.",
          starterCode: `angka = [3, 1, 4, 1, 5]\n\n# TODO: hitung total, terbesar, terkecil\n\nprint(total, terbesar, terkecil)\n`,
          solution: `angka = [3, 1, 4, 1, 5]\n\ntotal = sum(angka)\nterbesar = max(angka)\nterkecil = min(angka)\n\nprint(total, terbesar, terkecil)`,
          tests: [
            {
              id: "t1",
              name: "Total 14",
              code: `assert total == 14, f"total harus 14, dapat: {total!r}"`,
            },
            {
              id: "t2",
              name: "Max 5, min 1",
              code: `assert terbesar == 5 and terkecil == 1, f"Dapat: max={terbesar!r}, min={terkecil!r}"`,
            },
          ],
          hints: [
            "sum() menjumlahkan seluruh isi list.",
            "max() dan min() mencari nilai terbesar dan terkecil.",
          ],
        },
      ],
    },
    {
      id: "py-3-2",
      slug: "slicing-dan-method-list",
      title: "Slicing dan Method List",
      summary: "Mengambil potongan list dan method penting: sort, reverse, pop, in.",
      order: 2,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Slicing mengambil potongan list dengan pola list[start:stop:step]. stop tidak ikut diambil.",
        },
        {
          type: "code",
          language: "python",
          code: `data = [10, 20, 30, 40, 50]
print(data[0:3])   # [10, 20, 30]
print(data[2:])    # [30, 40, 50]
print(data[:2])    # [10, 20]
print(data[::2])   # [10, 30, 50] · langkah 2
print(data[::-1])  # [50, 40, 30, 20, 10] · dibalik

data.sort()        # urut naik, mengubah list asli
data.reverse()     # balik urutan
akhir = data.pop() # ambil dan hapus elemen terakhir
print(30 in data)  # cek keberadaan`,
        },
      ],
      exercises: [
        {
          id: "py-3-2-ex1",
          title: "Potongan data",
          instructions:
            "Diberikan `data = [10, 20, 30, 40, 50]`. Simpan tiga elemen pertama di `awal`, dua terakhir di `akhir`, dan seluruh list terbalik di `terbalik`.",
          starterCode: `data = [10, 20, 30, 40, 50]\n\n# TODO: slicing\nawal = ...\nakhir = ...\nterbalik = ...\n`,
          solution: `data = [10, 20, 30, 40, 50]\n\nawal = data[:3]\nakhir = data[-2:]\nterbalik = data[::-1]`,
          tests: [
            {
              id: "t1",
              name: "awal benar",
              code: `assert awal == [10, 20, 30], f"Dapat: {awal!r}"`,
            },
            {
              id: "t2",
              name: "akhir benar",
              code: `assert akhir == [40, 50], f"Dapat: {akhir!r}"`,
            },
            {
              id: "t3",
              name: "terbalik benar",
              code: `assert terbalik == [50, 40, 30, 20, 10], f"Dapat: {terbalik!r}"`,
            },
          ],
          hints: [
            "data[:3] mengambil index 0 sampai 2.",
            "data[-2:] mengambil dua terakhir.",
            "data[::-1] membalik seluruh list.",
          ],
        },
        {
          id: "py-3-2-ex2",
          title: "Urutkan lalu ambil",
          instructions:
            "Diberikan `acak = [5, 2, 9, 1]`. Urutkan naik memakai sort(), simpan elemen terbesar di `terbesar`, lalu hapus elemen terakhir dengan pop() (simpan hasilnya di `diambil`).",
          starterCode: `acak = [5, 2, 9, 1]\n\n# TODO: sort, cek terbesar, pop\n\nprint(acak)\n`,
          solution: `acak = [5, 2, 9, 1]\n\nacak.sort()\nterbesar = acak[-1]\ndiambil = acak.pop()\n\nprint(acak)`,
          tests: [
            {
              id: "t1",
              name: "Terbesar 9",
              code: `assert terbesar == 9, f"Dapat: {terbesar!r}"`,
            },
            {
              id: "t2",
              name: "List akhir [1, 2, 5]",
              code: `assert acak == [1, 2, 5], f"Dapat: {acak!r}"`,
            },
            {
              id: "t3",
              name: "Yang di-pop 9",
              code: `assert diambil == 9, f"Dapat: {diambil!r}"`,
            },
          ],
          hints: [
            "sort() mengurutkan naik, elemen terbesar ada di index -1.",
            "pop() menghapus dan mengembalikan elemen terakhir.",
          ],
        },
      ],
    },
    {
      id: "py-3-3",
      slug: "tuple",
      title: "Tuple",
      summary: "Kumpulan nilai yang tidak bisa diubah, cocok untuk pasangan data.",
      order: 3,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Tuple mirip list, tapi isinya tidak bisa diubah setelah dibuat. Ditulis dengan tanda kurung biasa.",
        },
        {
          type: "code",
          language: "python",
          code: `koordinat = (8, 5)
print(koordinat[0])  # 8
# koordinat[0] = 1   # TypeError: tuple tidak bisa diubah

x, y = koordinat     # unpacking
print(x, y)          # 8 5

pasangan = ("Budi", 17)
nama, umur = pasangan`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Kapan pakai tuple?",
          text: "Saat data memang tidak boleh berubah, misalnya koordinat, pasangan key-value, atau hasil fungsi yang mengembalikan beberapa nilai.",
        },
      ],
      exercises: [
        {
          id: "py-3-3-ex1",
          title: "Unpack koordinat",
          instructions:
            "Diberikan `koordinat = (8, 5)`. Unpack ke `x` dan `y`, lalu hitung `total = x + y`.",
          starterCode: `koordinat = (8, 5)\n\n# TODO: unpack\nx, y = ...\ntotal = ...\n`,
          solution: `koordinat = (8, 5)\n\nx, y = koordinat\ntotal = x + y`,
          tests: [
            {
              id: "t1",
              name: "x dan y benar",
              code: `assert (x, y) == (8, 5), f"Dapat: {(x, y)!r}"`,
            },
            {
              id: "t2",
              name: "Total 13",
              code: `assert total == 13, f"Dapat: {total!r}"`,
            },
          ],
          hints: ["x, y = koordinat membagi isi tuple.", "total = x + y."],
        },
        {
          id: "py-3-3-ex2",
          title: "Data siswa",
          instructions:
            'Diberikan `siswa = ("Rina", 90)`. Unpack menjadi `nama` dan `nilai`, lalu buat `lulus = nilai >= 75`.',
          starterCode: `siswa = ("Rina", 90)\n\n# TODO: unpack dan cek kelulusan\n`,
          solution: `siswa = ("Rina", 90)\n\nnama, nilai = siswa\nlulus = nilai >= 75`,
          tests: [
            {
              id: "t1",
              name: "nama Rina",
              code: `assert nama == "Rina", f"Dapat: {nama!r}"`,
            },
            {
              id: "t2",
              name: "lulus True",
              code: `assert lulus is True, f"Dapat: {lulus!r}"`,
            },
          ],
          hints: ["Unpack dengan dua nama variabel.", "Perbandingan menghasilkan boolean."],
        },
      ],
    },
    {
      id: "py-3-4",
      slug: "dictionary",
      title: "Dictionary",
      summary: "Menyimpan data berpasangan key-value dan mengolahnya.",
      order: 4,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Dictionary menyimpan pasangan key: value. Akses lewat key, bukan index angka.",
        },
        {
          type: "code",
          language: "python",
          code: `siswa = {"nama": "Rina", "nilai": 90}
print(siswa["nama"])      # Rina
siswa["kota"] = "Denpasar"  # tambah key baru
siswa["nilai"] = 95        # update
print(siswa.get("umur"))   # None, aman kalau key tidak ada

for key, value in siswa.items():
    print(key, value)

print("nama" in siswa)     # cek key`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Key yang tidak ada",
          text: 'siswa["umur"] langsung error KeyError. Pakai siswa.get("umur") kalau key-nya mungkin tidak ada.',
        },
      ],
      exercises: [
        {
          id: "py-3-4-ex1",
          title: "Update profil",
          instructions:
            'Diberikan `siswa = {"nama": "Rina", "nilai": 90}`. Tambahkan key `"kota"` berisi `"Denpasar"`, lalu ubah `nilai` menjadi `95`.',
          starterCode: `siswa = {"nama": "Rina", "nilai": 90}\n\n# TODO: tambah kota, update nilai\n`,
          solution: `siswa = {"nama": "Rina", "nilai": 90}\n\nsiswa["kota"] = "Denpasar"\nsiswa["nilai"] = 95`,
          tests: [
            {
              id: "t1",
              name: "Kota tersimpan",
              code: `assert siswa.get("kota") == "Denpasar", f"Dapat: {siswa!r}"`,
            },
            {
              id: "t2",
              name: "Nilai 95",
              code: `assert siswa.get("nilai") == 95, f"Dapat: {siswa!r}"`,
            },
          ],
          hints: ["siswa[\"kota\"] = ... menambah key baru.", "Key yang sudah ada otomatis di-update."],
        },
        {
          id: "py-3-4-ex2",
          title: "Hitung frekuensi huruf",
          instructions:
            'Diberikan `kata = "mama"`. Hitung frekuensi tiap huruf ke `frekuensi` (dict), hasil akhir {"m": 2, "a": 2}.',
          starterCode: `kata = "mama"\nfrekuensi = {}\n\n# TODO: loop tiap huruf, tambah hitungan\n\nprint(frekuensi)\n`,
          solution: `kata = "mama"\nfrekuensi = {}\n\nfor huruf in kata:\n    frekuensi[huruf] = frekuensi.get(huruf, 0) + 1\n\nprint(frekuensi)`,
          tests: [
            {
              id: "t1",
              name: "Frekuensi benar",
              code: `assert frekuensi == {"m": 2, "a": 2}, f"Dapat: {frekuensi!r}"`,
            },
          ],
          hints: [
            "get(huruf, 0) mengembalikan 0 kalau belum ada.",
            "frekuensi[huruf] = frekuensi.get(huruf, 0) + 1 menambah hitungan.",
          ],
        },
        {
          id: "py-3-4-ex3",
          title: "Kurangi stok",
          instructions:
            'Diberikan `stok = {"apel": 10, "jeruk": 5}` dan `dibeli = {"apel": 3, "jeruk": 2}`. Kurangi stok sesuai pembelian, simpan di `stok_akhir`.',
          starterCode: `stok = {"apel": 10, "jeruk": 5}\ndibeli = {"apel": 3, "jeruk": 2}\nstok_akhir = {}\n\n# TODO: hitung sisa per barang\n`,
          solution: `stok = {"apel": 10, "jeruk": 5}\ndibeli = {"apel": 3, "jeruk": 2}\nstok_akhir = {}\n\nfor barang, jumlah in stok.items():\n    stok_akhir[barang] = jumlah - dibeli.get(barang, 0)`,
          tests: [
            {
              id: "t1",
              name: "Stok akhir tepat",
              code: `assert stok_akhir == {"apel": 7, "jeruk": 3}, f"Dapat: {stok_akhir!r}"`,
            },
          ],
          hints: [
            "Iterasi stok.items() untuk tiap barang.",
            "dibeli.get(barang, 0) aman kalau barang tidak dibeli.",
          ],
        },
      ],
    },
    {
      id: "py-3-5",
      slug: "set",
      title: "Set",
      summary: "Kumpulan unik tanpa urutan, untuk menghapus duplikat dan operasi himpunan.",
      order: 5,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Set adalah kumpulan nilai unik tanpa urutan. Cocok untuk menghapus duplikat dan operasi himpunan.",
        },
        {
          type: "code",
          language: "python",
          code: `angka = [1, 2, 2, 3, 3, 3]
unik = set(angka)
print(unik)        # {1, 2, 3}
print(len(unik))   # 3

a = {1, 2, 3}
b = {3, 4}
print(a & b)  # {3} · irisan
print(a | b)  # {1, 2, 3, 4} · gabungan
print(a - b)  # {1, 2} · selisih
print(2 in a) # True`,
        },
      ],
      exercises: [
        {
          id: "py-3-5-ex1",
          title: "Hapus duplikat",
          instructions:
            "Diberikan `nilai = [7, 7, 8, 9, 9, 9, 10]`. Ubah ke set di `unik`, lalu simpan jumlahnya di `jumlah_unik`.",
          starterCode: `nilai = [7, 7, 8, 9, 9, 9, 10]\n\n# TODO: set dan hitung\nunik = ...\njumlah_unik = ...\n`,
          solution: `nilai = [7, 7, 8, 9, 9, 9, 10]\n\nunik = set(nilai)\njumlah_unik = len(unik)`,
          tests: [
            {
              id: "t1",
              name: "Empat nilai unik",
              code: `assert jumlah_unik == 4, f"Dapat: {jumlah_unik!r}"`,
            },
            {
              id: "t2",
              name: "unik bertipe set",
              code: `assert isinstance(unik, set), "unik harus set"`,
            },
          ],
          hints: ["set(list) otomatis membuang duplikat.", "len(set) menghitung elemen unik."],
        },
        {
          id: "py-3-5-ex2",
          title: "Irisan dan gabungan",
          instructions:
            "Diberikan `a = {1, 2, 3}` dan `b = {3, 4, 5}`. Simpan irisan di `irisan` dan gabungan di `gabungan`.",
          starterCode: `a = {1, 2, 3}\nb = {3, 4, 5}\n\n# TODO: irisan dan gabungan\n`,
          solution: `a = {1, 2, 3}\nb = {3, 4, 5}\n\nirisan = a & b\ngabungan = a | b`,
          tests: [
            {
              id: "t1",
              name: "Irisan {3}",
              code: `assert irisan == {3}, f"Dapat: {irisan!r}"`,
            },
            {
              id: "t2",
              name: "Gabungan semua",
              code: `assert gabungan == {1, 2, 3, 4, 5}, f"Dapat: {gabungan!r}"`,
            },
          ],
          hints: ["& untuk irisan (yang ada di dua-duanya).", "| untuk gabungan."],
        },
      ],
    },
    {
      id: "py-3-6",
      slug: "challenge-struktur-data",
      title: "Challenge: Olah Data",
      summary: "Gabungkan list dan dict untuk mengolah data nyata.",
      order: 6,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Challenge campuran: hitung statistik dari list, hitung frekuensi kata, dan gabungkan dua dictionary.",
        },
      ],
      exercises: [
        {
          id: "py-3-6-ex1",
          title: "Rata-rata nilai",
          instructions:
            "Diberikan `nilai = [80, 90, 70, 85]`. Hitung `rata_rata` dan `tertinggi`.",
          starterCode: `nilai = [80, 90, 70, 85]\n\n# TODO: rata-rata dan max\n`,
          solution: `nilai = [80, 90, 70, 85]\n\nrata_rata = sum(nilai) / len(nilai)\ntertinggi = max(nilai)`,
          tests: [
            {
              id: "t1",
              name: "Rata-rata 81.25",
              code: `assert rata_rata == 81.25, f"Dapat: {rata_rata!r}"`,
            },
            {
              id: "t2",
              name: "Tertinggi 90",
              code: `assert tertinggi == 90, f"Dapat: {tertinggi!r}"`,
            },
          ],
          hints: ["Rata-rata = jumlah dibagi banyak data.", "len(nilai) adalah jumlah data."],
        },
        {
          id: "py-3-6-ex2",
          title: "Frekuensi kata",
          instructions:
            'Diberikan `kalimat = "aku belajar aku suka"`. Pecah dengan split(), hitung frekuensi tiap kata ke `frekuensi`. Hasil: {"aku": 2, "belajar": 1, "suka": 1}.',
          starterCode: `kalimat = "aku belajar aku suka"\nfrekuensi = {}\n\n# TODO: split lalu hitung\n`,
          solution: `kalimat = "aku belajar aku suka"\nfrekuensi = {}\n\nfor kata in kalimat.split():\n    frekuensi[kata] = frekuensi.get(kata, 0) + 1`,
          tests: [
            {
              id: "t1",
              name: "Frekuensi tepat",
              code: `assert frekuensi == {"aku": 2, "belajar": 1, "suka": 1}, f"Dapat: {frekuensi!r}"`,
            },
          ],
          hints: [
            "kalimat.split() menghasilkan list kata.",
            "Pola hitung frekuensi sama seperti lesson dictionary.",
          ],
        },
        {
          id: "py-3-6-ex3",
          title: "Gabung data siswa",
          instructions:
            'Diberikan `data1 = {"nama": "Rina"}` dan `data2 = {"nilai": 90, "kota": "Denpasar"}`. Gabungkan keduanya ke `profil`.',
          starterCode: `data1 = {"nama": "Rina"}\ndata2 = {"nilai": 90, "kota": "Denpasar"}\n\n# TODO: gabungkan\nprofil = ...\n`,
          solution: `data1 = {"nama": "Rina"}\ndata2 = {"nilai": 90, "kota": "Denpasar"}\n\nprofil = {**data1, **data2}`,
          tests: [
            {
              id: "t1",
              name: "Profil lengkap",
              code: `assert profil == {"nama": "Rina", "nilai": 90, "kota": "Denpasar"}, f"Dapat: {profil!r}"`,
            },
          ],
          hints: [
            "{**data1, **data2} menggabungkan dua dict.",
            "Key yang sama akan ditimpa nilai dari dict kedua.",
          ],
        },
      ],
    },
  ],
};
