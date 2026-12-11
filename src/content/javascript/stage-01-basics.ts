import type { Stage } from "@/lib/content/types";

/**
 * JavaScript Stage 1 · Dasar JavaScript
 * console.log, let/const, tipe data, operator, dan template literal.
 */

export const javascriptStage1: Stage = {
  id: "js-stage-1",
  title: "Dasar JavaScript",
  description:
    "Fondasi JavaScript: menampilkan output, menyimpan nilai, mengenal tipe data, dan merangkai teks dengan template literal.",
  icon: "code-challenge",
  lessons: [
    {
      id: "js-1-1",
      slug: "console-log",
      title: "Console.log",
      summary: "Menjalankan kode pertamamu dan menampilkan output di console.",
      order: 1,
      xpReward: 30,
      theory: [
        {
          type: "paragraph",
          text: "JavaScript adalah bahasa yang menggerakkan hampir semua interaksi di web. Untuk melihat hasil kode, kita memakai console.log(). Di GreatPath, output-nya muncul di panel console di bawah editor.",
        },
        {
          type: "code",
          language: "javascript",
          code: `console.log("Halo, dunia!");`,
        },
        {
          type: "list",
          items: [
            "Teks dibungkus tanda kutip ganda atau tunggal.",
            "Titik koma di akhir baris bersifat opsional, tapi biasakan menulisnya.",
            "JavaScript peka huruf besar-kecil: Console bukan console.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Komentar",
          text: "// untuk komentar satu baris, /* ... */ untuk komentar blok. Komentar tidak dijalankan.",
        },
        {
          type: "code",
          language: "javascript",
          code: `// komentar satu baris
console.log("Halo"); // komentar di akhir baris

/*
  komentar blok
  bisa beberapa baris
*/`,
        },
      ],
      exercises: [
        {
          id: "js-1-1-ex1",
          title: "Sapaan pertama",
          instructions: "Tampilkan teks `Halo, GreatPath!` dengan `console.log`.",
          starterCode: `// Tulis kode pertamamu di sini\n`,
          solution: `console.log("Halo, GreatPath!");`,
          tests: [
            {
              id: "t1",
              name: "Output tepat sesuai",
              code: `if (__gpOutput.trim() !== "Halo, GreatPath!") throw new Error("Output harus 'Halo, GreatPath!', dapat: " + JSON.stringify(__gpOutput));`,
            },
          ],
          hints: [
            'Gunakan console.log("...") dengan teks di dalam tanda kutip.',
            "Perhatikan tanda kutip penutup dan tanda seru.",
          ],
        },
        {
          id: "js-1-1-ex2",
          title: "Dua baris sapaan",
          instructions:
            "Tampilkan dua baris: pertama `Halo!`, kedua `Aku sedang belajar JavaScript.`",
          starterCode: `// Gunakan dua baris console.log\n`,
          solution: `console.log("Halo!");\nconsole.log("Aku sedang belajar JavaScript.");`,
          tests: [
            {
              id: "t1",
              name: "Dua baris output benar",
              code: `const lines = __gpOutput.trim().split("\\n").map((l) => l.trim());
if (JSON.stringify(lines) !== JSON.stringify(["Halo!", "Aku sedang belajar JavaScript."])) throw new Error("Output belum tepat: " + JSON.stringify(lines));`,
            },
          ],
          hints: [
            "Setiap console.log menghasilkan satu baris.",
            "Urutan baris penting.",
          ],
        },
        {
          id: "js-1-1-quiz1",
          kind: "quiz",
          title: "Tebak typeof",
          instructions: "Apa output kode berikut?",
          codeContext: `console.log(typeof "123");`,
          options: [
            { id: "a", text: "number" },
            { id: "b", text: "string" },
            { id: "c", text: "boolean" },
            { id: "d", text: "undefined" },
          ],
          correctOptionId: "b",
          explanation:
            '"123" memakai tanda kutip sehingga bertipe string. Tanpa tanda kutip, 123 adalah number.',
          hints: [
            "Tanda kutip menentukan tipe.",
            "typeof memberi nama tipe dalam bentuk string.",
          ],
        },
      ],
    },
    {
      id: "js-1-2",
      slug: "let-dan-const",
      title: "let dan const",
      summary: "Menyimpan nilai di variabel, kapan pakai let dan kapan const.",
      order: 2,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Variabel adalah nama yang menunjuk ke sebuah nilai. Di JavaScript modern ada dua cara mendeklarasikannya: let untuk nilai yang nanti berubah, const untuk nilai yang tetap.",
        },
        {
          type: "code",
          language: "javascript",
          code: `let skor = 0;
skor = skor + 10; // boleh, skor sekarang 10

const nama = "Yuda";
// nama = "Budi"; // error: const tidak bisa diisi ulang`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Aturan praktis",
          text: "Default-nya pakai const. Ganti ke let hanya ketika nilainya memang perlu berubah (counter, akumulator, dan sejenisnya).",
        },
        {
          type: "code",
          language: "javascript",
          code: `const harga = 15000;
let total = 0;
total += harga * 3;
console.log(total); // 45000`,
        },
      ],
      exercises: [
        {
          id: "js-1-2-ex1",
          title: "Tambah XP",
          instructions:
            "Diberikan `let xp = 100;`. Tambahkan 50 ke xp (pakai `xp = xp + 50` atau `xp += 50`), lalu tampilkan nilainya.",
          starterCode: `let xp = 100;\n\n// TODO: tambah 50 lalu tampilkan\n`,
          solution: `let xp = 100;\n\nxp += 50;\nconsole.log(xp);`,
          tests: [
            {
              id: "t1",
              name: "xp sekarang 150",
              code: `if (xp !== 150) throw new Error("xp harus 150, dapat: " + xp);`,
            },
            {
              id: "t2",
              name: "xp ditampilkan",
              code: `if (!__gpOutput.includes("150")) throw new Error("Tampilkan xp dengan console.log");`,
            },
          ],
          hints: ["xp += 50 sama dengan xp = xp + 50.", "Jangan lupa console.log(xp) di akhir."],
        },
        {
          id: "js-1-2-ex2",
          title: "Luas lingkaran",
          instructions:
            "Diberikan `const pi = 3.14;` dan `const radius = 7;`. Hitung luas lingkaran di variabel `luas` (`pi * radius * radius`), lalu tampilkan.",
          starterCode: `const pi = 3.14;\nconst radius = 7;\n\n// TODO: hitung luas\n`,
          solution: `const pi = 3.14;\nconst radius = 7;\n\nconst luas = pi * radius * radius;\nconsole.log(luas);`,
          tests: [
            {
              id: "t1",
              name: "Luas benar",
              code: `if (Math.abs(luas - 153.86) > 1e-9) throw new Error("luas harus 153.86, dapat: " + luas);`,
            },
            {
              id: "t2",
              name: "Luas ditampilkan",
              code: `if (!__gpOutput.includes("153.86")) throw new Error("Tampilkan luas dengan console.log");`,
            },
          ],
          hints: [
            "pi * radius * radius, jangan lupa kali keduanya.",
            "const tetap boleh dipakai di ekspresi, hanya isinya yang tidak boleh diganti.",
          ],
        },
      ],
    },
    {
      id: "js-1-3",
      slug: "tipe-data-dan-typeof",
      title: "Tipe Data dan typeof",
      summary: "string, number, boolean, undefined, null, dan cara mengecek tipenya.",
      order: 3,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "JavaScript punya beberapa tipe data primitif yang paling sering dipakai:",
        },
        {
          type: "list",
          items: [
            'string: teks, contoh "halo".',
            "number: semua angka, bulat maupun desimal, contoh 42 atau 3.14.",
            "boolean: true atau false.",
            "undefined: variabel yang belum diberi nilai.",
            "null: nilai kosong yang sengaja diisi.",
          ],
        },
        {
          type: "code",
          language: "javascript",
          code: `console.log(typeof "halo");  // string
console.log(typeof 42);      // number
console.log(typeof true);    // boolean
console.log(typeof undefined); // undefined`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Uniknya number",
          text: "Tidak ada tipe int dan float terpisah. 10 dan 10.5 sama-sama number.",
        },
      ],
      exercises: [
        {
          id: "js-1-3-ex1",
          title: "Tiga tipe tiga variabel",
          instructions:
            'Buat `judul` (string), `tahun` (number), dan `aktif` (boolean), lalu tampilkan typeof masing-masing. Nilainya bebas.',
          starterCode: `// TODO: isi tiga variabel\nconst judul = ...;\nconst tahun = ...;\nconst aktif = ...;\n\nconsole.log(typeof judul);\nconsole.log(typeof tahun);\nconsole.log(typeof aktif);\n`,
          solution: `const judul = "Belajar JavaScript";\nconst tahun = 2026;\nconst aktif = true;\n\nconsole.log(typeof judul);\nconsole.log(typeof tahun);\nconsole.log(typeof aktif);`,
          tests: [
            {
              id: "t1",
              name: "judul string",
              code: `if (typeof judul !== "string") throw new Error("judul harus string");`,
            },
            {
              id: "t2",
              name: "tahun number",
              code: `if (typeof tahun !== "number") throw new Error("tahun harus number (tanpa tanda kutip)");`,
            },
            {
              id: "t3",
              name: "aktif boolean",
              code: `if (typeof aktif !== "boolean") throw new Error("aktif harus boolean true/false");`,
            },
          ],
          hints: [
            "String pakai tanda kutip, number tidak.",
            "boolean cukup true atau false tanpa kutip.",
          ],
        },
        {
          id: "js-1-3-ex2",
          title: "Detektif typeof",
          instructions:
            "Diberikan `nilaiA = \"123\"` dan `nilaiB = 123`. Buat `tipeA` dan `tipeB` berisi hasil typeof keduanya. Ini contoh klasik: teks berisi angka tetap string.",
          starterCode: `const nilaiA = "123";\nconst nilaiB = 123;\n\n// TODO: pakai typeof\nconst tipeA = ...;\nconst tipeB = ...;\n`,
          solution: `const nilaiA = "123";\nconst nilaiB = 123;\n\nconst tipeA = typeof nilaiA;\nconst tipeB = typeof nilaiB;`,
          tests: [
            {
              id: "t1",
              name: "tipeA string",
              code: `if (tipeA !== "string") throw new Error('tipeA harus "string"');`,
            },
            {
              id: "t2",
              name: "tipeB number",
              code: `if (tipeB !== "number") throw new Error('tipeB harus "number"');`,
            },
          ],
          hints: [
            "typeof nilaiA menghasilkan string berisi nama tipe.",
            '"123" (pakai kutip) adalah string, 123 tanpa kutip adalah number.',
          ],
        },
      ],
    },
    {
      id: "js-1-4",
      slug: "operator-dan-template-literal",
      title: "Operator dan Template Literal",
      summary: "Aritmetika, perbandingan, dan merangkai teks dengan template literal.",
      order: 4,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Operator aritmetika di JavaScript mirip Python, ditambah beberapa operator perbandingan yang penting:",
        },
        {
          type: "code",
          language: "javascript",
          code: `console.log(7 + 3);   // 10
console.log(7 % 3);   // 1
console.log(2 ** 10); // 1024
console.log(5 === 5); // true  (nilai dan tipe sama)
console.log(5 == "5"); // true  (konversi tipe dulu, hindari)`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Selalu pakai ===",
          text: "== melakukan konversi tipe otomatis yang sering mengejutkan. === membandingkan nilai dan tipe sekaligus, jauh lebih aman.",
        },
        {
          type: "paragraph",
          text: "Template literal adalah cara modern merangkai teks: pakai backtick, lalu sisipkan variabel dengan ${...}.",
        },
        {
          type: "code",
          language: "javascript",
          code: `const nama = "Sari";
const umur = 20;
console.log(\`Halo, \${nama}! Umur \${umur}\`);
console.log(\`Total: \${15000 * 3}\`);`,
        },
      ],
      exercises: [
        {
          id: "js-1-4-ex1",
          title: "Kartu perkenalan",
          instructions:
            'Diberikan `nama = "Budi"` dan `kota = "Denpasar"`. Buat `perkenalan` berisi `Halo, aku Budi dari Denpasar.` dengan template literal, lalu tampilkan.',
          starterCode: `const nama = "Budi";\nconst kota = "Denpasar";\n\n// TODO: template literal\nconst perkenalan = ...;\n\nconsole.log(perkenalan);\n`,
          solution: `const nama = "Budi";\nconst kota = "Denpasar";\n\nconst perkenalan = \`Halo, aku \${nama} dari \${kota}.\`;\n\nconsole.log(perkenalan);`,
          tests: [
            {
              id: "t1",
              name: "Isi perkenalan tepat",
              code: `if (perkenalan !== "Halo, aku Budi dari Denpasar.") throw new Error("Dapat: " + JSON.stringify(perkenalan));`,
            },
            {
              id: "t2",
              name: "Ditampilkan",
              code: `if (!__gpOutput.includes(perkenalan)) throw new Error("Tampilkan perkenalan");`,
            },
          ],
          hints: [
            "Template literal diawali dan diakhiri backtick, bukan kutip biasa.",
            "Sisipkan variabel dengan ${nama} dan ${kota}.",
          ],
        },
        {
          id: "js-1-4-ex2",
          title: "Hitung total belanja",
          instructions:
            "Diberikan `harga = 12000` dan `jumlah = 4`. Hitung total di variabel `total`, lalu tampilkan `Total: 48000` memakai template literal.",
          starterCode: `const harga = 12000;\nconst jumlah = 4;\n\n// TODO: hitung dan tampilkan\n`,
          solution: `const harga = 12000;\nconst jumlah = 4;\n\nconst total = harga * jumlah;\nconsole.log(\`Total: \${total}\`);`,
          tests: [
            {
              id: "t1",
              name: "Total benar",
              code: `if (total !== 48000) throw new Error("total harus 48000, dapat: " + total);`,
            },
            {
              id: "t2",
              name: "Kalimat output benar",
              code: `if (__gpOutput.trim() !== "Total: 48000") throw new Error("Output harus 'Total: 48000', dapat: " + JSON.stringify(__gpOutput));`,
            },
          ],
          hints: [
            "total = harga * jumlah.",
            "console.log(`Total: ${total}`) menghasilkan Total: 48000.",
          ],
        },
        {
          id: "js-1-4-ex3",
          title: "Ganjil atau genap",
          instructions:
            "Diberikan `angka = 7`. Buat variabel `isGanjil` bernilai boolean hasil dari `angka % 2 === 1`, lalu tampilkan `7 ganjil: true` dengan template literal.",
          starterCode: `const angka = 7;\n\n// TODO: cek ganjil\nconst isGanjil = ...;\n`,
          solution: `const angka = 7;\n\nconst isGanjil = angka % 2 === 1;\n\nconsole.log(\`\${angka} ganjil: \${isGanjil}\`);`,
          tests: [
            {
              id: "t1",
              name: "isGanjil benar",
              code: `if (isGanjil !== true) throw new Error("isGanjil harus true untuk angka 7");`,
            },
            {
              id: "t2",
              name: "Output benar",
              code: `if (!__gpOutput.includes("7 ganjil: true")) throw new Error("Output: " + JSON.stringify(__gpOutput));`,
            },
          ],
          hints: [
            "% adalah sisa bagi: 7 % 2 = 1.",
            "=== membandingkan tanpa konversi tipe.",
          ],
        },
      ],
    },
  ],
};
