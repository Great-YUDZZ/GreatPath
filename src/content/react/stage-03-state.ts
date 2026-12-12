import type { Stage } from "@/lib/content/types";

/**
 * React Stage 3 · State
 * useState, update berbasis state lama, state vs variabel biasa, challenge toggle.
 */

export const reactStage3: Stage = {
  id: "react-stage-3",
  title: "State",
  description:
    "Membuat komponen yang berubah: useState, update berbasis nilai sebelumnya, dan kenapa variabel biasa tidak cukup.",
  icon: "filter-sliders",
  lessons: [
    {
      id: "react-3-1",
      slug: "usestate-dasar",
      title: "useState Dasar",
      summary: "Menyimpan nilai yang berubah dan memicu render ulang.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "State adalah memori komponen. useState mengembalikan nilai saat ini dan fungsi untuk mengubahnya. Saat state berubah, komponen dirender ulang.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function App() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Nilai: {count}</p>
      <button onClick={() => setCount(count + 1)}>Tambah</button>
    </div>
  );
}`,
        },
        {
          type: "list",
          items: [
            "useState(nilaiAwal) mengembalikan [nilai, setter].",
            "Setter memicu render ulang dengan nilai baru.",
            "Jangan mengubah state langsung (count = 5), selalu lewat setter.",
          ],
        },
        {
          type: "callout",
          tone: "info",
          title: "Hook",
          text: "useState adalah hook. Hook hanya boleh dipanggil di level atas komponen fungsi, bukan di dalam if atau loop.",
        },
      ],
      exercises: [
        {
          id: "react-3-1-ex1",
          title: "Counter naik",
          instructions:
            "Buat `App` dengan `const [count, setCount] = useState(0)`, tampilkan `<p>Nilai: {count}</p>`, dan `<button onClick={() => setCount(count + 1)}>Tambah</button>`.",
          starterCode: `function App() {\n  const [count, setCount] = useState(0);\n\n  return (\n    // TODO\n    <div />\n  );\n}\n`,
          solution: `function App() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div>\n      <p>Nilai: {count}</p>\n      <button onClick={() => setCount(count + 1)}>Tambah</button>\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Awal 0",
              code: `const p = document.querySelector("p");
if (!p) throw new Error("Belum ada p.");
if (p.textContent.trim() !== "Nilai: 0") throw new Error("Harus 'Nilai: 0', dapat: " + JSON.stringify(p.textContent.trim()));`,
            },
            {
              id: "t2",
              name: "Klik menambah jadi 1",
              code: `const btn = document.querySelector("button");
if (!btn) throw new Error("Belum ada button.");
btn.click();
const p = document.querySelector("p");
if (p.textContent.trim() !== "Nilai: 1") throw new Error("Setelah klik harus 'Nilai: 1', dapat: " + JSON.stringify(p.textContent.trim()));`,
            },
          ],
          hints: ["Tampilkan count di dalam p.", "onClick menerima fungsi: () => setCount(count + 1)."],
        },
      ],
    },
    {
      id: "react-3-2",
      slug: "update-state-sebelumnya",
      title: "Update Berbasis State Sebelumnya",
      summary: "Kenapa setCount(c => c + 1) lebih aman dari setCount(count + 1).",
      order: 2,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Kalau nilai baru bergantung pada nilai lama, berikan fungsi ke setter. React akan memanggilnya dengan state terbaru.",
        },
        {
          type: "code",
          language: "jsx",
          code: `// kurang aman bila dipanggil berkali-kali cepat
setCount(count + 1);

// aman: selalu memakai nilai terbaru
setCount((c) => c + 1);`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Contoh masalahnya",
          text: "setCount(count + 1) dua kali berturut-turut hanya menambah 1, karena keduanya membaca count yang sama. Dengan fungsi, hasilnya +2.",
        },
      ],
      exercises: [
        {
          id: "react-3-2-ex1",
          title: "Tambah dua sekaligus",
          instructions:
            "Buat counter dengan satu tombol `+2` yang memanggil `setCount((c) => c + 1)` DUA kali di dalam handler yang sama.",
          starterCode: `function App() {\n  const [count, setCount] = useState(0);\n\n  function tambahDua() {\n    // TODO: dua kali setCount((c) => c + 1)\n  }\n\n  return (\n    <div>\n      <p>{count}</p>\n      <button onClick={tambahDua}>+2</button>\n    </div>\n  );\n}\n`,
          solution: `function App() {\n  const [count, setCount] = useState(0);\n\n  function tambahDua() {\n    setCount((c) => c + 1);\n    setCount((c) => c + 1);\n  }\n\n  return (\n    <div>\n      <p>{count}</p>\n      <button onClick={tambahDua}>+2</button>\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Klik +2 menjadi 2",
              code: `const btn = document.querySelector("button");
if (!btn) throw new Error("Belum ada button.");
btn.click();
const p = document.querySelector("p");
if (p.textContent.trim() !== "2") throw new Error("Harus 2 setelah satu klik, dapat: " + JSON.stringify(p.textContent.trim()));`,
            },
          ],
          hints: ["Dua panggilan setter dengan fungsi masing-masing menambah 1.", "Jangan pakai setCount(count + 1) dua kali."],
        },
      ],
    },
    {
      id: "react-3-3",
      slug: "state-vs-variabel",
      title: "State vs Variabel Biasa",
      summary: "Variabel biasa berubah tapi UI tidak ikut berubah.",
      order: 3,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Mengubah variabel biasa tidak memicu render ulang. Itulah alasan state perlu: React tahu kapan harus menggambar ulang.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function App() {
  let biasa = 0;
  const [state, setState] = useState(0);

  return (
    <div>
      <p>biasa: {biasa}</p>
      <p>state: {state}</p>
      <button onClick={() => { biasa = biasa + 1; }}>Ubah biasa</button>
      <button onClick={() => setState(state + 1)}>Ubah state</button>
    </div>
  );
}`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Kesimpulan",
          text: "Data yang mempengaruhi tampilan harus hidup di state. Variabel biasa cocok untuk nilai sementara di dalam render.",
        },
      ],
      exercises: [
        {
          id: "react-3-3-ex1",
          title: "Buktikan bedanya",
          instructions:
            "Buat dua tombol dan dua paragraf: satu untuk variabel `biasa` (tidak akan berubah di layar) dan satu untuk state. Klik keduanya lewat test: paragraf state berubah, paragraf biasa tetap.",
          starterCode: `function App() {\n  let biasa = 0;\n  const [state, setState] = useState(0);\n\n  return (\n    <div>\n      <p id="biasa">biasa: {biasa}</p>\n      <p id="state">state: {state}</p>\n      <button onClick={() => { biasa += 1; }}>Ubah biasa</button>\n      <button onClick={() => setState(state + 1)}>Ubah state</button>\n    </div>\n  );\n}\n`,
          solution: `function App() {\n  let biasa = 0;\n  const [state, setState] = useState(0);\n\n  return (\n    <div>\n      <p id="biasa">biasa: {biasa}</p>\n      <p id="state">state: {state}</p>\n      <button onClick={() => { biasa += 1; }}>Ubah biasa</button>\n      <button onClick={() => setState(state + 1)}>Ubah state</button>\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "State berubah, variabel biasa tidak tampil berubah",
              code: `const buttons = Array.from(document.querySelectorAll("button"));
if (buttons.length < 2) throw new Error("Butuh dua tombol.");
buttons[0].click();
buttons[1].click();
const biasa = document.querySelector("#biasa").textContent.trim();
const state = document.querySelector("#state").textContent.trim();
if (state !== "state: 1") throw new Error("State harus jadi 1, dapat: " + JSON.stringify(state));
if (biasa !== "biasa: 0") throw new Error("Variabel biasa tidak boleh tampil berubah (render ulang mereset ke 0), dapat: " + JSON.stringify(biasa));`,
            },
          ],
          hints: ["Klik tombol biasa memang mengubah variabel, tapi layar tidak dirender ulang.", "Setelah klik tombol state, render ulang membuat variabel biasa kembali 0."],
        },
      ],
    },
    {
      id: "react-3-4",
      slug: "challenge-toggle",
      title: "Challenge: Toggle",
      summary: "Buka tutup panel dengan state boolean.",
      order: 4,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Pola toggle dengan state boolean adalah latihan state paling berguna: buka/tutup panel, dark mode, show password.",
        },
      ],
      exercises: [
        {
          id: "react-3-4-ex1",
          title: "Panel buka tutup",
          instructions:
            "Buat `App` dengan `const [open, setOpen] = useState(false)`. Render tombol berteks `Buka`/`Tutup` (berganti sesuai state) yang membalik state, dan paragraf `<p>Isi panel</p>` hanya tampil saat open true.",
          starterCode: `function App() {\n  const [open, setOpen] = useState(false);\n\n  return (\n    <div>\n      {/* TODO: tombol toggle dan panel */}\n    </div>\n  );\n}\n`,
          solution: `function App() {\n  const [open, setOpen] = useState(false);\n\n  return (\n    <div>\n      <button onClick={() => setOpen(!open)}>{open ? "Tutup" : "Buka"}</button>\n      {open ? <p>Isi panel</p> : null}\n    </div>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Awal tertutup",
              code: `const btn = document.querySelector("button");
if (!btn) throw new Error("Belum ada button.");
if (btn.textContent.trim() !== "Buka") throw new Error("Tombol awal harus 'Buka', dapat: " + JSON.stringify(btn.textContent.trim()));
if (document.querySelector("p")) throw new Error("Panel harus tertutup di awal.");`,
            },
            {
              id: "t2",
              name: "Klik membuka",
              code: `const btn = document.querySelector("button");
btn.click();
const p = document.querySelector("p");
if (!p || p.textContent.trim() !== "Isi panel") throw new Error("Setelah klik, panel harus tampil.");
if (btn.textContent.trim() !== "Tutup") throw new Error("Tombol harus berubah 'Tutup', dapat: " + JSON.stringify(btn.textContent.trim()));`,
            },
          ],
          hints: ["setOpen(!open) membalik nilai boolean.", "{open ? <p>...</p> : null} menampilkan bersyarat."],
        },
      ],
    },
  ],
};
