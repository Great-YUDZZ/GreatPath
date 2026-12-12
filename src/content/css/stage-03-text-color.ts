import type { Stage } from "@/lib/content/types";

/**
 * CSS Stage 3 · Teks dan Warna
 * Font, spasi teks, background, gradient, challenge.
 */

export const cssStage3: Stage = {
  id: "css-stage-3",
  title: "Teks dan Warna",
  description:
    "Tipografi dan warna: font, ukuran, ketebalan, spasi baris, latar, dan gradient.",
  icon: "book-lesson",
  lessons: [
    {
      id: "css-3-1",
      slug: "font-dasar",
      title: "Font Dasar",
      summary: "font-family dengan fallback, font-size, dan font-weight.",
      order: 1,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "font-family bisa berisi beberapa nama sebagai fallback: kalau font pertama tidak tersedia, browser mencoba berikutnya.",
        },
        {
          type: "code",
          language: "css",
          code: `body {
  font-family: "Inter", "Segoe UI", sans-serif;
  font-size: 16px;
}

h1 {
  font-weight: 800;
}

.mono {
  font-family: "JetBrains Mono", monospace;
}`,
        },
        {
          type: "list",
          items: [
            "Nama font dengan spasi dibungkus tanda kutip.",
            "Akhiri dengan jenis umum: sans-serif, serif, atau monospace.",
            "font-weight angka 100 sampai 900, 400 normal, 700 bold.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-3-1-ex1",
          title: "Font dengan fallback",
          instructions:
            'Buat `body` dengan `font-family: "Varela Round", sans-serif` dan `font-size: 18px`.',
          previewHtml: `<p>Contoh teks.</p>`,
          starterCode: `body {\n  /* TODO */\n}\n`,
          solution: `body {\n  font-family: "Varela Round", sans-serif;\n  font-size: 18px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Ukuran font",
              code: `if (getComputedStyle(document.body).fontSize !== "18px") throw new Error("font-size harus 18px, dapat: " + getComputedStyle(document.body).fontSize);`,
            },
            {
              id: "t2",
              name: "Fallback sans-serif",
              code: `const f = getComputedStyle(document.body).fontFamily;
if (!f.includes("sans-serif")) throw new Error("font-family harus punya fallback sans-serif, dapat: " + f);`,
            },
          ],
          hints: ["Nama font berspasi perlu kutip.", "font-size: 18px;"],
        },
        {
          id: "css-3-1-ex2",
          title: "Judul tebal",
          instructions: "Buat `h1` dengan `font-weight: 900` dan `font-size: 40px`.",
          previewHtml: `<h1>Judul Besar</h1>`,
          starterCode: `h1 {\n  /* TODO */\n}\n`,
          solution: `h1 {\n  font-weight: 900;\n  font-size: 40px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Berat dan ukuran",
              code: `const s = getComputedStyle(document.querySelector("h1"));
if (s.fontWeight !== "900") throw new Error("font-weight harus 900, dapat: " + s.fontWeight);
if (s.fontSize !== "40px") throw new Error("font-size harus 40px, dapat: " + s.fontSize);`,
            },
          ],
          hints: ["font-weight: 900; untuk extra bold.", "font-size: 40px;"],
        },
      ],
    },
    {
      id: "css-3-2",
      slug: "spasi-dan-dekorasi-teks",
      title: "Spasi dan Dekorasi Teks",
      summary: "line-height, letter-spacing, text-transform, text-decoration.",
      order: 2,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Detail kecil yang membuat teks terasa profesional:",
        },
        {
          type: "code",
          language: "css",
          code: `.label {
  text-transform: uppercase;
  letter-spacing: 2px;
  text-decoration: underline;
}

.nyaman {
  line-height: 1.7;
  text-align: justify;
}`,
        },
        {
          type: "list",
          items: [
            "`letter-spacing` menambah jarak antar huruf, cocok untuk label kecil.",
            "`text-transform`: uppercase, lowercase, capitalize.",
            "`text-decoration`: underline, line-through, none.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-3-2-ex1",
          title: "Label kapital",
          instructions:
            "Buat `.label` dengan `text-transform: uppercase` dan `letter-spacing: 2px`.",
          previewHtml: `<span class="label">kategori</span>`,
          starterCode: `.label {\n  /* TODO */\n}\n`,
          solution: `.label {\n  text-transform: uppercase;\n  letter-spacing: 2px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Transform dan spacing",
              code: `const s = getComputedStyle(document.querySelector(".label"));
if (s.textTransform !== "uppercase") throw new Error("text-transform harus uppercase");
if (s.letterSpacing !== "2px") throw new Error("letter-spacing harus 2px, dapat: " + s.letterSpacing);`,
            },
          ],
          hints: ["uppercase membuat semua huruf kapital.", "letter-spacing: 2px;"],
        },
        {
          id: "css-3-2-ex2",
          title: "Paragraf nyaman",
          instructions: "Buat `p` dengan `line-height: 1.7` dan `text-align: justify`.",
          previewHtml: `<p>Paragraf contoh yang cukup panjang untuk melihat efek spasi baris dan perataan teks kanan kiri.</p>`,
          starterCode: `p {\n  /* TODO */\n}\n`,
          solution: `p {\n  line-height: 1.7;\n  text-align: justify;\n}`,
          tests: [
            {
              id: "t1",
              name: "Line height dan align",
              code: `const s = getComputedStyle(document.querySelector("p"));
const lh = parseFloat(s.lineHeight);
if (!(Math.abs(lh - 1.7) < 0.01 || Math.abs(lh - parseFloat(s.fontSize) * 1.7) <= 1)) throw new Error("line-height harus 1.7, dapat: " + s.lineHeight);
if (s.textAlign !== "justify") throw new Error("text-align harus justify, dapat: " + s.textAlign);`,
            },
          ],
          hints: ["line-height boleh desimal tanpa satuan.", "text-align: justify; meratakan dua tepi."],
        },
      ],
    },
    {
      id: "css-3-3",
      slug: "background-dan-gradient",
      title: "Background dan Gradient",
      summary: "Warna latar, gambar, dan gradient linear.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "background adalah shorthand untuk banyak properti, termasuk warna dan gradient. Gradient dianggap gambar, jadi ditulis di background/background-image.",
        },
        {
          type: "code",
          language: "css",
          code: `.hero {
  background: linear-gradient(135deg, #166e96, #38bdf2);
  color: white;
  padding: 40px;
}

.pola {
  background-color: #252627;
  background-image: radial-gradient(circle, #3b3e41 1px, transparent 1.5px);
  background-size: 20px 20px;
}`,
        },
        {
          type: "list",
          items: [
            "`linear-gradient(arah, warna1, warna2)`.",
            "Arah bisa 135deg atau to right.",
            "background-size mengatur skala gambar/gradient berulang.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-3-3-ex1",
          title: "Hero gradient",
          instructions:
            "Buat `.hero` dengan `background: linear-gradient(135deg, #166e96, #38bdf2)`, `color: white`, dan `padding: 40px`.",
          previewHtml: `<div class="hero">Selamat datang</div>`,
          starterCode: `.hero {\n  /* TODO */\n}\n`,
          solution: `.hero {\n  background: linear-gradient(135deg, #166e96, #38bdf2);\n  color: white;\n  padding: 40px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Gradient dan teks putih",
              code: `const s = getComputedStyle(document.querySelector(".hero"));
if (!s.backgroundImage.includes("linear-gradient")) throw new Error("Harus memakai linear-gradient, dapat: " + s.backgroundImage);
if (s.color !== "rgb(255, 255, 255)") throw new Error("color harus white");
if (s.paddingTop !== "40px") throw new Error("padding harus 40px");`,
            },
          ],
          hints: ["Arah 135deg memberi diagonal.", "background menampung gradient, color terpisah untuk teks."],
        },
        {
          id: "css-3-3-ex2",
          title: "Titik-titik halus",
          instructions:
            "Buat `.pola` dengan `background-color: #252627`, `background-image: radial-gradient(circle, #3b3e41 1px, transparent 1.5px)`, dan `background-size: 20px 20px`.",
          previewHtml: `<div class="pola" style="height:120px"></div>`,
          starterCode: `.pola {\n  /* TODO */\n}\n`,
          solution: `.pola {\n  background-color: #252627;\n  background-image: radial-gradient(circle, #3b3e41 1px, transparent 1.5px);\n  background-size: 20px 20px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Pola titik terpasang",
              code: `const s = getComputedStyle(document.querySelector(".pola"));
if (!s.backgroundImage.includes("radial-gradient")) throw new Error("Harus radial-gradient");
if (s.backgroundSize !== "20px 20px") throw new Error("background-size harus 20px 20px, dapat: " + s.backgroundSize);`,
            },
          ],
          hints: ["radial-gradient(circle, warna, transparent).", "background-size membuat pola berulang."],
        },
      ],
    },
    {
      id: "css-3-4",
      slug: "challenge-tipografi",
      title: "Challenge: Artikel Bergaya",
      summary: "Gabungkan tipografi dan warna pada satu artikel.",
      order: 4,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Styling artikel utuh: heading, paragraf, dan sebuah link yang menonjol.",
        },
      ],
      exercises: [
        {
          id: "css-3-4-ex1",
          title: "Artikel rapi",
          instructions:
            "Buat `article` dengan `max-width: 600px`, `font-family: sans-serif`, dan `line-height: 1.7`. Lalu `article h1` dengan `color: #166e96` dan `article a` dengan `color: #c2185b` serta `text-decoration: none`.",
          previewHtml: `<article>\n  <h1>Belajar CSS</h1>\n  <p>Teks artikel yang cukup panjang supaya spasi baris terlihat. Buka <a href="#">referensi ini</a> untuk detail.</p>\n</article>`,
          starterCode: `article {\n  /* TODO */\n}\n\narticle h1 {\n  /* TODO */\n}\n\narticle a {\n  /* TODO */\n}\n`,
          solution: `article {\n  max-width: 600px;\n  font-family: sans-serif;\n  line-height: 1.7;\n}\n\narticle h1 {\n  color: #166e96;\n}\n\narticle a {\n  color: #c2185b;\n  text-decoration: none;\n}`,
          tests: [
            {
              id: "t1",
              name: "Artikel dasar",
              code: `const s = getComputedStyle(document.querySelector("article"));
if (s.maxWidth !== "600px") throw new Error("max-width harus 600px, dapat: " + s.maxWidth);
if (!s.fontFamily.includes("sans-serif")) throw new Error("font-family harus sans-serif");`,
            },
            {
              id: "t2",
              name: "Heading dan link berwarna",
              code: `const h = getComputedStyle(document.querySelector("article h1"));
if (h.color !== "rgb(22, 110, 150)") throw new Error("h1 harus #166e96, dapat: " + h.color);
const a = getComputedStyle(document.querySelector("article a"));
if (a.color !== "rgb(194, 24, 91)") throw new Error("a harus #c2185b, dapat: " + a.color);
const decl = (() => {
  for (const sh of Array.from(document.styleSheets))
    for (const r of Array.from(sh.cssRules))
      if (r.selectorText === "article a" && r.style.getPropertyValue("text-decoration")) return r.style.getPropertyValue("text-decoration");
  return null;
})();
const line = a.textDecorationLine || a.textDecoration || "";
if (!line.includes("none") && decl !== "none") throw new Error("a harus tanpa underline");`,
            },
          ],
          hints: ["Selector keturunan article h1 hanya mengenai h1 di dalam article.", "#166e96 = rgb(22, 110, 150)."],
        },
      ],
    },
  ],
};
