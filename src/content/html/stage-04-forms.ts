import type { Stage } from "@/lib/content/types";

/**
 * HTML Stage 4 · Form
 * form, label, tipe input, textarea, select, button, validasi.
 */

export const htmlStage4: Stage = {
  id: "html-stage-4",
  title: "Form",
  description:
    "Membuat form yang bisa dipakai: label yang benar, berbagai tipe input, textarea, select, tombol, dan atribut validasi bawaan.",
  icon: "filter-sliders",
  lessons: [
    {
      id: "html-4-1",
      slug: "form-dan-label",
      title: "Form dan Label",
      summary: "Struktur form dan kenapa label wajib terhubung ke input.",
      order: 1,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Form membungkus input dan tombol. Setiap input sebaiknya punya label yang terhubung lewat `for` (di HTML) yang sama dengan `id` input.",
        },
        {
          type: "code",
          language: "html",
          code: `<form>
  <label for="nama">Nama</label>
  <input id="nama" name="nama" type="text" />

  <button type="submit">Kirim</button>
</form>`,
        },
        {
          type: "list",
          items: [
            "`for` pada label == `id` pada input.",
            "`name` adalah nama data yang dikirim saat form disubmit.",
            "Tanpa label, screen reader tidak tahu input itu untuk apa.",
          ],
        },
      ],
      exercises: [
        {
          id: "html-4-1-ex1",
          title: "Input bernama",
          instructions:
            'Buat `<form>` berisi `<label for="email">Email</label>`, `<input id="email" name="email" type="email" />`, dan `<button type="submit">Kirim</button>`.',
          starterCode: `<form>\n  <!-- TODO -->\n</form>\n`,
          solution: `<form>\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" />\n  <button type="submit">Kirim</button>\n</form>`,
          tests: [
            {
              id: "t1",
              name: "Label terhubung ke input",
              code: `const label = document.querySelector("label");
const input = document.querySelector("input");
if (!label || !input) throw new Error("Butuh label dan input.");
if (label.getAttribute("for") !== "email") throw new Error("label for harus 'email'.");
if (input.id !== "email") throw new Error("input id harus 'email'.");
if (input.getAttribute("name") !== "email") throw new Error("input name harus 'email'.");
if (input.type !== "email") throw new Error("input type harus email.");`,
            },
            {
              id: "t2",
              name: "Tombol submit",
              code: `const btn = document.querySelector("form button");
if (!btn) throw new Error("Butuh button di dalam form.");
if (btn.getAttribute("type") !== "submit") throw new Error("button type harus submit.");
if (btn.textContent.trim() !== "Kirim") throw new Error("Teks tombol harus 'Kirim'.");`,
            },
          ],
          hints: ["for dan id harus sama persis.", "button default di form adalah submit, tapi tulis eksplisit lebih jelas."],
        },
      ],
    },
    {
      id: "html-4-2",
      slug: "tipe-input",
      title: "Tipe Input",
      summary: "text, email, number, password, checkbox, radio.",
      order: 2,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Atribut type menentukan perilaku input: keyboard mobile yang muncul, validasi bawaan, dan tampilan kontrol.",
        },
        {
          type: "code",
          language: "html",
          code: `<input type="text" placeholder="Nama lengkap" />
<input type="email" placeholder="Email" />
<input type="number" min="1" max="100" />
<input type="password" />
<input type="date" />

<label><input type="checkbox" /> Setuju</label>

<label><input type="radio" name="gender" value="l" /> Laki-laki</label>
<label><input type="radio" name="gender" value="p" /> Perempuan</label>`,
        },
        {
          type: "list",
          items: [
            "`email` dan `number` otomatis divalidasi browser.",
            "`checkbox` untuk pilihan bebas (boleh banyak).",
            "`radio` dengan `name` sama berarti pilih satu saja.",
          ],
        },
      ],
      exercises: [
        {
          id: "html-4-2-ex1",
          title: "Input sesuai kebutuhan",
          instructions:
            "Buat tiga input: email dengan placeholder `Email kamu`, angka dengan min 1 dan max 10, dan password.",
          starterCode: `<!-- TODO: tiga input -->\n`,
          solution: `<input type="email" placeholder="Email kamu" />\n<input type="number" min="1" max="10" />\n<input type="password" />`,
          tests: [
            {
              id: "t1",
              name: "Email dengan placeholder",
              code: `const email = document.querySelector('input[type="email"]');
if (!email) throw new Error("Butuh input type email.");
if (email.getAttribute("placeholder") !== "Email kamu") throw new Error("placeholder salah.");`,
            },
            {
              id: "t2",
              name: "Number min max",
              code: `const num = document.querySelector('input[type="number"]');
if (!num) throw new Error("Butuh input number.");
if (num.getAttribute("min") !== "1" || num.getAttribute("max") !== "10") throw new Error("min/max salah.");`,
            },
            {
              id: "t3",
              name: "Password",
              code: `if (!document.querySelector('input[type="password"]')) throw new Error("Butuh input password.");`,
            },
          ],
          hints: ["type adalah atribut pertama yang penting.", "min/max hanya berlaku untuk type number (dan date)."],
        },
        {
          id: "html-4-2-ex2",
          title: "Radio satu grup",
          instructions:
            'Buat dua radio dengan name `warna`: value `merah` dan value `biru`, masing-masing dibungkus label berisi teks `Merah` dan `Biru`.',
          starterCode: `<!-- TODO: dua label + radio name warna -->\n`,
          solution: `<label><input type="radio" name="warna" value="merah" /> Merah</label>\n<label><input type="radio" name="warna" value="biru" /> Biru</label>`,
          tests: [
            {
              id: "t1",
              name: "Radio satu grup",
              code: `const radios = Array.from(document.querySelectorAll('input[type="radio"]'));
if (radios.length !== 2) throw new Error("Butuh dua radio.");
if (!radios.every((r) => r.name === "warna")) throw new Error("name harus sama: warna.");
const values = radios.map((r) => r.value);
if (JSON.stringify(values) !== JSON.stringify(["merah", "biru"])) throw new Error("value: " + JSON.stringify(values));`,
            },
          ],
          hints: ["name yang sama mengelompokkan radio.", "label bisa membungkus input dan teksnya."],
        },
      ],
    },
    {
      id: "html-4-3",
      slug: "textarea-dan-select",
      title: "Textarea dan Select",
      summary: "Input teks panjang dan pilihan dropdown.",
      order: 3,
      xpReward: 40,
      theory: [
        {
          type: "paragraph",
          text: "Untuk teks panjang gunakan `<textarea>`, untuk pilihan gunakan `<select>` dengan `<option>`.",
        },
        {
          type: "code",
          language: "html",
          code: `<label for="pesan">Pesan</label>
<textarea id="pesan" name="pesan" rows="4"></textarea>

<label for="kota">Kota</label>
<select id="kota" name="kota">
  <option value="">Pilih kota</option>
  <option value="dps">Denpasar</option>
  <option value="bgl">Singaraja</option>
</select>`,
        },
        {
          type: "callout",
          tone: "warning",
          title: "textarea bukan input",
          text: "Isi textarea adalah teks di antara tag pembuka dan penutup: <textarea>isi di sini</textarea>, bukan atribut value.",
        },
      ],
      exercises: [
        {
          id: "html-4-3-ex1",
          title: "Pesan panjang",
          instructions:
            "Buat `<textarea>` dengan id `pesan`, name `pesan`, rows 5, dan placeholder `Tulis pesanmu...`.",
          starterCode: `<!-- TODO -->\n`,
          solution: `<textarea id="pesan" name="pesan" rows="5" placeholder="Tulis pesanmu..."></textarea>`,
          tests: [
            {
              id: "t1",
              name: "Atribut textarea tepat",
              code: `const t = document.querySelector("textarea");
if (!t) throw new Error("Butuh textarea.");
if (t.id !== "pesan" || t.name !== "pesan") throw new Error("id/name harus pesan.");
if (t.getAttribute("rows") !== "5") throw new Error("rows harus 5.");
if (t.getAttribute("placeholder") !== "Tulis pesanmu...") throw new Error("placeholder salah.");`,
            },
          ],
          hints: ["textarea punya tag penutup.", "rows mengatur tinggi awal."],
        },
        {
          id: "html-4-3-ex2",
          title: "Dropdown kota",
          instructions:
            "Buat `<select id=\"kota\" name=\"kota\">` berisi tiga option: `Pilih kota` (value kosong), `Denpasar` (value `dps`), `Singaraja` (value `bgl`).",
          starterCode: `<select id="kota" name="kota">\n  <!-- TODO: option -->\n</select>\n`,
          solution: `<select id="kota" name="kota">\n  <option value="">Pilih kota</option>\n  <option value="dps">Denpasar</option>\n  <option value="bgl">Singaraja</option>\n</select>`,
          tests: [
            {
              id: "t1",
              name: "Tiga option tepat",
              code: `const opts = Array.from(document.querySelectorAll("select#kota option")).map((o) => [o.value, o.textContent.trim()]);
const expected = [["", "Pilih kota"], ["dps", "Denpasar"], ["bgl", "Singaraja"]];
if (JSON.stringify(opts) !== JSON.stringify(expected)) throw new Error("Dapat: " + JSON.stringify(opts));`,
            },
          ],
          hints: ["value menentukan data yang dikirim.", "Teks option tampil ke user."],
        },
      ],
    },
    {
      id: "html-4-4",
      slug: "validasi-bawaan",
      title: "Atribut Validasi",
      summary: "required, minlength, pattern, dan kenapa browser sudah cukup untuk validasi dasar.",
      order: 4,
      xpReward: 45,
      theory: [
        {
          type: "paragraph",
          text: "Browser bisa memvalidasi sebelum form dikirim. Ini lapisan pertama, server tetap wajib memvalidasi ulang.",
        },
        {
          type: "code",
          language: "html",
          code: `<form>
  <input type="text" name="nama" required minlength="3" maxlength="20" />
  <input type="email" name="email" required />
  <input type="number" name="umur" min="13" max="120" />
  <input type="text" name="kode" pattern="[A-Z]{3}-[0-9]{2}" placeholder="ABC-12" />
  <button type="submit">Kirim</button>
</form>`,
        },
        {
          type: "list",
          items: [
            "`required`: wajib diisi.",
            "`minlength` / `maxlength`: panjang teks.",
            "`min` / `max`: batas angka.",
            "`pattern`: regex untuk format khusus.",
          ],
        },
        {
          type: "callout",
          tone: "warning",
          title: "Jangan bergantung penuh",
          text: "Atribut HTML mudah dilewati (devtools, request langsung). Validasi ulang di server adalah kewajiban.",
        },
      ],
      exercises: [
        {
          id: "html-4-4-ex1",
          title: "Input terkunci ketat",
          instructions:
            "Buat input text dengan name `username`, required, minlength 3, maxlength 12.",
          starterCode: `<!-- TODO -->\n`,
          solution: `<input type="text" name="username" required minlength="3" maxlength="12" />`,
          tests: [
            {
              id: "t1",
              name: "Semua atribut terpasang",
              code: `const el = document.querySelector('input[name="username"]');
if (!el) throw new Error("Butuh input name username.");
if (!el.hasAttribute("required")) throw new Error("Harus required.");
if (el.getAttribute("minlength") !== "3" || el.getAttribute("maxlength") !== "12") throw new Error("minlength/maxlength salah.");`,
            },
          ],
          hints: ["Atribut boolean seperti required cukup ditulis namanya.", "minlength berbeda dengan min."],
        },
        {
          id: "html-4-4-ex2",
          title: "Pattern kode",
          instructions:
            "Buat input dengan placeholder `ABC-12` dan pattern yang menerima tiga huruf besar, tanda hubung, dua angka.",
          starterCode: `<!-- TODO -->\n`,
          solution: `<input type="text" placeholder="ABC-12" pattern="[A-Z]{3}-[0-9]{2}" />`,
          tests: [
            {
              id: "t1",
              name: "Pattern benar",
              code: `const el = document.querySelector("input[pattern]");
if (!el) throw new Error("Butuh input dengan pattern.");
if (el.getAttribute("pattern") !== "[A-Z]{3}-[0-9]{2}") throw new Error("pattern harus [A-Z]{3}-[0-9]{2}, dapat: " + el.getAttribute("pattern"));`,
            },
          ],
          hints: ["[A-Z] satu huruf besar, {3} berarti tiga kali.", "Gunakan tanda hubung literal di antara bagian."],
        },
      ],
    },
    {
      id: "html-4-5",
      slug: "challenge-form-kontak",
      title: "Challenge: Form Kontak",
      summary: "Form kontak utuh: semua kontrol dan validasi.",
      order: 5,
      xpReward: 50,
      theory: [
        {
          type: "paragraph",
          text: "Rakit form kontak lengkap. Ini pola yang akan kamu pakai ulang di hampir semua website.",
        },
      ],
      exercises: [
        {
          id: "html-4-5-ex1",
          title: "Form kontak lengkap",
          instructions:
            "Buat `<form>` berisi: label+input email (id `email`, required), label+textarea (id `pesan`, required), select (id `topik`) dengan option `Pertanyaan` dan `Saran`, dan button submit berteks `Kirim`.",
          starterCode: `<form>\n  <!-- TODO -->\n</form>\n`,
          solution: `<form>\n  <label for="email">Email</label>\n  <input id="email" name="email" type="email" required />\n\n  <label for="pesan">Pesan</label>\n  <textarea id="pesan" name="pesan" required></textarea>\n\n  <label for="topik">Topik</label>\n  <select id="topik" name="topik">\n    <option value="tanya">Pertanyaan</option>\n    <option value="saran">Saran</option>\n  </select>\n\n  <button type="submit">Kirim</button>\n</form>`,
          tests: [
            {
              id: "t1",
              name: "Email dan pesan wajib",
              code: `const email = document.querySelector("form input#email");
const pesan = document.querySelector("form textarea#pesan");
if (!email || !email.hasAttribute("required")) throw new Error("input#email required belum ada.");
if (!pesan || !pesan.hasAttribute("required")) throw new Error("textarea#pesan required belum ada.");`,
            },
            {
              id: "t2",
              name: "Select dua opsi",
              code: `const opts = Array.from(document.querySelectorAll("form select#topik option")).map((o) => o.textContent.trim());
if (JSON.stringify(opts) !== JSON.stringify(["Pertanyaan", "Saran"])) throw new Error("Dapat: " + JSON.stringify(opts));`,
            },
            {
              id: "t3",
              name: "Tombol submit",
              code: `const btn = document.querySelector("form button[type='submit']");
if (!btn || btn.textContent.trim() !== "Kirim") throw new Error("Butuh button submit berteks 'Kirim'.");`,
            },
          ],
          hints: [
            "Urutan kontrol: email, pesan, topik, tombol.",
            "Setiap label for harus cocok dengan id kontrolnya.",
          ],
        },
      ],
    },
  ],
};
