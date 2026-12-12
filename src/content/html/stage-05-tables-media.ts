import type { Stage } from "@/lib/content/types";

/**
 * HTML Stage 5 · Tabel dan Media
 * Tabel data, struktur thead/tbody, dan elemen media.
 */

export const htmlStage5: Stage = {
  id: "html-stage-5",
  title: "Tabel dan Media",
  description:
    "Menyajikan data tabular dengan tabel yang rapi dan menampilkan gambar, audio, serta video.",
  icon: "search-catalog",
  lessons: [
    {
      id: "html-5-1",
      slug: "tabel-dasar",
      title: "Tabel Dasar",
      summary: "table, tr, td, th, dan kapan tabel boleh dipakai.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Tabel HANYA untuk data tabular (baris dan kolom), bukan untuk mengatur layout halaman. Struktur dasarnya: table berisi tr (baris), tr berisi th (header sel) atau td (sel data).",
        },
        {
          type: "code",
          language: "html",
          code: `<table>
  <tr>
    <th>Nama</th>
    <th>Nilai</th>
  </tr>
  <tr>
    <td>Rina</td>
    <td>90</td>
  </tr>
  <tr>
    <td>Budi</td>
    <td>80</td>
  </tr>
</table>`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Bukan untuk layout",
          text: "Dulu orang memakai tabel untuk menyusun halaman. Sekarang pakai flexbox dan grid di CSS. Tabel hanya untuk data.",
        },
      ],
      exercises: [
        {
          id: "html-5-1-ex1",
          title: "Tabel dua baris data",
          instructions:
            "Buat tabel dengan header `Barang` dan `Harga`, lalu satu baris data `Apel` dan `5000`.",
          starterCode: `<table>\n  <!-- TODO -->\n</table>\n`,
          solution: `<table>\n  <tr>\n    <th>Barang</th>\n    <th>Harga</th>\n  </tr>\n  <tr>\n    <td>Apel</td>\n    <td>5000</td>\n  </tr>\n</table>`,
          tests: [
            {
              id: "t1",
              name: "Header dan data tepat",
              code: `const headers = Array.from(document.querySelectorAll("table tr:first-child th")).map((el) => el.textContent.trim());
if (JSON.stringify(headers) !== JSON.stringify(["Barang", "Harga"])) throw new Error("Header: " + JSON.stringify(headers));
const cells = Array.from(document.querySelectorAll("table tr:nth-child(2) td")).map((el) => el.textContent.trim());
if (JSON.stringify(cells) !== JSON.stringify(["Apel", "5000"])) throw new Error("Data: " + JSON.stringify(cells));`,
            },
          ],
          hints: ["th untuk header, td untuk data.", "Satu tr satu baris."],
        },
      ],
    },
    {
      id: "html-5-2",
      slug: "struktur-tabel",
      title: "Struktur Tabel Lengkap",
      summary: "caption, thead, tbody, dan scope yang aksesibel.",
      order: 2,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Tabel yang baik punya caption (judul), thead (baris header), tbody (isi), dan atribut scope pada th supaya screen reader tahu header ini untuk kolom atau baris.",
        },
        {
          type: "code",
          language: "html",
          code: `<table>
  <caption>Nilai Semester 1</caption>
  <thead>
    <tr>
      <th scope="col">Mapel</th>
      <th scope="col">Nilai</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Matematika</th>
      <td>90</td>
    </tr>
    <tr>
      <th scope="row">Bahasa</th>
      <td>85</td>
    </tr>
  </tbody>
</table>`,
        },
        {
          type: "list",
          items: [
            "`caption` muncul di atas tabel dan menjelaskan isinya.",
            "`thead` untuk header, `tbody` untuk isi.",
            '`scope="col"` header kolom, `scope="row"` header baris.',
          ],
        },
      ],
      exercises: [
        {
          id: "html-5-2-ex1",
          title: "Tabel lengkap dengan caption",
          instructions:
            "Buat tabel dengan caption `Stok`, thead berisi th scope col `Item` dan `Qty`, tbody berisi satu baris `Pena` dan `12`.",
          starterCode: `<table>\n  <!-- TODO -->\n</table>\n`,
          solution: `<table>\n  <caption>Stok</caption>\n  <thead>\n    <tr>\n      <th scope="col">Item</th>\n      <th scope="col">Qty</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <td>Pena</td>\n      <td>12</td>\n    </tr>\n  </tbody>\n</table>`,
          tests: [
            {
              id: "t1",
              name: "Caption dan thead",
              code: `if (document.querySelector("table caption")?.textContent.trim() !== "Stok") throw new Error("caption harus 'Stok'.");
const ths = Array.from(document.querySelectorAll("thead th"));
if (ths.length !== 2 || !ths.every((th) => th.getAttribute("scope") === "col")) throw new Error("thead harus berisi 2 th dengan scope=col.");`,
            },
            {
              id: "t2",
              name: "Isi tbody",
              code: `const cells = Array.from(document.querySelectorAll("tbody td")).map((td) => td.textContent.trim());
if (JSON.stringify(cells) !== JSON.stringify(["Pena", "12"])) throw new Error("Dapat: " + JSON.stringify(cells));`,
            },
          ],
          hints: ["caption ditulis tepat setelah <table>.", "thead dan tbody masing-masing membungkus tr."],
        },
      ],
    },
    {
      id: "html-5-3",
      slug: "audio-video",
      title: "Audio dan Video",
      summary: "Elemen media bawaan dan atribut yang penting.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "HTML punya pemutar audio dan video bawaan, tanpa library.",
        },
        {
          type: "code",
          language: "html",
          code: `<audio controls>
  <source src="/lagu.mp3" type="audio/mpeg" />
  Browser tidak mendukung audio.
</audio>

<video controls width="400" poster="/cover.png">
  <source src="/video.mp4" type="video/mp4" />
  Browser tidak mendukung video.
</video>`,
        },
        {
          type: "list",
          items: [
            "`controls` menampilkan tombol play, volume, dan progress.",
            "`<source>` menyediakan file alternatif per tipe.",
            "Teks di antara tag adalah fallback bila browser tidak mendukung.",
            "`poster` adalah gambar pembuka video.",
          ],
        },
      ],
      exercises: [
        {
          id: "html-5-3-ex1",
          title: "Pemutar audio",
          instructions:
            "Buat `<audio controls>` dengan `<source src=\"/lagu.mp3\" type=\"audio/mpeg\" />` dan teks fallback `Audio tidak didukung.`.",
          starterCode: `<!-- TODO -->\n`,
          solution: `<audio controls>\n  <source src="/lagu.mp3" type="audio/mpeg" />\n  Audio tidak didukung.\n</audio>`,
          tests: [
            {
              id: "t1",
              name: "Audio dengan source",
              code: `const audio = document.querySelector("audio");
if (!audio) throw new Error("Butuh <audio>.");
if (!audio.hasAttribute("controls")) throw new Error("Audio harus punya controls.");
const source = audio.querySelector("source");
if (source?.getAttribute("src") !== "/lagu.mp3" || source?.getAttribute("type") !== "audio/mpeg") throw new Error("source salah.");
if (!audio.textContent.includes("Audio tidak didukung.")) throw new Error("Teks fallback belum ada.");`,
            },
          ],
          hints: ["controls cukup ditulis tanpa nilai.", "source adalah tag kosong."],
        },
        {
          id: "html-5-3-ex2",
          title: "Video dengan poster",
          instructions:
            "Buat `<video controls width=\"320\" poster=\"/cover.png\">` dengan source `video.mp4` bertipe `video/mp4`.",
          starterCode: `<!-- TODO -->\n`,
          solution: `<video controls width="320" poster="/cover.png">\n  <source src="/video.mp4" type="video/mp4" />\n</video>`,
          tests: [
            {
              id: "t1",
              name: "Atribut video dan source",
              code: `const video = document.querySelector("video");
if (!video) throw new Error("Butuh <video>.");
if (video.getAttribute("width") !== "320") throw new Error("width harus 320.");
if (video.getAttribute("poster") !== "/cover.png") throw new Error("poster salah.");
const source = video.querySelector("source");
if (source?.getAttribute("src") !== "/video.mp4" || source?.getAttribute("type") !== "video/mp4") throw new Error("source salah.");`,
            },
          ],
          hints: ["poster adalah gambar sebelum video diputar.", "type source membantu browser memilih file."],
        },
      ],
    },
  ],
};
