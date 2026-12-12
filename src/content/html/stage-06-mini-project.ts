import type { Stage } from "@/lib/content/types";

/**
 * HTML Stage 6 · Mini Project
 * Tiga halaman utuh: profil, landing, dan resep.
 */

export const htmlStage6: Stage = {
  id: "html-stage-6",
  title: "Mini Project",
  description:
    "Merakit halaman HTML utuh dari semua yang sudah dipelajari: profil, landing page, dan halaman resep.",
  icon: "certificate-award",
  lessons: [
    {
      id: "html-6-1",
      slug: "project-halaman-profil",
      title: "Project: Halaman Profil",
      summary: "Profil lengkap dengan header, foto, list, dan link.",
      order: 1,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Project pertama: halaman profil. Rakit landmark, heading, gambar, list hobi, dan link kontak menjadi satu halaman yang utuh.",
        },
      ],
      exercises: [
        {
          id: "html-6-1-ex1",
          title: "Profil Rina",
          instructions:
            "Buat halaman dengan: `<header>` berisi `<h1>Rina</h1>`, `<main>` berisi `<img src=\"/rina.png\" alt=\"Foto Rina\" />`, `<p>Frontend developer.</p>`, dan `<ul>` berisi `Musik` dan `Koding`, lalu `<footer>` berisi `<a href=\"mailto:rina@mail.com\">Kontak</a>`.",
          starterCode: `<!-- TODO: halaman profil lengkap -->\n`,
          solution: `<header>\n  <h1>Rina</h1>\n</header>\n<main>\n  <img src="/rina.png" alt="Foto Rina" />\n  <p>Frontend developer.</p>\n  <ul>\n    <li>Musik</li>\n    <li>Koding</li>\n  </ul>\n</main>\n<footer>\n  <a href="mailto:rina@mail.com">Kontak</a>\n</footer>`,
          tests: [
            {
              id: "t1",
              name: "Header dan main",
              code: `if (document.querySelector("header h1")?.textContent.trim() !== "Rina") throw new Error("h1 Rina di header belum ada.");
if (document.querySelector("main img")?.getAttribute("alt") !== "Foto Rina") throw new Error("img dengan alt 'Foto Rina' harus di main.");`,
            },
            {
              id: "t2",
              name: "List hobi",
              code: `const items = Array.from(document.querySelectorAll("main ul li")).map((li) => li.textContent.trim());
if (JSON.stringify(items) !== JSON.stringify(["Musik", "Koding"])) throw new Error("Dapat: " + JSON.stringify(items));`,
            },
            {
              id: "t3",
              name: "Link kontak",
              code: `const a = document.querySelector("footer a");
if (!a) throw new Error("Butuh link di footer.");
if (a.getAttribute("href") !== "mailto:rina@mail.com") throw new Error("href harus mailto:rina@mail.com.");
if (a.textContent.trim() !== "Kontak") throw new Error("Teks link harus 'Kontak'.");`,
            },
          ],
          hints: ["Susun dari landmark besar dulu.", "mailto: membuka aplikasi email."],
        },
      ],
    },
    {
      id: "html-6-2",
      slug: "project-landing",
      title: "Project: Landing Page",
      summary: "Landing sederhana: hero, fitur, dan CTA.",
      order: 2,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Landing page adalah pola paling umum di web: hero dengan judul besar, daftar fitur, dan call to action.",
        },
      ],
      exercises: [
        {
          id: "html-6-2-ex1",
          title: "Landing GreatPath",
          instructions:
            "Buat: `<header>` berisi `<nav>` dengan link `Masuk` ke `/login`; `<main>` berisi `<section>` dengan `<h1>Belajar Coding</h1>`, `<p>Praktek langsung.</p>`, dan `<a href=\"/register\">Daftar</a>`; `<footer>` berisi `<small>GreatPath</small>`.",
          starterCode: `<!-- TODO: landing lengkap -->\n`,
          solution: `<header>\n  <nav><a href="/login">Masuk</a></nav>\n</header>\n<main>\n  <section>\n    <h1>Belajar Coding</h1>\n    <p>Praktek langsung.</p>\n    <a href="/register">Daftar</a>\n  </section>\n</main>\n<footer>\n  <small>GreatPath</small>\n</footer>`,
          tests: [
            {
              id: "t1",
              name: "Nav dan hero",
              code: `if (document.querySelector("header nav a")?.getAttribute("href") !== "/login") throw new Error("Link nav harus /login.");
const section = document.querySelector("main section");
if (section?.querySelector("h1")?.textContent.trim() !== "Belajar Coding") throw new Error("h1 salah.");
if (section?.querySelector("p")?.textContent.trim() !== "Praktek langsung.") throw new Error("p salah.");
if (section?.querySelector("a")?.getAttribute("href") !== "/register") throw new Error("CTA harus /register.");`,
            },
            {
              id: "t2",
              name: "Footer",
              code: `if (document.querySelector("footer small")?.textContent.trim() !== "GreatPath") throw new Error("footer small harus 'GreatPath'.");`,
            },
          ],
          hints: ["section membungkus hero.", "Dua link berbeda tujuan: login dan register."],
        },
      ],
    },
    {
      id: "html-6-3",
      slug: "project-resep",
      title: "Project: Halaman Resep",
      summary: "Artikel resep dengan bahan, langkah, dan tabel info.",
      order: 3,
      xpReward: 60,
      theory: [
        {
          type: "paragraph",
          text: "Project penutup: halaman resep yang menggabungkan article, list bahan, list langkah, tabel info, dan media.",
        },
      ],
      exercises: [
        {
          id: "html-6-3-ex1",
          title: "Resep Pisang Goreng",
          instructions:
            "Buat `<article>` berisi: `<h1>Pisang Goreng</h1>`, `<h2>Bahan</h2>` dengan `<ul>` berisi `Pisang` dan `Tepung`, `<h2>Langkah</h2>` dengan `<ol>` berisi `Kupas pisang` dan `Goreng`, lalu `<table>` berisi satu baris th `Waktu` dan td `15 menit`.",
          starterCode: `<article>\n  <!-- TODO -->\n</article>\n`,
          solution: `<article>\n  <h1>Pisang Goreng</h1>\n  <h2>Bahan</h2>\n  <ul>\n    <li>Pisang</li>\n    <li>Tepung</li>\n  </ul>\n  <h2>Langkah</h2>\n  <ol>\n    <li>Kupas pisang</li>\n    <li>Goreng</li>\n  </ol>\n  <table>\n    <tr>\n      <th>Waktu</th>\n      <td>15 menit</td>\n    </tr>\n  </table>\n</article>`,
          tests: [
            {
              id: "t1",
              name: "Judul dan bahan",
              code: `const article = document.querySelector("article");
if (!article) throw new Error("Butuh article.");
if (article.querySelector("h1")?.textContent.trim() !== "Pisang Goreng") throw new Error("h1 salah.");
const bahan = Array.from(article.querySelectorAll("ul li")).map((li) => li.textContent.trim());
if (JSON.stringify(bahan) !== JSON.stringify(["Pisang", "Tepung"])) throw new Error("Bahan: " + JSON.stringify(bahan));`,
            },
            {
              id: "t2",
              name: "Langkah berurutan",
              code: `const steps = Array.from(document.querySelectorAll("ol li")).map((li) => li.textContent.trim());
if (JSON.stringify(steps) !== JSON.stringify(["Kupas pisang", "Goreng"])) throw new Error("Langkah: " + JSON.stringify(steps));`,
            },
            {
              id: "t3",
              name: "Tabel info",
              code: `const th = document.querySelector("table th");
const td = document.querySelector("table td");
if (th?.textContent.trim() !== "Waktu" || td?.textContent.trim() !== "15 menit") throw new Error("Tabel info belum tepat.");`,
            },
          ],
          hints: ["Urutan section: judul, bahan, langkah, tabel.", "ul untuk bahan, ol untuk langkah."],
        },
      ],
    },
  ],
};
