import type { Stage } from "@/lib/content/types";

/**
 * CSS Stage 7 · Mini Project
 * Kartu profil, hero landing, dan pricing card.
 */

export const cssStage7: Stage = {
  id: "css-stage-7",
  title: "Mini Project",
  description:
    "Merakit komponen nyata dengan semua yang sudah dipelajari: kartu profil, hero landing, dan pricing card.",
  icon: "certificate-award",
  lessons: [
    {
      id: "css-7-1",
      slug: "project-kartu-profil",
      title: "Project: Kartu Profil",
      summary: "Kartu dengan latar, border, teks, dan badge.",
      order: 1,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Project pertama: kartu profil dengan avatar, nama, peran, dan tombol. Gunakan box model yang rapi.",
        },
      ],
      exercises: [
        {
          id: "css-7-1-ex1",
          title: "Kartu profil",
          instructions:
            "Buat `.kartu` dengan `width: 260px`, `padding: 20px`, `border: 1px solid #3b3e41`, `border-radius: 16px`, dan `text-align: center`. Lalu `.avatar` dengan `width: 80px`, `height: 80px`, `border-radius: 999px`, dan `margin: 0 auto`.",
          previewHtml: `<div class="kartu">\n  <div class="avatar"></div>\n  <h2>Rina</h2>\n  <p>Frontend Developer</p>\n</div>`,
          starterCode: `.kartu {\n  /* TODO */\n}\n\n.avatar {\n  /* TODO */\n}\n`,
          solution: `.kartu {\n  width: 260px;\n  padding: 20px;\n  border: 1px solid #3b3e41;\n  border-radius: 16px;\n  text-align: center;\n}\n\n.avatar {\n  width: 80px;\n  height: 80px;\n  border-radius: 999px;\n  margin: 0 auto;\n  background: #166e96;\n}`,
          tests: [
            {
              id: "t1",
              name: "Kartu utama",
              code: `const s = getComputedStyle(document.querySelector(".kartu"));
if (s.width !== "260px") throw new Error("width harus 260px, dapat: " + s.width);
if (s.paddingTop !== "20px") throw new Error("padding harus 20px");
if (s.textAlign !== "center") throw new Error("text-align harus center");`,
            },
            {
              id: "t2",
              name: "Avatar bulat",
              code: `const s = getComputedStyle(document.querySelector(".avatar"));
if (s.width !== "80px" || s.height !== "80px") throw new Error("avatar harus 80x80");
if (parseFloat(s.borderTopLeftRadius) < 40) throw new Error("avatar harus bulat (border-radius 999px), dapat: " + s.borderTopLeftRadius);`,
            },
          ],
          hints: ["margin: 0 auto menengahkan avatar di dalam kartu.", "border-radius 999px membuat lingkaran sempurna untuk kotak persegi."],
        },
      ],
    },
    {
      id: "css-7-2",
      slug: "project-hero-landing",
      title: "Project: Hero Landing",
      summary: "Hero dengan gradient, teks besar, dan tombol.",
      order: 2,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Hero adalah bagian pertama yang dilihat user. Biasanya: latar menonjol, judul besar, subteks, dan satu tombol aksi.",
        },
      ],
      exercises: [
        {
          id: "css-7-2-ex1",
          title: "Hero lengkap",
          instructions:
            "Buat `.hero` dengan `padding: 64px 24px`, `text-align: center`, dan `background: linear-gradient(135deg, #166e96, #252627)`. Lalu `.hero h1` dengan `font-size: 48px` dan `margin: 0`. Lalu `.hero .tombol` dengan `display: inline-block`, `padding: 12px 24px`, `background: #fcad00`, `color: black`, dan `border-radius: 12px`.",
          previewHtml: `<section class="hero">\n  <h1>Belajar Coding</h1>\n  <p>Praktek langsung di browser.</p>\n  <a class="tombol" href="#">Mulai</a>\n</section>`,
          starterCode: `.hero {\n  /* TODO */\n}\n\n.hero h1 {\n  /* TODO */\n}\n\n.hero .tombol {\n  /* TODO */\n}\n`,
          solution: `.hero {\n  padding: 64px 24px;\n  text-align: center;\n  background: linear-gradient(135deg, #166e96, #252627);\n}\n\n.hero h1 {\n  font-size: 48px;\n  margin: 0;\n}\n\n.hero .tombol {\n  display: inline-block;\n  padding: 12px 24px;\n  background: #fcad00;\n  color: black;\n  border-radius: 12px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Hero dasar",
              code: `const s = getComputedStyle(document.querySelector(".hero"));
if (s.paddingTop !== "64px") throw new Error("padding atas harus 64px");
if (s.textAlign !== "center") throw new Error("text-align harus center");
if (!s.backgroundImage.includes("linear-gradient")) throw new Error("harus memakai gradient");`,
            },
            {
              id: "t2",
              name: "Judul dan tombol",
              code: `const h = getComputedStyle(document.querySelector(".hero h1"));
if (h.fontSize !== "48px") throw new Error("h1 harus 48px, dapat: " + h.fontSize);
const b = getComputedStyle(document.querySelector(".hero .tombol"));
if (b.display !== "inline-block") throw new Error("tombol harus inline-block");
if (b.backgroundColor !== "rgb(252, 173, 0)") throw new Error("tombol harus #fcad00");
if (parseFloat(b.borderTopLeftRadius) < 10) throw new Error("tombol harus rounded 12px");`,
            },
          ],
          hints: [
            "Gradient: linear-gradient(135deg, warna1, warna2).",
            "a adalah inline, makanya perlu inline-block agar padding bekerja penuh.",
          ],
        },
      ],
    },
    {
      id: "css-7-3",
      slug: "project-pricing-card",
      title: "Project: Pricing Card",
      summary: "Kartu harga menonjol dengan border aksen dan tombol.",
      order: 3,
      xpReward: 60,
      theory: [
        {
          type: "paragraph",
          text: "Project penutup CSS: kartu harga dengan border aksen, harga besar, daftar fitur, dan tombol. Pola ini dipakai di hampir semua SaaS.",
        },
      ],
      exercises: [
        {
          id: "css-7-3-ex1",
          title: "Kartu harga",
          instructions:
            "Buat `.harga` dengan `width: 280px`, `padding: 24px`, `border: 2px solid #38bdf2`, `border-radius: 16px`, dan `background: #2d2e2f`. Lalu `.angka` dengan `font-size: 40px` dan `font-weight: 800`. Lalu `.harga ul` dengan `padding-left: 20px` dan `.harga .cta` dengan `display: block`, `text-align: center`, `padding: 12px`, `background: #166e96`, `color: white`, `border-radius: 8px`.",
          previewHtml: `<div class="harga">\n  <h3>Pro</h3>\n  <p class="angka">Rp99rb</p>\n  <ul><li>Semua path</li><li>Badge</li></ul>\n  <a class="cta" href="#">Pilih</a>\n</div>`,
          starterCode: `.harga {\n  /* TODO */\n}\n\n.angka {\n  /* TODO */\n}\n\n.harga ul {\n  /* TODO */\n}\n\n.harga .cta {\n  /* TODO */\n}\n`,
          solution: `.harga {\n  width: 280px;\n  padding: 24px;\n  border: 2px solid #38bdf2;\n  border-radius: 16px;\n  background: #2d2e2f;\n}\n\n.angka {\n  font-size: 40px;\n  font-weight: 800;\n}\n\n.harga ul {\n  padding-left: 20px;\n}\n\n.harga .cta {\n  display: block;\n  text-align: center;\n  padding: 12px;\n  background: #166e96;\n  color: white;\n  border-radius: 8px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Kartu harga",
              code: `const s = getComputedStyle(document.querySelector(".harga"));
if (s.width !== "280px") throw new Error("width harus 280px, dapat: " + s.width);
if (s.borderTopWidth !== "2px") throw new Error("border harus 2px");
if (s.backgroundColor !== "rgb(45, 46, 47)") throw new Error("background harus #2d2e2f");`,
            },
            {
              id: "t2",
              name: "Angka dan list",
              code: `const a = getComputedStyle(document.querySelector(".angka"));
if (a.fontSize !== "40px") throw new Error("angka harus 40px");
if (Number(a.fontWeight) < 800) throw new Error("angka harus 800");
const l = getComputedStyle(document.querySelector(".harga ul"));
if (l.paddingLeft !== "20px") throw new Error("ul padding-left harus 20px");`,
            },
            {
              id: "t3",
              name: "Tombol CTA",
              code: `const c = getComputedStyle(document.querySelector(".harga .cta"));
if (c.display !== "block") throw new Error("cta harus display block");
if (c.textAlign !== "center") throw new Error("cta harus text-align center");
if (c.backgroundColor !== "rgb(22, 110, 150)") throw new Error("cta harus #166e96");
if (parseFloat(c.borderTopLeftRadius) < 6) throw new Error("cta harus rounded 8px");`,
            },
          ],
          hints: [
            "a adalah inline, jadikan block agar selebar kartu.",
            "#166e96 = rgb(22, 110, 150).",
            "#2d2e2f = rgb(45, 46, 47).",
          ],
        },
      ],
    },
  ],
};
