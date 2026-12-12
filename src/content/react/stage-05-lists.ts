import type { Stage } from "@/lib/content/types";

/**
 * React Stage 5 · List dan Conditional
 * map + key, ternary, &&, challenge filter.
 */

export const reactStage5: Stage = {
  id: "react-stage-5",
  title: "List dan Conditional",
  description:
    "Merender banyak elemen dengan map dan key, lalu menampilkan sesuatu sesuai kondisi dengan ternary dan &&.",
  icon: "roadmap-path",
  lessons: [
    {
      id: "react-5-1",
      slug: "map-dan-key",
      title: "map dan key",
      summary: "Merender list data dan kenapa key wajib stabil.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Di JSX kamu tidak bisa menulis loop biasa untuk menghasilkan elemen. Gunakan map yang mengembalikan array elemen, dan beri setiap elemen prop key yang unik.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function App() {
  const skills = ["HTML", "CSS", "React"];

  return (
    <ul>
      {skills.map((skill) => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  );
}`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Jangan pakai index kalau bisa",
          text: "key dari index bermasalah saat list berubah urutan atau dihapus. Pakai id atau nilai unik yang stabil.",
        },
      ],
      exercises: [
        {
          id: "react-5-1-ex1",
          title: "Render angka",
          instructions:
            "Diberikan `angka = [3, 1, 4]`. Render `<ul>` berisi `<li>` untuk tiap angka dengan key yang tepat.",
          starterCode: `function App() {\n  const angka = [3, 1, 4];\n\n  return <ul>{/* TODO: map */}</ul>;\n}\n`,
          solution: `function App() {\n  const angka = [3, 1, 4];\n\n  return (\n    <ul>\n      {angka.map((n) => (\n        <li key={n}>{n}</li>\n      ))}\n    </ul>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Tiga li berurutan",
              code: `const items = Array.from(document.querySelectorAll("li")).map((li) => li.textContent.trim());
if (JSON.stringify(items) !== JSON.stringify(["3", "1", "4"])) throw new Error("Dapat: " + JSON.stringify(items));`,
            },
          ],
          hints: ["map mengembalikan array JSX.", "key={n} karena angkanya unik di contoh ini."],
        },
      ],
    },
    {
      id: "react-5-2",
      slug: "ternary",
      title: "Ternary di JSX",
      summary: "Kondisi ? tampil : sembunyi.",
      order: 2,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "if tidak bisa ditulis langsung di dalam JSX, tapi ekspresi ternary bisa: kondisi ? nilaiBenar : nilaiSalah.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function App() {
  const [login, setLogin] = useState(false);

  return (
    <div>
      <p>{login ? "Selamat datang!" : "Silakan masuk."}</p>
      <button onClick={() => setLogin(!login)}>
        {login ? "Keluar" : "Masuk"}
      </button>
    </div>
  );
}`,
        },
      ],
      exercises: [
        {
          id: "react-5-2-ex1",
          title: "Status kelulusan",
          instructions:
            "Diberikan `nilai = 80`. Tampilkan `<p>Lulus</p>` bila nilai >= 75, selain itu `<p>Coba lagi</p>` memakai ternary.",
          starterCode: `function App() {\n  const nilai = 80;\n\n  return <div>{/* TODO: ternary */}</div>;\n}\n`,
          solution: `function App() {\n  const nilai = 80;\n\n  return <div>{nilai >= 75 ? <p>Lulus</p> : <p>Coba lagi</p>}</div>;\n}`,
          tests: [
            {
              id: "t1",
              name: "Menampilkan Lulus",
              code: `const p = document.querySelector("p");
if (!p || p.textContent.trim() !== "Lulus") throw new Error("Harus 'Lulus', dapat: " + JSON.stringify(p && p.textContent.trim()));`,
            },
          ],
          hints: ["Ternary bisa mengembalikan elemen JSX.", "nilai >= 75 ? <p>Lulus</p> : <p>Coba lagi</p>"],
        },
      ],
    },
    {
      id: "react-5-3",
      slug: "and-rendering",
      title: "Rendering dengan &&",
      summary: "Tampilkan elemen hanya jika kondisi true.",
      order: 3,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Kalau tidak ada alternatif 'else', gunakan &&: kondisi && <Elemen />. Bila kondisi false, tidak ada yang dirender.",
        },
        {
          type: "code",
          language: "jsx",
          code: `function App() {
  const [tampil, setTampil] = useState(false);

  return (
    <div>
      <button onClick={() => setTampil(!tampil)}>Toggle</button>
      {tampil && <p>Muncul!</p>}
    </div>
  );
}`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "Hati-hati angka 0",
          text: "{count && <p/>} akan merender teks 0 saat count = 0. Pakai {count > 0 && <p/>} untuk aman.",
        },
      ],
      exercises: [
        {
          id: "react-5-3-ex1",
          title: "Pesan jika kosong",
          instructions:
            "Diberikan `items = []`. Tampilkan `<p>Daftar kosong</p>` hanya jika items.length === 0 memakai &&.",
          starterCode: `function App() {\n  const items = [];\n\n  return <div>{/* TODO */}</div>;\n}\n`,
          solution: `function App() {\n  const items = [];\n\n  return <div>{items.length === 0 && <p>Daftar kosong</p>}</div>;\n}`,
          tests: [
            {
              id: "t1",
              name: "Pesan tampil",
              code: `const p = document.querySelector("p");
if (!p || p.textContent.trim() !== "Daftar kosong") throw new Error("Pesan harus tampil.");`,
            },
          ],
          hints: ["items.length === 0 && <p>...</p>", "Gunakan perbandingan, bukan angka langsung."],
        },
      ],
    },
    {
      id: "react-5-4",
      slug: "challenge-list",
      title: "Challenge: Daftar Tugas",
      summary: "List dengan status selesai dan tombol per item.",
      order: 4,
      xpReward: 55,
      theory: [
        {
          type: "paragraph",
          text: "Gabungkan list, key, dan conditional: daftar tugas dengan item yang bisa ditandai selesai.",
        },
      ],
      exercises: [
        {
          id: "react-5-4-ex1",
          title: "Tandai selesai",
          instructions:
            "Diberikan state `tugas = [{ id: 1, teks: \"Belajar\", selesai: false }]`. Render tiap tugas sebagai `<li>` berisi teks dan tombol `Selesai`. Saat tombol diklik, tugas itu berubah selesai dan teksnya diberi `(selesai)`.",
          starterCode: `function App() {\n  const [tugas, setTugas] = useState([{ id: 1, teks: "Belajar", selesai: false }]);\n\n  function tandai(id) {\n    // TODO: update immutable\n  }\n\n  return (\n    <ul>\n      {/* TODO: map tugas */}\n    </ul>\n  );\n}\n`,
          solution: `function App() {\n  const [tugas, setTugas] = useState([{ id: 1, teks: "Belajar", selesai: false }]);\n\n  function tandai(id) {\n    setTugas(tugas.map((t) => (t.id === id ? { ...t, selesai: true } : t)));\n  }\n\n  return (\n    <ul>\n      {tugas.map((t) => (\n        <li key={t.id}>\n          {t.teks} {t.selesai ? "(selesai)" : ""}\n          <button onClick={() => tandai(t.id)}>Selesai</button>\n        </li>\n      ))}\n    </ul>\n  );\n}`,
          tests: [
            {
              id: "t1",
              name: "Awal belum selesai",
              code: `const li = document.querySelector("li");
if (!li) throw new Error("Belum ada li.");
if (li.textContent.includes("(selesai)")) throw new Error("Awalnya belum selesai.");`,
            },
            {
              id: "t2",
              name: "Klik menandai selesai",
              code: `const btn = document.querySelector("li button");
if (!btn) throw new Error("Butuh tombol di li.");
btn.click();
const li = document.querySelector("li");
if (!li.textContent.includes("(selesai)")) throw new Error("Setelah klik harus ada tanda (selesai), dapat: " + JSON.stringify(li.textContent.trim()));`,
            },
          ],
          hints: [
            "map untuk update item yang cocok: t.id === id ? { ...t, selesai: true } : t",
            "Spread { ...t } membuat object baru, bukan mengubah lama.",
          ],
        },
      ],
    },
  ],
};
