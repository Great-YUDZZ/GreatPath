import type { Stage } from "@/lib/content/types";

/**
 * HTML Stage 2 · Teks dan List
 * Format teks inline, list, link, gambar, dan challenge artikel.
 */

export const htmlStage2: Stage = {
  id: "html-stage-2",
  title: "Teks dan List",
  description:
    "Menandai makna teks (penting, penekanan), menyusun list, membuat link yang benar, dan menampilkan gambar dengan alt.",
  icon: "book-lesson",
  lessons: [
    {
      id: "html-2-1",
      slug: "format-teks-inline",
      title: "Format Teks Inline",
      summary: "strong, em, mark, small, dan bedanya dengan sekadar gaya.",
      order: 1,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Tag inline mengubah sebagian teks di dalam paragraf. Yang penting: tag ini membawa MAKNA, bukan cuma tampilan.",
        },
        {
          type: "code",
          language: "html",
          code: `<p>
  Ini <strong>penting sekali</strong>, ini <em>ditekankan</em>,
  ini <mark>disorot</mark>, dan ini <small>catatan kecil</small>.
</p>`,
        },
        {
          type: "list",
          items: [
            "`<strong>`: penting, biasanya tampil tebal.",
            "`<em>`: penekanan, biasanya tampil miring.",
            "`<mark>`: disorot seperti stabilo.",
            "`<small>`: catatan sampingan atau legal.",
            "`<code>`: potongan kode dalam teks.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Kenapa bukan b atau i?",
          text: "b dan i hanya soal tampilan. strong dan em punya makna yang dibaca screen reader. Pakai yang bermakna.",
        },
      ],
      exercises: [
        {
          id: "html-2-1-ex1",
          title: "Tandai makna",
          instructions:
            "Buat satu paragraf berisi teks: `Belajar itu ` lalu `<strong>penting</strong>` lalu ` dan ` lalu `<em>menyenangkan</em>` lalu `.`",
          starterCode: `<p>\n  <!-- TODO -->\n</p>\n`,
          solution: `<p>Belajar itu <strong>penting</strong> dan <em>menyenangkan</em>.</p>`,
          tests: [
            {
              id: "t1",
              name: "strong dan em ada",
              code: `const p = document.querySelector("p");
if (!p) throw new Error("Butuh <p>.");
if (p.querySelector("strong")?.textContent.trim() !== "penting") throw new Error("strong harus berisi 'penting'.");
if (p.querySelector("em")?.textContent.trim() !== "menyenangkan") throw new Error("em harus berisi 'menyenangkan'.");
if (!p.textContent.includes("Belajar itu")) throw new Error("Paragraf harus diawali 'Belajar itu'.");`,
            },
          ],
          hints: ["strong dan em ditulis di dalam p.", "Teks di luar tag tetap teks biasa."],
        },
        {
          id: "html-2-1-ex2",
          title: "Kode dan sorotan",
          instructions:
            "Buat paragraf berisi `Jalankan ` lalu `<code>npm run dev</code>` lalu ` lalu lihat ` lalu `<mark>hasilnya</mark>` lalu `.`",
          starterCode: `<p>\n  <!-- TODO -->\n</p>\n`,
          solution: `<p>Jalankan <code>npm run dev</code> lalu lihat <mark>hasilnya</mark>.</p>`,
          tests: [
            {
              id: "t1",
              name: "code dan mark tepat",
              code: `const p = document.querySelector("p");
if (p.querySelector("code")?.textContent.trim() !== "npm run dev") throw new Error("code harus berisi 'npm run dev'.");
if (p.querySelector("mark")?.textContent.trim() !== "hasilnya") throw new Error("mark harus berisi 'hasilnya'.");`,
            },
          ],
          hints: ["code untuk potongan perintah.", "mark untuk teks yang ingin disorot."],
        },
      ],
    },
    {
      id: "html-2-2",
      slug: "list",
      title: "List: ul, ol, dan Nested",
      summary: "List tak berurut, berurut, definisi, dan list di dalam list.",
      order: 2,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "List dipakai untuk daftar apa pun. ul untuk daftar tanpa urutan, ol untuk berurutan, dan dl untuk pasangan istilah dan arti.",
        },
        {
          type: "code",
          language: "html",
          code: `<ul>
  <li>Apel</li>
  <li>Jeruk</li>
</ul>

<ol>
  <li>Buka editor</li>
  <li>Tulis kode</li>
  <li>Jalankan</li>
</ol>

<ul>
  <li>Buah
    <ul>
      <li>Mangga</li>
      <li>Pisang</li>
    </ul>
  </li>
</ul>

<dl>
  <dt>HTML</dt>
  <dd>Bahasa penanda halaman.</dd>
</dl>`,
        },
        {
          type: "list",
          items: [
            "Setiap item di dalam ul/ol wajib dibungkus `<li>`.",
            "List bersarang ditulis di dalam `<li>` induknya.",
            "`<dl>` berisi pasangan `<dt>` (istilah) dan `<dd>` (penjelasan).",
          ],
        },
      ],
      exercises: [
        {
          id: "html-2-2-ex1",
          title: "Langkah belajar",
          instructions:
            "Buat `<ol>` berisi tiga item: `Belajar teori`, `Latihan kode`, `Rayakan`.",
          starterCode: `<ol>\n  <!-- TODO: tiga li -->\n</ol>\n`,
          solution: `<ol>\n  <li>Belajar teori</li>\n  <li>Latihan kode</li>\n  <li>Rayakan</li>\n</ol>`,
          tests: [
            {
              id: "t1",
              name: "Tiga item berurutan",
              code: `const items = Array.from(document.querySelectorAll("ol > li")).map((li) => li.textContent.trim());
if (JSON.stringify(items) !== JSON.stringify(["Belajar teori", "Latihan kode", "Rayakan"])) throw new Error("Dapat: " + JSON.stringify(items));`,
            },
          ],
          hints: ["Gunakan <li> untuk tiap item.", "ol otomatis memberi nomor."],
        },
        {
          id: "html-2-2-ex2",
          title: "List bersarang",
          instructions:
            "Buat `<ul>` berisi satu `<li>` dengan teks `Buah`, dan di dalamnya `<ul>` berisi `Mangga` dan `Pisang`.",
          starterCode: `<ul>\n  <li>\n    Buah\n    <!-- TODO: ul di dalam li -->\n  </li>\n</ul>\n`,
          solution: `<ul>\n  <li>\n    Buah\n    <ul>\n      <li>Mangga</li>\n      <li>Pisang</li>\n    </ul>\n  </li>\n</ul>`,
          tests: [
            {
              id: "t1",
              name: "Nested list benar",
              code: `const outer = document.querySelector("ul");
if (!outer) throw new Error("Butuh ul.");
const inner = outer.querySelector("li > ul");
if (!inner) throw new Error("ul harus berada DI DALAM li.");
const items = Array.from(inner.querySelectorAll(":scope > li")).map((li) => li.textContent.trim());
if (JSON.stringify(items) !== JSON.stringify(["Mangga", "Pisang"])) throw new Error("Dapat: " + JSON.stringify(items));`,
            },
          ],
          hints: [
            "ul bersarang ditulis di dalam li, bukan setelah li.",
            "Teks 'Buah' dan ul anak berada di li yang sama.",
          ],
        },
      ],
    },
    {
      id: "html-2-3",
      slug: "link",
      title: "Link yang Benar",
      summary: "a href, target, link relatif, dan anchor ke bagian halaman.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Link adalah inti web. Elemen `<a>` memakai atribut href berisi alamat tujuan.",
        },
        {
          type: "code",
          language: "html",
          code: `<a href="https://example.com">Situs eksternal</a>
<a href="/courses">Halaman katalog (relatif)</a>
<a href="#bagian-2">Lompat ke bagian 2</a>
<a href="mailto:halo@example.com">Kirim email</a>

<h2 id="bagian-2">Bagian 2</h2>`,
        },
        {
          type: "list",
          items: [
            "URL absolut: alamat lengkap dengan https://.",
            "URL relatif: /courses mengacu ke situs yang sama.",
            "`#id` melompat ke elemen dengan id tersebut.",
            '`target="_blank"` membuka tab baru, sebaiknya disertai `rel="noopener"`.',
          ],
        },
      ],
      exercises: [
        {
          id: "html-2-3-ex1",
          title: "Tiga jenis link",
          instructions:
            "Buat tiga link: ke `https://example.com` berteks `Eksternal`, ke `/courses` berteks `Katalog`, dan ke `#target` berteks `Lompat`.",
          starterCode: `<!-- TODO: tiga link -->\n\n<h2 id="target">Target</h2>\n`,
          solution: `<a href="https://example.com">Eksternal</a>\n<a href="/courses">Katalog</a>\n<a href="#target">Lompat</a>\n\n<h2 id="target">Target</h2>`,
          tests: [
            {
              id: "t1",
              name: "Href dan teks tepat",
              code: `const links = Array.from(document.querySelectorAll("a")).map((a) => [a.getAttribute("href"), a.textContent.trim()]);
const expected = [["https://example.com", "Eksternal"], ["/courses", "Katalog"], ["#target", "Lompat"]];
if (JSON.stringify(links) !== JSON.stringify(expected)) throw new Error("Dapat: " + JSON.stringify(links));`,
            },
          ],
          hints: ["href berisi tujuan, teks di antara tag pembuka dan penutup.", "#target mengacu ke id target."],
        },
        {
          id: "html-2-3-ex2",
          title: "Link tab baru yang aman",
          instructions:
            'Buat link ke `https://greatpath.dev` berteks `GreatPath` yang terbuka di tab baru dan memakai `rel="noopener noreferrer"`.',
          starterCode: `<!-- TODO -->\n`,
          solution: `<a href="https://greatpath.dev" target="_blank" rel="noopener noreferrer">GreatPath</a>`,
          tests: [
            {
              id: "t1",
              name: "Atribut lengkap",
              code: `const a = document.querySelector("a");
if (!a) throw new Error("Butuh link <a>.");
if (a.getAttribute("href") !== "https://greatpath.dev") throw new Error("href salah.");
if (a.getAttribute("target") !== "_blank") throw new Error("target harus _blank.");
if (a.getAttribute("rel") !== "noopener noreferrer") throw new Error("rel harus 'noopener noreferrer'.");`,
            },
          ],
          hints: ["target dan rel ditulis sebagai atribut di tag pembuka.", "rel mencegah tab baru mengakses halaman pembuka."],
        },
      ],
    },
    {
      id: "html-2-4",
      slug: "gambar",
      title: "Gambar dan Figure",
      summary: "img dengan alt, ukuran, serta figure dan figcaption.",
      order: 4,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Elemen `<img />` adalah tag kosong. Atribut src berisi alamat gambar dan alt berisi deskripsi untuk screen reader atau saat gambar gagal dimuat.",
        },
        {
          type: "code",
          language: "html",
          code: `<img src="/logo.png" alt="Logo GreatPath" width="120" height="40" />

<figure>
  <img src="/peta.png" alt="Peta lokasi belajar" />
  <figcaption>Peta lokasi belajar.</figcaption>
</figure>`,
        },
        {
          type: "list",
          items: [
            "`alt` wajib diisi. Untuk gambar dekoratif murni, alt=\"\".",
            "`width` dan `height` membantu browser menyiapkan ruang.",
            "`<figure>` mengelompokkan gambar dengan keterangan `<figcaption>`.",
          ],
        },
      ],
      exercises: [
        {
          id: "html-2-4-ex1",
          title: "Gambar dengan alt",
          instructions:
            'Buat `<img src="/foto.png" alt="Foto profil" width="150" />`.',
          starterCode: `<!-- TODO: img -->\n`,
          solution: `<img src="/foto.png" alt="Foto profil" width="150" />`,
          tests: [
            {
              id: "t1",
              name: "Atribut img tepat",
              code: `const img = document.querySelector("img");
if (!img) throw new Error("Butuh <img />.");
if (img.getAttribute("src") !== "/foto.png") throw new Error("src salah: " + img.getAttribute("src"));
if (img.getAttribute("alt") !== "Foto profil") throw new Error("alt salah: " + img.getAttribute("alt"));
if (img.getAttribute("width") !== "150") throw new Error("width harus 150.");`,
            },
          ],
          hints: ["img adalah tag kosong: <img ... />.", "alt mendeskripsikan isi gambar."],
        },
        {
          id: "html-2-4-ex2",
          title: "Figure dengan caption",
          instructions:
            'Buat `<figure>` berisi `<img src="/gunung.png" alt="Gunung" />` dan `<figcaption>Gunung di pagi hari.</figcaption>`.',
          starterCode: `<!-- TODO -->\n`,
          solution: `<figure>\n  <img src="/gunung.png" alt="Gunung" />\n  <figcaption>Gunung di pagi hari.</figcaption>\n</figure>`,
          tests: [
            {
              id: "t1",
              name: "Figure, img, caption",
              code: `const fig = document.querySelector("figure");
if (!fig) throw new Error("Butuh <figure>.");
if (!fig.querySelector("img[alt='Gunung']")) throw new Error("img dengan alt 'Gunung' harus di dalam figure.");
if (fig.querySelector("figcaption")?.textContent.trim() !== "Gunung di pagi hari.") throw new Error("figcaption belum tepat.");`,
            },
          ],
          hints: ["figure membungkus img dan figcaption.", "figcaption ditulis setelah img."],
        },
      ],
    },
    {
      id: "html-2-5",
      slug: "challenge-artikel",
      title: "Challenge: Artikel",
      summary: "Artikel lengkap dengan heading, format teks, list, link, dan gambar.",
      order: 5,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Rakit semua elemen stage ini menjadi satu artikel utuh. Perhatikan urutan dan struktur, bukan hanya isi.",
        },
      ],
      exercises: [
        {
          id: "html-2-5-ex1",
          title: "Artikel GreatPath",
          instructions:
            "Buat struktur: `<h1>Belajar di GreatPath</h1>`, lalu `<p>` berisi `GreatPath ` + `<strong>gratis</strong>` + ` untuk semua.`, lalu `<ul>` berisi `Python`, `JavaScript`, dan `<a href=\"/courses\">Semua path</a>` sebagai item ketiga.",
          starterCode: `<!-- TODO: artikel lengkap -->\n`,
          solution: `<h1>Belajar di GreatPath</h1>\n<p>GreatPath <strong>gratis</strong> untuk semua.</p>\n<ul>\n  <li>Python</li>\n  <li>JavaScript</li>\n  <li><a href="/courses">Semua path</a></li>\n</ul>`,
          tests: [
            {
              id: "t1",
              name: "Heading dan paragraf",
              code: `if (document.querySelector("h1")?.textContent.trim() !== "Belajar di GreatPath") throw new Error("h1 belum tepat.");
const p = document.querySelector("p");
if (!p?.querySelector("strong")) throw new Error("strong harus di dalam p.");
if (p.textContent.trim() !== "GreatPath gratis untuk semua.") throw new Error("Teks p: " + JSON.stringify(p.textContent.trim()));`,
            },
            {
              id: "t2",
              name: "List dengan link",
              code: `const items = Array.from(document.querySelectorAll("ul > li")).map((li) => li.textContent.trim());
if (JSON.stringify(items) !== JSON.stringify(["Python", "JavaScript", "Semua path"])) throw new Error("Dapat: " + JSON.stringify(items));
const link = document.querySelector("ul li a");
if (link?.getAttribute("href") !== "/courses") throw new Error("Link harus href='/courses'.");`,
            },
          ],
          hints: [
            "Kerjakan berurutan: h1, p, ul.",
            "Link adalah item ketiga di dalam li.",
          ],
        },
      ],
    },
  ],
};
