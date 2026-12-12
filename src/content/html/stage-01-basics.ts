import type { Stage } from "@/lib/content/types";

/**
 * HTML Stage 1 · Dasar HTML
 * Struktur dokumen, heading, paragraf, komentar, atribut, dan nesting.
 */

export const htmlStage1: Stage = {
  id: "html-stage-1",
  title: "Dasar HTML",
  description:
    "Mengenal dokumen HTML: struktur wajib, heading, paragraf, komentar, atribut, dan tag bersarang. Semua latihan langsung tampil di preview.",
  icon: "book-lesson",
  lessons: [
    {
      id: "html-1-1",
      slug: "dokumen-html-pertama",
      title: "Dokumen HTML Pertama",
      summary: "Struktur dokumen: doctype, html, head, title, dan body.",
      order: 1,
      xpReward: 30,
      theory: [
        {
          type: "paragraph",
          text: "HTML adalah bahasa penanda yang menyusun isi halaman web. Setiap dokumen HTML punya kerangka wajib yang sama:",
        },
        {
          type: "code",
          language: "html",
          code: `<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <title>Judul Tab Browser</title>
  </head>
  <body>
    <h1>Halo, dunia!</h1>
    <p>Ini paragraf pertama.</p>
  </body>
</html>`,
        },
        {
          type: "list",
          items: [
            "`<!doctype html>` memberi tahu browser ini HTML modern.",
            "`<head>` berisi info halaman yang tidak tampil (title, charset, dll).",
            "`<title>` muncul sebagai judul tab browser.",
            "`<body>` berisi semua yang tampil di halaman.",
            "`<h1>` heading utama, `<p>` paragraf.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Tag berpasangan",
          text: "Sebagian besar tag punya pembuka dan penutup: <p>...</p>. Beberapa tag kosong tidak perlu penutup, seperti <br /> dan <img />.",
        },
      ],
      exercises: [
        {
          id: "html-1-1-ex1",
          title: "Halaman pertama",
          instructions:
            "Lengkapi dokumen HTML dengan: `title` berisi `Profilku`, satu `<h1>` berisi `Halo, GreatPath!`, dan satu `<p>` berisi `Aku sedang belajar HTML.`",
          starterCode: `<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <title>...</title>
  </head>
  <body>
    <!-- TODO: h1 dan p -->
  </body>
</html>`,
          solution: `<!doctype html>
<html lang="id">
  <head>
    <meta charset="utf-8" />
    <title>Profilku</title>
  </head>
  <body>
    <h1>Halo, GreatPath!</h1>
    <p>Aku sedang belajar HTML.</p>
  </body>
</html>`,
          tests: [
            {
              id: "t1",
              name: "Title benar",
              code: `if (document.title.trim() !== "Profilku") throw new Error("Title harus 'Profilku', dapat: " + document.title.trim());`,
            },
            {
              id: "t2",
              name: "Ada h1 dengan teks tepat",
              code: `const h1 = document.querySelector("h1");
if (!h1) throw new Error("Belum ada <h1>.");
if (h1.textContent.trim() !== "Halo, GreatPath!") throw new Error("Teks h1 harus 'Halo, GreatPath!', dapat: " + JSON.stringify(h1.textContent.trim()));`,
            },
            {
              id: "t3",
              name: "Ada paragraf",
              code: `const p = document.querySelector("p");
if (!p) throw new Error("Belum ada <p>.");
if (p.textContent.trim() !== "Aku sedang belajar HTML.") throw new Error("Teks paragraf belum tepat: " + JSON.stringify(p.textContent.trim()));`,
            },
          ],
          hints: [
            "Isi <title> dengan teks biasa: <title>Profilku</title>.",
            "h1 dan p ditulis di dalam <body>.",
          ],
        },
        {
          id: "html-1-1-ex2",
          title: "Hierarki heading",
          instructions:
            "Buat `<h1>` berisi `Website-ku`, `<h2>` berisi `Tentang`, dan `<h3>` berisi `Hobi`.",
          starterCode: `<!-- TODO: h1, h2, h3 berurutan -->\n`,
          solution: `<h1>Website-ku</h1>\n<h2>Tentang</h2>\n<h3>Hobi</h3>`,
          tests: [
            {
              id: "t1",
              name: "Urutan heading",
              code: `const texts = ["h1", "h2", "h3"].map((s) => document.querySelector(s)?.textContent.trim());
if (JSON.stringify(texts) !== JSON.stringify(["Website-ku", "Tentang", "Hobi"])) throw new Error("Dapat: " + JSON.stringify(texts));`,
            },
          ],
          hints: ["h1 paling besar, h3 lebih kecil.", "Setiap heading punya tag pembuka dan penutup."],
        },
      ],
    },
    {
      id: "html-1-2",
      slug: "heading-paragraf-dan-br",
      title: "Heading, Paragraf, dan Line Break",
      summary: "Semua level heading, paragraf, <br>, dan <hr>.",
      order: 2,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "HTML menyediakan enam level heading, dari h1 sampai h6. Gunakan sesuai struktur, bukan sesuai ukuran yang kamu mau.",
        },
        {
          type: "code",
          language: "html",
          code: `<h1>Judul Utama</h1>
<h2>Sub Judul</h2>
<h6>Heading terkecil</h6>

<p>Paragraf pertama.</p>
<p>Paragraf kedua, dipisah spasi otomatis oleh browser.</p>

<p>
  Baris pertama<br />
  Baris kedua setelah line break
</p>

<hr />

<p>Paragraf setelah garis horizontal.</p>`,
        },
        {
          type: "list",
          items: [
            "`<br />` pindah baris di dalam paragraf.",
            "`<hr />` garis horizontal, biasanya penanda pergantian topik.",
            "Jangan pakai heading untuk sekadar membuat teks besar, pakai CSS nanti.",
          ],
        },
      ],
      exercises: [
        {
          id: "html-1-2-ex1",
          title: "Tiga paragraf",
          instructions:
            "Tampilkan `<h2>` berisi `Ceritaku`, lalu tiga paragraf berurutan: `Awal.`, `Tengah.`, `Akhir.`",
          starterCode: `<!-- TODO: h2 dan tiga paragraf -->\n`,
          solution: `<h2>Ceritaku</h2>\n<p>Awal.</p>\n<p>Tengah.</p>\n<p>Akhir.</p>`,
          tests: [
            {
              id: "t1",
              name: "Heading dan tiga paragraf",
              code: `if (document.querySelector("h2")?.textContent.trim() !== "Ceritaku") throw new Error("h2 harus 'Ceritaku'");
const teks = Array.from(document.querySelectorAll("p")).map((p) => p.textContent.trim());
if (JSON.stringify(teks) !== JSON.stringify(["Awal.", "Tengah.", "Akhir."])) throw new Error("Dapat: " + JSON.stringify(teks));`,
            },
          ],
          hints: ["Setiap paragraf punya tag <p> sendiri.", "Urutan paragraf diuji, jangan dibalik."],
        },
        {
          id: "html-1-2-ex2",
          title: "Alamat dengan line break",
          instructions:
            "Buat satu paragraf berisi tiga baris: `Jalan Merdeka 17`, `Denpasar`, `Bali`. Gunakan `<br />` di antara baris.",
          starterCode: `<p>\n  <!-- TODO: tiga baris dengan br -->\n</p>\n`,
          solution: `<p>\n  Jalan Merdeka 17<br />\n  Denpasar<br />\n  Bali\n</p>`,
          tests: [
            {
              id: "t1",
              name: "Isi dan jumlah br",
              code: `const p = document.querySelector("p");
if (!p) throw new Error("Belum ada <p>.");
if (p.querySelectorAll("br").length !== 2) throw new Error("Butuh 2 <br />, dapat: " + p.querySelectorAll("br").length);
const teks = p.textContent.split("\\n").map((t) => t.trim()).filter(Boolean);
if (JSON.stringify(teks) !== JSON.stringify(["Jalan Merdeka 17", "Denpasar", "Bali"])) throw new Error("Dapat: " + JSON.stringify(teks));`,
            },
          ],
          hints: ["<br /> ditulis di akhir baris yang ingin dipotong.", "Tiga baris butuh dua <br />."],
        },
      ],
    },
    {
      id: "html-1-3",
      slug: "komentar-dan-atribut",
      title: "Komentar dan Atribut",
      summary: "Komentar HTML, atribut id/class, dan elemen dengan atribut tambahan.",
      order: 3,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Komentar ditulis di antara <! dan --> dan tidak tampil di halaman. Atribut adalah info tambahan pada tag pembuka, ditulis dalam format nama=\"nilai\".",
        },
        {
          type: "code",
          language: "html",
          code: `<!-- Komentar tidak tampil di browser -->

<h1 id="judul" class="besar">Halo</h1>

<p class="catatan" lang="id">
  Paragraf dengan dua atribut.
</p>

<a href="https://example.com" target="_blank">
  Link yang dibuka di tab baru
</a>`,
        },
        {
          type: "list",
          items: [
            "`id` harus unik dalam satu halaman.",
            "`class` boleh dipakai berkali-kali, untuk styling berkelompok.",
            "Atribut selalu ada di tag pembuka.",
          ],
        },
      ],
      exercises: [
        {
          id: "html-1-3-ex1",
          title: "Beri id dan class",
          instructions:
            "Buat `<h1 id=\"judul\">GreatPath</h1>` dan `<p class=\"catatan\">Belajar itu seru.</p>`.",
          starterCode: `<!-- TODO: h1 dengan id, p dengan class -->\n`,
          solution: `<h1 id="judul">GreatPath</h1>\n<p class="catatan">Belajar itu seru.</p>`,
          tests: [
            {
              id: "t1",
              name: "h1 dengan id judul",
              code: `const h1 = document.querySelector("h1#judul");
if (!h1) throw new Error("Butuh <h1 id='judul'>.");
if (h1.textContent.trim() !== "GreatPath") throw new Error("Teks h1 harus 'GreatPath'.");`,
            },
            {
              id: "t2",
              name: "p dengan class catatan",
              code: `const p = document.querySelector("p.catatan");
if (!p) throw new Error("Butuh <p class='catatan'>.");
if (p.textContent.trim() !== "Belajar itu seru.") throw new Error("Teks p belum tepat.");`,
            },
          ],
          hints: [
            'Atribut ditulis di tag pembuka: <h1 id="judul">.',
            "Gunakan tanda kutip untuk nilai atribut.",
          ],
        },
        {
          id: "html-1-3-ex2",
          title: "Komentar dokumentasi",
          instructions:
            "Tulis komentar HTML berisi `PROFIL DIMULAI`, lalu di bawahnya buat `<h2>` berisi `Profil`.",
          starterCode: `<!-- TODO -->\n`,
          solution: `<!-- PROFIL DIMULAI -->\n<h2>Profil</h2>`,
          tests: [
            {
              id: "t1",
              name: "Komentar ada di body",
              code: `const hasComment = Array.from(document.body.childNodes).some((n) => n.nodeType === 8 && n.textContent.includes("PROFIL DIMULAI"));
if (!hasComment) throw new Error("Tulis komentar <!-- PROFIL DIMULAI --> di dalam body.");`,
            },
            {
              id: "t2",
              name: "Heading benar",
              code: `const h2 = document.querySelector("h2");
if (!h2 || h2.textContent.trim() !== "Profil") throw new Error("h2 harus berisi 'Profil'.");`,
            },
          ],
          hints: [
            "Format komentar: <!-- isi komentar -->.",
            "Komentar tidak dirender jadi teks.",
          ],
        },
      ],
    },
    {
      id: "html-1-4",
      slug: "tag-bersarang",
      title: "Tag Bersarang dan Indentasi",
      summary: "Elemen di dalam elemen, indentasi rapi, dan block vs inline.",
      order: 4,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "Elemen HTML bisa berada di dalam elemen lain (nesting). Indentasi bukan aturan wajib, tapi bikin struktur mudah dibaca dan bug penutup tag lebih cepat ketahuan.",
        },
        {
          type: "code",
          language: "html",
          code: `<div class="kartu">
  <h3>Judul Kartu</h3>
  <p>
    Paragraf dengan <strong>teks tebal</strong>
    dan <em>teks miring</em>.
  </p>
</div>`,
        },
        {
          type: "list",
          items: [
            "`<div>` adalah wadah generik blok.",
            "`<span>` wadah generik inline untuk sebagian teks.",
            "`<strong>` menandai penting (tampil tebal), `<em>` menandai penekanan (miring).",
            "Elemen yang kamu buka harus ditutup dengan urutan terbalik: <div><p></p></div>.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Penutup harus rapi",
          text: "<p><strong>halo</p></strong> adalah nesting salah. Browser menebak-nebak, dan hasilnya sering mengejutkan.",
        },
      ],
      exercises: [
        {
          id: "html-1-4-ex1",
          title: "Kartu bersarang",
          instructions:
            "Buat `<div class=\"kartu\">` berisi `<h3>` bertuliskan `Halo` dan `<p>` berisi teks `Belajar ` lalu `<strong>HTML</strong>` lalu `.`.",
          starterCode: `<div class="kartu">\n  <!-- TODO: h3 dan p dengan strong -->\n</div>\n`,
          solution: `<div class="kartu">\n  <h3>Halo</h3>\n  <p>Belajar <strong>HTML</strong>.</p>\n</div>`,
          tests: [
            {
              id: "t1",
              name: "Struktur bersarang benar",
              code: `const div = document.querySelector("div.kartu");
if (!div) throw new Error("Butuh <div class='kartu'>.");
if (div.querySelector("h3")?.textContent.trim() !== "Halo") throw new Error("h3 di dalam div harus 'Halo'.");
const strong = div.querySelector("p strong");
if (!strong) throw new Error("strong harus berada DI DALAM p.");
if (strong.textContent.trim() !== "HTML") throw new Error("strong harus berisi 'HTML'.");
if (div.querySelector("p").textContent.trim() !== "Belajar HTML.") throw new Error("Teks p harus 'Belajar HTML.', dapat: " + div.querySelector("p").textContent.trim());`,
            },
          ],
          hints: [
            "<strong> ditulis di dalam <p>, bukan di luar.",
            "Teks p berurutan: Belajar, strong, titik.",
          ],
        },
        {
          id: "html-1-4-ex2",
          title: "Inline span",
          instructions:
            "Buat paragraf berisi `Harga: ` lalu `<span class=\"harga\">Rp5000</span>`.",
          starterCode: `<!-- TODO: p dengan span di dalamnya -->\n`,
          solution: `<p>Harga: <span class="harga">Rp5000</span></p>`,
          tests: [
            {
              id: "t1",
              name: "Span di dalam p",
              code: `const span = document.querySelector("p span.harga");
if (!span) throw new Error("Butuh <span class='harga'> di dalam <p>.");
if (span.textContent.trim() !== "Rp5000") throw new Error("Isi span harus 'Rp5000'.");
if (!document.querySelector("p").textContent.includes("Harga:")) throw new Error("Paragraf harus diawali 'Harga:'.");`,
            },
          ],
          hints: ["span dipakai untuk sebagian teks saja.", "Tulis di dalam <p>...</p>."],
        },
      ],
    },
    {
      id: "html-1-5",
      slug: "challenge-dasar-html",
      title: "Challenge: Halaman Profil",
      summary: "Gabungkan semuanya: dokumen lengkap berisi profil sederhana.",
      order: 5,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Saatnya merakit halaman utuh. Fokus pada struktur yang benar dan teks yang tepat, preview akan menunjukkan hasilnya.",
        },
      ],
      exercises: [
        {
          id: "html-1-5-ex1",
          title: "Halaman profil lengkap",
          instructions:
            "Buat dokumen HTML lengkap dengan `title` = `Profil Yuda`, berisi: `<h1>` = `Yuda`, `<h2>` = `Tentang`, `<p>` = `Aku suka coding.`, dan `<hr />` di antara h2 dan p.",
          starterCode: `<!doctype html>\n<html lang="id">\n  <head>\n    <title>...</title>\n  </head>\n  <body>\n    <!-- TODO -->\n  </body>\n</html>\n`,
          solution: `<!doctype html>\n<html lang="id">\n  <head>\n    <title>Profil Yuda</title>\n  </head>\n  <body>\n    <h1>Yuda</h1>\n    <h2>Tentang</h2>\n    <hr />\n    <p>Aku suka coding.</p>\n  </body>\n</html>`,
          tests: [
            {
              id: "t1",
              name: "Title dan heading",
              code: `if (document.title.trim() !== "Profil Yuda") throw new Error("Title harus 'Profil Yuda'.");
if (document.querySelector("h1")?.textContent.trim() !== "Yuda") throw new Error("h1 harus 'Yuda'.");
if (document.querySelector("h2")?.textContent.trim() !== "Tentang") throw new Error("h2 harus 'Tentang'.");`,
            },
            {
              id: "t2",
              name: "hr sebelum paragraf",
              code: `const body = document.body;
const hr = body.querySelector("hr");
const p = body.querySelector("p");
if (!hr || !p) throw new Error("Butuh <hr /> dan <p>.");
const children = Array.from(body.children);
if (children.indexOf(hr) > children.indexOf(p)) throw new Error("<hr /> harus SEBELUM <p>.");
if (p.textContent.trim() !== "Aku suka coding.") throw new Error("Teks p belum tepat.");`,
            },
          ],
          hints: [
            "hr adalah tag kosong: <hr />.",
            "Urutan di body: h1, h2, hr, p.",
          ],
        },
      ],
    },
  ],
};
