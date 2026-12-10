import type { Stage } from "@/lib/content/types";

/**
 * JavaScript Stage 3 · Fungsi dan Object
 * Deklarasi fungsi, parameter/return, arrow function, object, challenge.
 */

export const javascriptStage3: Stage = {
  id: "js-stage-3",
  title: "Fungsi dan Object",
  description:
    "Membungkus logika ke dalam fungsi yang bisa dipakai ulang, lalu mengelompokkan data dengan object.",
  icon: "code-challenge",
  lessons: [
    {
      id: "js-3-1",
      slug: "function-dasar",
      title: "Function Dasar",
      summary: "Mendeklarasikan fungsi, memanggilnya, dan kenapa ia menghemat kode.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Fungsi adalah blok kode bernama yang bisa dipanggil berulang kali. Daripada menyalin kode, bungkus sekali lalu panggil.",
        },
        {
          type: "code",
          language: "javascript",
          code: `function sapa() {
  console.log("Halo!");
}

sapa(); // memanggil fungsi
sapa(); // bisa dipanggil lagi

function tambah(a, b) {
  return a + b;
}

const hasil = tambah(2, 3); // 5
console.log(hasil);`,
        },
        {
          type: "list",
          items: [
            "Parameter (a, b) adalah input fungsi.",
            "return mengembalikan hasil, sekaligus menghentikan fungsi.",
            "Fungsi tanpa return menghasilkan undefined.",
          ],
        },
      ],
      exercises: [
        {
          id: "js-3-1-ex1",
          title: "Fungsi tambah",
          instructions:
            "Buat fungsi `tambah(a, b)` yang mengembalikan hasil penjumlahan dua angka.",
          starterCode: `// TODO: buat function tambah\n\nconsole.log(tambah(2, 3));\n`,
          solution: `function tambah(a, b) {\n  return a + b;\n}\n\nconsole.log(tambah(2, 3));`,
          tests: [
            {
              id: "t1",
              name: "tambah(2, 3) = 5",
              code: `if (tambah(2, 3) !== 5) throw new Error("tambah(2, 3) harus 5, dapat: " + tambah(2, 3));`,
            },
            {
              id: "t2",
              name: "tambah(-1, 1) = 0",
              code: `if (tambah(-1, 1) !== 0) throw new Error("tambah(-1, 1) harus 0");`,
            },
          ],
          hints: [
            "function nama(parameter) { ... }",
            "Jangan lupa return di dalam fungsi.",
          ],
        },
        {
          id: "js-3-1-ex2",
          title: "Luas persegi",
          instructions:
            "Buat fungsi `luasPersegi(sisi)` yang mengembalikan sisi dikali sisi.",
          starterCode: `// TODO: buat function luasPersegi\n\nconsole.log(luasPersegi(4));\n`,
          solution: `function luasPersegi(sisi) {\n  return sisi * sisi;\n}\n\nconsole.log(luasPersegi(4));`,
          tests: [
            {
              id: "t1",
              name: "luasPersegi(4) = 16",
              code: `if (luasPersegi(4) !== 16) throw new Error("harus 16, dapat: " + luasPersegi(4));`,
            },
            {
              id: "t2",
              name: "luasPersegi(0.5) = 0.25",
              code: `if (luasPersegi(0.5) !== 0.25) throw new Error("harus 0.25 untuk sisi 0.5");`,
            },
          ],
          hints: ["Namanya parameter bebas, yang penting dipakai konsisten.", "return sisi * sisi;"],
        },
      ],
    },
    {
      id: "js-3-2",
      slug: "parameter-dan-return",
      title: "Parameter dan Return",
      summary: "Parameter default, banyak parameter, dan membedakan print vs return.",
      order: 2,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Parameter bisa punya nilai default jika argumen tidak diberikan. return mengembalikan nilai ke pemanggil, sedangkan console.log hanya menampilkan.",
        },
        {
          type: "code",
          language: "javascript",
          code: `function sapa(nama = "teman") {
  return "Halo, " + nama;
}

console.log(sapa("Budi")); // Halo, Budi
console.log(sapa());       // Halo, teman

function rataRata(a, b, c) {
  return (a + b + c) / 3;
}`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "return vs console.log",
          text: "Fungsi yang hanya console.log tidak bisa dipakai di perhitungan lain. Biasakan return nilainya, tampilkan di luar fungsi.",
        },
      ],
      exercises: [
        {
          id: "js-3-2-ex1",
          title: "Sapa dengan default",
          instructions:
            'Buat fungsi `sapa(nama)` dengan parameter default `"teman"` yang mengembalikan `Halo, <nama>!`.',
          starterCode: `// TODO: function sapa dengan default parameter\n\nconsole.log(sapa("Budi"));\nconsole.log(sapa());\n`,
          solution: `function sapa(nama = "teman") {\n  return "Halo, " + nama + "!";\n}\n\nconsole.log(sapa("Budi"));\nconsole.log(sapa());`,
          tests: [
            {
              id: "t1",
              name: "Dengan argumen",
              code: `if (sapa("Budi") !== "Halo, Budi!") throw new Error("Dapat: " + sapa("Budi"));`,
            },
            {
              id: "t2",
              name: "Tanpa argumen pakai default",
              code: `if (sapa() !== "Halo, teman!") throw new Error("Dapat: " + sapa());`,
            },
          ],
          hints: [
            "Nilai default ditulis di parameter: function sapa(nama = \"teman\")",
            "Perhatikan tanda seru di akhir kalimat.",
          ],
        },
        {
          id: "js-3-2-ex2",
          title: "Rata-rata tiga nilai",
          instructions:
            "Buat fungsi `rataRata(a, b, c)` yang mengembalikan rata-rata ketiga angka.",
          starterCode: `// TODO: function rataRata\n`,
          solution: `function rataRata(a, b, c) {\n  return (a + b + c) / 3;\n}`,
          tests: [
            {
              id: "t1",
              name: "rataRata(80, 90, 70) = 80",
              code: `if (rataRata(80, 90, 70) !== 80) throw new Error("harus 80, dapat: " + rataRata(80, 90, 70));`,
            },
            {
              id: "t2",
              name: "rataRata(1, 2, 3) = 2",
              code: `if (rataRata(1, 2, 3) !== 2) throw new Error("harus 2");`,
            },
          ],
          hints: ["Jumlahkan dulu dalam kurung.", "Bagi dengan 3."],
        },
        {
          id: "js-3-2-ex3",
          title: "Cek kelulusan",
          instructions:
            "Buat fungsi `cekLulus(nilai)` yang mengembalikan `true` bila nilai >= 75, selain itu `false`.",
          starterCode: `// TODO: function cekLulus\n`,
          solution: `function cekLulus(nilai) {\n  return nilai >= 75;\n}`,
          tests: [
            {
              id: "t1",
              name: "75 lulus",
              code: `if (cekLulus(75) !== true) throw new Error("75 harus lulus");`,
            },
            {
              id: "t2",
              name: "74 tidak lulus",
              code: `if (cekLulus(74) !== false) throw new Error("74 tidak boleh lulus");`,
            },
          ],
          hints: ["Perbandingan >= langsung menghasilkan boolean.", "return nilai >= 75;"],
        },
      ],
    },
    {
      id: "js-3-3",
      slug: "arrow-function",
      title: "Arrow Function",
      summary: "Sintaks fungsi modern yang ringkas dan kapan memakainya.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Arrow function adalah cara singkat menulis fungsi. Kalau isinya hanya satu ekspresi, return dan kurung kurawal bisa dihilangkan.",
        },
        {
          type: "code",
          language: "javascript",
          code: `const kali = (a, b) => a * b;
const kuadrat = (n) => n * n;
const sapa = () => "Halo!";

console.log(kali(3, 4));   // 12
console.log(kuadrat(5));   // 25
console.log(sapa());      // Halo!

// Sama dengan:
function kaliLama(a, b) {
  return a * b;
}`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Kapan pakai apa?",
          text: "Arrow function enak untuk fungsi pendek dan callback. Function biasa tetap jelas untuk logika yang lebih panjang.",
        },
      ],
      exercises: [
        {
          id: "js-3-3-ex1",
          title: "Konversi suhu",
          instructions:
            "Buat arrow function `keFahrenheit(celsius)` yang mengembalikan celsius * 9 / 5 + 32.",
          starterCode: `// TODO: const keFahrenheit = ...\n\nconsole.log(keFahrenheit(25));\n`,
          solution: `const keFahrenheit = (celsius) => celsius * 9 / 5 + 32;\n\nconsole.log(keFahrenheit(25));`,
          tests: [
            {
              id: "t1",
              name: "25 celsius = 77",
              code: `if (keFahrenheit(25) !== 77) throw new Error("harus 77, dapat: " + keFahrenheit(25));`,
            },
          ],
          hints: ["const nama = (param) => ekspresi;", "Perhatikan urutan operasi dengan kurung."],
        },
        {
          id: "js-3-3-ex2",
          title: "Genap?",
          instructions:
            "Buat arrow function `isGenap(n)` yang mengembalikan true bila n habis dibagi 2.",
          starterCode: `// TODO: const isGenap = ...\n`,
          solution: `const isGenap = (n) => n % 2 === 0;`,
          tests: [
            {
              id: "t1",
              name: "4 genap",
              code: `if (isGenap(4) !== true) throw new Error("4 harus genap");`,
            },
            {
              id: "t2",
              name: "7 ganjil",
              code: `if (isGenap(7) !== false) throw new Error("7 bukan genap");`,
            },
          ],
          hints: ["n % 2 === 0 mengecek sisa bagi nol.", "Satu ekspresi, tanpa return eksplisit."],
        },
      ],
    },
    {
      id: "js-3-4",
      slug: "object-dasar",
      title: "Object",
      summary: "Mengelompokkan data dengan key-value, update, dan destructuring.",
      order: 4,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Object menyimpan data berpasangan key: value. Cocok untuk merepresentasikan satu entitas, seperti user atau produk.",
        },
        {
          type: "code",
          language: "javascript",
          code: `const siswa = {
  nama: "Rina",
  nilai: 90,
  kota: "Denpasar",
};

siswa.nilai = 95;       // akses dan ubah
siswa.umur = 17;        // tambah key baru
console.log(siswa["kota"]); // akses gaya bracket

const { nama, nilai } = siswa; // destructuring
console.log(nama, nilai);     // Rina 95`,
        },
        {
          type: "list",
          items: [
            "siswa.nama dan siswa[\"nama\"] sama-sama mengakses key.",
            "Destructuring menyalin beberapa key sekaligus ke variabel.",
          ],
        },
      ],
      exercises: [
        {
          id: "js-3-4-ex1",
          title: "Profil buku",
          instructions:
            'Buat object `buku` berisi `judul: "Belajar JS"`, `penulis: "Yuda"`, `tahun: 2026`. Lalu ubah `tahun` menjadi `2027` dan tambahkan key `stok: 12`.',
          starterCode: `// TODO: buat dan update object buku\n\nconsole.log(buku);\n`,
          solution: `const buku = {\n  judul: "Belajar JS",\n  penulis: "Yuda",\n  tahun: 2026,\n};\n\nbuku.tahun = 2027;\nbuku.stok = 12;\n\nconsole.log(buku);`,
          tests: [
            {
              id: "t1",
              name: "Isi buku tepat",
              code: `if (JSON.stringify(buku) !== JSON.stringify({ judul: "Belajar JS", penulis: "Yuda", tahun: 2027, stok: 12 })) throw new Error("Dapat: " + JSON.stringify(buku));`,
            },
          ],
          hints: [
            "Object ditulis dengan { key: value, ... }.",
            "buku.tahun = 2027 mengubah nilai key yang sudah ada.",
          ],
        },
        {
          id: "js-3-4-ex2",
          title: "Destructuring",
          instructions:
            "Diberikan object `produk = { nama: \"Laptop\", harga: 12000000 }`. Ambil `nama` dan `harga` dengan destructuring, lalu hitung `hargaDiskon = harga * 0.9`.",
          starterCode: `const produk = { nama: "Laptop", harga: 12000000 };\n\n// TODO: destructuring lalu hitung diskon\n`,
          solution: `const produk = { nama: "Laptop", harga: 12000000 };\n\nconst { nama, harga } = produk;\nconst hargaDiskon = harga * 0.9;`,
          tests: [
            {
              id: "t1",
              name: "nama dan harga benar",
              code: `if (nama !== "Laptop" || harga !== 12000000) throw new Error("nama/harga salah: " + nama + ", " + harga);`,
            },
            {
              id: "t2",
              name: "Harga diskon benar",
              code: `if (hargaDiskon !== 10800000) throw new Error("harus 10800000, dapat: " + hargaDiskon);`,
            },
          ],
          hints: [
            "const { nama, harga } = produk;",
            "Diskon 10% berarti dikali 0.9.",
          ],
        },
      ],
    },
    {
      id: "js-3-5",
      slug: "challenge-fungsi-object",
      title: "Challenge: Fungsi dan Object",
      summary: "Tulis fungsi untuk hitung vokal, rata-rata data, dan FizzBuzz.",
      order: 5,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Challenge murni: semua jawaban ditulis sebagai fungsi supaya bisa diuji dengan banyak input.",
        },
      ],
      exercises: [
        {
          id: "js-3-5-ex1",
          title: "Hitung vokal",
          instructions:
            'Buat fungsi `hitungVokal(kata)` yang mengembalikan jumlah huruf vokal (a, i, u, e, o) dalam string. Contoh: hitungVokal("greatpath") = 3.',
          starterCode: `// TODO: function hitungVokal\n`,
          solution: `function hitungVokal(kata) {\n  let jumlah = 0;\n  for (const huruf of kata) {\n    if ("aiueo".includes(huruf)) jumlah++;\n  }\n  return jumlah;\n}`,
          tests: [
            {
              id: "t1",
              name: "greatpath = 3",
              code: `if (hitungVokal("greatpath") !== 3) throw new Error("harus 3, dapat: " + hitungVokal("greatpath"));`,
            },
            {
              id: "t2",
              name: "javascript = 3",
              code: `if (hitungVokal("javascript") !== 3) throw new Error("harus 3, dapat: " + hitungVokal("javascript"));`,
            },
            {
              id: "t3",
              name: "xyz = 0",
              code: `if (hitungVokal("xyz") !== 0) throw new Error("harus 0");`,
            },
          ],
          hints: [
            'for (const huruf of kata) mengiterasi tiap huruf.',
            '"aiueo".includes(huruf) mengecek vokal.',
          ],
        },
        {
          id: "js-3-5-ex2",
          title: "Rata-rata skor",
          instructions:
            'Diberikan `daftar = [{ mapel: "Mat", skor: 80 }, { mapel: "BInd", skor: 90 }, { mapel: "IPA", skor: 70 }]`. Hitung rata-rata seluruh `skor` ke variabel `rataRataSkor`.',
          starterCode: `const daftar = [\n  { mapel: "Mat", skor: 80 },\n  { mapel: "BInd", skor: 90 },\n  { mapel: "IPA", skor: 70 },\n];\n\n// TODO: loop dan rata-rata\n`,
          solution: `const daftar = [\n  { mapel: "Mat", skor: 80 },\n  { mapel: "BInd", skor: 90 },\n  { mapel: "IPA", skor: 70 },\n];\n\nlet total = 0;\nfor (const item of daftar) {\n  total += item.skor;\n}\nconst rataRataSkor = total / daftar.length;`,
          tests: [
            {
              id: "t1",
              name: "Rata-ratanya 80",
              code: `if (rataRataSkor !== 80) throw new Error("harus 80, dapat: " + rataRataSkor);`,
            },
          ],
          hints: [
            "Loop tiap object, ambil item.skor.",
            "Bagi total dengan daftar.length.",
          ],
        },
        {
          id: "js-3-5-ex3",
          title: "FizzBuzz fungsi",
          instructions:
            'Buat fungsi `fizzbuzz(n)` yang mengembalikan: "FizzBuzz" bila n kelipatan 15, "Fizz" bila kelipatan 3, "Buzz" bila kelipatan 5, selain itu `String(n)`.',
          starterCode: `// TODO: function fizzbuzz(n)\n`,
          solution: `function fizzbuzz(n) {\n  if (n % 15 === 0) return "FizzBuzz";\n  if (n % 3 === 0) return "Fizz";\n  if (n % 5 === 0) return "Buzz";\n  return String(n);\n}`,
          tests: [
            {
              id: "t1",
              name: "15 FizzBuzz",
              code: `if (fizzbuzz(15) !== "FizzBuzz") throw new Error("15 harus FizzBuzz, dapat: " + fizzbuzz(15));`,
            },
            {
              id: "t2",
              name: "9 Fizz",
              code: `if (fizzbuzz(9) !== "Fizz") throw new Error("9 harus Fizz");`,
            },
            {
              id: "t3",
              name: "10 Buzz",
              code: `if (fizzbuzz(10) !== "Buzz") throw new Error("10 harus Buzz");`,
            },
            {
              id: "t4",
              name: "7 jadi string angka",
              code: `if (fizzbuzz(7) !== "7") throw new Error("7 harus '7', dapat: " + JSON.stringify(fizzbuzz(7)));`,
            },
          ],
          hints: [
            "Cek 15 paling dulu, karena 15 juga kelipatan 3 dan 5.",
            "return menghentikan fungsi, jadi urutan if penting.",
          ],
        },
      ],
    },
  ],
};
