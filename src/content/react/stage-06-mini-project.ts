import type { Stage } from "@/lib/content/types";

/**
 * React Stage 6 · Mini Project
 * Counter lengkap, todo app, dan filter dengan statistik.
 */

export const reactStage6: Stage = {
  id: "react-stage-6",
  title: "Mini Project",
  description:
    "Tiga project penutup yang menggabungkan props, state, event, form, dan list menjadi aplikasi kecil yang utuh.",
  icon: "certificate-award",
  lessons: [
    {
      id: "react-6-1",
      slug: "project-counter",
      title: "Project: Counter",
      summary: "Tambah, kurang, dan reset dengan satu state.",
      order: 1,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Counter adalah project React klasik. Fokusnya: beberapa tombol mengubah satu state yang sama, dengan update berbasis nilai sebelumnya.",
        },
      ],
      exercises: [
        {
          id: "react-6-1-ex1",
          title: "Counter lengkap",
          instructions:
            "Buat state `count` mulai 0. Tiga tombol: `+` menambah 1, `-` mengurangi 1, `Reset` kembali 0. Tampilkan nilai di `<p>{count}</p>`.",
          starterCode: `function App() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>{count}</p>\n      {/* TODO: tiga tombol */}\n    </div>\n  );\n}\n`,
          solution: `function App() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>{count}</p>\n      <button onClick={() => setCount((c) => c + 1)}>+</button>\n      <button onClick={() => setCount((c) => c - 1)}>-</button>\n      <button onClick={() => setCount(0)}>Reset</button>\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Tambah dan kurang",
              code: `const buttons = Array.from(document.querySelectorAll("button"));
const plus = buttons.find((b) => b.textContent.trim() === "+");
const minus = buttons.find((b) => b.textContent.trim() === "-");
if (!plus || !minus) throw new Error("Butuh tombol + dan -.");
plus.click();
plus.click();
minus.click();
const p = document.querySelector("p");
if (p.textContent.trim() !== "1") throw new Error("Harus 1, dapat: " + JSON.stringify(p.textContent.trim()));`,
            },
            {
              id: "t2",
              name: "Reset ke nol",
              code: `const reset = Array.from(document.querySelectorAll("button")).find((b) => b.textContent.trim() === "Reset");
if (!reset) throw new Error("Butuh tombol Reset.");
reset.click();
const p = document.querySelector("p");
if (p.textContent.trim() !== "0") throw new Error("Reset harus 0, dapat: " + JSON.stringify(p.textContent.trim()));`,
            },
          ],
          hints: ["Pakai setCount((c) => c + 1) untuk aman.", "Reset cukup setCount(0)."],
        },
      ],
    },
    {
      id: "react-6-2",
      slug: "project-todo",
      title: "Project: Todo App",
      summary: "Tambah dan hapus item dari list state.",
      order: 2,
      xpReward: 60,
      theory: [
        {
          type: "paragraph",
          text: "Todo app menggabungkan controlled input, form submit, list map, dan update state immutable (tambah dan hapus).",
        },
      ],
      exercises: [
        {
          id: "react-6-2-ex1",
          title: "Tambah dan hapus todo",
          instructions:
            "Buat input terkontrol + form (tombol `Tambah`) yang menambahkan todo ke list dengan id unik. Tiap `<li>` punya tombol `Hapus` yang menghapus item tersebut.",
          starterCode: `function App() {\n  const [teks, setTeks] = useState("");\n  const [todos, setTodos] = useState([]);\n\n  function tambah(e) {\n    e.preventDefault();\n    // TODO\n  }\n\n  function hapus(id) {\n    // TODO: filter\n  }\n\n  return (\n    <div>\n      <form onSubmit={tambah}>\n        <input value={teks} onChange={(e) => setTeks(e.target.value)} />\n        <button type="submit">Tambah</button>\n      </form>\n      <ul />\n    </div>\n  );\n}\n`,
          solution: `function App() {\n  const [teks, setTeks] = useState("");\n  const [todos, setTodos] = useState([]);\n\n  function tambah(e) {\n    e.preventDefault();\n    if (!teks.trim()) return;\n    setTodos([...todos, { id: Date.now(), teks }]);\n    setTeks("");\n  }\n\n  function hapus(id) {\n    setTodos(todos.filter((t) => t.id !== id));\n  }\n\n  return (\n    <div>\n      <form onSubmit={tambah}>\n        <input value={teks} onChange={(e) => setTeks(e.target.value)} />\n        <button type="submit">Tambah</button>\n      </form>\n      <ul>\n        {todos.map((t) => (\n          <li key={t.id}>\n            {t.teks} <button onClick={() => hapus(t.id)}>Hapus</button>\n          </li>\n        ))}\n      </ul>\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Tambah satu todo",
              code: `const form = document.querySelector("form");
const input = document.querySelector("input");
if (!form || !input) throw new Error("Butuh form dan input.");
const items = () => Array.from(document.querySelectorAll("ul li")).map((li) => li.textContent.trim());
// Penjaga: hanya menambah bila list kosong, supaya retry tidak menggandakan item.
if (items().length === 0) {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
  setter.call(input, "Belajar");
  input.dispatchEvent(new Event("input", { bubbles: true }));
  form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }));
}
if (items().length !== 1) throw new Error("Harus 1 todo, dapat: " + JSON.stringify(items()));
if (!items()[0].includes("Belajar")) throw new Error("Todo harus 'Belajar', dapat: " + JSON.stringify(items()));`,
            },
            {
              id: "t2",
              name: "Hapus todo",
              code: `const items = () => Array.from(document.querySelectorAll("ul li")).map((li) => li.textContent.trim());
if (items().length > 1) throw new Error("Terlalu banyak todo sebelum hapus: " + items().length);
// Klik Hapus idempoten: menghapus id yang sama dua kali hasilnya tetap 0.
if (items().length === 1) document.querySelector("ul li button")?.click();
if (items().length !== 0) throw new Error("Item harus terhapus, sisa: " + items().length);`,
            },
          ],
          hints: [
            "Tambah: setTodos([...todos, { id: Date.now(), teks }]).",
            "Hapus: filter item dengan id berbeda.",
            "key={t.id} stabil per item.",
          ],
        },
      ],
    },
    {
      id: "react-6-3",
      slug: "project-filter-stats",
      title: "Project: Filter dan Statistik",
      summary: "Project penutup: filter list dan hitung ringkasannya.",
      order: 3,
      xpReward: 65,
      theory: [
        {
          type: "paragraph",
          text: "Project terakhir menggabungkan semuanya: list data, filter berdasarkan input, dan statistik yang dihitung dari hasil filter. Setelah ini kamu siap membangun aplikasi React sendiri.",
        },
        {
          type: "callout",
          tone: "success",
          title: "Selamat",
          text: "Kalau stage ini selesai, path React kamu tamat. Sertifikat terbuka di dashboard.",
        },
      ],
      exercises: [
        {
          id: "react-6-3-ex1",
          title: "Filter dan hitung",
          instructions:
            "Diberikan `siswa = [{ id: 1, nama: \"Rina\", nilai: 90 }, { id: 2, nama: \"Budi\", nilai: 60 }, { id: 3, nama: \"Ale\", nilai: 80 }]`. Input pencarian menyaring nama (case-insensitive), tampilkan `<li key={s.id}>{s.nama}: {s.nilai}</li>`, dan `<p>Total: {hasil.length} siswa</p>`.",
          starterCode: `function App() {\n  const siswa = [\n    { id: 1, nama: "Rina", nilai: 90 },\n    { id: 2, nama: "Budi", nilai: 60 },\n    { id: 3, nama: "Ale", nilai: 80 },\n  ];\n  const [q, setQ] = useState("");\n\n  // TODO: filter\n\n  return (\n    <div>\n      <input value={q} onChange={(e) => setQ(e.target.value)} />\n      <p />\n      <ul />\n    </div>\n  );\n}\n`,
          solution: `function App() {\n  const siswa = [\n    { id: 1, nama: "Rina", nilai: 90 },\n    { id: 2, nama: "Budi", nilai: 60 },\n    { id: 3, nama: "Ale", nilai: 80 },\n  ];\n  const [q, setQ] = useState("");\n\n  const hasil = siswa.filter((s) => s.nama.toLowerCase().includes(q.toLowerCase()));\n\n  return (\n    <div>\n      <input value={q} onChange={(e) => setQ(e.target.value)} />\n      <p>Total: {hasil.length} siswa</p>\n      <ul>\n        {hasil.map((s) => (\n          <li key={s.id}>\n            {s.nama}: {s.nilai}\n          </li>\n        ))}\n      </ul>\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Awal semua tampil",
              code: `const items = Array.from(document.querySelectorAll("li")).map((li) => li.textContent.trim());
if (items.length !== 3) throw new Error("Awal harus 3 siswa, dapat: " + JSON.stringify(items));
const p = document.querySelector("p");
if (!p || p.textContent.trim() !== "Total: 3 siswa") throw new Error("Paragraf total salah: " + JSON.stringify(p && p.textContent.trim()));`,
            },
            {
              id: "t2",
              name: "Filter menyaring",
              code: `const input = document.querySelector("input");
const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
setter.call(input, "ri");
input.dispatchEvent(new Event("input", { bubbles: true }));
const items = Array.from(document.querySelectorAll("li")).map((li) => li.textContent.trim());
if (items.length !== 1 || !items[0].includes("Rina")) throw new Error("Filter 'ri' harus menyisakan Rina, dapat: " + JSON.stringify(items));
const p = document.querySelector("p");
if (p.textContent.trim() !== "Total: 1 siswa") throw new Error("Total harus ikut terfilter: " + JSON.stringify(p.textContent.trim()));`,
            },
          ],
          hints: [
            "Hitung hasil filter sekali di variabel, pakai untuk list dan total.",
            "toLowerCase di dua sisi perbandingan.",
          ],
        },
      ],
    },
  ],
};
