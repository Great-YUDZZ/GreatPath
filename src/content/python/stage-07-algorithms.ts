import type { Stage } from "@/lib/content/types";

/**
 * Python Stage 7 · Algoritma Dasar
 * Pencarian, bubble sort, rekursi, binary search, challenge.
 */

export const pythonStage7: Stage = {
  id: "py-stage-7",
  title: "Algoritma Dasar",
  description:
    "Menulis algoritma sendiri: pencarian linear, bubble sort, rekursi, binary search, lalu challenge gabungan.",
  icon: "terminal-cli",
  lessons: [
    {
      id: "py-7-1",
      slug: "pencarian-linear",
      title: "Pencarian Linear",
      summary: "Mencari index sebuah nilai dengan menelusuri list satu per satu.",
      order: 1,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Linear search mengecek setiap elemen dari awal sampai ketemu. Sederhana, tapi paling lambat untuk data besar karena harus menelusuri semuanya.",
        },
        {
          type: "code",
          language: "python",
          code: `def cari(daftar, target):
    for i in range(len(daftar)):
        if daftar[i] == target:
            return i
    return -1

print(cari([5, 2, 9], 9))  # 2
print(cari([5, 2, 9], 7))  # -1`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Kompleksitas",
          text: "Linear search O(n): waktu bertambah sebanding panjang data. Untuk data terurut kita bisa lebih cepat dengan binary search.",
        },
      ],
      exercises: [
        {
          id: "py-7-1-ex1",
          title: "cari_index",
          instructions:
            "Buat fungsi `cari_index(daftar, target)` yang mengembalikan index target atau -1 bila tidak ada. Jangan pakai daftar.index().",
          starterCode: `# TODO: loop manual\n`,
          solution: `def cari_index(daftar, target):\n    for i in range(len(daftar)):\n        if daftar[i] == target:\n            return i\n    return -1`,
          tests: [
            {
              id: "t1",
              name: "Ketemu di index 2",
              code: `assert cari_index([5, 2, 9], 9) == 2, f"Dapat: {cari_index([5, 2, 9], 9)}"`,
            },
            {
              id: "t2",
              name: "Tidak ada -1",
              code: `assert cari_index([5, 2, 9], 7) == -1, "Harus -1"`,
            },
            {
              id: "t3",
              name: "Duplikat ambil yang pertama",
              code: `assert cari_index([1, 4, 4], 4) == 1, "Harus index pertama"`,
            },
          ],
          hints: [
            "Loop dengan range(len(daftar)) supaya dapat index i.",
            "return i begitu ketemu, return -1 setelah loop.",
          ],
        },
        {
          id: "py-7-1-ex2",
          title: "maks_manual",
          instructions:
            "Buat fungsi `maks_manual(daftar)` yang mengembalikan nilai terbesar tanpa max().",
          starterCode: `# TODO: simpan kandidat terbesar\n`,
          solution: `def maks_manual(daftar):\n    terbesar = daftar[0]\n    for nilai in daftar:\n        if nilai > terbesar:\n            terbesar = nilai\n    return terbesar`,
          tests: [
            {
              id: "t1",
              name: "List biasa",
              code: `assert maks_manual([3, 9, 1]) == 9, f"Dapat: {maks_manual([3, 9, 1])}"`,
            },
            {
              id: "t2",
              name: "List negatif",
              code: `assert maks_manual([-5, -2, -9]) == -2, f"Dapat: {maks_manual([-5, -2, -9])}"`,
            },
          ],
          hints: [
            "Mulai dari elemen pertama sebagai kandidat.",
            "Ganti kandidat bila ada yang lebih besar.",
          ],
        },
      ],
    },
    {
      id: "py-7-2",
      slug: "bubble-sort",
      title: "Bubble Sort",
      summary: "Mengurutkan dengan membandingkan dan menukar elemen bersebelahan.",
      order: 2,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Bubble sort berulang kali membandingkan dua elemen bersebelahan dan menukarnya bila urutannya salah. Setelah satu putaran, elemen terbesar 'naik' ke ujung.",
        },
        {
          type: "code",
          language: "python",
          code: `def bubble(daftar):
    n = len(daftar)
    for i in range(n):
        for j in range(n - 1 - i):
            if daftar[j] > daftar[j + 1]:
                daftar[j], daftar[j + 1] = daftar[j + 1], daftar[j]
    return daftar

print(bubble([5, 2, 9, 1]))  # [1, 2, 5, 9]`,
        },
        {
          type: "list",
          items: [
            "Tukar dua elemen sekaligus: a, b = b, a.",
            "Loop dalam cukup sampai n-1-i karena ujung sudah terurut.",
            "Kompleksitas O(n kuadrat), pelan tapi mudah dipahami.",
          ],
        },
      ],
      exercises: [
        {
          id: "py-7-2-ex1",
          title: "bubble_sort",
          instructions:
            "Buat fungsi `bubble_sort(daftar)` yang mengembalikan list terurut naik tanpa memakai sorted() atau sort().",
          starterCode: `# TODO: dua loop dan tukar\n`,
          solution: `def bubble_sort(daftar):
    n = len(daftar)
    hasil = daftar[:]
    for i in range(n):
        for j in range(n - 1 - i):
            if hasil[j] > hasil[j + 1]:
                hasil[j], hasil[j + 1] = hasil[j + 1], hasil[j]
    return hasil`,
          tests: [
            {
              id: "t1",
              name: "Angka acak",
              code: `assert bubble_sort([5, 2, 9, 1]) == [1, 2, 5, 9], f"Dapat: {bubble_sort([5, 2, 9, 1])}"`,
            },
            {
              id: "t2",
              name: "List kosong",
              code: `assert bubble_sort([]) == [], "List kosong harus tetap kosong"`,
            },
            {
              id: "t3",
              name: "Sudah terurut",
              code: `assert bubble_sort([1, 2, 3]) == [1, 2, 3], "Tidak boleh merusak urutan"`,
            },
          ],
          hints: [
            "Salin list dulu dengan daftar[:] supaya input tidak berubah.",
            "Tukar dengan hasil[j], hasil[j+1] = hasil[j+1], hasil[j].",
          ],
        },
        {
          id: "py-7-2-ex2",
          title: "Urutkan kata berdasarkan panjang",
          instructions:
            'Buat fungsi `urut_panjang(kata_list)` yang mengurutkan list kata berdasarkan panjang (terpendek dulu) memakai bubble sort manual. Contoh: ["python", "go", "java"] -> ["go", "java", "python"].',
          starterCode: `# TODO: bandingkan len() saat menukar\n`,
          solution: `def urut_panjang(kata_list):
    hasil = kata_list[:]
    n = len(hasil)
    for i in range(n):
        for j in range(n - 1 - i):
            if len(hasil[j]) > len(hasil[j + 1]):
                hasil[j], hasil[j + 1] = hasil[j + 1], hasil[j]
    return hasil`,
          tests: [
            {
              id: "t1",
              name: "Urut terpendek",
              code: `assert urut_panjang(["python", "go", "java"]) == ["go", "java", "python"], f"Dapat: {urut_panjang(['python', 'go', 'java'])}"`,
            },
          ],
          hints: [
            "Bandingkan len(hasil[j]) > len(hasil[j + 1]).",
            "Pola tukar sama seperti bubble sort angka.",
          ],
        },
      ],
    },
    {
      id: "py-7-3",
      slug: "rekursi",
      title: "Rekursi",
      summary: "Fungsi yang memanggil dirinya sendiri, dengan base case yang wajib.",
      order: 3,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Rekursi adalah fungsi yang memanggil dirinya sendiri dengan masalah yang lebih kecil. Wajib ada base case, kondisi berhenti, atau akan berputar selamanya.",
        },
        {
          type: "code",
          language: "python",
          code: `def faktorial(n):
    if n <= 1:        # base case
        return 1
    return n * faktorial(n - 1)

print(faktorial(5))  # 120 · 5*4*3*2*1

def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(6))  # 8`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Base case",
          text: "Tanpa base case, rekursi tak pernah berhenti dan akhirnya RecursionError. Pastikan setiap panggilan mendekat ke base case.",
        },
      ],
      exercises: [
        {
          id: "py-7-3-ex1",
          title: "faktorial_rekursif",
          instructions:
            "Buat fungsi `faktorial_rekursif(n)` yang mengembalikan n! secara rekursif. faktorial_rekursif(0) = 1.",
          starterCode: `# TODO: base case lalu panggil diri sendiri\n`,
          solution: `def faktorial_rekursif(n):
    if n <= 1:
        return 1
    return n * faktorial_rekursif(n - 1)`,
          tests: [
            {
              id: "t1",
              name: "5! = 120",
              code: `assert faktorial_rekursif(5) == 120, f"Dapat: {faktorial_rekursif(5)}"`,
            },
            {
              id: "t2",
              name: "0! = 1",
              code: `assert faktorial_rekursif(0) == 1, "0! harus 1"`,
            },
          ],
          hints: ["if n <= 1: return 1", "return n * faktorial_rekursif(n - 1)"],
        },
        {
          id: "py-7-3-ex2",
          title: "fib",
          instructions:
            "Buat fungsi `fib(n)` rekursif: fib(0)=0, fib(1)=1, fib(n)=fib(n-1)+fib(n-2).",
          starterCode: `# TODO: dua base case\n`,
          solution: `def fib(n):
    if n <= 1:
        return n
    return fib(n - 1) + fib(n - 2)`,
          tests: [
            {
              id: "t1",
              name: "fib(6) = 8",
              code: `assert fib(6) == 8, f"Dapat: {fib(6)}"`,
            },
            {
              id: "t2",
              name: "fib(0) = 0",
              code: `assert fib(0) == 0, "fib(0) harus 0"`,
            },
            {
              id: "t3",
              name: "fib(1) = 1",
              code: `assert fib(1) == 1, "fib(1) harus 1"`,
            },
          ],
          hints: ["Dua base case: n <= 1 return n.", "Kalau tidak, jumlahkan dua panggilan."],
        },
        {
          id: "py-7-3-ex3",
          title: "Jumlah digit rekursif",
          instructions:
            "Buat fungsi `jumlah_digit(n)` rekursif yang menjumlahkan digit, contoh 1234 -> 10.",
          starterCode: `# TODO: base case n < 10\n`,
          solution: `def jumlah_digit(n):
    if n < 10:
        return n
    return n % 10 + jumlah_digit(n // 10)`,
          tests: [
            {
              id: "t1",
              name: "1234 = 10",
              code: `assert jumlah_digit(1234) == 10, f"Dapat: {jumlah_digit(1234)}"`,
            },
            {
              id: "t2",
              name: "7 = 7",
              code: `assert jumlah_digit(7) == 7, f"Dapat: {jumlah_digit(7)}"`,
            },
          ],
          hints: [
            "n % 10 adalah digit terakhir.",
            "n // 10 membuang digit terakhir.",
            "Base case: n < 10 return n.",
          ],
        },
      ],
    },
    {
      id: "py-7-4",
      slug: "binary-search",
      title: "Binary Search",
      summary: "Pencarian cepat pada data terurut dengan membagi dua ruang pencarian.",
      order: 4,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Binary search hanya bekerja pada data terurut. Bandingkan target dengan elemen tengah, lalu buang setengah yang tidak mungkin.",
        },
        {
          type: "code",
          language: "python",
          code: `def binary_search(daftar, target):
    kiri, kanan = 0, len(daftar) - 1
    while kiri <= kanan:
        tengah = (kiri + kanan) // 2
        if daftar[tengah] == target:
            return tengah
        elif daftar[tengah] < target:
            kiri = tengah + 1
        else:
            kanan = tengah - 1
    return -1

print(binary_search([1, 3, 5, 7, 9], 7))  # 3
print(binary_search([1, 3, 5, 7, 9], 4))  # -1`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Kenapa cepat",
          text: "Tiap langkah membuang setengah data: O(log n). Untuk satu juta data hanya sekitar 20 langkah.",
        },
      ],
      exercises: [
        {
          id: "py-7-4-ex1",
          title: "binary_search",
          instructions:
            "Buat fungsi `binary_search(daftar, target)` yang mengembalikan index target pada list TERURUT, atau -1.",
          starterCode: `# TODO: kiri, kanan, tengah\n`,
          solution: `def binary_search(daftar, target):
    kiri, kanan = 0, len(daftar) - 1
    while kiri <= kanan:
        tengah = (kiri + kanan) // 2
        if daftar[tengah] == target:
            return tengah
        elif daftar[tengah] < target:
            kiri = tengah + 1
        else:
            kanan = tengah - 1
    return -1`,
          tests: [
            {
              id: "t1",
              name: "Target ada",
              code: `assert binary_search([1, 3, 5, 7, 9], 7) == 3, f"Dapat: {binary_search([1, 3, 5, 7, 9], 7)}"`,
            },
            {
              id: "t2",
              name: "Target tidak ada",
              code: `assert binary_search([1, 3, 5, 7, 9], 4) == -1, "Harus -1"`,
            },
            {
              id: "t3",
              name: "List kosong",
              code: `assert binary_search([], 1) == -1, "List kosong harus -1"`,
            },
          ],
          hints: [
            "Gunakan while kiri <= kanan.",
            "Tengah: (kiri + kanan) // 2.",
            "Geser kiri/kanan berdasarkan perbandingan.",
          ],
        },
      ],
    },
    {
      id: "py-7-5",
      slug: "challenge-algoritma",
      title: "Challenge: Algoritma",
      summary: "Two sum, anagram, dan maximum subarray.",
      order: 5,
      xpReward: 60,
      theory: [
        {
          type: "paragraph",
          text: "Tiga soal algoritma klasik. Fokus pada kebenaran dulu, lalu pikirkan efisiensinya.",
        },
      ],
      exercises: [
        {
          id: "py-7-5-ex1",
          title: "two_sum",
          instructions:
            "Buat fungsi `two_sum(daftar, target)` yang mengembalikan pasangan index (i, j) dengan i < j dan daftar[i] + daftar[j] == target, atau None. Contoh: two_sum([2, 7, 11], 9) -> (0, 1).",
          starterCode: `# TODO: cek pasangan\n`,
          solution: `def two_sum(daftar, target):
    for i in range(len(daftar)):
        for j in range(i + 1, len(daftar)):
            if daftar[i] + daftar[j] == target:
                return (i, j)
    return None`,
          tests: [
            {
              id: "t1",
              name: "Pasangan ketemu",
              code: `assert two_sum([2, 7, 11], 9) == (0, 1), f"Dapat: {two_sum([2, 7, 11], 9)}"`,
            },
            {
              id: "t2",
              name: "Tidak ada pasangan",
              code: `assert two_sum([1, 2], 10) is None, "Harus None"`,
            },
            {
              id: "t3",
              name: "Bukan elemen yang sama dua kali",
              code: `assert two_sum([5, 1], 10) is None, "Tidak boleh memakai elemen yang sama dua kali"`,
            },
          ],
          hints: [
            "Loop i, lalu j mulai dari i + 1.",
            "Kembalikan tuple (i, j) begitu jumlahnya cocok.",
          ],
        },
        {
          id: "py-7-5-ex2",
          title: "is_anagram",
          instructions:
            'Buat fungsi `is_anagram(a, b)` yang mengembalikan True bila dua kata memakai huruf yang sama (abaikan spasi dan kapitalisasi). Contoh: is_anagram("Listen", "Silent") -> True.',
          starterCode: `# TODO: bandingkan isi yang diurutkan\n`,
          solution: `def is_anagram(a, b):
    rapi_a = sorted(a.lower().replace(" ", ""))
    rapi_b = sorted(b.lower().replace(" ", ""))
    return rapi_a == rapi_b`,
          tests: [
            {
              id: "t1",
              name: "Listen dan Silent",
              code: `assert is_anagram("Listen", "Silent") is True, "Harus True"`,
            },
            {
              id: "t2",
              name: "Bukan anagram",
              code: `assert is_anagram("abc", "abd") is False, "Harus False"`,
            },
          ],
          hints: [
            "Normalisasi dulu: lower dan hapus spasi.",
            "Dua kata anagram bila huruf terurutnya sama.",
          ],
        },
        {
          id: "py-7-5-ex3",
          title: "Maximum subarray",
          instructions:
            "Buat fungsi `max_subarray(daftar)` yang mengembalikan jumlah terbesar dari subarray berurutan. Contoh: [-2, 1, -3, 4, -1, 2] -> 5 (dari 4 + -1 + 2).",
          starterCode: `# TODO: algoritma Kadane\n`,
          solution: `def max_subarray(daftar):
    terbaik = daftar[0]
    sekarang = daftar[0]
    for nilai in daftar[1:]:
        sekarang = max(nilai, sekarang + nilai)
        terbaik = max(terbaik, sekarang)
    return terbaik`,
          tests: [
            {
              id: "t1",
              name: "Contoh campuran",
              code: `assert max_subarray([-2, 1, -3, 4, -1, 2]) == 5, f"Dapat: {max_subarray([-2, 1, -3, 4, -1, 2])}"`,
            },
            {
              id: "t2",
              name: "Semua positif",
              code: `assert max_subarray([1, 2, 3]) == 6, "Jumlahkan semua"`,
            },
            {
              id: "t3",
              name: "Semua negatif",
              code: `assert max_subarray([-5, -2, -9]) == -2, "Ambil yang terbesar"`,
            },
          ],
          hints: [
            "Algoritma Kadane: di tiap elemen, pilih lanjut subarray lama atau mulai baru.",
            "sekarang = max(nilai, sekarang + nilai)",
            "Simpan nilai terbaik yang pernah dilihat.",
          ],
        },
      ],
    },
  ],
};
