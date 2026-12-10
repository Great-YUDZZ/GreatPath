import type { Stage } from "@/lib/content/types";

/**
 * JavaScript Stage 4 · Array dan Method
 * Array dasar, map/filter, reduce/find, sort/includes, challenge.
 */

export const javascriptStage4: Stage = {
  id: "js-stage-4",
  title: "Array dan Method",
  description:
    "Mengolah kumpulan data di JavaScript: akses array, map, filter, reduce, find, sort, dan challenge gabungan.",
  icon: "filter-sliders",
  lessons: [
    {
      id: "js-4-1",
      slug: "array-dasar",
      title: "Array Dasar",
      summary: "Index, length, push/pop, dan iterasi for...of.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Array menyimpan banyak nilai berurutan. Index mulai dari 0, dan length memberi jumlah elemen.",
        },
        {
          type: "code",
          language: "javascript",
          code: `const buah = ["apel", "jeruk", "pisang"];
console.log(buah[0]);      // apel
console.log(buah.at(-1)); // pisang (cara modern ambil terakhir)
console.log(buah.length); // 3

buah.push("mangga");  // tambah di akhir
const terakhir = buah.pop(); // ambil dan hapus terakhir

for (const item of buah) {
  console.log(item);
}`,
        },
        {
          type: "list",
          items: [
            "buah[10] menghasilkan undefined, bukan error.",
            "push/pop bekerja di ujung array, shift/unshift di awal.",
            "for...of mengiterasi nilainya, bukan indexnya.",
          ],
        },
      ],
      exercises: [
        {
          id: "js-4-1-ex1",
          title: "Tambah dan ambil",
          instructions:
            'Diberikan `angka = [1, 2, 3]`. Tambahkan `4` di akhir, lalu simpan elemen terakhir ke `terakhir` dan jumlah elemen ke `jumlah`.',
          starterCode: `const angka = [1, 2, 3];\n\n// TODO: push, lalu ambil terakhir dan length\n`,
          solution: `const angka = [1, 2, 3];\n\nangka.push(4);\nconst terakhir = angka[angka.length - 1];\nconst jumlah = angka.length;`,
          tests: [
            {
              id: "t1",
              name: "Isi array",
              code: `if (JSON.stringify(angka) !== JSON.stringify([1, 2, 3, 4])) throw new Error("Dapat: " + JSON.stringify(angka));`,
            },
            {
              id: "t2",
              name: "Terakhir dan jumlah",
              code: `if (terakhir !== 4 || jumlah !== 4) throw new Error("terakhir=" + terakhir + ", jumlah=" + jumlah);`,
            },
          ],
          hints: ["angka.push(4)", "Index terakhir: angka.length - 1."],
        },
        {
          id: "js-4-1-ex2",
          title: "Jumlahkan dengan for...of",
          instructions:
            "Diberikan `nilai = [80, 90, 70]`. Jumlahkan semua elemen memakai for...of ke variabel `total`.",
          starterCode: `const nilai = [80, 90, 70];\nlet total = 0;\n\n// TODO: for...of\n`,
          solution: `const nilai = [80, 90, 70];\nlet total = 0;\n\nfor (const n of nilai) {\n  total += n;\n}\nconsole.log(total);`,
          tests: [
            {
              id: "t1",
              name: "Total 240",
              code: `if (total !== 240) throw new Error("total harus 240, dapat: " + total);`,
            },
          ],
          hints: ["for (const n of nilai) { ... }", "total += n di dalam loop."],
        },
      ],
    },
    {
      id: "js-4-2",
      slug: "map-dan-filter",
      title: "map dan filter",
      summary: "Mentransformasi dan menyaring array tanpa loop manual.",
      order: 2,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "map mengubah setiap elemen menjadi elemen baru. filter membuang elemen yang tidak lolos kondisi. Keduanya mengembalikan array BARU, array asli tidak berubah.",
        },
        {
          type: "code",
          language: "javascript",
          code: `const angka = [1, 2, 3, 4];

const kuadrat = angka.map((n) => n * n);
console.log(kuadrat); // [1, 4, 9, 16]

const genap = angka.filter((n) => n % 2 === 0);
console.log(genap); // [2, 4]

console.log(angka); // [1, 2, 3, 4] tetap sama

const nama = ["Budi", "Rina"];
console.log(nama.map((n) => n.toUpperCase())); // ["BUDI", "RINA"]`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Bisa dirantai",
          text: "[1,2,3,4].filter((n) => n % 2 === 0).map((n) => n * 10) menghasilkan [20, 40].",
        },
      ],
      exercises: [
        {
          id: "js-4-2-ex1",
          title: "Kuadrat semua",
          instructions:
            "Diberikan `angka = [2, 3, 4]`. Buat `kuadrat` berisi tiap angka dipangkat dua memakai map.",
          starterCode: `const angka = [2, 3, 4];\n\n// TODO: map\nconst kuadrat = ...;\n`,
          solution: `const angka = [2, 3, 4];\n\nconst kuadrat = angka.map((n) => n * n);`,
          tests: [
            {
              id: "t1",
              name: "Hasil [4, 9, 16]",
              code: `if (JSON.stringify(kuadrat) !== JSON.stringify([4, 9, 16])) throw new Error("Dapat: " + JSON.stringify(kuadrat));`,
            },
            {
              id: "t2",
              name: "Array asli utuh",
              code: `if (JSON.stringify(angka) !== JSON.stringify([2, 3, 4])) throw new Error("map tidak boleh mengubah array asli");`,
            },
          ],
          hints: ["map menerima callback (n) => ...", "n * n untuk kuadrat."],
        },
        {
          id: "js-4-2-ex2",
          title: "Saring yang lulus",
          instructions:
            "Diberikan `nilai = [60, 85, 70, 90]`. Buat `lulus` berisi nilai >= 75 memakai filter.",
          starterCode: `const nilai = [60, 85, 70, 90];\n\n// TODO: filter\nconst lulus = ...;\n`,
          solution: `const nilai = [60, 85, 70, 90];\n\nconst lulus = nilai.filter((n) => n >= 75);`,
          tests: [
            {
              id: "t1",
              name: "Hanya yang lulus",
              code: `if (JSON.stringify(lulus) !== JSON.stringify([85, 90])) throw new Error("Dapat: " + JSON.stringify(lulus));`,
            },
          ],
          hints: ["filter callback harus mengembalikan boolean.", "(n) => n >= 75"],
        },
        {
          id: "js-4-2-ex3",
          title: "Nama panjang saja",
          instructions:
            'Diberikan `nama = ["Al", "Budi", "Rina", "Alex"]`. Buat `panjang` berisi nama dengan panjang lebih dari 3 karakter.',
          starterCode: `const nama = ["Al", "Budi", "Rina", "Alex"];\n\n// TODO: filter panjang\n`,
          solution: `const nama = ["Al", "Budi", "Rina", "Alex"];\nconst panjang = nama.filter((n) => n.length > 3);`,
          tests: [
            {
              id: "t1",
              name: "Hasil Budi, Rina, Alex",
              code: `if (JSON.stringify(panjang) !== JSON.stringify(["Budi", "Rina", "Alex"])) throw new Error("Dapat: " + JSON.stringify(panjang));`,
            },
          ],
          hints: ["n.length adalah panjang string.", "Gunakan > 3, bukan >= 3."],
        },
      ],
    },
    {
      id: "js-4-3",
      slug: "reduce-dan-find",
      title: "reduce dan find",
      summary: "Merangkum array jadi satu nilai dan mencari elemen pertama.",
      order: 3,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "reduce menelusuri array sambil membawa akumulator. find mengembalikan elemen pertama yang cocok, atau undefined.",
        },
        {
          type: "code",
          language: "javascript",
          code: `const angka = [1, 2, 3, 4];

const total = angka.reduce((acc, n) => acc + n, 0);
console.log(total); // 10

const max = angka.reduce((acc, n) => (n > acc ? n : acc), angka[0]);
console.log(max); // 4

const siswa = [
  { nama: "Budi", nilai: 60 },
  { nama: "Rina", nilai: 90 },
];
const rina = siswa.find((s) => s.nama === "Rina");
console.log(rina.nilai); // 90

console.log(angka.find((n) => n > 10)); // undefined`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Nilai awal reduce",
          text: "Selalu berikan nilai awal (0 untuk penjumlahan) supaya aman untuk array kosong.",
        },
      ],
      exercises: [
        {
          id: "js-4-3-ex1",
          title: "Total dengan reduce",
          instructions:
            "Diberikan `belanja = [5000, 12000, 8000]`. Hitung totalnya dengan reduce ke variabel `total`.",
          starterCode: `const belanja = [5000, 12000, 8000];\n\n// TODO: reduce dengan nilai awal 0\nconst total = ...;\n`,
          solution: `const belanja = [5000, 12000, 8000];\n\nconst total = belanja.reduce((acc, n) => acc + n, 0);`,
          tests: [
            {
              id: "t1",
              name: "Total 25000",
              code: `if (total !== 25000) throw new Error("total harus 25000, dapat: " + total);`,
            },
          ],
          hints: ["reduce(callback, nilaiAwal).", "acc menyimpan hasil sementara, n elemen saat ini."],
        },
        {
          id: "js-4-3-ex2",
          title: "Cari siswa pertama",
          instructions:
            'Diberikan `siswa = [{ nama: "Budi", nilai: 60 }, { nama: "Rina", nilai: 90 }, { nama: "Ale", nilai: 80 }]`. Cari siswa pertama dengan nilai >= 80 ke variabel `terbaik`.',
          starterCode: `const siswa = [\n  { nama: "Budi", nilai: 60 },\n  { nama: "Rina", nilai: 90 },\n  { nama: "Ale", nilai: 80 },\n];\n\n// TODO: find\n`,
          solution: `const siswa = [\n  { nama: "Budi", nilai: 60 },\n  { nama: "Rina", nilai: 90 },\n  { nama: "Ale", nilai: 80 },\n];\n\nconst terbaik = siswa.find((s) => s.nilai >= 80);`,
          tests: [
            {
              id: "t1",
              name: "Rina yang pertama",
              code: `if (!terbaik || terbaik.nama !== "Rina") throw new Error("Harus Rina, dapat: " + JSON.stringify(terbaik));`,
            },
          ],
          hints: ["find berhenti di kecocokan pertama.", "Callback: (s) => s.nilai >= 80."],
        },
      ],
    },
    {
      id: "js-4-4",
      slug: "sort-includes-join",
      title: "sort, includes, dan join",
      summary: "Mengurutkan, mengecek keberadaan, dan merangkai array jadi teks.",
      order: 4,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "sort mengurutkan, tapi secara default mengubah elemen jadi string. Untuk angka wajib memberi comparator.",
        },
        {
          type: "code",
          language: "javascript",
          code: `const angka = [10, 2, 1, 21];
console.log([...angka].sort()); // [1, 10, 2, 21] · default alfabet, sering mengejutkan
console.log([...angka].sort((a, b) => a - b)); // [1, 2, 10, 21] naik
console.log([...angka].sort((a, b) => b - a)); // [21, 10, 2, 1] turun

const buah = ["apel", "jeruk"];
console.log(buah.includes("apel")); // true
console.log(buah.join(", "));       // apel, jeruk`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "sort mengubah array asli",
          text: "sort dan reverse memutasi array. Salin dulu dengan [...angka] kalau array asli masih dipakai.",
        },
      ],
      exercises: [
        {
          id: "js-4-4-ex1",
          title: "Urutkan angka",
          instructions:
            "Diberikan `angka = [10, 2, 1, 21]`. Buat `naik` berisi hasil urut naik tanpa mengubah `angka`.",
          starterCode: `const angka = [10, 2, 1, 21];\n\n// TODO: salin lalu sort dengan comparator\nconst naik = ...;\n`,
          solution: `const angka = [10, 2, 1, 21];\n\nconst naik = [...angka].sort((a, b) => a - b);`,
          tests: [
            {
              id: "t1",
              name: "Urutan benar",
              code: `if (JSON.stringify(naik) !== JSON.stringify([1, 2, 10, 21])) throw new Error("Dapat: " + JSON.stringify(naik));`,
            },
            {
              id: "t2",
              name: "Array asli tidak berubah",
              code: `if (JSON.stringify(angka) !== JSON.stringify([10, 2, 1, 21])) throw new Error("angka tidak boleh berubah");`,
            },
          ],
          hints: ["[...angka] membuat salinan.", "Comparator angka: (a, b) => a - b."],
        },
        {
          id: "js-4-4-ex2",
          title: "Cek dan rangkai",
          instructions:
            'Diberikan `hobi = ["baca", "koding"]`. Buat `adaKoding` berisi apakah "koding" ada (includes), dan `rangkai` berisi "baca | koding" (join).',
          starterCode: `const hobi = ["baca", "koding"];\n\n// TODO: includes dan join\n`,
          solution: `const hobi = ["baca", "koding"];\n\nconst adaKoding = hobi.includes("koding");\nconst rangkai = hobi.join(" | ");`,
          tests: [
            {
              id: "t1",
              name: "includes true",
              code: `if (adaKoding !== true) throw new Error("adaKoding harus true");`,
            },
            {
              id: "t2",
              name: "join benar",
              code: `if (rangkai !== "baca | koding") throw new Error("Dapat: " + JSON.stringify(rangkai));`,
            },
          ],
          hints: ["includes menerima nilai yang dicari.", 'join(" | ") merangkai dengan pemisah.'],
        },
      ],
    },
    {
      id: "js-4-5",
      slug: "challenge-array",
      title: "Challenge: Array",
      summary: "Gabungkan map, filter, dan reduce untuk soal nyata.",
      order: 5,
      xpReward: 60,
      theory: [
        {
          type: "paragraph",
          text: "Tanpa materi baru. Gunakan seluruh method array yang sudah dipelajari untuk tiga soal ini.",
        },
      ],
      exercises: [
        {
          id: "js-4-5-ex1",
          title: "Nama siswa lulus",
          instructions:
            'Diberikan `siswa = [{ nama: "Budi", nilai: 60 }, { nama: "Rina", nilai: 90 }, { nama: "Ale", nilai: 80 }]`. Buat `namaLulus` berisi nama siswa dengan nilai >= 75 (filter lalu map).',
          starterCode: `const siswa = [\n  { nama: "Budi", nilai: 60 },\n  { nama: "Rina", nilai: 90 },\n  { nama: "Ale", nilai: 80 },\n];\n\n// TODO: filter + map\n`,
          solution: `const siswa = [\n  { nama: "Budi", nilai: 60 },\n  { nama: "Rina", nilai: 90 },\n  { nama: "Ale", nilai: 80 },\n];\n\nconst namaLulus = siswa.filter((s) => s.nilai >= 75).map((s) => s.nama);`,
          tests: [
            {
              id: "t1",
              name: "Rina dan Ale",
              code: `if (JSON.stringify(namaLulus) !== JSON.stringify(["Rina", "Ale"])) throw new Error("Dapat: " + JSON.stringify(namaLulus));`,
            },
          ],
          hints: ["filter dulu, lalu map.", "Method bisa dirantai."],
        },
        {
          id: "js-4-5-ex2",
          title: "Rata-rata reduce",
          instructions:
            "Diberikan `nilai = [80, 90, 70]`. Hitung rata-ratanya ke variabel `rataRata` memakai reduce.",
          starterCode: `const nilai = [80, 90, 70];\n\n// TODO: reduce lalu bagi panjang\n`,
          solution: `const nilai = [80, 90, 70];\n\nconst rataRata = nilai.reduce((acc, n) => acc + n, 0) / nilai.length;`,
          tests: [
            {
              id: "t1",
              name: "Rata-rata 80",
              code: `if (rataRata !== 80) throw new Error("Harus 80, dapat: " + rataRata);`,
            },
          ],
          hints: ["reduce untuk total.", "Bagi dengan nilai.length."],
        },
        {
          id: "js-4-5-ex3",
          title: "Keranjang belanja",
          instructions:
            'Diberikan `keranjang = [{ harga: 5000, qty: 2 }, { harga: 12000, qty: 1 }]`. Hitung total bayar dengan reduce ke `totalBayar`.',
          starterCode: `const keranjang = [\n  { harga: 5000, qty: 2 },\n  { harga: 12000, qty: 1 },\n];\n\n// TODO: reduce harga * qty\n`,
          solution: `const keranjang = [\n  { harga: 5000, qty: 2 },\n  { harga: 12000, qty: 1 },\n];\n\nconst totalBayar = keranjang.reduce((acc, item) => acc + item.harga * item.qty, 0);`,
          tests: [
            {
              id: "t1",
              name: "Total 22000",
              code: `if (totalBayar !== 22000) throw new Error("Harus 22000, dapat: " + totalBayar);`,
            },
          ],
          hints: ["Akumulator mulai 0.", "acc + item.harga * item.qty."],
        },
      ],
    },
  ],
};
