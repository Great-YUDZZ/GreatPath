import type { Stage } from "@/lib/content/types";

/**
 * JavaScript Stage 2 · Logika dan Loop
 * Percabangan, operator logika, for, while, lalu challenge.
 */

export const javascriptStage2: Stage = {
  id: "js-stage-2",
  title: "Logika dan Loop",
  description:
    "Mengatur alur program dengan if/else, menggabungkan kondisi, lalu mengulang pekerjaan dengan for dan while.",
  icon: "roadmap-path",
  lessons: [
    {
      id: "js-2-1",
      slug: "if-else-javascript",
      title: "if, else if, else",
      summary: "Membuat program memilih jalur berdasarkan kondisi.",
      order: 1,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "if menjalankan blok kode hanya ketika kondisi bernilai truthy. Gunakan else if untuk kondisi tambahan dan else untuk sisanya.",
        },
        {
          type: "code",
          language: "javascript",
          code: `const nilai = 85;

if (nilai >= 85) {
  console.log("A");
} else if (nilai >= 70) {
  console.log("B");
} else {
  console.log("C");
}`,
        },
        {
          type: "list",
          items: [
            "Kondisi dicek dari atas ke bawah, yang pertama true dijalankan.",
            "Kurung kurawal { } menandai blok kode.",
            "else if hanya dicek kalau kondisi sebelumnya false.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Selalu pakai === di kondisi",
          text: "== bisa menganggap 0 == \"\" dan sejenisnya true. === lebih aman dan tidak mengejutkan.",
        },
      ],
      exercises: [
        {
          id: "js-2-1-ex1",
          title: "Kategori umur",
          instructions:
            "Diberikan `umur = 20`. Tentukan `kategori`: `\"anak\"` jika < 13, `\"remaja\"` jika < 18, selain itu `\"dewasa\"`.",
          starterCode: `const umur = 20;\n\n// TODO: tentukan kategori\nlet kategori;\n\nconsole.log(kategori);\n`,
          solution: `const umur = 20;\n\nlet kategori;\nif (umur < 13) {\n  kategori = "anak";\n} else if (umur < 18) {\n  kategori = "remaja";\n} else {\n  kategori = "dewasa";\n}\n\nconsole.log(kategori);`,
          tests: [
            {
              id: "t1",
              name: "Kategori benar",
              code: `if (kategori !== "dewasa") throw new Error("kategori harus 'dewasa', dapat: " + kategori);`,
            },
          ],
          hints: [
            "Urutan penting: cek umur < 13 dulu, lalu < 18.",
            "else menangkap sisanya, yaitu umur >= 18.",
          ],
        },
        {
          id: "js-2-1-ex2",
          title: "Predikat nilai",
          instructions:
            'Diberikan `nilai = 72`. Buat `predikat`: "A" jika >= 85, "B" jika >= 70, "C" jika >= 55, selain itu "D".',
          starterCode: `const nilai = 72;\n\n// TODO: tentukan predikat\nlet predikat;\n`,
          solution: `const nilai = 72;\n\nlet predikat;\nif (nilai >= 85) {\n  predikat = "A";\n} else if (nilai >= 70) {\n  predikat = "B";\n} else if (nilai >= 55) {\n  predikat = "C";\n} else {\n  predikat = "D";\n}`,
          tests: [
            {
              id: "t1",
              name: "Predikat untuk 72 adalah B",
              code: `if (predikat !== "B") throw new Error("predikat harus 'B', dapat: " + predikat);`,
            },
          ],
          hints: ["72 tidak >= 85, tapi >= 70.", "Cek dari batas tertinggi ke terendah."],
        },
      ],
    },
    {
      id: "js-2-2",
      slug: "operator-logika",
      title: "Operator Logika",
      summary: "&&, ||, !, dan perbandingan untuk menggabungkan kondisi.",
      order: 2,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Sama seperti Python, JavaScript punya operator logika untuk menggabungkan beberapa kondisi.",
        },
        {
          type: "code",
          language: "javascript",
          code: `const x = 10;
console.log(x > 5);        // true
console.log(x === 10);     // true
console.log(x !== 10);     // false

console.log(x > 5 && x < 20); // true · dua-duanya harus true
console.log(x < 5 || x === 10); // true · salah satu cukup
console.log(!(x === 10));    // false · membalik nilai`,
        },
        {
          type: "list",
          items: [
            "&& (AND): semua kondisi harus true.",
            "|| (OR): salah satu true sudah cukup.",
            "! (NOT): membalik nilai boolean.",
          ],
        },
      ],
      exercises: [
        {
          id: "js-2-2-ex1",
          title: "Boleh menyetir?",
          instructions:
            "Diberikan `umur = 20` dan `punyaSim = true`. Buat `bolehNyetir` true hanya jika umur minimal 17 dan punya sim.",
          starterCode: `const umur = 20;\nconst punyaSim = true;\n\n// TODO: gunakan &&\nconst bolehNyetir = ...;\n\nconsole.log(bolehNyetir);\n`,
          solution: `const umur = 20;\nconst punyaSim = true;\n\nconst bolehNyetir = umur >= 17 && punyaSim;\n\nconsole.log(bolehNyetir);`,
          tests: [
            {
              id: "t1",
              name: "Hasilnya true",
              code: `if (bolehNyetir !== true) throw new Error("bolehNyetir harus true, dapat: " + bolehNyetir);`,
            },
            {
              id: "t2",
              name: "Bertipe boolean",
              code: `if (typeof bolehNyetir !== "boolean") throw new Error("harus boolean hasil perbandingan, bukan string");`,
            },
          ],
          hints: ["Dua syarat digabung dengan &&.", "umur >= 17 && punyaSim"],
        },
        {
          id: "js-2-2-ex2",
          title: "Nilai valid",
          instructions:
            "Diberikan `nilai = 85`. Buat `valid` true hanya jika nilai antara 0 dan 100 (inklusif).",
          starterCode: `const nilai = 85;\n\n// TODO: cek rentang\nconst valid = ...;\n\nconsole.log(valid);\n`,
          solution: `const nilai = 85;\n\nconst valid = nilai >= 0 && nilai <= 100;\n\nconsole.log(valid);`,
          tests: [
            {
              id: "t1",
              name: "valid true",
              code: `if (valid !== true) throw new Error("valid harus true, dapat: " + valid);`,
            },
          ],
          hints: ["Gabungkan dua perbandingan dengan &&.", "nilai >= 0 && nilai <= 100"],
        },
        {
          id: "js-2-2-ex3",
          title: "Bukan admin",
          instructions:
            'Diberikan `username = "admin"`. Buat `bukanAdmin` bernilai true jika username BUKAN "admin".',
          starterCode: `const username = "admin";\n\n// TODO: gunakan !\nconst bukanAdmin = ...;\n`,
          solution: `const username = "admin";\n\nconst bukanAdmin = !(username === "admin");\n\nconsole.log(bukanAdmin);`,
          tests: [
            {
              id: "t1",
              name: "bukanAdmin false untuk admin",
              code: `if (bukanAdmin !== false) throw new Error("untuk 'admin', bukanAdmin harus false");`,
            },
          ],
          hints: ["! membalik boolean.", "Bisa juga ditulis username !== \"admin\"."],
        },
      ],
    },
    {
      id: "js-2-3",
      slug: "for-loop",
      title: "For Loop",
      summary: "Mengulang dengan for, termasuk for klasik dan pola iterasi.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "for klasik punya tiga bagian: nilai awal, kondisi, dan langkah setelah tiap iterasi.",
        },
        {
          type: "code",
          language: "javascript",
          code: `for (let i = 1; i <= 5; i++) {
  console.log(i); // 1 2 3 4 5
}

// i++ sama dengan i += 1
for (let i = 0; i < 10; i += 2) {
  console.log(i); // 0 2 4 6 8
}`,
        },
        {
          type: "list",
          items: [
            "let i = 1: nilai awal.",
            "i <= 5: kondisi, loop lanjut selama true.",
            "i++: dijalankan setelah tiap iterasi.",
          ],
        },
      ],
      exercises: [
        {
          id: "js-2-3-ex1",
          title: "Total 1 sampai 10",
          instructions: "Hitung 1 + 2 + ... + 10 dengan for, simpan di `total`.",
          starterCode: `let total = 0;\n\n// TODO: for loop\n\nconsole.log(total);\n`,
          solution: `let total = 0;\n\nfor (let i = 1; i <= 10; i++) {\n  total += i;\n}\n\nconsole.log(total);`,
          tests: [
            {
              id: "t1",
              name: "Totalnya 55",
              code: `if (total !== 55) throw new Error("total harus 55, dapat: " + total);`,
            },
          ],
          hints: ["Loop i dari 1 sampai 10.", "Di dalam loop: total += i."],
        },
        {
          id: "js-2-3-ex2",
          title: "Pola bintang",
          instructions:
            "Tampilkan segitiga 4 baris: *, **, ***, **** memakai for dan \"*\".repeat(i).",
          starterCode: `// TODO: for i dari 1 sampai 4\n`,
          solution: `for (let i = 1; i <= 4; i++) {\n  console.log("*".repeat(i));\n}`,
          tests: [
            {
              id: "t1",
              name: "Pola tepat",
              code: `const lines = __gpOutput.trim().split("\\n").map((l) => l.trim());
if (JSON.stringify(lines) !== JSON.stringify(["*", "**", "***", "****"])) throw new Error("Dapat: " + JSON.stringify(lines));`,
            },
          ],
          hints: ['"*".repeat(i) membuat i bintang.', "Loop i dari 1 sampai 4."],
        },
      ],
    },
    {
      id: "js-2-4",
      slug: "while-loop-js",
      title: "While Loop",
      summary: "Mengulang selama kondisi true, plus menghindari infinite loop.",
      order: 4,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "while mengulang selama kondisinya true. Selalu ubah sesuatu di dalam loop supaya akhirnya berhenti.",
        },
        {
          type: "code",
          language: "javascript",
          code: `let angka = 5;

while (angka > 0) {
  console.log(angka);
  angka--; // WAJIB, kalau tidak loop selamanya
}
console.log("Go!");`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Infinite loop",
          text: "Lupa mengubah variabel kondisi = loop tak berhenti. GreatPath menghentikan eksekusi otomatis setelah beberapa detik.",
        },
      ],
      exercises: [
        {
          id: "js-2-4-ex1",
          title: "Hitung mundur",
          instructions:
            'Tampilkan 5, 4, 3, 2, 1 lalu "Go!" dengan while, satu baris per output.',
          starterCode: `let angka = 5;\n\n// TODO: while hitung mundur\n`,
          solution: `let angka = 5;\n\nwhile (angka > 0) {\n  console.log(angka);\n  angka--;\n}\nconsole.log("Go!");`,
          tests: [
            {
              id: "t1",
              name: "Urutan output benar",
              code: `const lines = __gpOutput.trim().split("\\n").map((l) => l.trim());
if (JSON.stringify(lines) !== JSON.stringify(["5","4","3","2","1","Go!"])) throw new Error("Dapat: " + JSON.stringify(lines));`,
            },
          ],
          hints: ["Kondisi angka > 0.", "Jangan lupa angka-- di dalam loop.", 'console.log("Go!") setelah loop.'],
        },
        {
          id: "js-2-4-ex2",
          title: "Bagi dua sampai kecil",
          instructions:
            "Diberikan `nilai = 100`. Bagi dua terus (pakai Math.floor) sampai kurang dari 5, hitung pembagian di `langkah`.",
          starterCode: `let nilai = 100;\nlet langkah = 0;\n\n// TODO: while nilai >= 5\n\nconsole.log(langkah);\n`,
          solution: `let nilai = 100;\nlet langkah = 0;\n\nwhile (nilai >= 5) {\n  nilai = Math.floor(nilai / 2);\n  langkah++;\n}\n\nconsole.log(langkah);`,
          tests: [
            {
              id: "t1",
              name: "Langkahnya 5",
              code: `if (langkah !== 5) throw new Error("langkah harus 5, dapat: " + langkah);`,
            },
            {
              id: "t2",
              name: "Nilai akhir di bawah 5",
              code: `if (nilai >= 5) throw new Error("nilai akhir harus < 5, dapat: " + nilai);`,
            },
          ],
          hints: [
            "100 -> 50 -> 25 -> 12 -> 6 -> 3, lima langkah.",
            "Math.floor(nilai / 2) membulatkan ke bawah.",
          ],
        },
      ],
    },
    {
      id: "js-2-5",
      slug: "challenge-logika-js",
      title: "Challenge: Logika",
      summary: "FizzBuzz dan faktorial dengan for, if, dan variabel akumulator.",
      order: 5,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Praktek murni: selesaikan FizzBuzz dan faktorial dengan semua yang sudah kamu pelajari di stage ini.",
        },
        {
          type: "callout",
          tone: "success",
          title: "FizzBuzz",
          text: "Kelipatan 3 = Fizz, kelipatan 5 = Buzz, kelipatan 15 = FizzBuzz, sisanya tampilkan angkanya.",
        },
      ],
      exercises: [
        {
          id: "js-2-5-ex1",
          title: "FizzBuzz 1 sampai 15",
          instructions:
            "Tampilkan FizzBuzz untuk 1 sampai 15, satu baris per angka.",
          starterCode: `for (let i = 1; i <= 15; i++) {\n  // TODO: aturan FizzBuzz\n}\n`,
          solution: `for (let i = 1; i <= 15; i++) {\n  if (i % 15 === 0) {\n    console.log("FizzBuzz");\n  } else if (i % 3 === 0) {\n    console.log("Fizz");\n  } else if (i % 5 === 0) {\n    console.log("Buzz");\n  } else {\n    console.log(i);\n  }\n}`,
          tests: [
            {
              id: "t1",
              name: "Output FizzBuzz tepat",
              code: `const lines = __gpOutput.trim().split("\\n").map((l) => l.trim());
const expected = ["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"];
if (JSON.stringify(lines) !== JSON.stringify(expected)) throw new Error("Dapat: " + JSON.stringify(lines));`,
            },
          ],
          hints: [
            "Cek kelipatan 15 paling dulu.",
            "Urutan if, else if, else if, else.",
          ],
        },
        {
          id: "js-2-5-ex2",
          title: "Faktorial",
          instructions: "Hitung 5! dengan for, simpan di `faktorial` (hasil 120).",
          starterCode: `const n = 5;\nlet faktorial = 1;\n\n// TODO: kalikan 1 sampai n\n\nconsole.log(faktorial);\n`,
          solution: `const n = 5;\nlet faktorial = 1;\n\nfor (let i = 1; i <= n; i++) {\n  faktorial *= i;\n}\n\nconsole.log(faktorial);`,
          tests: [
            {
              id: "t1",
              name: "Hasilnya 120",
              code: `if (faktorial !== 120) throw new Error("faktorial harus 120, dapat: " + faktorial);`,
            },
          ],
          hints: ["Mulai dari 1, kalikan 2, 3, 4, 5.", "faktorial *= i sama dengan faktorial = faktorial * i."],
        },
      ],
    },
  ],
};
