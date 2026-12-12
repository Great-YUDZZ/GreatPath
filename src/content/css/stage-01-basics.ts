import type { Stage } from "@/lib/content/types";

/**
 * CSS Stage 1 · Dasar CSS
 * Selector, teks dan warna, ukuran, class/id, challenge kartu.
 */

const SCAFFOLD = `<main class="halaman">
  <h1>Judul Halaman</h1>
  <p class="teks">Paragraf contoh untuk latihan CSS.</p>
  <button class="tombol">Tombol</button>
</main>`;

export const cssStage1: Stage = {
  id: "css-stage-1",
  title: "Dasar CSS",
  description:
    "Selector, warna, tipografi, ukuran, dan class/id. Setiap latihan langsung terlihat di preview.",
  icon: "filter-sliders",
  lessons: [
    {
      id: "css-1-1",
      slug: "selector-dasar",
      title: "Selector Dasar",
      summary: "Memilih elemen berdasarkan tag, class, dan id.",
      order: 1,
      xpReward: 30,
      theory: [
        {
          type: "paragraph",
          text: "CSS mengatur tampilan HTML. Aturannya terdiri dari selector (elemen yang dituju) dan deklarasi (properti: nilai).",
        },
        {
          type: "code",
          language: "css",
          code: `h1 {
  color: red;
}

.teks {
  color: gray;
}

#utama {
  font-size: 24px;
}`,
        },
        {
          type: "list",
          items: [
            "`h1` memilih semua elemen h1 (selector tag).",
            "`.teks` memilih elemen dengan class=\"teks\" (diawali titik).",
            "`#utama` memilih elemen dengan id=\"utama\" (diawali pagar).",
            "Deklarasi ditulis di dalam kurung kurawal, diakhiri titik koma.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-1-1-ex1",
          title: "H1 berwarna merah",
          instructions:
            "Buat h1 berwarna merah memakai selector tag `h1` dan properti `color`.",
          previewHtml: SCAFFOLD,
          starterCode: `/* TODO: h1 { color: ... } */\n`,
          solution: `h1 {\n  color: red;\n}`,
          tests: [
            {
              id: "t1",
              name: "Warna h1 merah",
              code: `const h1 = document.querySelector("h1");
const warna = getComputedStyle(h1).color;
if (warna !== "rgb(255, 0, 0)") throw new Error("h1 harus merah, dapat: " + warna);`,
            },
          ],
          hints: ["Selector tag: h1 { ... }", "Properti warna teks: color: red;"],
        },
        {
          id: "css-1-1-ex2",
          title: "Class teks abu-abu",
          instructions:
            "Buat elemen dengan class `teks` berwarna `gray` memakai selector class.",
          previewHtml: SCAFFOLD,
          starterCode: `/* TODO: .teks { ... } */\n`,
          solution: `.teks {\n  color: gray;\n}`,
          tests: [
            {
              id: "t1",
              name: "Warna .teks abu-abu",
              code: `const el = document.querySelector(".teks");
const warna = getComputedStyle(el).color;
if (warna !== "rgb(128, 128, 128)") throw new Error(".teks harus gray, dapat: " + warna);`,
            },
          ],
          hints: ["Selector class diawali titik: .teks", "gray sama dengan rgb(128, 128, 128)."],
        },
        {
          id: "css-1-1-ex3",
          title: "Id lebih spesifik",
          instructions:
            "Beri `<h1 id=\"utama\">` ukuran font 32px memakai selector id.",
          previewHtml: `<h1 id="utama">Judul</h1>\n<p class="teks">Biasa saja.</p>`,
          starterCode: `/* TODO: #utama { font-size: ... } */\n`,
          solution: `#utama {\n  font-size: 32px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Ukuran font 32px",
              code: `const el = document.querySelector("#utama");
const size = getComputedStyle(el).fontSize;
if (size !== "32px") throw new Error("font-size harus 32px, dapat: " + size);`,
            },
            {
              id: "t2",
              name: "Paragraf tidak terpengaruh",
              code: `const p = document.querySelector(".teks");
if (getComputedStyle(p).fontSize === "32px") throw new Error("Selector id hanya untuk elemen dengan id utama.");`,
            },
          ],
          hints: ["Selector id diawali pagar: #utama", "font-size: 32px;"],
        },
      ],
    },
    {
      id: "css-1-2",
      slug: "teks-dan-warna",
      title: "Teks dan Warna",
      summary: "color, background-color, font-weight, text-align, dan line-height.",
      order: 2,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Properti teks paling sering dipakai untuk merapikan tampilan:",
        },
        {
          type: "code",
          language: "css",
          code: `p {
  color: #333333;
  background-color: #f5f5f5;
  font-size: 16px;
  font-weight: bold;
  text-align: center;
  line-height: 1.6;
}`,
        },
        {
          type: "list",
          items: [
            "`color` warna teks, `background-color` warna latar.",
            "Warna bisa nama (`red`), hex (`#ff0000`), atau `rgb(255, 0, 0)`.",
            "`font-weight`: normal, bold, atau angka 100 sampai 900.",
            "`text-align`: left, center, right.",
            "`line-height` jarak antar baris, 1.5 sampai 1.7 nyaman dibaca.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-1-2-ex1",
          title: "Paragraf nyaman dibaca",
          instructions:
            "Buat `p` dengan `line-height: 1.6` dan `font-size: 18px`.",
          previewHtml: `<p>Belajar CSS itu seperti mengatur tata letak rumah: sedikit demi sedikit, hasilnya langsung terlihat.</p>`,
          starterCode: `/* TODO */\n`,
          solution: `p {\n  line-height: 1.6;\n  font-size: 18px;\n}`,
          tests: [
            {
              id: "t1",
              name: "line-height 1.6",
              code: `const el = document.querySelector("p");
const lhRaw = getComputedStyle(el).lineHeight;
const fs = parseFloat(getComputedStyle(el).fontSize);
const lh = parseFloat(lhRaw);
const ok = lhRaw.endsWith("px") ? Math.abs(lh - fs * 1.6) <= 1 : Math.abs(lh - 1.6) < 1e-6;
if (!ok) throw new Error("line-height harus 1.6, dapat: " + lhRaw);`,
            },
            {
              id: "t2",
              name: "font-size 18px",
              code: `const el = document.querySelector("p");
if (getComputedStyle(el).fontSize !== "18px") throw new Error("font-size harus 18px, dapat: " + getComputedStyle(el).fontSize);`,
            },
          ],
          hints: ["Dua deklarasi dalam satu selector boleh ditumpuk.", "Gunakan satuan px untuk font-size."],
        },
        {
          id: "css-1-2-ex2",
          title: "Tombol mencolok",
          instructions:
            "Buat selector `.tombol` dengan `background-color: black`, `color: white`, dan `font-weight: bold`.",
          previewHtml: SCAFFOLD,
          starterCode: `.tombol {\n  /* TODO */\n}\n`,
          solution: `.tombol {\n  background-color: black;\n  color: white;\n  font-weight: bold;\n}`,
          tests: [
            {
              id: "t1",
              name: "Latar hitam, teks putih, tebal",
              code: `const el = document.querySelector(".tombol");
const s = getComputedStyle(el);
if (s.backgroundColor !== "rgb(0, 0, 0)") throw new Error("background harus hitam, dapat: " + s.backgroundColor);
if (s.color !== "rgb(255, 255, 255)") throw new Error("color harus putih, dapat: " + s.color);
if (Number(s.fontWeight) < 700) throw new Error("font-weight harus bold (700+), dapat: " + s.fontWeight);`,
            },
          ],
          hints: ["black = rgb(0, 0, 0).", "font-weight: bold;"],
        },
      ],
    },
    {
      id: "css-1-3",
      slug: "ukuran-dan-unit",
      title: "Ukuran dan Unit",
      summary: "px, %, em, rem, dan kapan memakai masing-masing.",
      order: 3,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "CSS punya beberapa satuan ukuran. Yang paling penting dipahami pemula:",
        },
        {
          type: "list",
          items: [
            "`px`: ukuran tetap, presisi.",
            "`%`: relatif terhadap elemen induk.",
            "`em`: relatif terhadap font-size elemen induk.",
            "`rem`: relatif terhadap font-size root (html), lebih mudah diprediksi.",
            "`vw` / `vh`: persen dari lebar / tinggi viewport.",
          ],
        },
        {
          type: "code",
          language: "css",
          code: `.kotak {
  width: 50%;
  padding: 1rem;
  font-size: 20px;
}

.kotak p {
  font-size: 1.5em; /* 30px, 1.5 x 20px */
}`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Praktisnya",
          text: "Pakai rem untuk font dan spacing supaya responsif terhadap pengaturan user, pakai % untuk lebar yang fleksibel.",
        },
      ],
      exercises: [
        {
          id: "css-1-3-ex1",
          title: "Kotak setengah lebar",
          instructions:
            "Buat `.kotak` dengan `width: 50%` dan `padding: 16px`.",
          previewHtml: `<div class="kotak">Isi kotak</div>`,
          starterCode: `.kotak {\n  /* TODO */\n}\n`,
          solution: `.kotak {\n  width: 50%;\n  padding: 16px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Padding 16px",
              code: `const el = document.querySelector(".kotak");
if (getComputedStyle(el).paddingTop !== "16px") throw new Error("padding harus 16px, dapat: " + getComputedStyle(el).paddingTop);`,
            },
            {
              id: "t2",
              name: "Lebar setengah",
              code: `const el = document.querySelector(".kotak");
const w = el.getBoundingClientRect().width;
const parent = el.parentElement.getBoundingClientRect().width;
if (Math.abs(w - parent / 2) > 2) throw new Error("Lebar harus 50% dari induk");`,
            },
          ],
          hints: ["width: 50%;", "padding: 16px; memberi jarak dalam."],
        },
        {
          id: "css-1-3-ex2",
          title: "Font dengan rem",
          instructions: "Beri `html` font-size 20px dan `h2` font-size 1.5rem.",
          previewHtml: `<h2>Judul</h2>`,
          starterCode: `html {\n  /* TODO */\n}\n\nh2 {\n  /* TODO */\n}\n`,
          solution: `html {\n  font-size: 20px;\n}\n\nh2 {\n  font-size: 1.5rem;\n}`,
          tests: [
            {
              id: "t1",
              name: "1.5rem = 30px",
              code: `const el = document.querySelector("h2");
const size = getComputedStyle(el).fontSize;
if (size !== "30px" && size !== "1.5rem") throw new Error("Harus 30px (1.5 x 20px), dapat: " + size);`,
            },
          ],
          hints: ["rem mengacu ke font-size html.", "1.5 x 20 = 30."],
        },
      ],
    },
    {
      id: "css-1-4",
      slug: "class-id-dan-prioritas",
      title: "Class, Id, dan Prioritas",
      summary: "Satu elemen banyak class dan aturan siapa menang saat konflik.",
      order: 4,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Satu elemen boleh punya beberapa class: class=\"kartu besar\". Saat beberapa aturan menarget elemen yang sama, terjadi konflik yang diatur prioritas (specificity).",
        },
        {
          type: "code",
          language: "css",
          code: `.kartu { color: blue; }
.besar { color: green; }

#spesial { color: red; } /* menang dari class */`,
        },
        {
          type: "list",
          items: [
            "Urutan prioritas: id > class > tag.",
            "Kalau sama kuat, aturan yang ditulis lebih akhir menang.",
            "Hindari `!important` untuk pemula, atur selector dengan rapi lebih baik.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-1-4-ex1",
          title: "Dua class sekaligus",
          instructions:
            "Beri `.kotak` `background-color: #eeeeee` dan `.penting` `border: 2px solid red`. Elemen memakai kedua class.",
          previewHtml: `<div class="kotak penting">Kotak penting</div>`,
          starterCode: `.kotak {\n  /* TODO */\n}\n\n.penting {\n  /* TODO */\n}\n`,
          solution: `.kotak {\n  background-color: #eeeeee;\n}\n\n.penting {\n  border: 2px solid red;\n}`,
          tests: [
            {
              id: "t1",
              name: "Latar dan border aktif",
              code: `const el = document.querySelector(".kotak.penting");
const s = getComputedStyle(el);
if (s.backgroundColor !== "rgb(238, 238, 238)") throw new Error("Latar salah: " + s.backgroundColor);
if (s.borderTopWidth !== "2px" || s.borderTopStyle !== "solid") throw new Error("Border salah: " + s.borderTopWidth + " " + s.borderTopStyle);`,
            },
          ],
          hints: ["Dua class ditulis terpisah: class=\"kotak penting\".", "Setiap class bisa punya aturan sendiri."],
        },
        {
          id: "css-1-4-ex2",
          title: "Id menang",
          instructions:
            "Buat `.label { color: green; }` dan `#khusus { color: purple; }`. Elemen memakai class label dan id khusus.",
          previewHtml: `<span class="label" id="khusus">Teks</span>`,
          starterCode: `.label {\n  color: green;\n}\n\n#khusus {\n  /* TODO */\n}\n`,
          solution: `.label {\n  color: green;\n}\n\n#khusus {\n  color: purple;\n}`,
          tests: [
            {
              id: "t1",
              name: "Warna akhir ungu",
              code: `const el = document.querySelector("#khusus");
if (getComputedStyle(el).color !== "rgb(128, 0, 128)") throw new Error("Harus ungu, dapat: " + getComputedStyle(el).color);`,
            },
          ],
          hints: ["purple = rgb(128, 0, 128).", "Selector id lebih kuat dari class."],
        },
      ],
    },
    {
      id: "css-1-5",
      slug: "challenge-kartu",
      title: "Challenge: Kartu",
      summary: "Rakit kartu dengan latar, teks, dan garis tepi.",
      order: 5,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Tanpa teori baru. Styling kartu kecil dengan semua yang sudah dipelajari di stage ini.",
        },
      ],
      exercises: [
        {
          id: "css-1-5-ex1",
          title: "Kartu lengkap",
          instructions:
            "Buat `.kartu` dengan `background-color: white`, `color: black`, `padding: 24px`, `border: 2px solid black`, dan `width: 300px`.",
          previewHtml: `<article class="kartu">\n  <h2>Kartu</h2>\n  <p>Isi kartu.</p>\n</article>`,
          starterCode: `.kartu {\n  /* TODO */\n}\n`,
          solution: `.kartu {\n  background-color: white;\n  color: black;\n  padding: 24px;\n  border: 2px solid black;\n  width: 300px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Semua properti terpasang",
              code: `const el = document.querySelector(".kartu");
const s = getComputedStyle(el);
if (s.backgroundColor !== "rgb(255, 255, 255)") throw new Error("background harus white");
if (s.color !== "rgb(0, 0, 0)") throw new Error("color harus black");
if (s.paddingTop !== "24px") throw new Error("padding harus 24px");
if (s.borderTopWidth !== "2px" || s.borderTopStyle !== "solid") throw new Error("border harus 2px solid");
if (s.width !== "300px") throw new Error("width harus 300px, dapat: " + s.width);`,
            },
          ],
          hints: ["Tulis semua deklarasi di dalam .kartu { ... }.", "border butuh tiga nilai: lebar, gaya, warna."],
        },
        {
          id: "css-1-5-ex2",
          title: "Judul kartu",
          instructions:
            "Dari kartu di atas, buat `.kartu h2` dengan `text-align: center` dan `color: #166e96`.",
          previewHtml: `<article class="kartu">\n  <h2>Kartu</h2>\n  <p>Isi kartu.</p>\n</article>`,
          starterCode: `.kartu {\n  padding: 24px;\n  border: 2px solid black;\n}\n\n/* TODO: .kartu h2 */\n`,
          solution: `.kartu {\n  padding: 24px;\n  border: 2px solid black;\n}\n\n.kartu h2 {\n  text-align: center;\n  color: #166e96;\n}`,
          tests: [
            {
              id: "t1",
              name: "h2 di tengah dan berwarna",
              code: `const el = document.querySelector(".kartu h2");
const s = getComputedStyle(el);
if (s.textAlign !== "center") throw new Error("text-align harus center, dapat: " + s.textAlign);
if (s.color !== "rgb(22, 110, 150)") throw new Error("color harus #166e96, dapat: " + s.color);`,
            },
          ],
          hints: ["Selector keturunan: .kartu h2 memilih h2 di dalam .kartu.", "#166e96 setara rgb(22, 110, 150)."],
        },
      ],
    },
  ],
};
