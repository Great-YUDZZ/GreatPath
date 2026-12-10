import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-border-primary">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-display text-base font-extrabold text-text-primary">
            Great<span className="text-cyan-bright">Path</span>
          </p>
          <p className="mt-1 max-w-sm text-xs leading-relaxed text-muted">
            Belajar coding dengan menulis kode langsung di browser. Setiap
            latihan divalidasi otomatis, setiap progres tercatat.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-secondary" aria-label="Footer">
          <Link href="/courses" className="transition-colors hover:text-text-primary">
            Katalog
          </Link>
          <Link href="/dashboard" className="transition-colors hover:text-text-primary">
            Dashboard
          </Link>
          <Link href="/register" className="transition-colors hover:text-text-primary">
            Daftar
          </Link>
          <span className="font-mono text-muted">
            Next.js · MariaDB · CodeMirror · Pyodide
          </span>
        </nav>
      </div>
    </footer>
  );
}
