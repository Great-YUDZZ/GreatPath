import type { Stage } from "@/lib/content/types";

/**
 * React Stage 4 · Event dan Form
 * onClick, controlled input, submit, challenge form.
 */

export const reactStage4: Stage = {
  id: "react-stage-4",
  title: "Event dan Form",
  description:
    "Menangani interaksi: klik, input terkontrol, submit form, dan pola form yang aman.",
  icon: "terminal-cli",
  lessons: [
    {
      id: "react-4-1",
      slug: "onclick",
      title: "onClick",
      summary: "Menempelkan handler dan memanggilnya dengan benar.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Event di React ditulis camelCase dan menerima fungsi: onClick, onChange, onSubmit. Di JSX, berikan fungsi, BUKAN hasil pemanggilannya.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function App() {
  const [pesan, setPesan] = useState("");

  return (
    <div>
      <button onClick={() => setPesan("Halo!")}>Sapa</button>
      <p>{pesan}</p>
    </div>
  );
}`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Kesalahan klasik",
          text: "onClick={setPesan(\"Halo\")} langsung memanggil saat render. Yang benar: onClick={() => setPesan(\"Halo\")}.",
        },
      ],
      exercises: [
        {
          id: "react-4-1-ex1",
          title: "Tombol menghitung",
          instructions:
            "Buat state `klik` mulai 0. Tombol berteks `Klik` menambah 1 setiap diklik, dan paragraf menampilkan `Diklik: {klik} kali`.",
          starterCode: `function App() {\n  const [klik, setKlik] = useState(0);\n\n  return (\n    <div>\n      {/* TODO: tombol dan paragraf */}\n    </div>\n  );\n}\n`,
          solution: `function App() {\n  const [klik, setKlik] = useState(0);\n\n  return (\n    <div>\n      <button onClick={() => setKlik(klik + 1)}>Klik</button>\n      <p>Diklik: {klik} kali</p>\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Klik menambah",
              code: `const btn = document.querySelector("button");
if (!btn) throw new Error("Belum ada button.");
btn.click();
const p = document.querySelector("p");
if (!p || p.textContent.trim() !== "Diklik: 1 kali") throw new Error("Dapat: " + JSON.stringify(p && p.textContent.trim()));`,
            },
          ],
          hints: ["onClick menerima arrow function.", "Tampilkan state di paragraf."],
        },
      ],
    },
    {
      id: "react-4-2",
      slug: "controlled-input",
      title: "Controlled Input",
      summary: "value + onChange supaya state jadi sumber kebenaran.",
      order: 2,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Input terkontrol menampilkan value dari state, dan setiap ketikan memperbarui state lewat onChange. Satu sumber kebenaran, mudah divalidasi.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function App() {
  const [nama, setNama] = useState("");

  return (
    <div>
      <input value={nama} onChange={(e) => setNama(e.target.value)} />
      <p>Halo, {nama || "stranger"}!</p>
    </div>
  );
}`,
        },
        {
          type: "list",
          items: [
            "`e.target.value` berisi isi input terbaru.",
            "Tanpa onChange, input terkunci karena value tidak pernah berubah.",
            "`nama || \"stranger\"` memakai default saat kosong.",
          ],
        },
      ],
      exercises: [
        {
          id: "react-4-2-ex1",
          title: "Echo input",
          instructions:
            "Buat input terkontrol (state `teks`) dan paragraf yang menampilkan isi input apa adanya. Kosong di awal.",
          starterCode: `function App() {\n  const [teks, setTeks] = useState("");\n\n  return (\n    <div>\n      {/* TODO: input dan p */}\n    </div>\n  );\n}\n`,
          solution: `function App() {\n  const [teks, setTeks] = useState("");\n\n  return (\n    <div>\n      <input value={teks} onChange={(e) => setTeks(e.target.value)} />\n      <p>{teks}</p>\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Mengetik memperbarui paragraf",
              code: `const input = document.querySelector("input");
if (!input) throw new Error("Belum ada input.");
const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
setter.call(input, "belajar");
input.dispatchEvent(new Event("input", { bubbles: true }));
const p = document.querySelector("p");
if (!p || p.textContent.trim() !== "belajar") throw new Error("Dapat: " + JSON.stringify(p && p.textContent.trim()));`,
            },
          ],
          hints: ["value={teks} onChange={(e) => setTeks(e.target.value)}.", "Paragraf menampilkan {teks}."],
        },
      ],
    },
    {
      id: "react-4-3",
      slug: "form-submit",
      title: "Form Submit",
      summary: "preventDefault dan mengambil data form lewat state.",
      order: 3,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Form HTML reload halaman saat disubmit. Di React, selalau panggil event.preventDefault() lalu proses datanya sendiri.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function App() {
  const [nama, setNama] = useState("");
  const [daftar, setDaftar] = useState([]);

  function tambah(e) {
    e.preventDefault();
    if (!nama.trim()) return;
    setDaftar([...daftar, nama]);
    setNama("");
  }

  return (
    <form onSubmit={tambah}>
      <input value={nama} onChange={(e) => setNama(e.target.value)} />
      <button type="submit">Tambah</button>
      <ul>
        {daftar.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </form>
  );
}`,
        },
        {
          type: "callout",
          tone: "info",
          title: "Immutability",
          text: "Jangan daftar.push(nama). Buat array baru: [...daftar, nama], supaya React tahu ada perubahan.",
        },
      ],
      exercises: [
        {
          id: "react-4-3-ex1",
          title: "Tambah nama",
          instructions:
            "Buat form dengan input terkontrol dan tombol `Tambah`. Saat submit, nama masuk ke list (`<li>`), lalu input dikosongkan.",
          starterCode: `function App() {\n  const [nama, setNama] = useState("");\n  const [daftar, setDaftar] = useState([]);\n\n  function tambah(e) {\n    // TODO: preventDefault, tambah ke list, kosongkan input\n  }\n\n  return (\n    <form onSubmit={tambah}>\n      <input value={nama} onChange={(e) => setNama(e.target.value)} />\n      <button type="submit">Tambah</button>\n      <ul />\n    </form>\n  );\n}\n`,
          solution: `function App() {\n  const [nama, setNama] = useState("");\n  const [daftar, setDaftar] = useState([]);\n\n  function tambah(e) {\n    e.preventDefault();\n    if (!nama.trim()) return;\n    setDaftar([...daftar, nama]);\n    setNama("");\n  }\n\n  return (\n    <form onSubmit={tambah}>\n      <input value={nama} onChange={(e) => setNama(e.target.value)} />\n      <button type="submit">Tambah</button>\n      <ul>\n        {daftar.map((item) => (\n          <li key={item}>{item}</li>\n        ))}\n      </ul>\n    </form>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Submit menambah satu item",
              code: `const form = document.querySelector("form");
const input = document.querySelector("input");
if (!form || !input) throw new Error("Butuh form dan input.");
const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
setter.call(input, "Belajar");
input.dispatchEvent(new Event("input", { bubbles: true }));
form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
const items = Array.from(document.querySelectorAll("li")).map((li) => li.textContent.trim());
if (JSON.stringify(items) !== JSON.stringify(["Belajar"])) throw new Error("Dapat: " + JSON.stringify(items));`,
            },
            {
              id: "t2",
              name: "Input dikosongkan",
              code: `const input = document.querySelector("input");
if (input.value !== "") throw new Error("Input harus kosong setelah submit, dapat: " + JSON.stringify(input.value));`,
            },
          ],
          hints: [
            "e.preventDefault() di awal handler.",
            "Set list baru dengan [...daftar, nama], lalu setNama(\"\").",
          ],
        },
      ],
    },
    {
      id: "react-4-4",
      slug: "challenge-event",
      title: "Challenge: Filter Ketikan",
      summary: "Input terkontrol yang menyaring daftar secara langsung.",
      order: 4,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Gabungkan controlled input dengan list: user mengetik, daftar langsung menyaring. Pola pencarian paling dasar.",
        },
      ],
      exercises: [
        {
          id: "react-4-4-ex1",
          title: "Cari buah",
          instructions:
            "Diberikan `buah = [\"apel\", \"jeruk\", \"pisang\"]`. Buat input pencarian (state `q`) dan tampilkan `<li>` hanya buah yang mengandung isi pencarian (case-insensitive).",
          starterCode: `function App() {\n  const buah = ["apel", "jeruk", "pisang"];\n  const [q, setQ] = useState("");\n\n  // TODO: filter\n\n  return (\n    <div>\n      <input value={q} onChange={(e) => setQ(e.target.value)} />\n      <ul />\n    </div>\n  );\n}\n`,
          solution: `function App() {\n  const buah = ["apel", "jeruk", "pisang"];\n  const [q, setQ] = useState("");\n\n  const hasil = buah.filter((b) => b.toLowerCase().includes(q.toLowerCase()));\n\n  return (\n    <div>\n      <input value={q} onChange={(e) => setQ(e.target.value)} />\n      <ul>\n        {hasil.map((b) => (\n          <li key={b}>{b}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Awal tiga item",
              code: `if (document.querySelectorAll("li").length !== 3) throw new Error("Awal harus 3 item.");`,
            },
            {
              id: "t2",
              name: "Mengetik menyaring",
              code: `const input = document.querySelector("input");
const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
setter.call(input, "an");
input.dispatchEvent(new Event("input", { bubbles: true }));
const items = Array.from(document.querySelectorAll("li")).map((li) => li.textContent.trim());
if (JSON.stringify(items) !== JSON.stringify(["pisang"])) throw new Error("Kata 'an' harus menyisakan pisang, dapat: " + JSON.stringify(items));`,
            },
          ],
          hints: [
            "includes mengecek substring.",
            "lowerCase kedua sisi supaya tidak peka huruf.",
            "filter tidak mengubah array asli.",
          ],
        },
      ],
    },
  ],
};
