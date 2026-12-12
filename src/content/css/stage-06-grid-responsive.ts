import type { Stage } from "@/lib/content/types";

/**
 * CSS Stage 6 · Grid dan Responsive
 * grid template, area, media query, clamp, challenge responsif.
 */

export const cssStage6: Stage = {
  id: "css-stage-6",
  title: "Grid dan Responsive",
  description:
    "Layout dua dimensi dengan CSS Grid, lalu membuat halaman menyesuaikan ukuran layar dengan media query dan clamp.",
  icon: "search-catalog",
  lessons: [
    {
      id: "css-6-1",
      slug: "grid-template",
      title: "Grid Template",
      summary: "display grid, kolom dengan fr, dan gap.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Grid mengatur baris DAN kolom sekaligus. fr adalah satuan fraksi, ruang sisa dibagi sesuai angka.",
        },
        {
          type: "code",
          language: "css",
          code: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.dua-kolom {
  display: grid;
  grid-template-columns: 2fr 1fr; /* kiri dua kali lebih lebar */
}`,
        },
        {
          type: "list",
          items: [
            "`repeat(3, 1fr)` sama dengan `1fr 1fr 1fr`.",
            "`gap` mengatur jarak baris dan kolom.",
            "Grid otomatis membuat baris baru saat item melebihi kolom.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-6-1-ex1",
          title: "Grid tiga kolom",
          instructions:
            "Buat `.grid` dengan `display: grid`, `grid-template-columns: repeat(3, 1fr)`, dan `gap: 12px`.",
          previewHtml: `<div class="grid"><div>1</div><div>2</div><div>3</div><div>4</div></div>`,
          starterCode: `.grid {\n  /* TODO */\n}\n`,
          solution: `.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 12px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Display grid dan gap",
              code: `const s = getComputedStyle(document.querySelector(".grid"));
if (s.display !== "grid") throw new Error("display harus grid, dapat: " + s.display);
if (s.gap !== "12px") throw new Error("gap harus 12px, dapat: " + s.gap);`,
            },
            {
              id: "t2",
              name: "Tiga kolom fr",
              code: `const decl = (() => {
  for (const sh of Array.from(document.styleSheets))
    for (const r of Array.from(sh.cssRules))
      if (r.selectorText === ".grid") {
        const v = r.style.getPropertyValue("grid-template-columns");
        if (v) return v;
      }
  return null;
})();
if (!decl || !decl.includes("repeat(3") || !decl.includes("1fr")) throw new Error("grid-template-columns harus repeat(3, 1fr), dapat: " + decl);`,
            },
          ],
          hints: ["repeat(3, 1fr) membuat tiga kolom sama lebar.", "gap memberi jarak antar sel."],
        },
        {
          id: "css-6-1-ex2",
          title: "Dua kolom tak sama",
          instructions:
            "Buat `.layout` dengan `display: grid` dan `grid-template-columns: 2fr 1fr`.",
          previewHtml: `<div class="layout"><div>Kiri</div><div>Kanan</div></div>`,
          starterCode: `.layout {\n  /* TODO */\n}\n`,
          solution: `.layout {\n  display: grid;\n  grid-template-columns: 2fr 1fr;\n}`,
          tests: [
            {
              id: "t1",
              name: "Proporsi 2fr 1fr",
              code: `const decl = (() => {
  for (const sh of Array.from(document.styleSheets))
    for (const r of Array.from(sh.cssRules))
      if (r.selectorText === ".layout" && r.style.getPropertyValue("grid-template-columns")) return r.style.getPropertyValue("grid-template-columns");
  return null;
})();
if (!decl || !decl.includes("2fr") || !decl.includes("1fr")) throw new Error("Harus 2fr 1fr, dapat: " + decl);`,
            },
          ],
          hints: ["fr membagi ruang sisa sesuai angka.", "2fr dua kali 1fr."],
        },
      ],
    },
    {
      id: "css-6-2",
      slug: "grid-area",
      title: "Grid Area",
      summary: "Memberi nama area dan menempatkan elemen di dalamnya.",
      order: 2,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "grid-template-areas memungkinkan mensketsa layout dengan nama, seperti peta ASCII. Tiap sel diberi nama area, dan anak menempati area dengan grid-area.",
        },
        {
          type: "code",
          language: "css",
          code: `.layout {
  display: grid;
  grid-template-areas:
    "header header"
    "main aside"
    "footer footer";
}

.header { grid-area: header; }
.main { grid-area: main; }
.aside { grid-area: aside; }
.footer { grid-area: footer; }`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Layout tanpa hitung manual",
          text: "Area memudahkan responsif: di media query cukup ubah grid-template-areas menjadi satu kolom.",
        },
      ],
      exercises: [
        {
          id: "css-6-2-ex1",
          title: "Peta layout",
          instructions:
            "Buat `.layout` dengan `display: grid` dan `grid-template-areas: \"header header\" \"main aside\"`. Lalu `.header { grid-area: header; }`, `.main { grid-area: main; }`, `.aside { grid-area: aside; }`.",
          previewHtml: `<div class="layout"><div class="header">Header</div><div class="main">Main</div><div class="aside">Aside</div></div>`,
          starterCode: `.layout {\n  /* TODO */\n}\n`,
          solution: `.layout {\n  display: grid;\n  grid-template-areas: "header header" "main aside";\n}\n\n.header { grid-area: header; }\n.main { grid-area: main; }\n.aside { grid-area: aside; }`,
          tests: [
            {
              id: "t1",
              name: "Area terdefinisi",
              code: `const areaDecl = (() => {
  for (const sh of Array.from(document.styleSheets))
    for (const r of Array.from(sh.cssRules))
      if (r.selectorText === ".layout" && r.style.getPropertyValue("grid-template-areas")) return r.style.getPropertyValue("grid-template-areas");
  return null;
})();
if (!areaDecl || !areaDecl.includes("header") || !areaDecl.includes("main") || !areaDecl.includes("aside")) throw new Error("grid-template-areas belum lengkap: " + areaDecl);`,
            },
            {
              id: "t2",
              name: "Anak menempati area",
              code: `const getName = (sel) => {
  for (const sh of Array.from(document.styleSheets))
    for (const r of Array.from(sh.cssRules))
      if (r.selectorText === sel && r.style.getPropertyValue("grid-area")) return r.style.getPropertyValue("grid-area");
  return null;
};
if (getName(".header") !== "header") throw new Error(".header harus grid-area: header");
if (getName(".main") !== "main") throw new Error(".main harus grid-area: main");
if (getName(".aside") !== "aside") throw new Error(".aside harus grid-area: aside");`,
            },
          ],
          hints: [
            "Nama area di template harus sama dengan grid-area anak.",
            "Baris di template dipisah tanda kutip ganda.",
          ],
        },
      ],
    },
    {
      id: "css-6-3",
      slug: "media-query",
      title: "Media Query",
      summary: "Mengubah style berdasarkan ukuran layar, mobile-first.",
      order: 3,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Media query membungkus aturan CSS yang hanya aktif pada kondisi tertentu, biasanya lebar layar.",
        },
        {
          type: "code",
          language: "css",
          code: `.container {
  display: grid;
  grid-template-columns: 1fr; /* mobile dulu */
}

@media (min-width: 768px) {
  .container {
    grid-template-columns: repeat(3, 1fr);
  }
}`,
        },
        {
          type: "list",
          items: [
            "Mobile-first: tulis style dasar untuk layar kecil, lalu tambah di min-width.",
            "`min-width` = layar minimal selebar itu ke atas.",
            "`max-width` = layar maksimal selebar itu ke bawah.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-6-3-ex1",
          title: "Satu kolom jadi dua",
          instructions:
            "Buat `.container { display: grid; grid-template-columns: 1fr; }` lalu media query `(min-width: 768px)` yang mengubah `.container` menjadi `repeat(2, 1fr)`.",
          previewHtml: `<div class="container"><div>A</div><div>B</div></div>`,
          starterCode: `.container {\n  display: grid;\n  grid-template-columns: 1fr;\n}\n\n/* TODO: media query */\n`,
          solution: `.container {\n  display: grid;\n  grid-template-columns: 1fr;\n}\n\n@media (min-width: 768px) {\n  .container {\n    grid-template-columns: repeat(2, 1fr);\n  }\n}`,
          tests: [
            {
              id: "t1",
              name: "Media query 768px berisi grid dua kolom",
              code: `const mediaRules = Array.from(document.styleSheets).flatMap((sh) => Array.from(sh.cssRules)).filter((r) => r.media);
const target = mediaRules.find((r) => r.conditionText.includes("min-width: 768px"));
if (!target) throw new Error("Belum ada @media (min-width: 768px).");
const rule = Array.from(target.cssRules).find((r) => r.selectorText === ".container");
if (!rule) throw new Error("Di dalam media harus ada aturan .container.");
const v = rule.style.getPropertyValue("grid-template-columns");
if (!v.includes("repeat(2") || !v.includes("1fr")) throw new Error("Harus repeat(2, 1fr), dapat: " + v);`,
            },
          ],
          hints: [
            "@media (min-width: 768px) { ... }",
            "Aturan di dalam media query bentuknya sama seperti biasa.",
          ],
        },
      ],
    },
    {
      id: "css-6-4",
      slug: "clamp-dan-fluid",
      title: "clamp dan Ukuran Fleksibel",
      summary: "Font dan lebar yang menyesuaikan tanpa media query.",
      order: 4,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "clamp(min, ideal, max) membatasi nilai yang fleksibel. Dengan satuan vw, ukuran mengikuti lebar layar tapi tidak terlalu kecil atau besar.",
        },
        {
          type: "code",
          language: "css",
          code: `h1 {
  font-size: clamp(24px, 5vw, 48px);
}

.gambar {
  max-width: 100%;
  height: auto;
}

.wadah {
  width: min(100%, 960px);
  margin: 0 auto;
}`,
        },
        {
          type: "list",
          items: [
            "`clamp(24px, 5vw, 48px)`: minimal 24, ideal 5vw, maksimal 48.",
            "`max-width: 100%` mencegah gambar melebar melewati layar.",
            "`min(100%, 960px)` memilih yang lebih kecil, responsif tanpa media query.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-6-4-ex1",
          title: "Judul fluid",
          instructions: "Buat `h1` dengan `font-size: clamp(24px, 5vw, 48px)`.",
          previewHtml: `<h1>Judul Fluid</h1>`,
          starterCode: `h1 {\n  /* TODO */\n}\n`,
          solution: `h1 {\n  font-size: clamp(24px, 5vw, 48px);\n}`,
          tests: [
            {
              id: "t1",
              name: "clamp terpasang",
              code: `const decl = (() => {
  for (const sh of Array.from(document.styleSheets))
    for (const r of Array.from(sh.cssRules))
      if (r.selectorText === "h1" && r.style.getPropertyValue("font-size")) return r.style.getPropertyValue("font-size");
  return null;
})();
if (!decl || !decl.includes("clamp")) throw new Error("font-size harus memakai clamp(), dapat: " + decl);`,
            },
          ],
          hints: ["clamp(min, ideal, max).", "5vw relatif terhadap lebar layar."],
        },
        {
          id: "css-6-4-ex2",
          title: "Gambar aman",
          instructions: "Buat `img` dengan `max-width: 100%` dan `height: auto`.",
          previewHtml: `<img src="/foto.png" alt="Contoh" style="width:600px" />`,
          starterCode: `img {\n  /* TODO */\n}\n`,
          solution: `img {\n  max-width: 100%;\n  height: auto;\n}`,
          tests: [
            {
              id: "t1",
              name: "max-width dan height",
              code: `const s = getComputedStyle(document.querySelector("img"));
if (!["100%", s.maxWidth].includes(s.maxWidth)) throw new Error("max-width harus 100%, dapat: " + s.maxWidth);
if (s.height !== "auto") throw new Error("height harus auto, dapat: " + s.height);`,
            },
          ],
          hints: ["max-width: 100%;", "height: auto; menjaga rasio."],
        },
      ],
    },
    {
      id: "css-6-5",
      slug: "challenge-responsive",
      title: "Challenge: Kartu Responsif",
      summary: "Grid otomatis plus media query.",
      order: 5,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Rakit pola responsif paling berguna: grid kartu yang otomatis menambah kolom sesuai lebar.",
        },
      ],
      exercises: [
        {
          id: "css-6-5-ex1",
          title: "Grid auto-fit",
          instructions:
            "Buat `.grid` dengan `display: grid`, `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))`, dan `gap: 16px`.",
          previewHtml: `<div class="grid"><div class="kartu">A</div><div class="kartu">B</div><div class="kartu">C</div></div>`,
          starterCode: `.grid {\n  /* TODO */\n}\n\n.kartu {\n  padding: 16px;\n  border: 1px solid #3b3e41;\n}\n`,
          solution: `.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));\n  gap: 16px;\n}\n\n.kartu {\n  padding: 16px;\n  border: 1px solid #3b3e41;\n}`,
          tests: [
            {
              id: "t1",
              name: "Grid responsif otomatis",
              code: `const decl = (() => {
  for (const sh of Array.from(document.styleSheets))
    for (const r of Array.from(sh.cssRules))
      if (r.selectorText === ".grid" && r.style.getPropertyValue("grid-template-columns")) return r.style.getPropertyValue("grid-template-columns");
  return null;
})();
if (!decl || !decl.includes("auto-fit") || !decl.includes("minmax(200px")) throw new Error("Harus repeat(auto-fit, minmax(200px, 1fr)), dapat: " + decl);`,
            },
          ],
          hints: [
            "auto-fit menyesuaikan jumlah kolom dengan ruang tersedia.",
            "minmax(200px, 1fr) berarti minimal 200px, maksimal membagi rata.",
          ],
        },
      ],
    },
  ],
};
