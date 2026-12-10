import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { ArtIcon } from "@/components/ui/icon";
import { ProgressRing } from "@/components/ui/progress-ring";
import { getCurrentUser } from "@/lib/auth/guards";
import { getCompletedLessonIds } from "@/lib/db/queries";
import {
  computePathCompletion,
  getPathTotals,
  getPaths,
} from "@/lib/content/loader";

export const metadata: Metadata = { title: "Katalog" };

export default async function CoursesPage() {
  const user = await getCurrentUser();
  const completed = user ? await getCompletedLessonIds(user.id) : new Set<string>();

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="mb-10 max-w-2xl">
        <span className="font-mono text-[11px] font-bold tracking-[0.18em] text-cyan-bright uppercase">
          Katalog
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold text-text-primary sm:text-4xl">
          Pilih learning path-mu
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
          Setiap path tersusun dari stage bertingkat. Selesaikan satu lesson
          untuk membuka lesson berikutnya.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {getPaths().map((path) => {
          const totals = getPathTotals(path);
          const progress = computePathCompletion(path, completed);
          const hasProgress = progress.completedLessons > 0;
          return (
            <article
              key={path.id}
              className="flex flex-col rounded-card border border-border-primary bg-graphite p-6 transition-colors hover:border-strong"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-node border border-border-primary bg-elevated">
                  <ArtIcon category="tracks" name={path.trackIcon} size={30} />
                </span>
                <ProgressRing
                  value={progress.completedLessons}
                  total={totals.lessons}
                  size={56}
                  label={`Progress ${path.title}`}
                />
              </div>

              <h2 className="mt-4 font-display text-xl font-extrabold text-text-primary">
                {path.title}
              </h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-secondary">
                {path.description}
              </p>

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
                {progress.isComplete ? (
                  <span className="rounded-pill border border-success/30 bg-success-bg px-2.5 py-1 text-success">
                    Selesai
                  </span>
                ) : null}
              </div>

              <div className="mt-5 flex items-center gap-3">
                <ButtonLink href={`/courses/${path.id}`} size="md">
                  {hasProgress ? "Lanjut belajar" : "Mulai path"}
                </ButtonLink>
                {progress.isComplete ? (
                  <Link
                    href={`/certificate/${path.id}`}
                    className="font-display text-xs font-bold text-xp-gold hover:underline"
                  >
                    Lihat sertifikat
                  </Link>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
