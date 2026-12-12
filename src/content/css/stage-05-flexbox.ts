import type { Stage } from "@/lib/content/types";

/**
 * CSS Stage 5 · Flexbox
 * display flex, arah, justify, align, gap, wrap, sizing, challenge.
 */

export const cssStage5: Stage = {
  id: "css-stage-5",
  title: "Flexbox",
  description:
    "Senjata utama layout satu dimensi: mengatur baris atau kolom, perataan, jarak, dan pembagian ruang.",
  icon: "filter-sliders",
  lessons: [
    {
      id: "css-5-1",
      slug: "display-flex",
      title: "Display Flex",
      summary: "Mengubah container jadi flex dan mengatur arah.",
      order: 1,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "display: flex membuat elemen menjadi flex container. Anak-anaknya otomatis berbaris dalam satu arah dan bisa diatur dengan satu set properti.",
        },
        {
          type: "code",
          language: "css",
          code: `.container {
  display: flex;
  flex-direction: row; /* default: kiri ke kanan */
}

.vertikal {
  display: flex;
  flex-direction: column; /* atas ke bawah */
}`,
        },
        {
          type: "list",
          items: [
            "`row` menyusun horizontal, `column` vertikal.",
            "`row-reverse` dan `column-reverse` membalik urutan.",
            "Flexbox mengatur anak (flex items), bukan dirinya sendiri.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-5-1-ex1",
          title: "Baris flex",
          instructions: "Buat `.container` dengan `display: flex` dan `flex-direction: row`.",
          previewHtml: `<div class="container"><div>A</div><div>B</div></div>`,
          starterCode: `.container {\n  /* TODO */\n}\n`,
          solution: `.container {\n  display: flex;\n  flex-direction: row;\n}`,
          tests: [
            {
              id: "t1",
              name: "Flex row",
              code: `const s = getComputedStyle(document.querySelector(".container"));
if (s.display !== "flex") throw new Error("display harus flex, dapat: " + s.display);
if (s.flexDirection !== "row") throw new Error("flex-direction harus row, dapat: " + s.flexDirection);`,
            },
          ],
          hints: ["display: flex;", "row adalah default, tapi tulis eksplisit untuk latihan."],
        },
        {
          id: "css-5-1-ex2",
          title: "Kolom vertikal",
          instructions: "Buat `.vertikal` dengan `display: flex` dan `flex-direction: column`.",
          previewHtml: `<div class="vertikal"><div>A</div><div>B</div></div>`,
          starterCode: `.vertikal {\n  /* TODO */\n}\n`,
          solution: `.vertikal {\n  display: flex;\n  flex-direction: column;\n}`,
          tests: [
            {
              id: "t1",
              name: "Flex column",
              code: `const s = getComputedStyle(document.querySelector(".vertikal"));
if (s.display !== "flex") throw new Error("display harus flex");
if (s.flexDirection !== "column") throw new Error("flex-direction harus column, dapat: " + s.flexDirection);`,
            },
          ],
          hints: ["column menumpuk vertikal.", "flex-direction: column;"],
        },
      ],
    },
    {
      id: "css-5-2",
      slug: "justify-content",
      title: "justify-content",
      summary: "Mengatur posisi item di sumbu utama.",
      order: 2,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "justify-content mengatur distibusi item di sumbu utama (horizontal kalau row). Nilai yang sering dipakai:",
        },
        {
          type: "list",
          items: [
            "`flex-start` (default): menumpuk di awal.",
            "`center`: di tengah.",
            "`flex-end`: di akhir.",
            "`space-between`: item pertama di awal, terakhir di akhir, sisa ruang di antara.",
            "`space-around` dan `space-evenly`: variasi jarak merata.",
          ],
        },
        {
          type: "code",
          language: "css",
          code: `.navbar {
  display: flex;
  justify-content: space-between;
}`,
        },
      ],
      exercises: [
        {
          id: "css-5-2-ex1",
          title: "Tengah horizontal",
          instructions: "Buat `.container` dengan `display: flex` dan `justify-content: center`.",
          previewHtml: `<div class="container"><div>A</div><div>B</div></div>`,
          starterCode: `.container {\n  /* TODO */\n}\n`,
          solution: `.container {\n  display: flex;\n  justify-content: center;\n}`,
          tests: [
            {
              id: "t1",
              name: "Center",
              code: `if (getComputedStyle(document.querySelector(".container")).justifyContent !== "center") throw new Error("justify-content harus center");`,
            },
          ],
          hints: ["justify-content mengatur sumbu utama.", "center menengahkan kumpulan item."],
        },
        {
          id: "css-5-2-ex2",
          title: "Pisah kiri kanan",
          instructions: "Buat `.navbar` dengan `display: flex` dan `justify-content: space-between`.",
          previewHtml: `<div class="navbar"><span>Logo</span><span>Menu</span></div>`,
          starterCode: `.navbar {\n  /* TODO */\n}\n`,
          solution: `.navbar {\n  display: flex;\n  justify-content: space-between;\n}`,
          tests: [
            {
              id: "t1",
              name: "Space between",
              code: `if (getComputedStyle(document.querySelector(".navbar")).justifyContent !== "space-between") throw new Error("justify-content harus space-between");`,
            },
          ],
          hints: ["space-between mendorong item ke dua ujung.", "Cocok untuk navbar logo kiri, menu kanan."],
        },
      ],
    },
    {
      id: "css-5-3",
      slug: "align-items",
      title: "align-items",
      summary: "Perataan di sumbu silang, biasanya vertikal.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "align-items mengatur perataan di sumbu silang (vertikal kalau row). Sering dipakai untuk menyejajarkan tinggi item.",
        },
        {
          type: "code",
          language: "css",
          code: `.baris {
  display: flex;
  align-items: center; /* item rata tengah vertikal */
  height: 120px;
}`,
        },
        {
          type: "list",
          items: [
            "`stretch` (default): item meregang mengisi tinggi.",
            "`flex-start` / `flex-end` / `center`.",
            "`baseline`: rata berdasarkan garis dasar teks.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-5-3-ex1",
          title: "Rata tengah vertikal",
          instructions: "Buat `.baris` dengan `display: flex` dan `align-items: center`.",
          previewHtml: `<div class="baris"><span>A</span><span>B</span></div>`,
          starterCode: `.baris {\n  /* TODO */\n}\n`,
          solution: `.baris {\n  display: flex;\n  align-items: center;\n}`,
          tests: [
            {
              id: "t1",
              name: "Align center",
              code: `if (getComputedStyle(document.querySelector(".baris")).alignItems !== "center") throw new Error("align-items harus center");`,
            },
          ],
          hints: ["align-items mengatur sumbu silang.", "center membuat item sejajar tengah."],
        },
        {
          id: "css-5-3-ex2",
          title: "Tengah sempurna",
          instructions:
            "Buat `.kotak` dengan `display: flex`, `justify-content: center`, dan `align-items: center`.",
          previewHtml: `<div class="kotak" style="height:120px">Tengah</div>`,
          starterCode: `.kotak {\n  /* TODO */\n}\n`,
          solution: `.kotak {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}`,
          tests: [
            {
              id: "t1",
              name: "Dua sumbu center",
              code: `const s = getComputedStyle(document.querySelector(".kotak"));
if (s.justifyContent !== "center" || s.alignItems !== "center") throw new Error("Harus center di dua sumbu, dapat: " + s.justifyContent + "/" + s.alignItems);`,
            },
          ],
          hints: ["justify-content horizontal, align-items vertikal.", "Kombinasi keduanya menengahkan sempurna."],
        },
      ],
    },
    {
      id: "css-5-4",
      slug: "gap-wrap-dan-flex",
      title: "gap, wrap, dan flex",
      summary: "Jarak antar item, pindah baris, dan pembagian ruang.",
      order: 4,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Tiga senjata tambahan yang membuat flexbox jauh lebih praktis:",
        },
        {
          type: "code",
          language: "css",
          code: `.container {
  display: flex;
  gap: 12px;          /* jarak antar item */
  flex-wrap: wrap;    /* pindah baris bila sempit */
}

.item {
  flex: 1;            /* dibagi rata mengisi ruang */
}

.item-lebar {
  flex: 2;            /* dua kali lebih lebar */
}`,
        },
        {
          type: "list",
          items: [
            "`gap` menggantikan trik margin antar item.",
            "`flex-wrap: wrap` penting untuk responsif.",
            "`flex: 1` pada semua item membuat lebar rata.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-5-4-ex1",
          title: "Dua kolom sama lebar",
          instructions:
            "Buat `.container` dengan `display: flex` dan `gap: 16px`, lalu `.item` dengan `flex: 1`.",
          previewHtml: `<div class="container"><div class="item">A</div><div class="item">B</div></div>`,
          starterCode: `.container {\n  /* TODO */\n}\n\n.item {\n  /* TODO */\n}\n`,
          solution: `.container {\n  display: flex;\n  gap: 16px;\n}\n\n.item {\n  flex: 1;\n}`,
          tests: [
            {
              id: "t1",
              name: "Gap dan flex",
              code: `const c = getComputedStyle(document.querySelector(".container"));
if (c.gap !== "16px") throw new Error("gap harus 16px, dapat: " + c.gap);
const i = getComputedStyle(document.querySelector(".item"));
if (i.flexGrow !== "1") throw new Error("item harus flex: 1, dapat grow: " + i.flexGrow);`,
            },
          ],
          hints: ["gap: 16px; pada container.", "flex: 1; pada item."],
        },
        {
          id: "css-5-4-ex2",
          title: "Boleh pindah baris",
          instructions: "Buat `.container` dengan `display: flex`, `flex-wrap: wrap`, dan `gap: 8px`.",
          previewHtml: `<div class="container"><div>A</div><div>B</div><div>C</div></div>`,
          starterCode: `.container {\n  /* TODO */\n}\n`,
          solution: `.container {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Wrap aktif",
              code: `const s = getComputedStyle(document.querySelector(".container"));
if (s.flexWrap !== "wrap") throw new Error("flex-wrap harus wrap, dapat: " + s.flexWrap);
if (s.gap !== "8px") throw new Error("gap harus 8px");`,
            },
          ],
          hints: ["flex-wrap: wrap;", "gap: 8px;"],
        },
      ],
    },
    {
      id: "css-5-5",
      slug: "challenge-flexbox",
      title: "Challenge: Navbar dan Kartu",
      summary: "Rakit dua pola flexbox paling umum.",
      order: 5,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Dua pola flexbox yang hampir selalu muncul: navbar (logo kiri, menu kanan, rata tengah vertikal) dan baris kartu yang sama lebar.",
        },
      ],
      exercises: [
        {
          id: "css-5-5-ex1",
          title: "Navbar",
          instructions:
            "Buat `.navbar` dengan `display: flex`, `justify-content: space-between`, `align-items: center`, dan `padding: 12px 20px`.",
          previewHtml: `<nav class="navbar"><span>GreatPath</span><span>Menu</span></nav>`,
          starterCode: `.navbar {\n  /* TODO */\n}\n`,
          solution: `.navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 20px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Semua properti",
              code: `const s = getComputedStyle(document.querySelector(".navbar"));
if (s.display !== "flex") throw new Error("display flex");
if (s.justifyContent !== "space-between") throw new Error("justify space-between");
if (s.alignItems !== "center") throw new Error("align center");
if (s.paddingTop !== "12px" || s.paddingLeft !== "20px") throw new Error("padding 12px 20px");`,
            },
          ],
          hints: ["Pola navbar: flex + space-between + center.", "padding shorthand dua nilai."],
        },
        {
          id: "css-5-5-ex2",
          title: "Baris kartu",
          instructions:
            "Buat `.baris` dengan `display: flex` dan `gap: 12px`, lalu `.kartu` dengan `flex: 1` dan `padding: 16px`.",
          previewHtml: `<div class="baris"><div class="kartu">A</div><div class="kartu">B</div><div class="kartu">C</div></div>`,
          starterCode: `.baris {\n  /* TODO */\n}\n\n.kartu {\n  /* TODO */\n}\n`,
          solution: `.baris {\n  display: flex;\n  gap: 12px;\n}\n\n.kartu {\n  flex: 1;\n  padding: 16px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Baris dan kartu",
              code: `const b = getComputedStyle(document.querySelector(".baris"));
if (b.display !== "flex" || b.gap !== "12px") throw new Error("baris harus flex dengan gap 12px");
const k = getComputedStyle(document.querySelector(".kartu"));
if (k.flexGrow !== "1" || k.paddingTop !== "16px") throw new Error("kartu harus flex:1 dan padding 16px");`,
            },
          ],
          hints: ["flex: 1 membagi rata lebar.", "gap memberi jarak tanpa margin."],
        },
      ],
    },
  ],
};
