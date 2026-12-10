import type { Stage } from "@/lib/content/types";

/**
 * Python Stage 5 · String Lanjutan
 * Method string, formatting, karakter, regex ringan, challenge.
 */

export const pythonStage5: Stage = {
  id: "py-stage-5",
  title: "String Lanjutan",
  description:
    "Mengolah teks seperti data sungguhan: method string, formatting rapi, karakter, regex ringan, dan challenge.",
  icon: "book-lesson",
  lessons: [
    {
      id: "py-5-1",
      slug: "method-string",
      title: "Method String Penting",
      summary: "strip, title, replace, split, join, count, dan teman-temannya.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "String punya banyak method siap pakai. Yang paling sering dipakai:",
        },
        {
          type: "code",
          language: "python",
          code: `teks = "  belajar Python itu seru  "
print(teks.strip())        # hapus spasi tepi
print(teks.title())        # Belajar Python Itu Seru
print(teks.lower())        # belajar python itu seru
print(teks.replace("seru", "asik"))
print("a,b,c".split(","))    # ['a', 'b', 'c']
print("-".join(["a", "b"]))  # a-b
print("mama".count("m"))   # 2
print("python".startswith("py"))  # True`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Chaining",
          text: "Method bisa dirantai karena masing-masing mengembalikan string baru: teks.strip().title()",
        },
      ],
      exercises: [
        {
          id: "py-5-1-ex1",
          title: "Rapikan judul",
          instructions:
            'Diberikan `teks = "  belajar python  "`. Simpan versi tanpa spasi tepi dan berawalan kapital tiap kata di `rapi`.',
          starterCode: `teks = "  belajar python  "\n\n# TODO: strip lalu title\nrapi = ...\n`,
          solution: `teks = "  belajar python  "\n\nrapi = teks.strip().title()`,
          tests: [
            {
              id: "t1",
              name: "Hasil 'Belajar Python'",
              code: `assert rapi == "Belajar Python", f"Dapat: {rapi!r}"`,
            },
          ],
          hints: ["strip() dulu, baru title().", "Bisa dirantai dalam satu baris."],
        },
        {
          id: "py-5-1-ex2",
          title: "Pecah lalu gabung",
          instructions:
            'Diberikan `kalimat = "satu dua tiga"`. Pecah jadi list kata di `daftar`, lalu gabungkan kembali dengan pemisah `" - "` di `gabung`.',
          starterCode: `kalimat = "satu dua tiga"\n\n# TODO: split dan join\ndaftar = ...\n`,
          solution: `kalimat = "satu dua tiga"\n\ndaftar = kalimat.split()\ngabung = " - ".join(daftar)`,
          tests: [
            {
              id: "t1",
              name: "Daftar 3 kata",
              code: `assert daftar == ["satu", "dua", "tiga"], f"Dapat: {daftar!r}"`,
            },
            {
              id: "t2",
              name: "Gabungan benar",
              code: `assert gabung == "satu - dua - tiga", f"Dapat: {gabung!r}"`,
            },
          ],
          hints: [
            "split() tanpa argumen memecah per spasi.",
            '" - ".join(daftar) menggabung dengan pemisah.',
          ],
        },
      ],
    },
    {
      id: "py-5-2",
      slug: "formatting-string",
      title: "Formatting Rapi",
      summary: "Format spec f-string: desimal, ribuan, padding, dan rata kanan.",
      order: 2,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Di dalam f-string, setelah titik dua kamu bisa menulis format spec untuk mengatur tampilan angka dan teks.",
        },
        {
          type: "code",
          language: "python",
          code: `harga = 12345.678
print(f"{harga:.2f}")    # 12345.68 · 2 desimal
print(f"{harga:,.2f}")   # 12,345.68 · pemisah ribuan
print(f"{harga:,.0f}")   # 12,346 · bulat

n = 7
print(f"{n:03d}")       # 007 · padding nol
print(f"{n:>5}")        #     7 · rata kanan lebar 5
print(f"{'ok':<5}|")    # ok   | · rata kiri
print(f"{0.75:.0%}")    # 75% · persen`,
        },
      ],
      exercises: [
        {
          id: "py-5-2-ex1",
          title: "Harga rupiah",
          instructions:
            'Diberikan `harga = 12345.678`. Buat `teks_harga` berisi `Rp12,345.68` memakai f-string.',
          starterCode: `harga = 12345.678\n\n# TODO: Rp + 2 desimal + pemisah ribuan\nteks_harga = ...\n`,
          solution: `harga = 12345.678\n\nteks_harga = f"Rp{harga:,.2f}"`,
          tests: [
            {
              id: "t1",
              name: "Format tepat",
              code: `assert teks_harga == "Rp12,345.68", f"Dapat: {teks_harga!r}"`,
            },
          ],
          hints: ["Format: ,.2f artinya pemisah ribuan dan 2 desimal.", 'f"Rp{harga:,.2f}"'],
        },
        {
          id: "py-5-2-ex2",
          title: "Nomor antrian",
          instructions:
            "Diberikan `nomor = 7`. Buat `label` berisi `007` (tiga digit, padding nol).",
          starterCode: `nomor = 7\n\n# TODO: padding nol\nlabel = ...\n`,
          solution: `nomor = 7\n\nlabel = f"{nomor:03d}"`,
          tests: [
            {
              id: "t1",
              name: "Label 007",
              code: `assert label == "007", f"Dapat: {label!r}"`,
            },
          ],
          hints: ["03d artinya lebar 3 digit dengan nol di depan.", 'f"{nomor:03d}"'],
        },
        {
          id: "py-5-2-ex3",
          title: "Persen",
          instructions:
            "Diberikan `rasio = 0.756`. Buat `persen` berisi `75.6%` (satu desimal).",
          starterCode: `rasio = 0.756\n\n# TODO: format persen 1 desimal\npersen = ...\n`,
          solution: `rasio = 0.756\n\npersen = f"{rasio:.1%}"`,
          tests: [
            {
              id: "t1",
              name: "75.6%",
              code: `assert persen == "75.6%", f"Dapat: {persen!r}"`,
            },
          ],
          hints: ["% di format spec mengalikan 100 dan menambah tanda persen.", 'f"{rasio:.1%}"'],
        },
      ],
    },
    {
      id: "py-5-3",
      slug: "karakter-dan-ord",
      title: "Karakter, ord, dan chr",
      summary: "String adalah urutan karakter, dan tiap karakter punya kode.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "String bisa diiterasi per karakter. ord() memberi kode angka karakter, chr() sebaliknya. Ada juga pemeriksa kategori karakter.",
        },
        {
          type: "code",
          language: "python",
          code: `print(ord("A"))   # 65
print(chr(66))    # B

teks = "Halo 123"
for huruf in teks:
    print(huruf, huruf.isalpha(), huruf.isdigit(), huruf.isspace())

# Halo · semua huruf punya kode berurutan: A=65, B=66, ...
print(ord("a") - ord("A"))  # 32 · selisih huruf besar dan kecil`,
        },
        {
          type: "list",
          items: [
            "isalpha(): hanya huruf.",
            "isdigit(): hanya angka.",
            "isupper() / islower(): cek kapitalisasi.",
          ],
        },
      ],
      exercises: [
        {
          id: "py-5-3-ex1",
          title: "Kode karakter",
          instructions:
            'Diberikan `huruf = "A"`. Simpan kode angkanya di `kode`, lalu karakter berikutnya (kode + 1) di `berikut`.',
          starterCode: `huruf = "A"\n\n# TODO: ord lalu chr\nkode = ...\nberikut = ...\n`,
          solution: `huruf = "A"\n\nkode = ord(huruf)\nberikut = chr(kode + 1)`,
          tests: [
            {
              id: "t1",
              name: "Kode 65",
              code: `assert kode == 65, f"Dapat: {kode!r}"`,
            },
            {
              id: "t2",
              name: "Berikut 'B'",
              code: `assert berikut == "B", f"Dapat: {berikut!r}"`,
            },
          ],
          hints: ["ord('A') = 65.", "chr(66) = 'B'."],
        },
        {
          id: "py-5-3-ex2",
          title: "Hitung huruf dan angka",
          instructions:
            'Diberikan `teks = "abc123"`. Hitung jumlah huruf di `jumlah_huruf` dan angka di `jumlah_angka`.',
          starterCode: `teks = "abc123"\njumlah_huruf = 0\njumlah_angka = 0\n\n# TODO: loop tiap karakter\n`,
          solution: `teks = "abc123"\njumlah_huruf = 0\njumlah_angka = 0\n\nfor huruf in teks:\n    if huruf.isalpha():\n        jumlah_huruf += 1\n    elif huruf.isdigit():\n        jumlah_angka += 1`,
          tests: [
            {
              id: "t1",
              name: "3 huruf, 3 angka",
              code: `assert (jumlah_huruf, jumlah_angka) == (3, 3), f"Dapat: {(jumlah_huruf, jumlah_angka)!r}"`,
            },
          ],
          hints: ["isalpha() dan isdigit()", "elif supaya tidak dihitung dua kali."],
        },
      ],
    },
    {
      id: "py-5-4",
      slug: "regex-ringan",
      title: "Regex Ringan",
      summary: "Modul re untuk mencari pola, mengambil angka, dan merapikan spasi.",
      order: 4,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Regular expression mencocokkan pola teks. Modul re di Python punya findall, sub, dan search.",
        },
        {
          type: "code",
          language: "python",
          code: `import re

teks = "ada 12 apel dan 3 jeruk"
print(re.findall(r"\\d+", teks))   # ['12', '3'] · semua angka
print(re.sub(r"\\d+", "#", teks))  # ada # apel dan # jeruk
print(re.search(r"apel", teks) is not None)  # True

spasi = "a    b   c"
print(re.sub(r"\\s+", " ", spasi))  # a b c

email = "yuda@example.com"
print(re.findall(r"[\\w.]+@[\\w.]+", email))  # ['yuda@example.com']`,
        },
        {
          type: "list",
          items: [
            "\\d: satu digit, \\d+: satu atau lebih digit.",
            "\\s: spasi, \\w: huruf/angka/underscore.",
            "Pakai raw string r\"...\" supaya backslash tidak di-escape Python.",
          ],
        },
      ],
      exercises: [
        {
          id: "py-5-4-ex1",
          title: "Ambil semua angka",
          instructions:
            'Diberikan `teks = "skor 90, 85, dan 77"`. Ambil semua angka sebagai list string ke `angka`.',
          starterCode: `import re\nteks = "skor 90, 85, dan 77"\n\n# TODO: findall\nangka = ...\n`,
          solution: `import re\nteks = "skor 90, 85, dan 77"\n\nangka = re.findall(r"\\d+", teks)`,
          tests: [
            {
              id: "t1",
              name: "Tiga angka",
              code: `assert angka == ["90", "85", "77"], f"Dapat: {angka!r}"`,
            },
          ],
          hints: ["re.findall mengembalikan list semua kecocokan.", 'Pola angka: r"\\d+"'],
        },
        {
          id: "py-5-4-ex2",
          title: "Rapikan spasi",
          instructions:
            'Diberikan `teks = "halo    dunia  python"`. Ganti semua deretan spasi jadi satu spasi di `rapi`.',
          starterCode: `import re\nteks = "halo    dunia  python"\n\n# TODO: sub\nrapi = ...\n`,
          solution: `import re\nteks = "halo    dunia  python"\n\nrapi = re.sub(r"\\s+", " ", teks)`,
          tests: [
            {
              id: "t1",
              name: "Satu spasi semua",
              code: `assert rapi == "halo dunia python", f"Dapat: {rapi!r}"`,
            },
          ],
          hints: ["re.sub(pola, pengganti, teks).", 'Pola spasi berulang: r"\\s+"'],
        },
      ],
    },
    {
      id: "py-5-5",
      slug: "challenge-string",
      title: "Challenge: String",
      summary: "Palindrome, cipher geser, dan hitung kata.",
      order: 5,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Tiga challenge olah teks: cek palindrome, cipher Caesar, dan hitung kata unik.",
        },
      ],
      exercises: [
        {
          id: "py-5-5-ex1",
          title: "is_palindrome",
          instructions:
            'Buat fungsi `is_palindrome(teks)` yang mengembalikan True bila teks sama saat dibalik (abaikan spasi dan kapitalisasi). Contoh: "Kasur Rusak" -> True.',
          starterCode: `# TODO: rapikan lalu bandingkan dengan kebalikannya\n`,
          solution: `def is_palindrome(teks):\n    bersih = teks.lower().replace(" ", "")\n    return bersih == bersih[::-1]`,
          tests: [
            {
              id: "t1",
              name: "Kasur Rusak",
              code: `assert is_palindrome("Kasur Rusak") is True, "Harus True"`,
            },
            {
              id: "t2",
              name: "Bukan palindrome",
              code: `assert is_palindrome("GreatPath") is False, "Harus False"`,
            },
            {
              id: "t3",
              name: "Kata tunggal",
              code: `assert is_palindrome("malam") is True, "malam palindrome"`,
            },
          ],
          hints: [
            "lower() lalu replace spasi.",
            "teks[::-1] membalik string.",
          ],
        },
        {
          id: "py-5-5-ex2",
          title: "Caesar cipher",
          instructions:
            'Buat fungsi `geser(teks, n)` yang menggeser tiap huruf alfabet sebanyak n (b to c bila n=1). Pertahankan huruf besar/kecil. Contoh: geser("abc", 1) = "bcd".',
          starterCode: `# TODO: geser huruf dengan bantuan ord/chr\n`,
          solution: `def geser(teks, n):\n    hasil = ""\n    for huruf in teks:\n        if huruf.islower():\n            hasil += chr((ord(huruf) - ord("a") + n) % 26 + ord("a"))\n        elif huruf.isupper():\n            hasil += chr((ord(huruf) - ord("A") + n) % 26 + ord("A"))\n        else:\n            hasil += huruf\n    return hasil`,
          tests: [
            {
              id: "t1",
              name: "abc digeser 1",
              code: `assert geser("abc", 1) == "bcd", f"Dapat: {geser('abc', 1)!r}"`,
            },
            {
              id: "t2",
              name: "xyz digeser 3 membungkus",
              code: `assert geser("xyz", 3) == "abc", f"Dapat: {geser('xyz', 3)!r}"`,
            },
            {
              id: "t3",
              name: "Huruf besar dan spasi tetap",
              code: `assert geser("Halo Dunia", 1) == "Ibmp Evojb", f"Dapat: {geser('Halo Dunia', 1)!r}"`,
            },
          ],
          hints: [
            "Gunakan modulo 26 supaya z kembali ke a.",
            "ord(huruf) - ord('a') mengubah huruf ke 0..25.",
          ],
        },
        {
          id: "py-5-5-ex3",
          title: "Kata unik",
          instructions:
            'Diberikan `kalimat = "aku suka aku belajar"`. Simpan jumlah kata unik di `jumlah_unik` dan frekuensi tiap kata di `frekuensi`.',
          starterCode: `kalimat = "aku suka aku belajar"\n\n# TODO: split lalu set dan dict\n`,
          solution: `kalimat = "aku suka aku belajar"\n\nkata = kalimat.split()\njumlah_unik = len(set(kata))\nfrekuensi = {}\nfor k in kata:\n    frekuensi[k] = frekuensi.get(k, 0) + 1`,
          tests: [
            {
              id: "t1",
              name: "3 kata unik",
              code: `assert jumlah_unik == 3, f"Dapat: {jumlah_unik!r}"`,
            },
            {
              id: "t2",
              name: "Frekuensi benar",
              code: `assert frekuensi == {"aku": 2, "suka": 1, "belajar": 1}, f"Dapat: {frekuensi!r}"`,
            },
          ],
          hints: [
            "set(kata) membuang duplikat untuk hitung unik.",
            "Pola hitung frekuensi memakai dict.get(k, 0) + 1.",
          ],
        },
      ],
    },
  ],
};
