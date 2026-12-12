import type { Stage } from "@/lib/content/types";

/**
 * React Stage 2 · Props
 * Mengirim data ke komponen: props dasar, destructuring, children.
 */

export const reactStage2: Stage = {
  id: "react-stage-2",
  title: "Props",
  description:
    "Mengirim data dari komponen induk ke anak: props dasar, destructuring, children, dan komponen bersarang.",
  icon: "code-challenge",
  lessons: [
    {
      id: "react-2-1",
      slug: "props-dasar",
      title: "Props Dasar",
      summary: "Komponen menerima data lewat props, seperti parameter fungsi.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Props adalah cara komponen induk memberi data ke anak. Bentuknya object, dan nilai dikirim seperti atribut JSX.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function Sapaan(props) {
  return <p>Halo, {props.nama}!</p>;
}

function App() {
  return (
    <div>
      <Sapaan nama="Yuda" />
      <Sapaan nama="Rina" />
    </div>
  );
}`,
        },
        {
          type: "list",
          items: [
            "Props bersifat read-only, anak tidak boleh mengubahnya.",
            "Nilai props bisa string, angka, object, bahkan fungsi.",
            "Atribut di JSX menjadi key pada object props.",
          ],
        },
      ],
      exercises: [
        {
          id: "react-2-1-ex1",
          title: "Komponen Sapaan",
          instructions:
            "Buat komponen `Sapaan(props)` yang mengembalikan `<p>Halo, {props.nama}!</p>`, lalu di `App` render `<Sapaan nama=\"Budi\" />`.",
          starterCode: `function Sapaan(props) {\n  // TODO\n}\n\nfunction App() {\n  return <Sapaan nama="Budi" />;\n}\n`,
          solution: `function Sapaan(props) {\n  return <p>Halo, {props.nama}!</p>;\n}\n\nfunction App() {\n  return <Sapaan nama="Budi" />;\n}`,
          tests: [
            {
              id: "t1",
              name: "Paragraf dirender",
              code: `const p = document.querySelector("p");
if (!p) throw new Error("Komponen Sapaan belum dirender.");
if (p.textContent.trim() !== "Halo, Budi!") throw new Error("Harus 'Halo, Budi!', dapat: " + JSON.stringify(p.textContent.trim()));`,
            },
          ],
          hints: ["props adalah object berisi nama.", "Akses dengan props.nama."],
        },
        {
          id: "react-2-1-ex2",
          title: "Dua instance beda data",
          instructions:
            "Di `App`, render dua `<Sapaan nama=\"Ana\" />` dan `<Sapaan nama=\"Bayu\" />` (komponen Sapaan sudah disediakan).",
          starterCode: `function Sapaan(props) {\n  return <p>Halo, {props.nama}!</p>;\n}\n\nfunction App() {\n  return (\n    <div>\n      {/* TODO: dua Sapaan */}\n    </div>\n  );\n}\n`,
          solution: `function Sapaan(props) {\n  return <p>Halo, {props.nama}!</p>;\n}\n\nfunction App() {\n  return (\n    <div>\n      <Sapaan nama="Ana" />\n      <Sapaan nama="Bayu" />\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Dua paragraf berurutan",
              code: `const texts = Array.from(document.querySelectorAll("p")).map((p) => p.textContent.trim());
if (JSON.stringify(texts) !== JSON.stringify(["Halo, Ana!", "Halo, Bayu!"])) throw new Error("Dapat: " + JSON.stringify(texts));`,
            },
          ],
          hints: ["Satu komponen bisa dipakai berkali-kali.", "Beda atribut nama, beda hasil render."],
        },
      ],
    },
    {
      id: "react-2-2",
      slug: "destructuring-props",
      title: "Destructuring Props",
      summary: "Menulis props langsung sebagai parameter: ({ nama }).",
      order: 2,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Daripada menulis props.nama terus-menerus, destructure langsung di parameter fungsi:",
        },
        {
          type: "code",
          language: "jsx",
          code: `// cara lama
function Kartu(props) {
  return <p>{props.judul}</p>;
}

// destructuring
function Kartu({ judul, isi = "Kosong" }) {
  return (
    <div>
      <h3>{judul}</h3>
      <p>{isi}</p>
    </div>
  );
}

function App() {
  return <Kartu judul="Belajar" />;
}`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Default value",
          text: "isi = \"Kosong\" memberi nilai default bila prop tidak dikirim, sama seperti parameter default biasa.",
        },
      ],
      exercises: [
        {
          id: "react-2-2-ex1",
          title: "Destructure dua props",
          instructions:
            "Buat komponen `User({ nama, umur })` yang mengembalikan `<p>{nama} ({umur})</p>`, lalu render `<User nama=\"Yuda\" umur={17} />` di App.",
          starterCode: `function User({ nama, umur }) {\n  // TODO\n}\n\nfunction App() {\n  return <User nama="Yuda" umur={17} />;\n}\n`,
          solution: `function User({ nama, umur }) {\n  return <p>{nama} ({umur})</p>;\n}\n\nfunction App() {\n  return <User nama="Yuda" umur={17} />;\n}`,
          tests: [
            {
              id: "t1",
              name: "Teks profile",
              code: `const p = document.querySelector("p");
if (!p) throw new Error("Belum ada p.");
if (p.textContent.trim() !== "Yuda (17)") throw new Error("Dapat: " + JSON.stringify(p.textContent.trim()));`,
            },
          ],
          hints: ["Parameter fungsi bisa langsung { nama, umur }.", "Angka dikirim dengan {17}, string dengan kutip."],
        },
        {
          id: "react-2-2-ex2",
          title: "Default prop",
          instructions:
            "Buat `Tombol({ label = \"Klik\" })` yang mengembalikan `<button>{label}</button>`. Di App render `<Tombol />` tanpa prop.",
          starterCode: `function Tombol({ label = "Klik" }) {\n  // TODO\n}\n\nfunction App() {\n  return <Tombol />;\n}\n`,
          solution: `function Tombol({ label = "Klik" }) {\n  return <button>{label}</button>;\n}\n\nfunction App() {\n  return <Tombol />;\n}`,
          tests: [
            {
              id: "t1",
              name: "Default dipakai",
              code: `const btn = document.querySelector("button");
if (!btn) throw new Error("Belum ada button.");
if (btn.textContent.trim() !== "Klik") throw new Error("Default label harus 'Klik', dapat: " + JSON.stringify(btn.textContent.trim()));`,
            },
          ],
          hints: ["Default ditulis di destructuring: label = \"Klik\".", "Tanpa prop, default yang dipakai."],
        },
      ],
    },
    {
      id: "react-2-3",
      slug: "children",
      title: "Children",
      summary: "Isi di antara tag komponen sampai lewat props.children.",
      order: 3,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Apa pun yang kamu tulis di antara <Komponen> dan </Komponen> masuk ke props.children. Ini membuat komponen bisa membungkus konten apa saja.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function Panel({ children }) {
  return (
    <div className="panel">
      {children}
    </div>
  );
}

function App() {
  return (
    <Panel>
      <h1>Judul</h1>
      <p>Isi panel.</p>
    </Panel>
  );
}`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Mirip tag HTML",
          text: "Children membuat komponenmu terasa seperti elemen HTML biasa yang bisa diisi apa pun.",
        },
      ],
      exercises: [
        {
          id: "react-2-3-ex1",
          title: "Panel pembungkus",
          instructions:
            "Buat `Panel({ children })` yang mengembalikan `<div className=\"panel\">{children}</div>`, lalu di App isi dengan `<h1>Halo</h1>` dan `<p>Isi.</p>`.",
          starterCode: `function Panel({ children }) {\n  // TODO\n}\n\nfunction App() {\n  return <Panel>{/* TODO */}</Panel>;\n}\n`,
          solution: `function Panel({ children }) {\n  return <div className="panel">{children}</div>;\n}\n\nfunction App() {\n  return (\n    <Panel>\n      <h1>Halo</h1>\n      <p>Isi.</p>\n    </Panel>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Isi masuk ke panel",
              code: `const panel = document.querySelector("div.panel");
if (!panel) throw new Error("div.panel belum ada.");
if (panel.querySelector("h1")?.textContent.trim() !== "Halo") throw new Error("h1 harus di dalam panel.");
if (panel.querySelector("p")?.textContent.trim() !== "Isi.") throw new Error("p harus di dalam panel.");`,
            },
          ],
          hints: ["children adalah prop spesial berisi isi antar tag.", "Render dengan {children} di dalam JSX."],
        },
      ],
    },
    {
      id: "react-2-4",
      slug: "challenge-props",
      title: "Challenge: Props",
      summary: "Kartu profil yang menerima data lewat props.",
      order: 4,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Challenge penutup stage props: satu komponen kartu yang bisa dipakai berulang dengan data berbeda.",
        },
      ],
      exercises: [
        {
          id: "react-2-4-ex1",
          title: "Daftar anggota",
          instructions:
            "Buat `Member({ nama, peran })` yang mengembalikan `<li><strong>{nama}</strong>: {peran}</li>`, lalu di App render `<ul>` berisi `<Member nama=\"Rina\" peran=\"Frontend\" />` dan `<Member nama=\"Budi\" peran=\"Backend\" />`.",
          starterCode: `function Member({ nama, peran }) {\n  // TODO\n}\n\nfunction App() {\n  return (\n    <ul>\n      {/* TODO */}\n    </ul>\n  );\n}\n`,
          solution: `function Member({ nama, peran }) {\n  return (\n    <li>\n      <strong>{nama}</strong>: {peran}\n    </li>\n  );\n}\n\nfunction App() {\n  return (\n    <ul>\n      <Member nama="Rina" peran="Frontend" />\n      <Member nama="Budi" peran="Backend" />\n    </ul>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Dua li dengan strong",
              code: `const items = Array.from(document.querySelectorAll("ul li"));
if (items.length !== 2) throw new Error("Harus dua li, dapat: " + items.length);
const data = items.map((li) => [li.querySelector("strong")?.textContent.trim(), li.textContent.trim()]);
if (data[0][0] !== "Rina" || !data[0][1].includes("Frontend")) throw new Error("Item pertama salah: " + JSON.stringify(data[0]));
if (data[1][0] !== "Budi" || !data[1][1].includes("Backend")) throw new Error("Item kedua salah: " + JSON.stringify(data[1]));`,
            },
          ],
          hints: ["Member mengembalikan li.", "App membungkus dengan ul."],
        },
      ],
    },
  ],
};
