"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CodeEditor } from "@/components/learn/code-editor";
import { CongratsDialog } from "@/components/learn/congrats-dialog";
import { InlineText, TheoryPanel } from "@/components/learn/theory-panel";
import { Button, ButtonLink } from "@/components/ui/button";
import { Chevron, Icon } from "@/components/ui/icon";
import type { Language, Lesson } from "@/lib/content/types";
import type { RunnerResponse } from "@/lib/runner/types";
import { useRunner } from "@/lib/runner/use-runner";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface LessonPlayerProps {
  lesson: Lesson;
  pathId: string;
  pathTitle: string;
  stageTitle: string;
  language: Language;
  nextLesson?: { id: string; title: string };
  alreadyCompleted: boolean;
  /** Draft kode terakhir dari server, per exercise. */
  initialCodes?: Record<string, string>;
}

interface CompletionBadge {
  id: string;
  name: string;
}

function isExerciseSolved(result: RunnerResponse | undefined, testCount: number) {
  return Boolean(
    result?.ok &&
      testCount > 0 &&
      result.tests.length > 0 &&
      result.tests.every((t) => t.passed),
  );
}

export function LessonPlayer({
  lesson,
  pathId,
  pathTitle,
  stageTitle,
  language,
  nextLesson,
  alreadyCompleted,
  initialCodes,
}: LessonPlayerProps) {
  const router = useRouter();
  const { push } = useToast();
  const { run, isRunning } = useRunner(language);

  const [activeId, setActiveId] = useState(lesson.exercises[0]?.id ?? "");
  const [codes, setCodes] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      lesson.exercises.map((e) => [e.id, initialCodes?.[e.id] ?? e.starterCode]),
    ),
  );
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const autosaveMounted = useRef(false);
  const [results, setResults] = useState<Record<string, RunnerResponse | undefined>>({});
  const [hintCounts, setHintCounts] = useState<Record<string, number>>({});
  const [solutionFor, setSolutionFor] = useState<string | null>(null);
  const [completedAll, setCompletedAll] = useState(alreadyCompleted);
  const [saving, setSaving] = useState(false);
  const [earnedBadges, setEarnedBadges] = useState<CompletionBadge[]>([]);
  const [congratsOpen, setCongratsOpen] = useState(false);

  const active = useMemo(
    () => lesson.exercises.find((e) => e.id === activeId) ?? lesson.exercises[0],
    [activeId, lesson.exercises],
  );
  const activeIndex = lesson.exercises.findIndex((e) => e.id === active?.id);
  const activeResult = results[active?.id ?? ""];
  const activeSolved = active
    ? isExerciseSolved(activeResult, active.tests.length)
    : false;
  const solvedCount = lesson.exercises.filter((e) =>
    isExerciseSolved(results[e.id], e.tests.length),
  ).length;
  const hintsShown = hintCounts[active?.id ?? ""] ?? 0;

  // Autosave draft kode, debounce 1,5 detik setelah terakhir mengetik.
  useEffect(() => {
    if (!autosaveMounted.current) {
      autosaveMounted.current = true;
      return;
    }
    setSaveState("saving");
    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/progress/save", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ pathId, lessonId: lesson.id, codes }),
        });
        setSaveState(res.ok ? "saved" : "idle");
      } catch {
        setSaveState("idle");
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [codes, lesson.id, pathId]);

  if (!active) return null;

  function updateCode(value: string) {
    setCodes((prev) => ({ ...prev, [active.id]: value }));
    // Hasil lama tidak relevan lagi setelah kode diubah.
    setResults((prev) => ({ ...prev, [active.id]: undefined }));
  }

  async function runCode() {
    const res = await run({ code: codes[active.id] ?? "", tests: [] });
    setResults((prev) => ({ ...prev, [active.id]: res }));
  }

  async function checkCode() {
    const res = await run({
      code: codes[active.id] ?? "",
      tests: active.tests.map(({ id, name, code }) => ({ id, name, code })),
    });
    const nextResults = { ...results, [active.id]: res };
    setResults(nextResults);

    if (isExerciseSolved(res, active.tests.length)) {
      setCongratsOpen(true);
      const allSolved = lesson.exercises.every((exercise) =>
        isExerciseSolved(nextResults[exercise.id], exercise.tests.length),
      );
      if (allSolved && !completedAll) {
        await completeLesson();
      }
    }
  }

  async function completeLesson() {
    setSaving(true);
    try {
      const res = await fetch("/api/progress/complete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pathId, lessonId: lesson.id }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        alreadyCompleted?: boolean;
        xpGained?: number;
        streak?: number;
        badges?: CompletionBadge[];
        pathCompleted?: boolean;
      };

      if (!res.ok) {
        push({
          tone: "error",
          title: "Gagal menyimpan progress",
          description: data.error ?? "Coba lagi sebentar.",
        });
        return;
      }

      setCompletedAll(true);
      const badges = data.badges ?? [];
      setEarnedBadges(badges);

      push({
        tone: "xp",
        title: data.alreadyCompleted
          ? "Lesson sudah pernah diselesaikan"
          : `+${data.xpGained ?? lesson.xpReward} XP`,
        description: data.alreadyCompleted
          ? "Progress-mu aman, tidak ada XP ganda."
          : `Lesson selesai! Streak kamu sekarang ${data.streak ?? 0} hari.`,
      });
      for (const badge of badges) {
        push({
          tone: "success",
          title: `Badge baru: ${badge.name}`,
          description: "Lihat koleksinya di dashboard.",
        });
      }
      if (data.pathCompleted) {
        push({
          tone: "success",
          title: "Path tamat!",
          description: "Sertifikatmu sudah bisa dibuka.",
        });
      }
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  function resetCode() {
    setCodes((prev) => ({ ...prev, [active.id]: active.starterCode }));
    setResults((prev) => ({ ...prev, [active.id]: undefined }));
  }

  function useSolution() {
    setCodes((prev) => ({ ...prev, [active.id]: active.solution }));
    setResults((prev) => ({ ...prev, [active.id]: undefined }));
    setSolutionFor(null);
  }

  const isLastExercise = activeIndex === lesson.exercises.length - 1;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Header */}
      <header className="mb-6">
        <nav className="flex flex-wrap items-center gap-1.5 font-display text-[11px] font-bold text-muted" aria-label="Breadcrumb">
          <span>{pathTitle}</span>
          <Chevron direction="right" className="h-3 w-3" />
          <span>{stageTitle}</span>
        </nav>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-2xl font-extrabold text-text-primary sm:text-3xl">
            {lesson.title}
          </h1>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 rounded-pill border border-xp-gold/25 bg-xp-gold/10 px-2.5 py-1 font-mono text-[11px] font-bold text-xp-gold">
              <Icon name="certificate-award" size={14} />
              {lesson.xpReward} XP
            </span>
            <span className="rounded-pill border border-border-primary px-2.5 py-1 font-mono text-[11px] text-secondary">
              {solvedCount}/{lesson.exercises.length} latihan
            </span>
          </div>
        </div>
        <p className="mt-1.5 max-w-2xl text-sm text-secondary">{lesson.summary}</p>

        {alreadyCompleted ? (
          <p className="mt-3 inline-flex items-center gap-2 rounded-control border border-success/25 bg-success-bg px-3 py-1.5 text-xs text-success">
            <Icon name="check-complete" size={14} />
            Kamu sudah menyelesaikan lesson ini. Boleh diulang kapan saja.
          </p>
        ) : null}
      </header>

      <div className="grid gap-6 lg:grid-cols-2 lg:items-start">
        {/* Kolom teori */}
        <section aria-label="Materi" className="rounded-card border border-border-primary bg-graphite">
          <div className="flex items-center gap-2 border-b border-border-primary px-5 py-3.5">
            <Icon name="book-lesson" size={18} className="text-cyan-bright" />
            <h2 className="font-display text-sm font-extrabold text-text-primary">
              Materi
            </h2>
          </div>
          <div className="p-5">
            <TheoryPanel blocks={lesson.theory} />
          </div>
        </section>

        {/* Kolom sandbox */}
        <section aria-label="Latihan" className="flex flex-col gap-4">
          {/* Exercise tabs */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Daftar latihan">
            {lesson.exercises.map((exercise, index) => {
              const solved = isExerciseSolved(results[exercise.id], exercise.tests.length);
              const selected = exercise.id === active.id;
              return (
                <button
                  key={exercise.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveId(exercise.id);
                    setCongratsOpen(false);
                  }}
                  className={cn(
                    "flex items-center gap-1.5 rounded-control border px-3 py-1.5 font-display text-xs font-bold transition-colors",
                    selected
                      ? "border-cyan-bright/50 bg-cyan-bright/10 text-cyan-bright"
                      : "border-border-primary bg-graphite text-muted hover:text-secondary",
                  )}
                >
                  {solved ? (
                    <Icon name="check-complete" size={13} className="text-success" />
                  ) : (
                    <span className="font-mono">{index + 1}</span>
                  )}
                  Latihan {index + 1}
                </button>
              );
            })}
          </div>

          <div className="rounded-card border border-border-primary bg-graphite">
            <div className="border-b border-border-primary p-5 pb-4">
              <h3 className="font-display text-base font-extrabold text-text-primary">
                {active.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-secondary">
                <InlineText text={active.instructions} />
              </p>
            </div>

            <div className="p-4">
              <CodeEditor
                value={codes[active.id] ?? ""}
                onChange={updateCode}
                language={language}
                height="240px"
                ariaLabel={`Editor latihan ${activeIndex + 1}`}
              />

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={runCode}
                  disabled={isRunning}
                >
                  {isRunning ? (
                    <span className="h-3.5 w-3.5 animate-spin rounded-pill border-2 border-white/25 border-t-white" />
                  ) : (
                    <Icon name="play-run" size={15} />
                  )}
                  Run
                </Button>
                <Button size="sm" onClick={checkCode} disabled={isRunning || saving}>
                  <Icon name="quiz-check" size={15} />
                  {saving ? "Menyimpan..." : "Check"}
                </Button>
                <Button variant="ghost" size="sm" onClick={resetCode} disabled={isRunning}>
                  Reset
                </Button>
                <span
                  aria-live="polite"
                  className="font-mono text-[10px] text-muted"
                >
                  {saveState === "saving"
                    ? "menyimpan draft..."
                    : saveState === "saved"
                      ? "draft tersimpan"
                      : ""}
                </span>
                <button
                  onClick={() => setSolutionFor(solutionFor === active.id ? null : active.id)}
                  className="ml-auto font-display text-[11px] font-bold text-muted transition-colors hover:text-warning"
                >
                  Lihat solusi
                </button>
              </div>

              {/* Solution */}
              <AnimatePresence initial={false}>
                {solutionFor === active.id ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 rounded-control border border-warning/30 bg-warning-bg/50 p-3">
                      <p className="mb-2 font-display text-[11px] font-bold text-warning">
                        Solusi · coba dulu sendiri sebelum melihat ini
                      </p>
                      <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-text-primary">
                        <code>{active.solution}</code>
                      </pre>
                      <Button
                        variant="gold"
                        size="sm"
                        className="mt-2"
                        onClick={useSolution}
                      >
                        Pakai solusi ini
                      </Button>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {/* Console */}
              <div className="mt-4 overflow-hidden rounded-control border border-white/5 bg-code-editor">
                <div className="flex items-center justify-between border-b border-white/5 px-3 py-1.5">
                  <span className="font-mono text-[10px] font-bold tracking-wider text-muted uppercase">
                    Console
                  </span>
                  <Icon name="terminal-cli" size={13} className="text-muted" />
                </div>
                <div className="max-h-48 min-h-[64px] overflow-auto p-3 font-mono text-xs leading-relaxed">
                  {activeResult ? (
                    <>
                      {activeResult.output ? (
                        <pre className="whitespace-pre-wrap text-secondary">
                          {activeResult.output}
                        </pre>
                      ) : null}
                      {activeResult.error ? (
                        <pre className="mt-1 whitespace-pre-wrap text-danger">
                          {activeResult.error}
                        </pre>
                      ) : null}
                      {!activeResult.output && !activeResult.error ? (
                        <p className="text-muted"># Tidak ada output.</p>
                      ) : null}
                    </>
                  ) : (
                    <p className="text-muted">
                      # Tekan Run untuk menjalankan kode
                      {language === "python"
                        ? ", atau Check untuk menilai jawaban."
                        : ", atau Check untuk menilai jawaban."}
                    </p>
                  )}
                </div>
              </div>

              {/* Test results */}
              {activeResult?.tests.length ? (
                <ul className="mt-3 flex flex-col gap-1.5">
                  {activeResult.tests.map((test) => (
                    <li
                      key={test.id}
                      className={cn(
                        "rounded-control border px-3 py-2",
                        test.passed
                          ? "border-success/25 bg-success-bg/50"
                          : "border-danger/25 bg-danger-bg/50",
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <Icon
                          name={test.passed ? "check-complete" : "quiz-check"}
                          size={14}
                          className={test.passed ? "text-success" : "text-danger"}
                        />
                        <p
                          className={cn(
                            "min-w-0 flex-1 font-display text-xs font-bold",
                            test.passed ? "text-success" : "text-danger",
                          )}
                        >
                          {test.name}
                        </p>
                        <span
                          className={cn(
                            "rounded-pill border px-2 py-0.5 font-display text-[9px] font-extrabold tracking-wide uppercase",
                            test.passed
                              ? "border-success/30 bg-success/10 text-success"
                              : "border-danger/30 bg-danger/10 text-danger",
                          )}
                        >
                          {test.passed ? "Lolos" : "Gagal"}
                        </span>
                      </div>
                      {!test.passed && test.message ? (
                        <div className="mt-1.5 rounded-control bg-black/25 p-2">
                          <p className="mb-0.5 font-mono text-[9px] tracking-wide text-danger/70 uppercase">
                            Pesan error
                          </p>
                          <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-danger/90">
                            {test.message}
                          </pre>
                        </div>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : null}

              {/* Solved banner */}
              <AnimatePresence>
                {activeSolved ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-control border border-success/30 bg-success-bg px-3 py-2.5"
                  >
                    <p className="flex items-center gap-2 font-display text-xs font-bold text-success">
                      <Icon name="check-complete" size={16} />
                      Latihan ini lolos semua test!
                    </p>
                    {!isLastExercise ? (
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => {
                          const next = lesson.exercises[activeIndex + 1];
                          if (next) setActiveId(next.id);
                        }}
                      >
                        Latihan berikutnya
                      </Button>
                    ) : null}
                  </motion.div>
                ) : null}
              </AnimatePresence>

              {/* Hints */}
              <div className="mt-4 rounded-control border border-border-primary bg-charcoal p-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="flex items-center gap-1.5 font-display text-xs font-bold text-text-primary">
                    <Icon name="spark-ai-tutor" size={14} className="text-ai-magenta" />
                    Hint ({hintsShown}/{active.hints.length})
                  </p>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      setHintCounts((prev) => ({
                        ...prev,
                        [active.id]: Math.min((prev[active.id] ?? 0) + 1, active.hints.length),
                      }))
                    }
                    disabled={hintsShown >= active.hints.length}
                  >
                    {hintsShown >= active.hints.length ? "Semua hint terbuka" : "Buka hint"}
                  </Button>
                </div>
                {hintsShown > 0 ? (
                  <ul className="mt-2 flex flex-col gap-1.5">
                    {active.hints.slice(0, hintsShown).map((hint, index) => (
                      <li key={index} className="text-xs leading-relaxed text-secondary">
                        <span className="mr-1 font-mono text-[10px] text-ai-magenta">
                          {index + 1}.
                        </span>
                        <InlineText text={hint} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-1 text-[11px] text-muted">
                    Coba sendiri dulu, hint dibuka bertahap biar kamu tetap berpikir.
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Lesson completed */}
          <AnimatePresence>
            {completedAll ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-card border border-success/30 bg-success-bg p-5"
              >
                <p className="flex items-center gap-2 font-display text-sm font-extrabold text-success">
                  <Icon name="check-complete" size={18} />
                  Lesson selesai!
                </p>
                <p className="mt-1 text-xs leading-relaxed text-secondary">
                  XP sudah masuk ke akunmu. Streak dan badge bisa dilihat di dashboard.
                </p>
                {earnedBadges.length > 0 ? (
                  <p className="mt-2 font-mono text-[11px] text-xp-gold">
                    Badge baru: {earnedBadges.map((b) => b.name).join(", ")}
                  </p>
                ) : null}
                <div className="mt-4 flex flex-wrap gap-2">
                  {nextLesson ? (
                    <ButtonLink href={`/learn/${pathId}/${nextLesson.id}`} size="sm" variant="success">
                      Lesson berikutnya: {nextLesson.title}
                    </ButtonLink>
                  ) : (
                    <ButtonLink href={`/certificate/${pathId}`} size="sm" variant="gold">
                      Path tamat, lihat sertifikat
                    </ButtonLink>
                  )}
                  <ButtonLink href={`/courses/${pathId}`} size="sm" variant="secondary">
                    Kembali ke roadmap
                  </ButtonLink>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <CongratsDialog
            open={congratsOpen}
            onClose={() => setCongratsOpen(false)}
            onNext={
              !isLastExercise
                ? () => {
                    setCongratsOpen(false);
                    const next = lesson.exercises[activeIndex + 1];
                    if (next) setActiveId(next.id);
                  }
                : undefined
            }
            description={`${active.tests.length} test case berhasil untuk "${active.title}". Kerja bagus!`}
          />
        </section>
      </div>
    </div>
  );
}
