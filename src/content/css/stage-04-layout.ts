import type { Stage } from "@/lib/content/types";

/**
 * CSS Stage 4 · Layout dan Position
 * display, position, z-index, overflow, challenge badge.
 */

export const cssStage4: Stage = {
  id: "css-stage-4",
  title: "Layout dan Position",
  description:
    "Mengatur alur elemen: display, position relative/absolute/fixed, z-index, dan overflow.",
  icon: "roadmap-path",
  lessons: [
    {
      id: "css-4-1",
      slug: "display",
      title: "Display",
      summary: "block, inline, inline-block, none.",
      order: 1,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Setiap elemen punya perilaku default. display mengubahnya:",
        },
        {
          type: "list",
          items: [
            "`block`: memenuhi lebar, mulai baris baru (div, p, h1).",
            "`inline`: selebar isinya, tidak bisa diberi width/height (span, a).",
            "`inline-block`: seperti inline tapi bisa diberi ukuran.",
            "`none`: hilang sepenuhnya dari layout.",
          ],
        },
        {
          type: "code",
          language: "css",
          code: `.sebaris { display: inline; }
.blok { display: block; }
.kartu { display: inline-block; width: 120px; }
.sembunyi { display: none; }`,
        },
      ],
      exercises: [
        {
          id: "css-4-1-ex1",
          title: "Span jadi blok",
          instructions: "Buat `span` dengan `display: block` dan `background-color: #353739`.",
          previewHtml: `<span class="blok">Aku span tapi blok</span><span>Span biasa</span>`,
          starterCode: `.blok {\n  /* TODO */\n}\n`,
          solution: `.blok {\n  display: block;\n  background-color: #353739;\n}`,
          tests: [
            {
              id: "t1",
              name: "Display block",
              code: `const s = getComputedStyle(document.querySelector(".blok"));
if (s.display !== "block") throw new Error("display harus block, dapat: " + s.display);
if (s.backgroundColor !== "rgb(53, 55, 57)") throw new Error("background salah: " + s.backgroundColor);`,
            },
          ],
          hints: ["span default-nya inline.", "display: block;"],
        },
        {
          id: "css-4-1-ex2",
          title: "Sembunyikan elemen",
          instructions: "Buat `.hilang` dengan `display: none`.",
          previewHtml: `<p class="hilang">Aku tidak tampil.</p><p>Aku tampil.</p>`,
          starterCode: `.hilang {\n  /* TODO */\n}\n`,
          solution: `.hilang {\n  display: none;\n}`,
          tests: [
            {
              id: "t1",
              name: "Elemen tersembunyi",
              code: `const el = document.querySelector(".hilang");
if (getComputedStyle(el).display !== "none") throw new Error("display harus none");`,
            },
          ],
          hints: ["display: none; menghilangkan elemen dari layout.", "Berbeda dengan visibility: hidden yang tetap menyisakan ruang."],
        },
      ],
    },
    {
      id: "css-4-2",
      slug: "position",
      title: "Position",
      summary: "relative, absolute, dan kaitannya dengan induk.",
      order: 2,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "position mengubah cara elemen ditempatkan. Pola paling penting: induk relative, anak absolute.",
        },
        {
          type: "code",
          language: "css",
          code: `.kartu {
  position: relative; /* jadi acuan anak */
  padding: 20px;
}

.badge {
  position: absolute;
  top: 8px;
  right: 8px;
}`,
        },
        {
          type: "list",
          items: [
            "`static`: default, mengikuti alur normal.",
            "`relative`: digeser dari posisi normalnya, tetap memakan ruang.",
            "`absolute`: keluar dari alur, diposisikan terhadap induk terdekat yang position-nya bukan static.",
            "`fixed`: menempel di viewport, tidak ikut scroll.",
            "`sticky`: menempel saat scroll melewati batas.",
          ],
        },
      ],
      exercises: [
        {
          id: "css-4-2-ex1",
          title: "Induk acuan",
          instructions:
            "Buat `.kartu` dengan `position: relative` dan `.badge` dengan `position: absolute`.",
          previewHtml: `<div class="kartu">\n  <span class="badge">BARU</span>\n  <p>Isi kartu.</p>\n</div>`,
          starterCode: `.kartu {\n  /* TODO */\n}\n\n.badge {\n  /* TODO */\n}\n`,
          solution: `.kartu {\n  position: relative;\n  padding: 20px;\n}\n\n.badge {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n}`,
          tests: [
            {
              id: "t1",
              name: "Relative dan absolute",
              code: `const k = getComputedStyle(document.querySelector(".kartu"));
const b = getComputedStyle(document.querySelector(".badge"));
if (k.position !== "relative") throw new Error("kartu harus relative, dapat: " + k.position);
if (b.position !== "absolute") throw new Error("badge harus absolute, dapat: " + b.position);`,
            },
          ],
          hints: ["Tanpa induk non-static, absolute menempel ke halaman.", "position: absolute; top: 8px; right: 8px;"],
        },
        {
          id: "css-4-2-ex2",
          title: "Elemen sticky",
          instructions: "Buat `.sticky { position: sticky; top: 0; }`.",
          previewHtml: `<div class="sticky">Aku lengket</div>`,
          starterCode: `.sticky {\n  /* TODO */\n}\n`,
          solution: `.sticky {\n  position: sticky;\n  top: 0;\n}`,
          tests: [
            {
              id: "t1",
              name: "Sticky dengan top",
              code: `const s = getComputedStyle(document.querySelector(".sticky"));
if (s.position !== "sticky") throw new Error("position harus sticky, dapat: " + s.position);
if (s.top !== "0px") throw new Error("top harus 0, dapat: " + s.top);`,
            },
          ],
          hints: ["sticky butuh offset seperti top.", "position: sticky; top: 0;"],
        },
      ],
    },
    {
      id: "css-4-3",
      slug: "z-index-dan-overflow",
      title: "z-index dan Overflow",
      summary: "Urutan tumpuk elemen dan kontrol isi yang meluap.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Saat elemen absolute bertumpuk, z-index menentukan siapa di atas. z-index hanya bekerja pada elemen yang position-nya bukan static.",
        },
        {
          type: "code",
          language: "css",
          code: `.belakang { position: absolute; z-index: 1; }
.depan { position: absolute; z-index: 10; }

.wadah {
  overflow: hidden; /* isi yang keluar terpotong */
}`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Jebakan z-index",
          text: "z-index tidak menembus stacking context induk. Kalau elemen tetap di bawah, cek apakah induknya membentuk stacking context baru (position + z-index, transform, dll).",
        },
      ],
      exercises: [
        {
          id: "css-4-3-ex1",
          title: "Elemen di depan",
          instructions:
            "Buat `.depan` dengan `position: absolute`, `z-index: 10`, dan `background-color: #17c986`.",
          previewHtml: `<div class="belakang" style="position:absolute;width:80px;height:40px;background:#424548"></div><div class="depan" style="width:80px;height:40px"></div>`,
          starterCode: `.depan {\n  /* TODO */\n}\n`,
          solution: `.depan {\n  position: absolute;\n  z-index: 10;\n  background-color: #17c986;\n}`,
          tests: [
            {
              id: "t1",
              name: "z-index tinggi",
              code: `const s = getComputedStyle(document.querySelector(".depan"));
if (s.position !== "absolute") throw new Error("position harus absolute");
if (s.zIndex !== "10") throw new Error("z-index harus 10, dapat: " + s.zIndex);
if (s.backgroundColor !== "rgb(23, 201, 134)") throw new Error("background salah: " + s.backgroundColor);`,
            },
          ],
          hints: ["z-index lebih besar tampil di atas.", "#17c986 = rgb(23, 201, 134)."],
        },
        {
          id: "css-4-3-ex2",
          title: "Potong isi meluap",
          instructions: "Buat `.wadah` dengan `width: 100px`, `height: 50px`, dan `overflow: hidden`.",
          previewHtml: `<div class="wadah">Teks yang jauh lebih panjang dari kotaknya supaya meluap keluar.</div>`,
          starterCode: `.wadah {\n  /* TODO */\n}\n`,
          solution: `.wadah {\n  width: 100px;\n  height: 50px;\n  overflow: hidden;\n}`,
          tests: [
            {
              id: "t1",
              name: "Ukuran dan overflow",
              code: `const s = getComputedStyle(document.querySelector(".wadah"));
if (s.width !== "100px" || s.height !== "50px") throw new Error("Ukuran salah");
if (s.overflow !== "hidden") throw new Error("overflow harus hidden, dapat: " + s.overflow);`,
            },
          ],
          hints: ["overflow: hidden;", "Ukuran 100 x 50."],
        },
      ],
    },
    {
      id: "css-4-4",
      slug: "challenge-badge",
      title: "Challenge: Badge di Kartu",
      summary: "Pola induk relative, badge absolute di pojok.",
      order: 4,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Pola yang akan kamu pakai lagi di banyak UI: kartu dengan badge di pojok kanan atas.",
        },
      ],
      exercises: [
        {
          id: "css-4-4-ex1",
          title: "Badge pojok",
          instructions:
            "Buat `.kartu` dengan `position: relative`, `padding: 20px`, `border: 1px solid #3b3e41`, dan `.badge` dengan `position: absolute`, `top: 8px`, `right: 8px`, `background: #fcad00`, `color: black`.",
          previewHtml: `<div class="kartu">\n  <span class="badge">BARU</span>\n  <h3>Produk</h3>\n  <p>Deskripsi produk.</p>\n</div>`,
          starterCode: `.kartu {\n  /* TODO */\n}\n\n.badge {\n  /* TODO */\n}\n`,
          solution: `.kartu {\n  position: relative;\n  padding: 20px;\n  border: 1px solid #3b3e41;\n}\n\n.badge {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n  background: #fcad00;\n  color: black;\n}`,
          tests: [
            {
              id: "t1",
              name: "Kartu dan badge",
              code: `const k = getComputedStyle(document.querySelector(".kartu"));
const b = getComputedStyle(document.querySelector(".badge"));
if (k.position !== "relative") throw new Error("kartu harus relative");
if (b.position !== "absolute") throw new Error("badge harus absolute");
if (b.top !== "8px" || b.right !== "8px") throw new Error("badge harus di top/right 8px, dapat: " + b.top + "/" + b.right);
if (b.backgroundColor !== "rgb(252, 173, 0)") throw new Error("badge harus #fcad00");`,
            },
          ],
          hints: ["Badge absolut terhadap kartu relative.", "#fcad00 = rgb(252, 173, 0)."],
        },
      ],
    },
  ],
};
