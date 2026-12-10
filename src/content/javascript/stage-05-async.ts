import type { Stage } from "@/lib/content/types";

/**
 * JavaScript Stage 5 · Async dan Error
 * try/catch, callback, promise, async/await, challenge.
 */

export const javascriptStage5: Stage = {
  id: "js-stage-5",
  title: "Async dan Error",
  description:
    "Menangani kegagalan dengan try/catch, lalu memahami callback, promise, dan async/await untuk pekerjaan yang butuh waktu.",
  icon: "terminal-cli",
  lessons: [
    {
      id: "js-5-1",
      slug: "try-catch-throw",
      title: "try, catch, dan throw",
      summary: "Menangkap error yang tidak terduga dan melempar error sendiri.",
      order: 1,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Kode yang berisiko gagal dibungkus try. Kalau error dilempar, catch menanganinya. throw melempar error secara sengaja.",
        },
        {
          type: "code",
          language: "javascript",
          code: `try {
  JSON.parse("{bukan json}");
} catch (err) {
  console.log("Gagal parse:", err.message);
}

function validasiUmur(umur) {
  if (umur < 0) {
    throw new Error("Umur tidak boleh negatif");
  }
  return umur;
}

try {
  validasiUmur(-1);
} catch (err) {
  console.log(err.message); // Umur tidak boleh negatif
}`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Jangan telan error",
          text: "catch kosong menyembunyikan bug. Minimal tampilkan err.message atau kembalikan nilai default yang jelas.",
        },
      ],
      exercises: [
        {
          id: "js-5-1-ex1",
          title: "Parse aman",
          instructions:
            "Buat fungsi `parseAman(teks)` yang mengembalikan hasil JSON.parse, atau null bila gagal (try/catch).",
          starterCode: `// TODO: try { return JSON.parse(teks) } catch { return null }\n`,
          solution: `function parseAman(teks) {\n  try {\n    return JSON.parse(teks);\n  } catch {\n    return null;\n  }\n}`,
          tests: [
            {
              id: "t1",
              name: "JSON valid",
              code: `const hasil = parseAman('{"a": 1}');\nif (!hasil || hasil.a !== 1) throw new Error("Harus mengembalikan object dengan a=1");`,
            },
            {
              id: "t2",
              name: "JSON rusak jadi null",
              code: `if (parseAman("{rusak") !== null) throw new Error("Harus null untuk JSON rusak");`,
            },
          ],
          hints: ["Bungkus JSON.parse dengan try.", "catch { return null; }"],
        },
        {
          id: "js-5-1-ex2",
          title: "Cek positif",
          instructions:
            'Buat fungsi `cekPositif(n)` yang melempar Error dengan pesan "Harus positif" bila n <= 0, selain itu mengembalikan n.',
          starterCode: `// TODO: throw untuk nilai <= 0\n`,
          solution: `function cekPositif(n) {\n  if (n <= 0) {\n    throw new Error("Harus positif");\n  }\n  return n;\n}`,
          tests: [
            {
              id: "t1",
              name: "Nilai valid kembali",
              code: `if (cekPositif(5) !== 5) throw new Error("Harus mengembalikan 5");`,
            },
            {
              id: "t2",
              name: "Nol melempar error",
              code: `let gagal = false;\ntry { cekPositif(0); } catch (e) { gagal = e.message === "Harus positif"; }\nif (!gagal) throw new Error("Harus melempar Error 'Harus positif'");`,
            },
          ],
          hints: ["throw new Error(\"Harus positif\").", "Cek n <= 0."],
        },
      ],
    },
    {
      id: "js-5-2",
      slug: "callback",
      title: "Callback",
      summary: "Fungsi yang dikirim sebagai argumen dan dipanggil belakangan.",
      order: 2,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "JavaScript memperlakukan fungsi sebagai nilai. Callback adalah fungsi yang kamu kirim ke fungsi lain untuk dipanggil nanti. Ini fondasi dari map, filter, dan event handler.",
        },
        {
          type: "code",
          language: "javascript",
          code: `function prosesAngka(angka, aksi) {
  return aksi(angka);
}

console.log(prosesAngka(5, (n) => n * 2)); // 10

function jalankanDuaKali(fn) {
  fn();
  fn();
}

jalankanDuaKali(() => console.log("hai")); // hai dua kali`,
        },
      ],
      exercises: [
        {
          id: "js-5-2-ex1",
          title: "Terapkan fungsi",
          instructions:
            "Buat fungsi `terapkan(nilai, fn)` yang mengembalikan hasil fn(nilai).",
          starterCode: `// TODO: panggil fn dengan nilai\n`,
          solution: `function terapkan(nilai, fn) {\n  return fn(nilai);\n}`,
          tests: [
            {
              id: "t1",
              name: "Kalikan dua",
              code: `if (terapkan(5, (n) => n * 2) !== 10) throw new Error("Harus 10");`,
            },
            {
              id: "t2",
              name: "Ubah ke string",
              code: `if (terapkan(7, String) !== "7") throw new Error("Harus '7'");`,
            },
          ],
          hints: ["fn adalah fungsi, panggil dengan fn(nilai).", "return fn(nilai);"],
        },
        {
          id: "js-5-2-ex2",
          title: "Jalankan dua kali",
          instructions:
            "Buat fungsi `jalankanDuaKali(fn)` yang memanggil fn dua kali tanpa argumen.",
          starterCode: `// TODO: fn() dua kali\n`,
          solution: `function jalankanDuaKali(fn) {\n  fn();\n  fn();\n}`,
          tests: [
            {
              id: "t1",
              name: "Dipanggil dua kali",
              code: `let count = 0;\njalankanDuaKali(() => { count++; });\nif (count !== 2) throw new Error("Harus dipanggil 2 kali, dapat: " + count);`,
            },
          ],
          hints: ["Panggil fn() dua kali di dalam fungsi.", "Tidak perlu return."],
        },
      ],
    },
    {
      id: "js-5-3",
      slug: "promise",
      title: "Promise",
      summary: "Nilai masa depan: resolve, reject, then, dan catch.",
      order: 3,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Promise merepresentasikan hasil yang mungkin belum ada. Ia bisa resolve (berhasil) atau reject (gagal), dan ditangani dengan then/catch atau await.",
        },
        {
          type: "code",
          language: "javascript",
          code: `function tunggu(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve("selesai"), ms);
  });
}

tunggu(10).then((hasil) => console.log(hasil)); // selesai

function gagal() {
  return Promise.reject(new Error("gagal"));
}

gagal().catch((err) => console.log(err.message)); // gagal

// Promise.resolve instan
Promise.resolve(42).then((n) => console.log(n)); // 42`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Promise.all",
          text: "Promise.all([p1, p2]) menunggu semuanya selesai dan mengembalikan array hasil, atau reject bila salah satu gagal.",
        },
      ],
      exercises: [
        {
          id: "js-5-3-ex1",
          title: "Promise sederhana",
          instructions:
            'Buat fungsi `ambilNilai()` yang mengembalikan Promise yang resolve dengan angka `42`.',
          starterCode: `// TODO: return new Promise((resolve) => resolve(42))\n`,
          solution: `function ambilNilai() {\n  return new Promise((resolve) => {\n    resolve(42);\n  });\n}`,
          tests: [
            {
              id: "t1",
              name: "Resolve 42",
              code: `const hasil = await ambilNilai();\nif (hasil !== 42) throw new Error("Harus 42, dapat: " + hasil);`,
            },
          ],
          hints: ["new Promise((resolve) => resolve(42))", "Bisa juga Promise.resolve(42)."],
        },
        {
          id: "js-5-3-ex2",
          title: "Tangkap reject",
          instructions:
            "Diberikan `promiseGagal = Promise.reject(new Error(\"ups\"))`. Tangkap error-nya dengan .catch, simpan pesannya di `pesanError`.",
          starterCode: `const promiseGagal = Promise.reject(new Error("ups"));\n\n// TODO: .catch simpan message\nlet pesanError = null;\n`,
          solution: `const promiseGagal = Promise.reject(new Error("ups"));\n\nlet pesanError = null;\npromiseGagal.catch((err) => {\n  pesanError = err.message;\n});\nawait new Promise((r) => setTimeout(r, 0));`,
          tests: [
            {
              id: "t1",
              name: "Pesan ditangkap",
              code: `if (pesanError !== "ups") throw new Error("pesanError harus 'ups', dapat: " + pesanError);`,
            },
          ],
          hints: [
            ".catch((err) => { ... }) menerima error.",
            "err.message berisi teks error.",
          ],
        },
      ],
    },
    {
      id: "js-5-4",
      slug: "async-await",
      title: "async / await",
      summary: "Menulis kode asynchronous yang terasa seperti biasa.",
      order: 4,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "async membuat fungsi selalu mengembalikan Promise. await menunggu Promise selesai di dalamnya, sehingga kode async bisa ditulis berurutan dan mudah dibaca.",
        },
        {
          type: "code",
          language: "javascript",
          code: `function tunggu(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function jalankan() {
  console.log("mulai");
  await tunggu(10);
  console.log("selesai setelah tunggu");
  return "hasil";
}

// Di dalam async function, error juga bisa ditangkap dengan try/catch
async function ambilAman(promise) {
  try {
    return await promise;
  } catch {
    return null;
  }
}`,
        },
      ],
      exercises: [
        {
          id: "js-5-4-ex1",
          title: "Async sederhana",
          instructions:
            'Buat fungsi async `ambilNama()` yang mengembalikan `"GreatPath"` (nilai biasa otomatis dibungkus Promise).',
          starterCode: `// TODO: async function\n`,
          solution: `async function ambilNama() {\n  return "GreatPath";\n}`,
          tests: [
            {
              id: "t1",
              name: "Await hasilnya",
              code: `const nama = await ambilNama();\nif (nama !== "GreatPath") throw new Error("Dapat: " + nama);`,
            },
          ],
          hints: ["async function ambilNama() { return \"GreatPath\"; }", "return biasa cukup."],
        },
        {
          id: "js-5-4-ex2",
          title: "Tangkap dengan await",
          instructions:
            "Buat fungsi async `tangkap(promise)` yang mengembalikan hasil await-nya, atau `\"gagal\"` bila reject (pakai try/catch).",
          starterCode: `// TODO: async function tangkap(promise)\n`,
          solution: `async function tangkap(promise) {\n  try {\n    return await promise;\n  } catch {\n    return "gagal";\n  }\n}`,
          tests: [
            {
              id: "t1",
              name: "Promise sukses",
              code: `const hasil = await tangkap(Promise.resolve("ok"));\nif (hasil !== "ok") throw new Error("Dapat: " + hasil);`,
            },
            {
              id: "t2",
              name: "Promise gagal",
              code: `const hasil = await tangkap(Promise.reject(new Error("x")));\nif (hasil !== "gagal") throw new Error("Dapat: " + hasil);`,
            },
          ],
          hints: [
            "await promise di dalam try.",
            'catch { return "gagal"; }',
          ],
        },
      ],
    },
    {
      id: "js-5-5",
      slug: "challenge-async",
      title: "Challenge: Async",
      summary: "Hitung total async, Promise.all, dan retry sederhana.",
      order: 5,
      xpReward: 60,
      theory: [
        {
          type: "paragraph",
          text: "Challenge penutup stage async. Gunakan await, Promise.all, dan try/catch sesuai kebutuhan tiap soal.",
        },
      ],
      exercises: [
        {
          id: "js-5-5-ex1",
          title: "Total async",
          instructions:
            "Buat fungsi async `hitungTotal(items)` yang menunggu `ambilHarga(item)` (Promise yang sudah disiapkan) untuk tiap item, lalu mengembalikan jumlahnya. `ambilHarga` didefinisikan di starter code.",
          starterCode: `async function ambilHarga(item) {\n  return item.harga;\n}\n\n// TODO: async function hitungTotal(items)\n`,
          solution: `async function ambilHarga(item) {\n  return item.harga;\n}\n\nasync function hitungTotal(items) {\n  let total = 0;\n  for (const item of items) {\n    total += await ambilHarga(item);\n  }\n  return total;\n}`,
          tests: [
            {
              id: "t1",
              name: "Total 300",
              code: `const total = await hitungTotal([{ harga: 100 }, { harga: 200 }]);\nif (total !== 300) throw new Error("Dapat: " + total);`,
            },
            {
              id: "t2",
              name: "List kosong",
              code: `if ((await hitungTotal([])) !== 0) throw new Error("Harus 0");`,
            },
          ],
          hints: [
            "await ambilHarga(item) di dalam loop.",
            "Akumulator total dimulai 0.",
          ],
        },
        {
          id: "js-5-5-ex2",
          title: "Promise.all",
          instructions:
            "Buat fungsi async `semua(promises)` yang mengembalikan array hasil semua promise memakai Promise.all.",
          starterCode: `// TODO: async function semua(promises)\n`,
          solution: `async function semua(promises) {\n  return Promise.all(promises);\n}`,
          tests: [
            {
              id: "t1",
              name: "Dua nilai",
              code: `const hasil = await semua([Promise.resolve(1), Promise.resolve(2)]);\nif (JSON.stringify(hasil) !== JSON.stringify([1, 2])) throw new Error("Dapat: " + JSON.stringify(hasil));`,
            },
          ],
          hints: ["Promise.all menerima array promise.", "return Promise.all(promises) atau return await."],
        },
        {
          id: "js-5-5-ex3",
          title: "Retry sekali",
          instructions:
            "Buat fungsi async `cobaDua(promiseFactory)` yang mencoba memanggil factory(), bila reject coba sekali lagi. Bila tetap gagal, kembalikan `\"menyerah\"`.",
          starterCode: `// TODO: try pertama, catch lalu try lagi\n`,
          solution: `async function cobaDua(promiseFactory) {\n  try {\n    return await promiseFactory();\n  } catch {\n    try {\n      return await promiseFactory();\n    } catch {\n      return "menyerah";\n    }\n  }\n}`,
          tests: [
            {
              id: "t1",
              name: "Sukses percobaan pertama",
              code: `const hasil = await cobaDua(() => Promise.resolve("ok"));\nif (hasil !== "ok") throw new Error("Dapat: " + hasil);`,
            },
            {
              id: "t2",
              name: "Gagal sekali lalu sukses",
              code: `let n = 0;\nconst hasil = await cobaDua(() => {\n  n++;\n  return n === 1 ? Promise.reject(new Error("x")) : Promise.resolve("ok");\n});\nif (hasil !== "ok") throw new Error("Dapat: " + hasil);`,
            },
            {
              id: "t3",
              name: "Selalu gagal menyerah",
              code: `const hasil = await cobaDua(() => Promise.reject(new Error("x")));\nif (hasil !== "menyerah") throw new Error("Dapat: " + hasil);`,
            },
          ],
          hints: [
            "try pertama, catch lalu coba lagi di try kedua.",
            "Kalau try kedua juga gagal, return \"menyerah\".",
          ],
        },
      ],
    },
  ],
};
