import type { Stage } from "@/lib/content/types";

/**
 * JavaScript Stage 6 · Mini Project
 * Laporan data, utilitas string, validasi form, dan class TodoList.
 */

export const javascriptStage6: Stage = {
  id: "js-stage-6",
  title: "Mini Project",
  description:
    "Empat project kecil penutup: laporan nilai, utilitas string, validasi form, dan TodoList berbasis class.",
  icon: "certificate-award",
  lessons: [
    {
      id: "js-6-1",
      slug: "project-laporan-nilai",
      title: "Project: Laporan Nilai",
      summary: "Mengolah array object menjadi ringkasan statistik.",
      order: 1,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Project pertama: laporan nilai siswa. Gabungan object, array method, dan destructuring.",
        },
        {
          type: "code",
          language: "javascript",
          code: `const siswa = [
  { nama: "Budi", nilai: 60 },
  { nama: "Rina", nilai: 90 },
];

const rata = siswa.reduce((acc, s) => acc + s.nilai, 0) / siswa.length;
const tertinggi = Math.max(...siswa.map((s) => s.nilai));
console.log({ rata, tertinggi });`,
        },
      ],
      exercises: [
        {
          id: "js-6-1-ex1",
          title: "Ringkasan nilai",
          instructions:
            "Buat fungsi `ringkasan(siswa)` menerima array `{nama, nilai}` dan mengembalikan `{rata, tertinggi, jumlahLulus}` (lulus = nilai >= 75). Asumsikan array tidak kosong.",
          starterCode: `// TODO: reduce untuk rata dan hitung lulus\n`,
          solution: `function ringkasan(siswa) {\n  const rata = siswa.reduce((acc, s) => acc + s.nilai, 0) / siswa.length;\n  const tertinggi = Math.max(...siswa.map((s) => s.nilai));\n  const jumlahLulus = siswa.filter((s) => s.nilai >= 75).length;\n  return { rata, tertinggi, jumlahLulus };\n}`,
          tests: [
            {
              id: "t1",
              name: "Statistik benar",
              code: `const hasil = ringkasan([{ nama: "A", nilai: 80 }, { nama: "B", nilai: 70 }]);\nif (hasil.rata !== 75 || hasil.tertinggi !== 80 || hasil.jumlahLulus !== 1) throw new Error("Dapat: " + JSON.stringify(hasil));`,
            },
          ],
          hints: [
            "Rata-rata: total reduce dibagi panjang.",
            "Math.max(...array) mencari nilai tertinggi.",
            "filter lalu .length menghitung yang lulus.",
          ],
        },
        {
          id: "js-6-1-ex2",
          title: "Urutkan peringkat",
          instructions:
            "Buat fungsi `peringkat(siswa)` yang mengembalikan array nama terurut dari nilai tertinggi, tanpa mengubah input.",
          starterCode: `// TODO: salin, sort, map\n`,
          solution: `function peringkat(siswa) {\n  return [...siswa]\n    .sort((a, b) => b.nilai - a.nilai)\n    .map((s) => s.nama);\n}`,
          tests: [
            {
              id: "t1",
              name: "Urutan benar",
              code: `const hasil = peringkat([{ nama: "A", nilai: 70 }, { nama: "B", nilai: 90 }, { nama: "C", nilai: 80 }]);\nif (JSON.stringify(hasil) !== JSON.stringify(["B", "C", "A"])) throw new Error("Dapat: " + JSON.stringify(hasil));`,
            },
            {
              id: "t2",
              name: "Input tidak berubah",
              code: `const data = [{ nama: "A", nilai: 70 }, { nama: "B", nilai: 90 }];\nperingkat(data);\nif (data[0].nama !== "A") throw new Error("Input tidak boleh dimutasi");`,
            },
          ],
          hints: [
            "[...siswa] menyalin array sebelum sort.",
            "Comparator (a, b) => b.nilai - a.nilai untuk urutan turun.",
            "map untuk ambil nama saja.",
          ],
        },
      ],
    },
    {
      id: "js-6-2",
      slug: "project-utilitas-string",
      title: "Project: Utilitas String",
      summary: "slugify, potong teks, dan kapital tiap kata.",
      order: 2,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Utilitas string sering dipakai di URL, judul, dan preview. Method seperti toLowerCase, replace, dan split adalah senjata utamanya.",
        },
        {
          type: "code",
          language: "javascript",
          code: `const judul = "Belajar JS Itu Seru!";
console.log(judul.toLowerCase().replace(/[^a-z0-9]+/g, "-"));
// belajar-js-itu-seru-`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Regex singkat",
          text: "/[^a-z0-9]+/g artinya semua karakter bukan huruf kecil atau angka, diganti dengan tanda hubung.",
        },
      ],
      exercises: [
        {
          id: "js-6-2-ex1",
          title: "slugify",
          instructions:
            'Buat fungsi `slugify(teks)` yang mengubah teks menjadi slug lowercase dengan tanda hubung, tanpa tanda hubung di ujung. Contoh: "Belajar JS Itu Seru!" -> "belajar-js-itu-seru".',
          starterCode: `// TODO: lower, ganti non-alfanumerik, buang tepi\n`,
          solution: `function slugify(teks) {\n  return teks\n    .toLowerCase()\n    .trim()\n    .replace(/[^a-z0-9]+/g, "-")\n    .replace(/^-+|-+$/g, "");\n}`,
          tests: [
            {
              id: "t1",
              name: "Contoh utama",
              code: `if (slugify("Belajar JS Itu Seru!") !== "belajar-js-itu-seru") throw new Error("Dapat: " + slugify("Belajar JS Itu Seru!"));`,
            },
            {
              id: "t2",
              name: "Tanpa tanda hubung tepi",
              code: `if (slugify("  Hello World  ") !== "hello-world") throw new Error("Dapat: " + slugify("  Hello World  "));`,
            },
          ],
          hints: [
            "toLowerCase dulu.",
            "replace(/[^a-z0-9]+/g, \"-\") mengganti semua non-alfanumerik.",
            "replace(/^-+|-+$/g, \"\") membuang tanda hubung di ujung.",
          ],
        },
        {
          id: "js-6-2-ex2",
          title: "Potong teks",
          instructions:
            'Buat fungsi `potong(teks, n)` yang mengembalikan teks bila panjang <= n, atau n karakter pertama ditambah "...". Contoh: potong("GreatPath", 5) -> "Great...".',
          starterCode: `// TODO: cek length lalu slice\n`,
          solution: `function potong(teks, n) {\n  if (teks.length <= n) return teks;\n  return teks.slice(0, n) + "...";\n}`,
          tests: [
            {
              id: "t1",
              name: "Teks panjang dipotong",
              code: `if (potong("GreatPath", 5) !== "Great...") throw new Error("Dapat: " + potong("GreatPath", 5));`,
            },
            {
              id: "t2",
              name: "Teks pendek utuh",
              code: `if (potong("hi", 5) !== "hi") throw new Error("Tidak boleh dipotong");`,
            },
            {
              id: "t3",
              name: "Tepat batas utuh",
              code: `if (potong("12345", 5) !== "12345") throw new Error("Tepat n tidak dipotong");`,
            },
          ],
          hints: [
            "Cek teks.length <= n dulu.",
            "slice(0, n) mengambil n karakter pertama.",
          ],
        },
        {
          id: "js-6-2-ex3",
          title: "Kapital tiap kata",
          instructions:
            'Buat fungsi `kapitalKata(kalimat)` yang membuat huruf pertama tiap kata kapital. Contoh: "belajar js" -> "Belajar Js".',
          starterCode: `// TODO: split, map, join\n`,
          solution: `function kapitalKata(kalimat) {\n  return kalimat\n    .split(" ")\n    .map((kata) => kata.charAt(0).toUpperCase() + kata.slice(1))\n    .join(" ");\n}`,
          tests: [
            {
              id: "t1",
              name: "Contoh utama",
              code: `if (kapitalKata("belajar js") !== "Belajar Js") throw new Error("Dapat: " + kapitalKata("belajar js"));`,
            },
            {
              id: "t2",
              name: "Sudah kapital tetap aman",
              code: `if (kapitalKata("Halo Dunia") !== "Halo Dunia") throw new Error("Dapat: " + kapitalKata("Halo Dunia"));`,
            },
          ],
          hints: [
            "split(\" \") lalu map tiap kata.",
            "kata.charAt(0).toUpperCase() + kata.slice(1).",
            "Jangan lupa join(\" \") di akhir.",
          ],
        },
      ],
    },
    {
      id: "js-6-3",
      slug: "project-validasi-form",
      title: "Project: Validasi Form",
      summary: "Mengumpulkan pesan error per field dalam satu object.",
      order: 3,
      xpReward: 60,
      theory: [
        {
          type: "paragraph",
          text: "Pola umum validasi: kumpulkan error per field dalam object, kosong berarti valid. Ini pola yang kamu temui di form mana pun.",
        },
        {
          type: "code",
          language: "javascript",
          code: `function validasi(data) {
  const errors = {};
  if (!data.nama) errors.nama = "Nama wajib diisi";
  if (!data.email || !data.email.includes("@")) {
    errors.email = "Email tidak valid";
  }
  return errors;
}

console.log(validasi({ nama: "", email: "x" }));
// { nama: "Nama wajib diisi", email: "Email tidak valid" }
console.log(validasi({ nama: "Yuda", email: "y@x.com" })); // {}`,
        },
      ],
      exercises: [
        {
          id: "js-6-3-ex1",
          title: "Validasi pendaftaran",
          instructions:
            'Buat fungsi `validasiForm(data)` yang mengembalikan object error: `nama` wajib (min 2 karakter), `email` wajib mengandung "@", `password` minimal 8 karakter. Field valid tidak masuk object. Contoh hasil: `{ nama: "Nama minimal 2 karakter" }`.',
          starterCode: `// TODO: kumpulkan error per field\n`,
          solution: `function validasiForm(data) {\n  const errors = {};\n  if (!data.nama || data.nama.length < 2) {\n    errors.nama = "Nama minimal 2 karakter";\n  }\n  if (!data.email || !data.email.includes("@")) {\n    errors.email = "Email tidak valid";\n  }\n  if (!data.password || data.password.length < 8) {\n    errors.password = "Password minimal 8 karakter";\n  }\n  return errors;\n}`,
          tests: [
            {
              id: "t1",
              name: "Semua valid jadi kosong",
              code: `const hasil = validasiForm({ nama: "Yuda", email: "a@b.com", password: "12345678" });\nif (Object.keys(hasil).length !== 0) throw new Error("Harus kosong: " + JSON.stringify(hasil));`,
            },
            {
              id: "t2",
              name: "Nama terlalu pendek",
              code: `const hasil = validasiForm({ nama: "Y", email: "a@b.com", password: "12345678" });\nif (hasil.nama !== "Nama minimal 2 karakter") throw new Error("Dapat: " + JSON.stringify(hasil));`,
            },
            {
              id: "t3",
              name: "Email tanpa @",
              code: `const hasil = validasiForm({ nama: "Yuda", email: "abc", password: "12345678" });\nif (!hasil.email) throw new Error("Email harus error: " + JSON.stringify(hasil));`,
            },
            {
              id: "t4",
              name: "Banyak error sekaligus",
              code: `const hasil = validasiForm({});\nif (!hasil.nama || !hasil.email || !hasil.password) throw new Error("Harus mengumpulkan semua: " + JSON.stringify(hasil));`,
            },
          ],
          hints: [
            "Mulai dengan const errors = {}.",
            "Cek satu field, kalau gagal isi errors.nama = ...",
            "Jangan return di tengah, supaya semua error terkumpul.",
          ],
        },
        {
          id: "js-6-3-ex2",
          title: "Ringkas validasi",
          instructions:
            "Buat fungsi `cekForm(data)` yang memakai validasiForm lalu mengembalikan `{ valid: boolean, errors: object }`.",
          starterCode: `// TODO: pakai validasiForm (sudah disiapkan di bawah komentar)\n`,
          solution: `function validasiForm(data) {\n  const errors = {};\n  if (!data.nama || data.nama.length < 2) errors.nama = "Nama minimal 2 karakter";\n  if (!data.email || !data.email.includes("@")) errors.email = "Email tidak valid";\n  if (!data.password || data.password.length < 8) errors.password = "Password minimal 8 karakter";\n  return errors;\n}\n\nfunction cekForm(data) {\n  const errors = validasiForm(data);\n  return { valid: Object.keys(errors).length === 0, errors };\n}`,
          tests: [
            {
              id: "t1",
              name: "Form valid",
              code: `const hasil = cekForm({ nama: "Yuda", email: "a@b.com", password: "12345678" });\nif (hasil.valid !== true) throw new Error("Harus valid: " + JSON.stringify(hasil));`,
            },
            {
              id: "t2",
              name: "Form tidak valid",
              code: `const hasil = cekForm({});\nif (hasil.valid !== false) throw new Error("Harus tidak valid");\nif (!hasil.errors.nama) throw new Error("errors harus berisi detail");`,
            },
          ],
          hints: [
            "valid dihitung dari Object.keys(errors).length === 0.",
            "Kembalikan { valid, errors } sekaligus.",
          ],
        },
      ],
    },
    {
      id: "js-6-4",
      slug: "project-todo-class",
      title: "Project: TodoList Class",
      summary: "Project penutup JavaScript: class dengan state dan method.",
      order: 4,
      xpReward: 65,
      theory: [
        {
          type: "paragraph",
          text: "Penutup path JavaScript: class TodoList yang menyimpan item sebagai object dan menyediakan method untuk mengelola serta meringkasnya.",
        },
        {
          type: "code",
          language: "javascript",
          code: `class TodoList {
  constructor() {
    this.items = [];
  }

  tambah(judul) {
    this.items.push({ judul, selesai: false });
  }
}

const t = new TodoList();
t.tambah("belajar");
console.log(t.items.length); // 1`,
        },
        {
          type: "callout",
          tone: "success",
          title: "Selamat menuntaskan path",
          text: "Kalau semua stage selesai, sertifikatmu terbuka. Lanjutkan dengan project nyata: bangun sesuatu yang kamu pakai sendiri.",
        },
      ],
      exercises: [
        {
          id: "js-6-4-ex1",
          title: "TodoList lengkap",
          instructions:
            "Lengkapi class `TodoList`: `tambah(judul)` menambah item `{judul, selesai: false}`, `selesai(index)` menandai selesai (abaikan index tidak valid), `daftarAktif()` mengembalikan array judul yang belum selesai.",
          starterCode: `class TodoList {\n  constructor() {\n    this.items = [];\n  }\n\n  // TODO: tambah, selesai, daftarAktif\n}\n`,
          solution: `class TodoList {\n  constructor() {\n    this.items = [];\n  }\n\n  tambah(judul) {\n    this.items.push({ judul, selesai: false });\n  }\n\n  selesai(index) {\n    if (index >= 0 && index < this.items.length) {\n      this.items[index].selesai = true;\n    }\n  }\n\n  daftarAktif() {\n    return this.items.filter((item) => !item.selesai).map((item) => item.judul);\n  }\n}`,
          tests: [
            {
              id: "t1",
              name: "Tambah lalu daftar",
              code: `const t = new TodoList();\nt.tambah("a");\nt.tambah("b");\nif (JSON.stringify(t.daftarAktif()) !== JSON.stringify(["a", "b"])) throw new Error("Dapat: " + JSON.stringify(t.daftarAktif()));`,
            },
            {
              id: "t2",
              name: "Selesai menghilang",
              code: `const t = new TodoList();\nt.tambah("a");\nt.tambah("b");\nt.selesai(0);\nif (JSON.stringify(t.daftarAktif()) !== JSON.stringify(["b"])) throw new Error("Dapat: " + JSON.stringify(t.daftarAktif()));`,
            },
            {
              id: "t3",
              name: "Index salah diabaikan",
              code: `const t = new TodoList();\nt.tambah("a");\nt.selesai(9);\nif (t.daftarAktif().length !== 1) throw new Error("Index salah tidak boleh crash");`,
            },
          ],
          hints: [
            "Item berupa object { judul, selesai }.",
            "Cek index valid dulu: index >= 0 && index < this.items.length.",
            "filter lalu map untuk daftar aktif.",
          ],
        },
        {
          id: "js-6-4-ex2",
          title: "Statistik TodoList",
          instructions:
            'Tambahkan method `statistik()` ke class yang sama: mengembalikan `{ total, selesai, aktif }`.',
          starterCode: `class TodoList {\n  constructor() {\n    this.items = [];\n  }\n\n  tambah(judul) {\n    this.items.push({ judul, selesai: false });\n  }\n\n  selesai(index) {\n    if (index >= 0 && index < this.items.length) {\n      this.items[index].selesai = true;\n    }\n  }\n\n  // TODO: statistik()\n}\n`,
          solution: `class TodoList {\n  constructor() {\n    this.items = [];\n  }\n\n  tambah(judul) {\n    this.items.push({ judul, selesai: false });\n  }\n\n  selesai(index) {\n    if (index >= 0 && index < this.items.length) {\n      this.items[index].selesai = true;\n    }\n  }\n\n  statistik() {\n    const selesai = this.items.filter((item) => item.selesai).length;\n    return { total: this.items.length, selesai, aktif: this.items.length - selesai };\n  }\n}`,
          tests: [
            {
              id: "t1",
              name: "Setelah satu selesai",
              code: `const t = new TodoList();\nt.tambah("a");\nt.tambah("b");\nt.selesai(0);\nconst s = t.statistik();\nif (s.total !== 2 || s.selesai !== 1 || s.aktif !== 1) throw new Error("Dapat: " + JSON.stringify(s));`,
            },
            {
              id: "t2",
              name: "Kosong",
              code: `const t = new TodoList();\nconst s = t.statistik();\nif (s.total !== 0 || s.selesai !== 0 || s.aktif !== 0) throw new Error("Dapat: " + JSON.stringify(s));`,
            },
          ],
          hints: [
            "Hitung yang selesai dengan filter(...).length.",
            "aktif = total - selesai.",
          ],
        },
      ],
    },
  ],
};
