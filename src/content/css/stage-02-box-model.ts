import type { Stage } from "@/lib/content/types";

/**
 * CSS Stage 2 · Box Model
 * margin, padding, border, box-sizing, width/height, overflow.
 */

export const cssStage2: Stage = {
  id: "css-stage-2",
  title: "Box Model",
  description:
    "Setiap elemen adalah kotak: margin, border, padding, dan content. Pahami cara mengatur jarak dan ukuran.",
  icon: "filter-sliders",
  lessons: [
    {
      id: "css-2-1",
      slug: "margin-dan-padding",
      title: "Margin dan Padding",
      summary: "Jarak luar antar elemen vs jarak dalam elemen.",
      order: 1,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Bayangkan elemen sebagai kotak berisi teks. Padding adalah jarak dari isi ke tepi kotak, margin adalah jarak kotak ke elemen lain di luar.",
        },
        {
          type: "code",
          language: "css",
          code: `.kotak {
  padding: 16px;          /* semua sisi */
  padding: 8px 16px;      /* atas-bawah 8, kiri-kanan 16 */
  margin: 10px;
  margin-top: 20px;       /* bisa per sisi */
}`,
        },
        {
          type: "list",
          items: [
            "`padding: 8px 16px` → atas/bawah 8px, kiri/kanan 16px.",
            "`margin: 0 auto` menengahkan elemen blok yang punya width.",
            "Padding menambah ukuran latar, margin tidak.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-2-1-ex1",
          title: "Beri ruang",
          instructions:
            "Buat `.kotak` dengan `padding: 20px` dan `margin: 12px`.",
          previewHtml: `<div class="kotak">Isi</div>`,
          starterCode: `.kotak {\n  /* TODO */\n}\n`,
          solution: `.kotak {\n  padding: 20px;\n  margin: 12px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Padding dan margin",
              code: `const el = document.querySelector(".kotak");
const s = getComputedStyle(el);
if (s.paddingTop !== "20px" || s.paddingLeft !== "20px") throw new Error("padding harus 20px, dapat: " + s.paddingTop);
if (s.marginTop !== "12px" || s.marginLeft !== "12px") throw new Error("margin harus 12px, dapat: " + s.marginTop);`,
            },
          ],
          hints: ["padding: 20px;", "margin: 12px;"],
        },
        {
          id: "css-2-1-ex2",
          title: "Shorthand dua nilai",
          instructions:
            "Buat `.kotak` dengan `padding: 8px 24px` (atas-bawah 8, kiri-kanan 24).",
          previewHtml: `<div class="kotak">Isi</div>`,
          starterCode: `.kotak {\n  /* TODO */\n}\n`,
          solution: `.kotak {\n  padding: 8px 24px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Padding vertikal 8, horizontal 24",
              code: `const s = getComputedStyle(document.querySelector(".kotak"));
if (s.paddingTop !== "8px" || s.paddingBottom !== "8px") throw new Error("padding vertikal harus 8px");
if (s.paddingLeft !== "24px" || s.paddingRight !== "24px") throw new Error("padding horizontal harus 24px");`,
            },
          ],
          hints: ["Shorthand dua nilai: vertikal lalu horizontal.", "padding: 8px 24px;"],
        },
      ],
    },
    {
      id: "css-2-2",
      slug: "border-dan-box-sizing",
      title: "Border dan box-sizing",
      summary: "Garis tepi dan kenapa border-box lebih mudah dihitung.",
      order: 2,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Border menambah garis tepi. Secara default (content-box), border dan padding MENAMBAH lebar total elemen. Dengan border-box, width sudah mencakup padding dan border.",
        },
        {
          type: "code",
          language: "css",
          code: `.kotak {
  width: 200px;
  padding: 10px;
  border: 2px solid red;
  /* lebar total default = 200 + 20 + 4 = 224px */
}

.kotak-border-box {
  box-sizing: border-box;
  width: 200px;
  padding: 10px;
  border: 2px solid red;
  /* lebar total tetap 200px */
}`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Best practice",
          text: "Hampir semua orang memakai *, *::before, *::after { box-sizing: border-box; } di awal CSS karena lebih intuitif.",
        },
      ],
      exercises: [
        {
          id: "css-2-2-ex1",
          title: "Border merah",
          instructions:
            "Buat `.kotak` dengan `border: 2px solid red`.",
          previewHtml: `<div class="kotak">Isi</div>`,
          starterCode: `.kotak {\n  /* TODO */\n}\n`,
          solution: `.kotak {\n  border: 2px solid red;\n}`,
          tests: [
            {
              id: "t1",
              name: "Border terpasang",
              code: `const s = getComputedStyle(document.querySelector(".kotak"));
if (s.borderTopWidth !== "2px") throw new Error("lebar border harus 2px, dapat: " + s.borderTopWidth);
if (s.borderTopStyle !== "solid") throw new Error("gaya border harus solid");
if (s.borderTopColor !== "rgb(255, 0, 0)") throw new Error("warna border harus merah, dapat: " + s.borderTopColor);`,
            },
          ],
          hints: ["border butuh lebar, gaya, warna.", "2px solid red mengikuti urutan itu."],
        },
        {
          id: "css-2-2-ex2",
          title: "Pakai border-box",
          instructions:
            "Buat `.kotak` dengan `box-sizing: border-box`, `width: 150px`, `padding: 10px`, dan `border: 5px solid black`.",
          previewHtml: `<div class="kotak">Isi</div>`,
          starterCode: `.kotak {\n  /* TODO */\n}\n`,
          solution: `.kotak {\n  box-sizing: border-box;\n  width: 150px;\n  padding: 10px;\n  border: 5px solid black;\n}`,
          tests: [
            {
              id: "t1",
              name: "Semua properti",
              code: `const s = getComputedStyle(document.querySelector(".kotak"));
if (s.boxSizing !== "border-box") throw new Error("box-sizing harus border-box, dapat: " + s.boxSizing);
if (s.width !== "150px") throw new Error("width harus 150px");
if (s.paddingTop !== "10px") throw new Error("padding harus 10px");
if (s.borderTopWidth !== "5px") throw new Error("border harus 5px");`,
            },
          ],
          hints: ["box-sizing: border-box;", "Urutan deklarasi bebas."],
        },
      ],
    },
    {
      id: "css-2-3",
      slug: "width-height-overflow",
      title: "Width, Height, dan Overflow",
      summary: "Membatasi ukuran dan mengatur isi yang meluap.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Elemen bisa diberi ukuran tetap atau maksimum. Kalau isi lebih besar dari kotaknya, overflow menentukan nasibnya: tampil keluar, terpotong, atau di-scroll.",
        },
        {
          type: "code",
          language: "css",
          code: `.kotak {
  width: 200px;
  height: 80px;
  max-width: 100%;
  overflow: auto;  /* hidden | auto | scroll | visible */
}`,
        },
        {
          type: "list",
          items: [
            "`overflow: auto` memunculkan scrollbar hanya bila perlu.",
            "`overflow: hidden` memotong isi yang keluar.",
            "`max-width: 100%` penting supaya gambar tidak melebar melewati layar.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-2-3-ex1",
          title: "Kotak dengan scroll",
          instructions:
            "Buat `.kotak` dengan `width: 200px`, `height: 80px`, dan `overflow: auto`.",
          previewHtml: `<div class="kotak">Teks panjang di dalam kotak kecil. Teks panjang di dalam kotak kecil. Teks panjang di dalam kotak kecil. Teks panjang di dalam kotak kecil.</div>`,
          starterCode: `.kotak {\n  /* TODO */\n}\n`,
          solution: `.kotak {\n  width: 200px;\n  height: 80px;\n  overflow: auto;\n}`,
          tests: [
            {
              id: "t1",
              name: "Ukuran dan overflow",
              code: `const s = getComputedStyle(document.querySelector(".kotak"));
if (s.width !== "200px") throw new Error("width harus 200px, dapat: " + s.width);
if (s.height !== "80px") throw new Error("height harus 80px, dapat: " + s.height);
if (s.overflow !== "auto") throw new Error("overflow harus auto, dapat: " + s.overflow);`,
            },
          ],
          hints: ["width dan height dalam px.", "overflow: auto;"],
        },
        {
          id: "css-2-3-ex2",
          title: "Potong yang keluar",
          instructions:
            "Buat `.kotak` dengan `width: 120px`, `height: 60px`, dan `overflow: hidden`.",
          previewHtml: `<div class="kotak">Isi yang terlalu panjang akan terpotong tanpa scrollbar.</div>`,
          starterCode: `.kotak {\n  /* TODO */\n}\n`,
          solution: `.kotak {\n  width: 120px;\n  height: 60px;\n  overflow: hidden;\n}`,
          tests: [
            {
              id: "t1",
              name: "Overflow hidden",
              code: `const s = getComputedStyle(document.querySelector(".kotak"));
if (s.overflow !== "hidden") throw new Error("overflow harus hidden, dapat: " + s.overflow);
if (s.width !== "120px" || s.height !== "60px") throw new Error("Ukuran salah");`,
            },
          ],
          hints: ["hidden menyembunyikan isi yang meluap.", "Ukuran 120 x 60."],
        },
      ],
    },
    {
      id: "css-2-4",
      slug: "challenge-box-model",
      title: "Challenge: Box Model",
      summary: "Rakit kartu dengan jarak, border, dan ukuran yang konsisten.",
      order: 4,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Praktek gabungan: kartu berukuran tetap dengan border-box, padding lega, dan margin antar kartu.",
        },
      ],
      exercises: [
        {
          id: "css-2-4-ex1",
          title: "Kartu presisi",
          instructions:
            "Buat `.kartu` dengan `box-sizing: border-box`, `width: 240px`, `padding: 16px`, `border: 2px solid #166e96`, dan `margin: 8px auto`.",
          previewHtml: `<div class="kartu">\n  <h2>Kartu</h2>\n  <p>Isi kartu.</p>\n</div>`,
          starterCode: `.kartu {\n  /* TODO */\n}\n`,
          solution: `.kartu {\n  box-sizing: border-box;\n  width: 240px;\n  padding: 16px;\n  border: 2px solid #166e96;\n  margin: 8px auto;\n}`,
          tests: [
            {
              id: "t1",
              name: "Semua properti tepat",
              code: `const s = getComputedStyle(document.querySelector(".kartu"));
if (s.boxSizing !== "border-box") throw new Error("box-sizing harus border-box");
if (s.width !== "240px") throw new Error("width harus 240px, dapat: " + s.width);
if (s.paddingTop !== "16px") throw new Error("padding harus 16px");
if (s.borderTopWidth !== "2px") throw new Error("border harus 2px");
if (s.marginTop !== "8px") throw new Error("margin vertikal harus 8px");
if (s.marginLeft === "0px") throw new Error("margin horizontal harus auto (menengahkan)");`,
            },
          ],
          hints: ["margin: 8px auto; menengahkan elemen blok ber-width.", "box-sizing dulu supaya width 240px final."],
        },
      ],
    },
  ],
};
