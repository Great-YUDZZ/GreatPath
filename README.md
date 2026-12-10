# GreatPath

Platform learning path coding interaktif bergaya [coddy.tech](https://coddy.tech): belajar dengan menulis kode langsung di browser, bukan cuma membaca teori. Setiap latihan divalidasi otomatis dengan test case, lalu progress, XP, streak, dan badge tersimpan di akun.

Design system: **PathForge Learning** (`/media/yudz/FLASHDISK/00_design_system/pathforge_learning`), dicatat di vault `[[My Project/pathforge-learning-ds/00_Index_PathForge_Learning_DS]]`.

## Fitur

- **Dua learning path**: Python Fundamentals dan JavaScript Fundamentals, tersusun dari stage dan lesson.
- **Praktek-first**: tiap lesson berisi penjelasan singkat per tahap lalu 2 sampai 3 latihan menulis kode. Semua test harus lolos untuk menyelesaikan lesson.
- **Eksekusi kode di browser**: Python via Pyodide (WebAssembly), JavaScript via Web Worker terisolasi dengan timeout, jadi tidak ada kode yang dikirim ke server.
- **Feedback jelas**: output console, pesan error yang terbaca, hasil per test case, hint bertingkat, dan solusi yang bisa dibuka.
- **Gamifikasi**: XP per lesson, streak harian, 6 badge, sertifikat per path, dashboard progress.
- **Peta path serpentine + roadmap expandable** dengan lesson terkunci berurutan.

## Stack

| Lapisan | Teknologi |
| :--- | :--- |
| Framework | Next.js 15 (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS v4 dengan token PathForge |
| Editor kode | CodeMirror 6 |
| Eksekusi kode | Pyodide (Python) + Web Worker (JavaScript) |
| Database | MariaDB (`greatpath_db`) via Drizzle ORM + mysql2 |
| Auth | bcrypt + JWT httpOnly (jose) |
| Animasi | GSAP + ScrollTrigger, Framer Motion |

## Setup

Prasyarat: Node.js 20+, MariaDB 11+.

```bash
npm install

# 1. Buat database dan user (jalankan sebagai admin MariaDB)
sudo mariadb -e "CREATE DATABASE IF NOT EXISTS greatpath_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# 2. Salin env dan isi kredensial
cp .env.example .env.local

# 3. Jalankan migrasi
npm run db:migrate

# 4. Jalankan dev server
npm run dev
```

Buka `http://localhost:3000`.

## Script

```bash
npm run dev               # dev server
npm run build             # build production
npm run start             # jalankan hasil build
npm run typecheck         # TypeScript strict
npm run content:validate  # validasi struktur kurikulum
npm run db:generate       # generate migrasi dari schema
npm run db:migrate        # apply migrasi
npm run db:push           # push schema langsung
```

Catatan: drive exFAT tidak mendukung symlink, jadi `.npmrc` memakai `bin-links=false` dan script memanggil CLI via `node node_modules/...` langsung.

## Struktur

```
src/
  app/                    # route (landing, courses, learn, dashboard, certificate, api)
  components/             # ui, layout, landing, path, learn, motion, auth
  content/                # kurikulum Python & JavaScript (TypeScript)
  lib/
    auth/                 # session JWT, bcrypt, guard, rate limit
    content/              # tipe dan loader kurikulum
    db/                   # schema Drizzle dan query
    gamification/         # streak dan badge
    runner/               # hook Web Worker eksekusi kode
public/
  workers/                # python.worker.js, js.worker.js
  icons/                  # 36 ikon SVG PathForge
  fonts/                  # Nunito, Varela Round, JetBrains Mono
content lama tidak disimpan di database: kurikulum adalah kode ter-version
di src/content, database hanya menyimpan user, progress, XP, badge, sertifikat.
```

## Menambah Konten

1. Buat file stage baru di `src/content/<path>/stage-XX-nama.ts` dengan `Stage` lengkap (lesson, exercise, test, hint).
2. Import dan daftarkan stage tersebut di `src/content/<path>/index.ts`.
3. Jalankan `npm run content:validate` lalu coba lesson baru di browser.

## Keamanan

- Password di-hash bcrypt cost 12, session JWT HS256 httpOnly + SameSite=Lax.
- Semua input divalidasi zod, query database lewat Drizzle (parameterized).
- Origin check pada semua request mutasi (lapisan CSRF kedua), rate limit login dan register.
- Security headers: CSP, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy.
- Eksekusi kode user diisolasi di Web Worker dengan batas waktu; tidak pernah dieksekusi di server.
- `npm audit` masih menandai advisory PostCSS yang dibawa Next.js (dev-time CSS processing, bukan input user). Override paksa akan memecah kompatibilitas Next, jadi dipantau sampai upstream patch.

## Lisensi

ISC
