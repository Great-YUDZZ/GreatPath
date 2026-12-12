import type { Stage } from "@/lib/content/types";

/**
 * React Stage 1 · JSX dan Dasar
 * Komponen fungsi, JSX, ekspresi, fragment, atribut, challenge.
 *
 * Kontrak latihan: user mendefinisikan komponen `App`, lalu harness
 * merender <App /> ke #root di preview iframe.
 */

export const reactStage1: Stage = {
  id: "react-stage-1",
  title: "JSX dan Dasar React",
  description:
    "Menulis komponen React pertama: fungsi yang mengembalikan JSX, menyisipkan ekspresi, merangkai elemen, dan memberi atribut.",
  icon: "code-challenge",
  lessons: [
    {
      id: "react-1-1",
      slug: "komponen-pertama",
      title: "Komponen Pertama",
      summary: "Komponen adalah fungsi yang mengembalikan JSX.",
      order: 1,
      xpReward: 35,
      theory: [
        {
          type: "paragraph",
          text: "React membangun antarmuka dari komponen: fungsi JavaScript yang mengembalikan JSX (mirip HTML). Komponen ditulis dengan huruf kapital awal, lalu dipakai seperti tag: <App />.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function App() {
  return <h1>Halo, React!</h1>;
}

// JSX boleh multi-baris, pakai kurung:
function Kartu() {
  return (
    <div>
      <h2>Judul</h2>
      <p>Isi kartu.</p>
    </div>
  );
}`,
        },
        {
          type: "list",
          items: [
            "Komponen fungsi WAJIB mengembalikan sesuatu (biasanya JSX).",
            "Nama komponen diawali huruf kapital: App, Kartu, bukan app.",
            "JSX terlihat seperti HTML tapi diproses jadi JavaScript.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Kontrak latihan",
          text: "Di GreatPath, harness otomatis merender komponen App milikmu ke preview. Jadi selalu definisikan function App().",
        },
      ],
      exercises: [
        {
          id: "react-1-1-ex1",
          title: "Halo React",
          instructions:
            "Buat komponen `App` yang mengembalikan `<h1>` berisi `Halo, React!`.",
          starterCode: `function App() {\n  return (\n    // TODO: h1\n    <div />\n  );\n}\n`,
          solution: `function App() {\n  return <h1>Halo, React!</h1>;\n}`,
          tests: [
            {
              id: "t1",
              name: "h1 dengan teks tepat",
              code: `const h1 = document.querySelector("h1");
if (!h1) throw new Error("Belum ada <h1> yang dirender.");
if (h1.textContent.trim() !== "Halo, React!") throw new Error("Teks harus 'Halo, React!', dapat: " + JSON.stringify(h1.textContent.trim()));`,
            },
          ],
          hints: ["return <h1>Halo, React!</h1>;", "Tidak perlu tag pembungkus kalau hanya satu elemen."],
        },
        {
          id: "react-1-1-ex2",
          title: "Paragraf komponen",
          instructions:
            "Buat komponen `App` yang mengembalikan `<p>` berisi `Belajar React itu seru.`.",
          starterCode: `function App() {\n  // TODO\n}\n`,
          solution: `function App() {\n  return <p>Belajar React itu seru.</p>;\n}`,
          tests: [
            {
              id: "t1",
              name: "p dirender",
              code: `const p = document.querySelector("p");
if (!p) throw new Error("Belum ada <p>.");
if (p.textContent.trim() !== "Belajar React itu seru.") throw new Error("Teks salah: " + JSON.stringify(p.textContent.trim()));`,
            },
          ],
          hints: ["Jangan lupa return.", "Teks boleh ditulis langsung di antara tag."],
        },
      ],
    },
    {
      id: "react-1-2",
      slug: "ekspresi-jsx",
      title: "Ekspresi di JSX",
      summary: "Menyisipkan variabel dan hasil hitungan dengan kurung kurawal.",
      order: 2,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Di dalam JSX, kurung kurawal {} membuka pintu ke JavaScript: variabel, hitungan, pemanggilan fungsi.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function App() {
  const nama = "Yuda";
  const umur = 17;
  return (
    <div>
      <p>Halo, {nama}!</p>
      <p>Tahun depan umurku {umur + 1}.</p>
      <p>Nama huruf besar: {nama.toUpperCase()}</p>
    </div>
  );
}`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "if tidak bisa langsung",
          text: "Di dalam {} kamu tidak bisa menulis if statement. Pakai ekspresi seperti ternary: {aktif ? \"Aktif\" : \"Nonaktif\"}.",
        },
      ],
      exercises: [
        {
          id: "react-1-2-ex1",
          title: "Sisipkan nama",
          instructions:
            "Diberikan `const nama = \"Budi\";` di dalam App. Tampilkan `<p>` berisi `Halo, Budi!` memakai ekspresi JSX.",
          starterCode: `function App() {\n  const nama = "Budi";\n  return (\n    // TODO: gunakan {nama}\n    <p></p>\n  );\n}\n`,
          solution: `function App() {\n  const nama = "Budi";\n  return <p>Halo, {nama}!</p>;\n}`,
          tests: [
            {
              id: "t1",
              name: "Teks hasil ekspresi",
              code: `const p = document.querySelector("p");
if (!p) throw new Error("Belum ada <p>.");
if (p.textContent.trim() !== "Halo, Budi!") throw new Error("Harus 'Halo, Budi!', dapat: " + JSON.stringify(p.textContent.trim()));`,
            },
          ],
          hints: ["Tulis <p>Halo, {nama}!</p>.", "Kurung kurawal langsung berisi nama variabel."],
        },
        {
          id: "react-1-2-ex2",
          title: "Hitung di JSX",
          instructions:
            "Tampilkan `<h2>` berisi hasil `7 * 6` dengan ekspresi JSX, tanpa mengetik angka 42 langsung.",
          starterCode: `function App() {\n  return <h2>{/* TODO */}</h2>;\n}\n`,
          solution: `function App() {\n  return <h2>{7 * 6}</h2>;\n}`,
          tests: [
            {
              id: "t1",
              name: "Hasil 42",
              code: `const h2 = document.querySelector("h2");
if (!h2) throw new Error("Belum ada <h2>.");
if (h2.textContent.trim() !== "42") throw new Error("Harus 42, dapat: " + JSON.stringify(h2.textContent.trim()));`,
            },
          ],
          hints: ["Kurung kurawal bisa berisi ekspresi aritmetika.", "{7 * 6} dirender menjadi 42."],
        },
      ],
    },
    {
      id: "react-1-3",
      slug: "banyak-elemen-fragment",
      title: "Banyak Elemen dan Fragment",
      summary: "Kenapa JSX butuh satu pembungkus, dan solusi <>...</>.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "JSX hanya boleh mengembalikan SATU elemen akar. Kalau ada beberapa elemen sejajar, bungkus dengan <div> atau fragment kosong <>...</>.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function App() {
  return (
    <>
      <h1>Judul</h1>
      <p>Paragraf.</p>
    </>
  );
}`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Error klasik",
          text: "Adjacent JSX elements must be wrapped in an enclosing tag. Itu tandanya kamu lupa pembungkus.",
        },
      ],
      exercises: [
        {
          id: "react-1-3-ex1",
          title: "Dua elemen sejajar",
          instructions:
            "Kembalikan `<h1>Judul</h1>` dan `<p>Isi.</p>` berdampingan memakai fragment `<>...</>`.",
          starterCode: `function App() {\n  return (\n    // TODO: fragment berisi h1 dan p\n    <div />\n  );\n}\n`,
          solution: `function App() {\n  return (\n    <>\n      <h1>Judul</h1>\n      <p>Isi.</p>\n    </>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "h1 dan p ada",
              code: `const h1 = document.querySelector("h1");
const p = document.querySelector("p");
if (!h1 || h1.textContent.trim() !== "Judul") throw new Error("h1 harus 'Judul'.");
if (!p || p.textContent.trim() !== "Isi.") throw new Error("p harus 'Isi.'.");`,
            },
            {
              id: "t2",
              name: "Tanpa div tambahan",
              code: `if (document.querySelector("#root > div")) throw new Error("Jangan bungkus dengan <div>, pakai fragment <>...</>.");`,
            },
          ],
          hints: ["Fragment ditulis <> lalu </>.", "Tidak ada tag penutup bernama, cukup kurung sudut kosong."],
        },
      ],
    },
    {
      id: "react-1-4",
      slug: "atribut-jsx",
      title: "Atribut di JSX",
      summary: "className, htmlFor, dan tag self-closing.",
      order: 4,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Atribut JSX mirip HTML, dengan beberapa nama yang berbeda karena class dan for adalah kata kunci JavaScript:",
        },
        {
          type: "list",
          items: [
            "`class` menjadi `className`.",
            "`for` pada label menjadi `htmlFor`.",
            "Atribut ditulis camelCase: `onClick`, `tabIndex`, `maxLength`.",
            "Tag tanpa isi ditutup sendiri: `<input />`, `<img />`, `<br />`.",
          ],
        },
        {
          type: "code",
          language: "jsx",
          code: `function App() {
  return (
    <div className="kartu">
      <label htmlFor="nama">Nama</label>
      <input id="nama" maxLength={20} />
    </div>
  );
}`,
        },
      ],
      exercises: [
        {
          id: "react-1-4-ex1",
          title: "Class di JSX",
          instructions:
            'Buat `<div className="kartu">` berisi `<p>Halo</p>`.',
          starterCode: `function App() {\n  return (\n    // TODO\n    <div />\n  );\n}\n`,
          solution: `function App() {\n  return (\n    <div className="kartu">\n      <p>Halo</p>\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "div.kartu berisi p",
              code: `const div = document.querySelector("div.kartu");
if (!div) throw new Error("Butuh <div className='kartu'>.");
if (div.querySelector("p")?.textContent.trim() !== "Halo") throw new Error("p di dalam div harus 'Halo'.");`,
            },
          ],
          hints: ["Gunakan className, bukan class.", "JSX menutup input/img sendiri."],
        },
        {
          id: "react-1-4-ex2",
          title: "Label dan input",
          instructions:
            'Buat `<label htmlFor="email">Email</label>` dan `<input id="email" type="email" />`.',
          starterCode: `function App() {\n  return (\n    // TODO\n    <div />\n  );\n}\n`,
          solution: `function App() {\n  return (\n    <div>\n      <label htmlFor="email">Email</label>\n      <input id="email" type="email" />\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "htmlFor terhubung ke id",
              code: `const label = document.querySelector("label");
const input = document.querySelector("input");
if (!label || !input) throw new Error("Butuh label dan input.");
if (label.getAttribute("for") !== "email") throw new Error("label harus htmlFor='email'.");
if (input.id !== "email") throw new Error("input harus id='email'.");`,
            },
          ],
          hints: ["htmlFor dirender menjadi atribut for di browser.", "<input /> adalah tag kosong."],
        },
      ],
    },
    {
      id: "react-1-5",
      slug: "challenge-kartu-profil",
      title: "Challenge: Kartu Profil",
      summary: "Rakit kartu profil dengan JSX, ekspresi, dan atribut.",
      order: 5,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Challenge penutup stage: kartu profil lengkap. Preview menunjukkan hasilnya langsung, test memeriksa strukturnya.",
        },
      ],
      exercises: [
        {
          id: "react-1-5-ex1",
          title: "Kartu profil lengkap",
          instructions:
            'Buat komponen `App` yang mengembalikan `<div className="kartu">` berisi: `<h1>Rina</h1>`, `<p>Frontend Developer</p>`, dan `<p>{2 + 3} tahun pengalaman</p>`.',
          starterCode: `function App() {\n  return (\n    <div className="kartu">\n      {/* TODO */}\n    </div>\n  );\n}\n`,
          solution: `function App() {\n  return (\n    <div className="kartu">\n      <h1>Rina</h1>\n      <p>Frontend Developer</p>\n      <p>{2 + 3} tahun pengalaman</p>\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Struktur kartu benar",
              code: `const kartu = document.querySelector("div.kartu");
if (!kartu) throw new Error("Butuh div dengan className='kartu'.");
if (kartu.querySelector("h1")?.textContent.trim() !== "Rina") throw new Error("h1 harus 'Rina'.");
const ps = Array.from(kartu.querySelectorAll("p")).map((p) => p.textContent.trim());
if (JSON.stringify(ps) !== JSON.stringify(["Frontend Developer", "5 tahun pengalaman"])) throw new Error("Paragraf: " + JSON.stringify(ps));`,
            },
          ],
          hints: [
            "Dua <p> di dalam kartu.",
            "{2 + 3} akan dirender jadi 5.",
          ],
        },
      ],
    },
  ],
};
