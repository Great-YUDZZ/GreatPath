import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PathMap, type StageState } from "@/components/path/path-map";
import { Roadmap } from "@/components/path/roadmap";
import { ButtonLink } from "@/components/ui/button";
import { ArtIcon } from "@/components/ui/icon";
import { ProgressRing } from "@/components/ui/progress-ring";
import { getCurrentUser } from "@/lib/auth/guards";
import { getCompletedByPath } from "@/lib/db/queries";
import {
  computePathCompletion,
  getFlatLessons,
  getPath,
  getPathTotals,
} from "@/lib/content/loader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const path = getPath(slug);
  return { title: path?.title ?? "Learning Path" };
}

export default async function PathDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const path = getPath(slug);
  if (!path) notFound();

  const user = await getCurrentUser();
  const completed = user
    ? await getCompletedByPath(user.id, path.id)
    : new Set<string>();
  const totals = getPathTotals(path);
  const progress = computePathCompletion(path, completed);

  const flat = getFlatLessons(path);
  const current = flat.find((f) => !completed.has(f.lesson.id));

  // Status tiap stage: selesai, sedang dikerjakan (pertama yang belum selesai), atau terkunci.
  const stageStates: Record<string, StageState> = {};
  const completedCounts: Record<string, { completed: number; total: number }> = {};
  let foundCurrent = false;
  for (const stage of path.stages) {
    const done = stage.lessons.filter((l) => completed.has(l.id)).length;
    completedCounts[stage.id] = { completed: done, total: stage.lessons.length };
    if (done === stage.lessons.length) {
      stageStates[stage.id] = "completed";
    } else if (!foundCurrent) {
      stageStates[stage.id] = "current";
      foundCurrent = true;
    } else {
      stageStates[stage.id] = "locked";
    }
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        href="/courses"
        className="font-display text-xs font-bold text-muted transition-colors hover:text-text-primary"
      >
        ← Kembali ke katalog
      </Link>

      <header className="mt-6 flex flex-col gap-6 rounded-card border border-border-primary bg-graphite p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div className="flex items-start gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-node border border-border-primary bg-elevated">
            <ArtIcon category="tracks" name={path.trackIcon} size={34} />
          </span>
          <div>
            <h1 className="font-display text-2xl font-extrabold text-text-primary sm:text-3xl">
              {path.title}
            </h1>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-secondary">
              {path.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] text-muted">
              <span className="rounded-pill border border-border-primary px-2.5 py-1">
                {totals.stages} stage
              </span>
              <span className="rounded-pill border border-border-primary px-2.5 py-1">
                {totals.lessons} lesson
              </span>
              <span className="rounded-pill border border-border-primary px-2.5 py-1 text-xp-gold">
                {totals.xp} XP
              </span>
              <span className="rounded-pill border border-border-primary px-2.5 py-1 uppercase">
                {path.language}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:flex-col sm:items-end">
          <ProgressRing
            value={progress.completedLessons}
            total={progress.totalLessons}
            size={72}
            strokeWidth={7}
            label="Progress path"
          />
          <div className="flex flex-col items-start gap-1.5 sm:items-end">
            <span className="font-mono text-[11px] text-muted">
              {progress.completedLessons}/{progress.totalLessons} lesson
            </span>
            {user ? (
              current ? (
                <ButtonLink href={`/learn/${path.id}/${current.lesson.id}`} size="sm">
                  Lanjut belajar
                </ButtonLink>
              ) : (
                <ButtonLink href={`/certificate/${path.id}`} size="sm" variant="gold">
                  Lihat sertifikat
                </ButtonLink>
              )
            ) : (
              <ButtonLink href={`/login?next=/courses/${path.id}`} size="sm">
                Masuk untuk mulai
              </ButtonLink>
            )}
          </div>
        </div>
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <section aria-label="Peta path" className="lg:sticky lg:top-24">
          <h2 className="mb-6 font-display text-lg font-extrabold text-text-primary">
            Peta perjalanan
          </h2>
          <PathMap
            path={path}
            stageStates={stageStates}
            completedCounts={completedCounts}
          />
        </section>

        <section aria-label="Roadmap">
          <h2 className="mb-6 font-display text-lg font-extrabold text-text-primary">
            Roadmap detail
          </h2>
          <Roadmap
            path={path}
            completed={completed}
            currentLessonId={current?.lesson.id}
            openStageId={current?.stage.id}
          />
        </section>
      </div>
    </div>
  );
}
