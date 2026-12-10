import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { ArtIcon, Icon } from "@/components/ui/icon";
import { ProgressRing } from "@/components/ui/progress-ring";
import { getPathTotals, getPaths } from "@/lib/content/loader";

/** Bagian-bagian landing page yang statis (Server Component). */

const FEATURES = [
  {
    icon: "terminal-cli",
    title: "Editor kode sungguhan",
    text: "CodeMirror 6 dengan syntax highlight Python dan JavaScript, nomor baris, dan shortcut yang nyaman.",
  },
  {
    icon: "play-run",
    title: "Langsung dijalankan",
    text: "Python via Pyodide dan JS via Web Worker terisolasi. Tidak ada kode yang dikirim ke server.",
  },
  {
    icon: "quiz-check",
    title: "Validasi otomatis",
    text: "Setiap latihan punya test case. Kalau gagal, kamu dapat pesan error yang jelas plus hint bertingkat.",
  },
  {
    icon: "certificate-award",
    title: "Progress dan reward",
    text: "XP, streak harian, badge pencapaian, dan sertifikat per path. Semua tersimpan di akunmu.",
  },
] as const;

export function FeatureGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {FEATURES.map((feature) => (
        <article
          key={feature.title}
          className="group rounded-card border border-border-primary bg-graphite p-5 transition-colors hover:border-strong"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-control border border-border-primary bg-elevated text-cyan-bright transition-transform duration-300 group-hover:-translate-y-0.5">
            <Icon name={feature.icon} size={22} />
          </span>
          <h3 className="mt-4 font-display text-base font-extrabold text-text-primary">
            {feature.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-secondary">
            {feature.text}
          </p>
        </article>
      ))}
    </div>
  );
}

export function PathPreview() {
  const paths = getPaths();

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {paths.map((path) => {
        const totals = getPathTotals(path);
        return (
          <article
            key={path.id}
            className="group relative overflow-hidden rounded-card border border-border-primary bg-graphite p-6 transition-colors hover:border-strong"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  path.accent === "cyan"
                    ? "rgba(56,189,242,0.14)"
                    : "rgba(252,173,0,0.12)",
              }}
            />
            <div className="flex items-start justify-between gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-node border border-border-primary bg-elevated">
                <ArtIcon category="tracks" name={path.trackIcon} size={30} />
              </span>
              <ProgressRing value={0} total={totals.lessons} size={52} />
            </div>
            <h3 className="mt-4 font-display text-xl font-extrabold text-text-primary">
              {path.title}
            </h3>
            <p className="mt-1 text-sm text-secondary">{path.tagline}</p>
            <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] text-muted">
              <span className="rounded-pill border border-border-primary px-2.5 py-1">
                {totals.stages} stage
              </span>
              <span className="rounded-pill border border-border-primary px-2.5 py-1">
                {totals.lessons} lesson
              </span>
              <span className="rounded-pill border border-border-primary px-2.5 py-1 text-xp-gold">
                {totals.xp} XP
              </span>
            </div>
            <Link
              href={`/courses/${path.id}`}
              className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-bold text-cyan-bright hover:underline"
            >
              Lihat path
              <span aria-hidden="true">→</span>
            </Link>
          </article>
        );
      })}
    </div>
  );
}

const STEPS = [
  {
    number: "01",
    title: "Pilih learning path",
    text: "Mulai dari Python atau JavaScript. Semua path dimulai dari nol, tanpa asumsi.",
  },
  {
    number: "02",
    title: "Baca sebentar, praktek lebih lama",
    text: "Tiap lesson dibuka penjelasan singkat, lalu kamu langsung menulis kode menyelesaikan latihan.",
  },
  {
    number: "03",
    title: "Lolos test, kumpulkan reward",
    text: "Test case memvalidasi jawabanmu. Dapat XP, jaga streak, buka badge, dan akhirnya sertifikat.",
  },
] as const;

export function HowItWorks() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {STEPS.map((step) => (
        <article
          key={step.number}
          className="relative rounded-card border border-border-primary bg-graphite p-5"
        >
          <span className="font-mono text-xs font-bold text-cyan-bright">
            {step.number}
          </span>
          <h3 className="mt-2 font-display text-base font-extrabold text-text-primary">
            {step.title}
          </h3>
          <p className="mt-1.5 text-sm leading-relaxed text-secondary">
            {step.text}
          </p>
        </article>
      ))}
    </div>
  );
}

export function FinalCta() {
  return (
    <div className="relative overflow-hidden rounded-card border border-border-primary bg-graphite px-6 py-10 text-center sm:px-10 sm:py-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 80% at 50% 0%, rgba(56,189,242,0.12) 0%, transparent 70%)",
        }}
      />
      <div className="relative">
        <h2 className="font-display text-2xl font-extrabold text-text-primary sm:text-3xl">
          Siap menulis baris pertamamu?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-secondary">
          Gratis, tanpa install, langsung jalan di browser. Progress-mu
          tersimpan begitu kamu daftar.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/register" size="lg">
            Mulai gratis
          </ButtonLink>
          <ButtonLink href="/courses" size="lg" variant="secondary">
            Lihat katalog
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
