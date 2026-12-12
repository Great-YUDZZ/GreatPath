import type { Stage } from "@/lib/content/types";

/**
 * HTML Stage 3 · Semantik dan Struktur
 * Landmark halaman, section/article, div vs span, challenge blog.
 */

export const htmlStage3: Stage = {
  id: "html-stage-3",
  title: "Semantik dan Struktur",
  description:
    "Menyusun halaman dengan elemen bermakna: header, nav, main, footer, section, article, aside, lalu merapikan class dan id.",
  icon: "roadmap-path",
  lessons: [
    {
      id: "html-3-1",
      slug: "landmark-halaman",
      title: "Landmark Halaman",
      summary: "header, nav, main, dan footer sebagai kerangka besar.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Halaman modern biasanya punya kerangka yang sama. Elemen semantik memberi tahu browser dan screen reader bagian mana yang berperan apa:",
        },
        {
          type: "code",
          language: "html",
          code: `<header>
  <h1>GreatPath</h1>
  <nav>
    <a href="/courses">Katalog</a>
    <a href="/dashboard">Dashboard</a>
  </nav>
</header>

<main>
  <h2>Konten utama</h2>
  <p>Isi halaman ada di sini.</p>
</main>

<footer>
  <p>Dibuat dengan semangat belajar.</p>
</footer>`,
        },
        {
          type: "list",
          items: [
            "`<header>` pembuka halaman atau bagian, biasanya logo dan judul.",
            "`<nav>` kumpulan link navigasi.",
            "`<main>` konten utama, hanya satu per halaman.",
            "`<footer>` penutup, berisi info tambahan.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Kenapa semantik?",
          text: "div bisa melakukan hal yang sama secara visual, tapi header/main/footer memberi makna yang dipakai screen reader, mesin pencari, dan developer lain.",
        },
      ],
      exercises: [
        {
          id: "html-3-1-ex1",
          title: "Kerangka halaman",
          instructions:
            "Buat `<header>` berisi `<h1>Website-ku</h1>`, `<main>` berisi `<p>Konten.</p>`, dan `<footer>` berisi `<small>Footer.</small>`.",
          starterCode: `<!-- TODO: header, main, footer -->\n`,
          solution: `<header>\n  <h1>Website-ku</h1>\n</header>\n<main>\n  <p>Konten.</p>\n</main>\n<footer>\n  <small>Footer.</small>\n</footer>`,
          tests: [
            {
              id: "t1",
              name: "Struktur landmark lengkap",
              code: `const header = document.querySelector("header");
const main = document.querySelector("main");
const footer = document.querySelector("footer");
if (!header || !main || !footer) throw new Error("Butuh header, main, dan footer.");
if (header.querySelector("h1")?.textContent.trim() !== "Website-ku") throw new Error("h1 harus di dalam header.");
if (main.querySelector("p")?.textContent.trim() !== "Konten.") throw new Error("p harus di dalam main.");
if (footer.querySelector("small")?.textContent.trim() !== "Footer.") throw new Error("small harus di dalam footer.");`,
            },
          ],
          hints: ["Tulis header, lalu main, lalu footer.", "Setiap landmark punya tag pembuka dan penutup."],
        },
        {
          id: "html-3-1-ex2",
          title: "Navigasi di header",
          instructions:
            "Buat `<header>` berisi `<nav>` dengan dua link: `Home` ke `/` dan `Katalog` ke `/courses`.",
          starterCode: `<header>\n  <!-- TODO: nav -->\n</header>\n`,
          solution: `<header>\n  <nav>\n    <a href="/">Home</a>\n    <a href="/courses">Katalog</a>\n  </nav>\n</header>`,
          tests: [
            {
              id: "t1",
              name: "Nav dengan dua link",
              code: `const nav = document.querySelector("header nav");
if (!nav) throw new Error("nav harus di dalam header.");
const links = Array.from(nav.querySelectorAll("a")).map((a) => [a.getAttribute("href"), a.textContent.trim()]);
if (JSON.stringify(links) !== JSON.stringify([["/", "Home"], ["/courses", "Katalog"]])) throw new Error("Dapat: " + JSON.stringify(links));`,
            },
          ],
          hints: ["nav membungkus beberapa link.", "href dan teks tiap link diuji."],
        },
      ],
    },
    {
      id: "html-3-2",
      slug: "section-article-aside",
      title: "section, article, dan aside",
      summary: "Memecah konten utama menjadi bagian yang bermakna.",
      order: 2,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Setelah main, konten biasanya dipecah lagi. Aturannya sederhana:",
        },
        {
          type: "list",
          items: [
            "`<section>`: kelompok konten dengan tema, biasanya punya heading.",
            "`<article>`: unit mandiri yang tetap masuk akal bila berdiri sendiri (postingan blog, kartu produk).",
            "`<aside>`: info sampingan, tips, iklan, atau catatan yang bukan alur utama.",
          ],
        },
        {
          type: "code",
          language: "html",
          code: `<main>
  <article>
    <h2>Belajar Semantik</h2>
    <p>Artikel adalah unit mandiri.</p>
    <aside>
      <p>Tips: pakai heading untuk membuka tiap bagian.</p>
    </aside>
  </article>
</main>`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "section tanpa heading?",
          text: "Kalau kamu hanya butuh wadah untuk styling, pakai div. section sebaiknya punya heading sebagai judul temanya.",
        },
      ],
      exercises: [
        {
          id: "html-3-2-ex1",
          title: "Satu artikel dua paragraf",
          instructions:
            "Buat `<article>` berisi `<h2>Judul</h2>`, `<p>Pertama.</p>`, dan `<p>Kedua.</p>`.",
          starterCode: `<!-- TODO -->\n`,
          solution: `<article>\n  <h2>Judul</h2>\n  <p>Pertama.</p>\n  <p>Kedua.</p>\n</article>`,
          tests: [
            {
              id: "t1",
              name: "Artikel lengkap",
              code: `const article = document.querySelector("article");
if (!article) throw new Error("Butuh <article>.");
if (article.querySelector("h2")?.textContent.trim() !== "Judul") throw new Error("h2 harus 'Judul'.");
const ps = Array.from(article.querySelectorAll("p")).map((p) => p.textContent.trim());
if (JSON.stringify(ps) !== JSON.stringify(["Pertama.", "Kedua."])) throw new Error("Dapat: " + JSON.stringify(ps));`,
            },
          ],
          hints: ["article adalah wadah unit mandiri.", "h2 dulu, lalu dua paragraf."],
        },
        {
          id: "html-3-2-ex2",
          title: "Aside di dalam section",
          instructions:
            "Buat `<section>` berisi `<h2>Materi</h2>` dan `<aside>` berisi `<p>Catatan samping.</p>`.",
          starterCode: `<section>\n  <!-- TODO -->\n</section>\n`,
          solution: `<section>\n  <h2>Materi</h2>\n  <aside>\n    <p>Catatan samping.</p>\n  </aside>\n</section>`,
          tests: [
            {
              id: "t1",
              name: "Aside di dalam section",
              code: `const section = document.querySelector("section");
if (!section) throw new Error("Butuh <section>.");
const aside = section.querySelector("aside");
if (!aside) throw new Error("aside harus di dalam section.");
if (aside.querySelector("p")?.textContent.trim() !== "Catatan samping.") throw new Error("Kapital 'Catatan samping.'");`,
            },
          ],
          hints: ["Aside ditulis setelah heading.", "Perhatikan huruf besar di awal teks."],
        },
      ],
    },
    {
      id: "html-3-3",
      slug: "div-span-class-id",
      title: "div, span, class, dan id",
      summary: "Wadah generik dan cara memberi nama bagian untuk styling.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Kalau tidak ada elemen semantik yang cocok, pakai wadah generik: div untuk blok, span untuk inline.",
        },
        {
          type: "code",
          language: "html",
          code: `<div class="kartu" id="kartu-utama">
  <p>
    Harga: <span class="harga">Rp5000</span>
  </p>
</div>`,
        },
        {
          type: "list",
          items: [
            "`class` dipakai berkali-kali untuk styling berkelompok, dipisah spasi bila lebih dari satu.",
            "`id` harus unik, biasa dipakai untuk anchor atau elemen khusus.",
            "Nama class sebaiknya deskriptif: `kartu-produk`, bukan `hijau-besar`.",
          ],
        },
      ],
      exercises: [
        {
          id: "html-3-3-ex1",
          title: "Kartu dengan dua class",
          instructions:
            'Buat `<div class="kartu besar" id="utama">` berisi `<p>Isi</p>`.',
          starterCode: `<!-- TODO -->\n`,
          solution: `<div class="kartu besar" id="utama">\n  <p>Isi</p>\n</div>`,
          tests: [
            {
              id: "t1",
              name: "Class dan id tepat",
              code: `const el = document.querySelector("#utama");
if (!el) throw new Error("Butuh elemen dengan id utama.");
if (!el.classList.contains("kartu") || !el.classList.contains("besar")) throw new Error("Harus punya class kartu dan besar.");
if (el.querySelector("p")?.textContent.trim() !== "Isi") throw new Error("p harus berisi 'Isi'.");`,
            },
          ],
          hints: ["Dua class dipisah spasi di atribut class.", "id hanya satu nilai."],
        },
        {
          id: "html-3-3-ex2",
          title: "Span untuk sebagian teks",
          instructions:
            'Buat paragraf berisi `Status: ` lalu `<span class="status">aktif</span>`.',
          starterCode: `<!-- TODO -->\n`,
          solution: `<p>Status: <span class="status">aktif</span></p>`,
          tests: [
            {
              id: "t1",
              name: "Span di dalam p",
              code: `const span = document.querySelector("p span.status");
if (!span) throw new Error("Butuh span.status di dalam p.");
if (span.textContent.trim() !== "aktif") throw new Error("Isi span harus 'aktif'.");
if (!document.querySelector("p").textContent.startsWith("Status:")) throw new Error("Paragraf harus diawali 'Status:'.");`,
            },
          ],
          hints: ["span tidak membuat baris baru.", "Tulis span di tengah teks paragraf."],
        },
      ],
    },
    {
      id: "html-3-4",
      slug: "challenge-blog-semantik",
      title: "Challenge: Halaman Blog",
      summary: "Halaman blog utuh dengan landmark dan artikel.",
      order: 4,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Gabungkan semantik: header dengan nav, main berisi satu artikel, aside untuk catatan, dan footer.",
        },
      ],
      exercises: [
        {
          id: "html-3-4-ex1",
          title: "Blog mini",
          instructions:
            "Buat halaman dengan: `<header>` berisi `<h1>Blogku</h1>` dan `<nav><a href=\"/\">Home</a></nav>`, `<main>` berisi `<article>` dengan `<h2>Postingan</h2>` dan `<p>Isi.</p>`, lalu `<footer>` berisi `<small>2026</small>`.",
          starterCode: `<!-- TODO: susun landmark lengkap -->\n`,
          solution: `<header>\n  <h1>Blogku</h1>\n  <nav><a href="/">Home</a></nav>\n</header>\n<main>\n  <article>\n    <h2>Postingan</h2>\n    <p>Isi.</p>\n  </article>\n</main>\n<footer>\n  <small>2026</small>\n</footer>`,
          tests: [
            {
              id: "t1",
              name: "Header dan nav",
              code: `if (document.querySelector("header h1")?.textContent.trim() !== "Blogku") throw new Error("h1 di header harus 'Blogku'.");
if (document.querySelector("header nav a")?.getAttribute("href") !== "/") throw new Error("Link nav harus ke /.");`,
            },
            {
              id: "t2",
              name: "Artikel di main",
              code: `const article = document.querySelector("main article");
if (!article) throw new Error("article harus di dalam main.");
if (article.querySelector("h2")?.textContent.trim() !== "Postingan") throw new Error("h2 harus 'Postingan'.");
if (article.querySelector("p")?.textContent.trim() !== "Isi.") throw new Error("p harus 'Isi.'.");`,
            },
            {
              id: "t3",
              name: "Footer",
              code: `if (document.querySelector("footer small")?.textContent.trim() !== "2026") throw new Error("footer harus berisi small '2026'.");`,
            },
          ],
          hints: [
            "Urutkan dari atas: header, main, footer.",
            "article berada di dalam main.",
          ],
        },
      ],
    },
  ],
};
