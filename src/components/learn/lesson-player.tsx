"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { CodeEditor } from "@/components/learn/code-editor";
import { CongratsDialog } from "@/components/learn/congrats-dialog";
import {
  CodeBlock,
  InlineText,
  TheoryPanel,
} from "@/components/learn/theory-panel";
import { Button, ButtonLink } from "@/components/ui/button";
import { Chevron, Icon } from "@/components/ui/icon";
import {
  WebPreview,
  makeRunId,
  type WebCheckRequest,
  type WebCheckResult,
} from "@/components/learn/web-preview";
import { useToast } from "@/components/ui/toast";
import type {
  Language,
  Lesson,
  QuizExercise,
} from "@/lib/content/types";
import { isCodeExercise, isQuizExercise } from "@/lib/content/types";
import type { RunnerResponse } from "@/lib/runner/types";
import { useRunner } from "@/lib/runner/use-runner";
import { cn, createId } from "@/lib/utils";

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

interface Submission {
  id: string;
  exercise: string;
  passed: boolean;
  message?: string;
  at: string;
}

interface QuizState {
  selected?: string;
  submitted: boolean;
}

type LeftTab = "materi" | "referensi" | "submissions" | "analisis";

const LEFT_TABS: { id: LeftTab; label: string; icon: string }[] = [
  { id: "materi", label: "Materi", icon: "book-lesson" },
  { id: "referensi", label: "Referensi", icon: "search-catalog" },
  { id: "submissions", label: "Submissions", icon: "terminal-cli" },
  { id: "analisis", label: "Analisis Solusi", icon: "spark-ai-tutor" },
];

function isCodeSolved(result: RunnerResponse | undefined, testCount: number) {
  return Boolean(
    result?.ok &&
      testCount > 0 &&
      result.tests.length > 0 &&
      result.tests.every((t) => t.passed),
  );
}

function isQuizSolved(exercise: QuizExercise, state: QuizState | undefined) {
  return Boolean(state?.submitted && state.selected === exercise.correctOptionId);
}

function EnterHint() {
  return (
    <kbd className="ml-1 rounded-control border border-white/20 bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-bold">
      Enter
    </kbd>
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
      lesson.exercises
        .filter(isCodeExercise)
        .map((e) => [e.id, initialCodes?.[e.id] ?? e.starterCode]),
    ),
  );
  const [results, setResults] = useState<Record<string, RunnerResponse | undefined>>({});
  const [quizState, setQuizState] = useState<Record<string, QuizState>>({});
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [leftTab, setLeftTab] = useState<LeftTab>("materi");
  const [theoryHidden, setTheoryHidden] = useState(false);
  const [hintCounts, setHintCounts] = useState<Record<string, number>>({});
  const [completedAll, setCompletedAll] = useState(alreadyCompleted);
  const [saving, setSaving] = useState(false);
  const [earnedBadges, setEarnedBadges] = useState<CompletionBadge[]>([]);
  const [congratsOpen, setCongratsOpen] = useState(false);
  const [webCheck, setWebCheck] = useState<WebCheckRequest | null>(null);
  const webRunExerciseRef = useRef<Record<string, string>>({});
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved">("idle");
  const autosaveMounted = useRef(false);

  const active = useMemo(
    () => lesson.exercises.find((e) => e.id === activeId) ?? lesson.exercises[0],
    [activeId, lesson.exercises],
  );
  const activeIndex = lesson.exercises.findIndex((e) => e.id === active?.id);
  const isLastExercise = activeIndex === lesson.exercises.length - 1;
  const isWeb =
    language === "html" || language === "css" || language === "jsx";

  const activeCodeResult =
    active && isCodeExercise(active) ? results[active.id] : undefined;
  const activeQuizState =
    active && isQuizExercise(active) ? quizState[active.id] : undefined;
  const activeQuizCorrect =
    active && isQuizExercise(active)
      ? isQuizSolved(active, activeQuizState)
      : false;

  const activeSolved =
    active && isQuizExercise(active)
      ? activeQuizCorrect
      : active
        ? isCodeSolved(activeCodeResult, isCodeExercise(active) ? active.tests.length : 0)
        : false;

  const solvedCount = lesson.exercises.filter((exercise) =>
    isQuizExercise(exercise)
      ? isQuizSolved(exercise, quizState[exercise.id])
      : isCodeSolved(results[exercise.id], exercise.tests.length),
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

  function allSolved(
    resultMap: Record<string, RunnerResponse | undefined>,
    quizMap: Record<string, QuizState>,
  ) {
    return lesson.exercises.every((exercise) =>
      isQuizExercise(exercise)
        ? isQuizSolved(exercise, quizMap[exercise.id])
        : isCodeSolved(resultMap[exercise.id], exercise.tests.length),
    );
  }

  function addSubmission(exercise: string, passed: boolean, message?: string) {
    setSubmissions((prev) =>
      [
        {
          id: createId(),
          exercise,
          passed,
          message,
          at: new Date().toLocaleTimeString("id-ID", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
        ...prev,
      ].slice(0, 20),
    );
  }

  // Shortcut Enter untuk soal quiz, mengikuti pola Coddy (Submit lalu Continue).
  useEffect(() => {
    if (!active || !isQuizExercise(active) || leftTab !== "materi") return;
    const handler = (event: KeyboardEvent) => {
      if (event.key !== "Enter") return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("button, input, textarea, a")) return;
      event.preventDefault();
      const state = quizState[active.id];
      if (!state?.submitted) {
        submitQuiz();
      } else if (state.selected === active.correctOptionId) {
        goToNextExercise();
      } else {
        retryQuiz();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, quizState, leftTab]);

  if (!active) return null;

  function updateCode(value: string) {
    setCodes((prev) => ({ ...prev, [active!.id]: value }));
    setResults((prev) => ({ ...prev, [active!.id]: undefined }));
  }

  async function runCode() {
    const res = await run({ code: codes[active!.id] ?? "", tests: [] });
    setResults((prev) => ({ ...prev, [active!.id]: res }));
  }

  async function checkCode() {
    if (!active || !isCodeExercise(active)) return;
    const res = await run({
      code: codes[active.id] ?? "",
      tests: active.tests.map(({ id, name, code }) => ({ id, name, code })),
    });
    const nextResults = { ...results, [active.id]: res };
    setResults(nextResults);

    const solved = isCodeSolved(res, active.tests.length);
    addSubmission(
      active.title,
      solved,
      solved
        ? undefined
        : res.error ?? res.tests.find((t) => !t.passed)?.message,
    );

    if (solved) {
      setCongratsOpen(true);
      if (allSolved(nextResults, quizState) && !completedAll) {
        await completeLesson();
      }
    }
  }

  function selectOption(optionId: string) {
    if (!active || !isQuizExercise(active) || activeQuizState?.submitted) return;
    setQuizState((prev) => ({
      ...prev,
      [active.id]: { selected: optionId, submitted: false },
    }));
  }

  function checkWebCode() {
    if (!active || !isCodeExercise(active)) return;
    const runId = makeRunId();
    webRunExerciseRef.current[runId] = active.id;
    setWebCheck({
      runId,
      tests: active.tests.map(({ id, name, code }) => ({ id, name, code })),
    });
  }

  function handleWebCheckResult(runId: string, result: WebCheckResult) {
    const exerciseId = webRunExerciseRef.current[runId];
    if (!exerciseId) return;
    delete webRunExerciseRef.current[runId];

    const exercise = lesson.exercises.find((e) => e.id === exerciseId);
    if (!exercise || !isCodeExercise(exercise)) return;

    const mapped: RunnerResponse = {
      ok: result.ok,
      output: result.output,
      error: result.error,
      tests: result.tests,
      timedOut: result.timedOut,
    };
    const nextResults = { ...results, [exerciseId]: mapped };
    setResults(nextResults);

    const solved = isCodeSolved(mapped, exercise.tests.length);
    addSubmission(
      exercise.title,
      solved,
      solved ? undefined : mapped.error ?? mapped.tests.find((t) => !t.passed)?.message,
    );

    if (solved) {
      setCongratsOpen(true);
      if (allSolved(nextResults, quizState) && !completedAll) {
        void completeLesson();
      }
    }
  }

  function submitQuiz() {
    if (!active || !isQuizExercise(active)) return;
    const state = quizState[active.id];
    if (!state?.selected) {
      push({ tone: "info", title: "Pilih salah satu jawaban dulu." });
      return;
    }
    const correct = state.selected === active.correctOptionId;
    const nextQuiz = {
      ...quizState,
      [active.id]: { selected: state.selected, submitted: true },
    };
    setQuizState(nextQuiz);
    addSubmission(active.title, correct, correct ? undefined : "Jawaban belum tepat");
    if (correct) {
      setCongratsOpen(true);
      if (allSolved(results, nextQuiz) && !completedAll) {
        void completeLesson();
      }
    }
  }

  function retryQuiz() {
    if (!active) return;
    setQuizState((prev) => ({
      ...prev,
      [active.id]: { selected: undefined, submitted: false },
    }));
  }

  function goToNextExercise() {
    setCongratsOpen(false);
    const next = lesson.exercises[activeIndex + 1];
    if (next) setActiveId(next.id);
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
    if (!active || !isCodeExercise(active)) return;
    setCodes((prev) => ({ ...prev, [active.id]: active.starterCode }));
    setResults((prev) => ({ ...prev, [active.id]: undefined }));
  }

  function useSolution() {
    if (!active || !isCodeExercise(active)) return;
    setCodes((prev) => ({ ...prev, [active.id]: active.solution }));
    setResults((prev) => ({ ...prev, [active.id]: undefined }));
    setLeftTab("materi");
  }

  // Data untuk tab Referensi.
  const referenceCode = lesson.theory.filter((b) => b.type === "code");
  const referencePoints = lesson.theory.flatMap((b) =>
    b.type === "list" ? b.items : [],
  );
  const referenceCallouts = lesson.theory.filter((b) => b.type === "callout");
  const hasReference =
    referenceCode.length + referencePoints.length + referenceCallouts.length > 0;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Header */}
      <header className="mb-6">
        <nav
          className="flex flex-wrap items-center gap-1.5 font-display text-[11px] font-bold text-muted"
          aria-label="Breadcrumb"
        >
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

      <div
        className={cn(
          "grid gap-6 lg:items-start",
          theoryHidden ? "lg:grid-cols-1" : "lg:grid-cols-2",
        )}
      >
        {/* Kolom kiri: Materi / Referensi / Submissions / Analisis */}
        {!theoryHidden ? (
          <section
            aria-label="Materi dan referensi"
            className="rounded-card border border-border-primary bg-graphite"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-primary px-3 py-2.5">
              <div
                role="tablist"
                aria-label="Panel materi"
                className="flex flex-wrap gap-1"
              >
                {LEFT_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    role="tab"
                    aria-selected={leftTab === tab.id}
                    onClick={() => setLeftTab(tab.id)}
                    className={cn(
                      "flex items-center gap-1.5 rounded-control px-2.5 py-1.5 font-display text-[11px] font-bold transition-colors",
                      leftTab === tab.id
                        ? "bg-elevated text-text-primary"
                        : "text-muted hover:text-secondary",
                    )}
                  >
                    <Icon name={tab.icon} size={14} />
                    {tab.label}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setTheoryHidden(true)}
                className="rounded-control px-2 py-1 font-display text-[11px] font-bold text-muted transition-colors hover:bg-elevated hover:text-text-primary"
              >
                Sembunyikan
              </button>
            </div>

            <div className="p-5">
              {leftTab === "materi" ? <TheoryPanel blocks={lesson.theory} /> : null}

              {leftTab === "referensi" ? (
                hasReference ? (
                  <div className="flex flex-col gap-4">
                    <p className="text-xs text-muted">
                      Rangkuman cepat dari materi lesson ini.
                    </p>
                    {referenceCode.map((block, index) =>
                      block.type === "code" ? (
                        <CodeBlock
                          key={index}
                          code={block.code}
                          language={block.language}
                        />
                      ) : null,
                    )}
                    {referencePoints.length > 0 ? (
                      <ul className="flex flex-col gap-1.5">
                        {referencePoints.map((item, index) => (
                          <li
                            key={index}
                            className="flex gap-2 text-sm leading-relaxed text-secondary"
                          >
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-pill bg-cyan-bright" />
                            <span>
                              <InlineText text={item} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {referenceCallouts.map((block, index) =>
                      block.type === "callout" ? (
                        <div
                          key={index}
                          className="rounded-control border border-border-primary bg-charcoal p-3"
                        >
                          {block.title ? (
                            <p className="font-display text-xs font-bold text-cyan-bright">
                              {block.title}
                            </p>
                          ) : null}
                          <p className="mt-0.5 text-sm leading-relaxed text-secondary">
                            <InlineText text={block.text} />
                          </p>
                        </div>
                      ) : null,
                    )}
                  </div>
                ) : (
                  <EmptyState
                    icon="book-lesson"
                    title="Belum ada referensi"
                    text="Lesson ini tidak punya potongan kode atau poin ringkasan."
                  />
                )
              ) : null}

              {leftTab === "submissions" ? (
                submissions.length > 0 ? (
                  <ul className="flex flex-col gap-2">
                    {submissions.map((submission) => (
                      <li
                        key={submission.id}
                        className={cn(
                          "rounded-control border p-3",
                          submission.passed
                            ? "border-success/25 bg-success-bg/40"
                            : "border-danger/25 bg-danger-bg/40",
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <Icon
                            name={submission.passed ? "check-complete" : "quiz-check"}
                            size={14}
                            className={submission.passed ? "text-success" : "text-danger"}
                          />
                          <p
                            className={cn(
                              "min-w-0 flex-1 truncate font-display text-xs font-bold",
                              submission.passed ? "text-success" : "text-danger",
                            )}
                          >
                            {submission.exercise}
                          </p>
                          <span className="font-mono text-[10px] text-muted">
                            {submission.at}
                          </span>
                        </div>
                        {submission.message ? (
                          <pre className="mt-1.5 overflow-x-auto whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-secondary">
                            {submission.message}
                          </pre>
                        ) : null}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState
                    icon="terminal-cli"
                    title="Belum ada percobaan"
                    text="Tekan Check pada sebuah latihan, riwayatnya muncul di sini."
                  />
                )
              ) : null}

              {leftTab === "analisis" ? (
                <div className="flex flex-col gap-4">
                  <p className="font-display text-sm font-extrabold text-text-primary">
                    Analisis: {active.title}
                  </p>

                  {isQuizExercise(active) ? (
                    <>
                      <div className="rounded-control border border-success/25 bg-success-bg/40 p-3">
                        <p className="font-display text-[11px] font-bold text-success uppercase">
                          Jawaban benar
                        </p>
                        <p className="mt-1 font-mono text-sm text-text-primary">
                          {active.options.find((o) => o.id === active.correctOptionId)?.text}
                        </p>
                      </div>
                      <p className="text-sm leading-relaxed text-secondary">
                        {active.explanation}
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="rounded-control border border-warning/30 bg-warning-bg/40 p-3">
                        <p className="mb-2 font-display text-[11px] font-bold text-warning">
                          Solusi resmi · coba dulu sendiri sebelum melihat ini
                        </p>
                        <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-text-primary">
                          <code>{active.solution}</code>
                        </pre>
                        <Button variant="gold" size="sm" className="mt-2" onClick={useSolution}>
                          Pakai solusi ini
                        </Button>
                      </div>
                      <div>
                        <p className="mb-1.5 font-display text-[11px] font-bold tracking-wide text-muted uppercase">
                          Test yang dijalankan
                        </p>
                        <ul className="flex flex-col gap-1">
                          {active.tests
                            .filter((t) => !t.hidden)
                            .map((test) => (
                              <li
                                key={test.id}
                                className="flex items-center gap-2 rounded-control border border-border-primary bg-charcoal px-3 py-1.5 text-xs text-secondary"
                              >
                                <Icon name="quiz-check" size={13} className="text-cyan-bright" />
                                {test.name}
                              </li>
                            ))}
                        </ul>
                      </div>
                    </>
                  )}
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* Kolom kanan: sandbox */}
        <section aria-label="Latihan" className="flex flex-col gap-4">
          {theoryHidden ? (
            <button
              onClick={() => setTheoryHidden(false)}
              className="flex items-center gap-2 self-start rounded-control border border-border-primary bg-graphite px-3 py-1.5 font-display text-[11px] font-bold text-secondary transition-colors hover:text-text-primary"
            >
              <Icon name="roadmap-path" size={14} />
              Tampilkan materi
            </button>
          ) : null}

          {/* Progress bar ala Coddy */}
          <div className="flex items-center gap-3">
            <div className="h-2.5 flex-1 overflow-hidden rounded-pill bg-progress-track">
              <div
                className="h-full rounded-pill bg-cyan-bright transition-[width] duration-500 ease-out"
                style={{
                  width: `${(solvedCount / Math.max(lesson.exercises.length, 1)) * 100}%`,
                }}
              />
            </div>
            <span className="font-mono text-[10px] font-bold text-muted">
              {solvedCount}/{lesson.exercises.length}
            </span>
          </div>

          {/* Exercise tabs */}
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Daftar latihan">
            {lesson.exercises.map((exercise, index) => {
              const solved = isQuizExercise(exercise)
                ? isQuizSolved(exercise, quizState[exercise.id])
                : isCodeSolved(results[exercise.id], exercise.tests.length);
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
                  {isQuizExercise(exercise) ? "Kuis" : "Latihan"} {index + 1}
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
              {/* QUIZ */}
              {isQuizExercise(active) ? (
                <>
                  {active.codeContext ? (
                    <CodeBlock code={active.codeContext} language={language} />
                  ) : null}

                  <div className="mt-4 flex flex-col gap-2">
                    {active.options.map((option, index) => {
                      const submitted = activeQuizState?.submitted ?? false;
                      const selected = activeQuizState?.selected === option.id;
                      const isCorrect = submitted && option.id === active.correctOptionId;
                      const isWrongPick = submitted && selected && !isCorrect;

                      return (
                        <div key={option.id} className="flex items-center gap-2">
                          <span
                            className={cn(
                              "flex h-9 w-9 shrink-0 items-center justify-center rounded-control border font-mono text-xs font-bold",
                              isCorrect
                                ? "border-success/40 bg-success-bg text-success"
                                : isWrongPick
                                  ? "border-danger/40 bg-danger-bg text-danger"
                                  : "border-border-primary bg-elevated text-muted",
                            )}
                          >
                            {isCorrect ? "✓" : isWrongPick ? "✕" : index + 1}
                          </span>
                          <button
                            onClick={() => selectOption(option.id)}
                            disabled={submitted}
                            aria-pressed={selected}
                            className={cn(
                              "flex-1 rounded-control border px-3.5 py-2.5 text-left font-mono text-sm transition-colors",
                              isCorrect
                                ? "border-success bg-success-bg/50 text-success"
                                : isWrongPick
                                  ? "border-danger bg-danger-bg/50 text-danger"
                                  : selected
                                    ? "border-cyan-bright bg-cyan-bright/5 text-text-primary"
                                    : "border-border-primary bg-charcoal text-secondary hover:border-strong hover:text-text-primary",
                              submitted && "cursor-default",
                            )}
                          >
                            {option.text}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  {activeQuizState?.submitted ? (
                    <div
                      className={cn(
                        "mt-4 rounded-control border p-3.5",
                        activeQuizCorrect
                          ? "border-success/30 bg-success-bg/50"
                          : "border-danger/30 bg-danger-bg/50",
                      )}
                      role="status"
                    >
                      <p
                        className={cn(
                          "flex items-center gap-2 font-display text-sm font-bold",
                          activeQuizCorrect ? "text-success" : "text-danger",
                        )}
                      >
                        <Icon
                          name={activeQuizCorrect ? "check-complete" : "quiz-check"}
                          size={16}
                        />
                        {activeQuizCorrect ? "Jawaban benar!" : "Jawaban salah"}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-secondary">
                        {active.explanation}
                      </p>
                    </div>
                  ) : null}

                  <div className="mt-4">
                    {!activeQuizState?.submitted ? (
                      <Button
                        size="lg"
                        className="w-full"
                        onClick={submitQuiz}
                        disabled={!activeQuizState?.selected}
                      >
                        Submit jawaban
                        <EnterHint />
                      </Button>
                    ) : activeQuizCorrect ? (
                      <Button
                        size="lg"
                        variant="success"
                        className="w-full"
                        onClick={goToNextExercise}
                      >
                        {isLastExercise ? "Selesai" : "Lanjut"}
                        <EnterHint />
                      </Button>
                    ) : (
                      <Button
                        size="lg"
                        variant="secondary"
                        className="w-full"
                        onClick={retryQuiz}
                      >
                        Coba lagi
                      </Button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  {/* CODE EXERCISE: web = editor + preview, lainnya = editor + worker */}
                  {isWeb ? (
                    <div className="flex flex-col gap-3">
                      <CodeEditor
                        value={codes[active.id] ?? ""}
                        onChange={updateCode}
                        language={language}
                        height="220px"
                        ariaLabel={`Editor latihan ${activeIndex + 1}`}
                      />
                      <WebPreview
                        language={language}
                        code={codes[active.id] ?? ""}
                        previewHtml={active.previewHtml}
                        checkRequest={webCheck}
                        onCheckResult={handleWebCheckResult}
                        height={240}
                      />
                    </div>
                  ) : (
                    <CodeEditor
                      value={codes[active.id] ?? ""}
                      onChange={updateCode}
                      language={language}
                      height="240px"
                      ariaLabel={`Editor latihan ${activeIndex + 1}`}
                    />
                  )}

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {!isWeb ? (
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
                    ) : null}
                    <Button
                      size="sm"
                      onClick={isWeb ? checkWebCode : checkCode}
                      disabled={isRunning || saving}
                    >
                      <Icon name="quiz-check" size={15} />
                      {saving ? "Menyimpan..." : "Check"}
                    </Button>
                    <Button variant="ghost" size="sm" onClick={resetCode} disabled={isRunning}>
                      Reset
                    </Button>
                    <span aria-live="polite" className="font-mono text-[10px] text-muted">
                      {saveState === "saving"
                        ? "menyimpan draft..."
                        : saveState === "saved"
                          ? "draft tersimpan"
                          : ""}
                    </span>
                  </div>

                  {/* Console */}
                  <div className="mt-4 overflow-hidden rounded-control border border-white/5 bg-code-editor">
                    <div className="flex items-center justify-between border-b border-white/5 px-3 py-1.5">
                      <span className="font-mono text-[10px] font-bold tracking-wider text-muted uppercase">
                        Console
                      </span>
                      <Icon name="terminal-cli" size={13} className="text-muted" />
                    </div>
                    <div className="max-h-48 min-h-[64px] overflow-auto p-3 font-mono text-xs leading-relaxed">
                      {activeCodeResult ? (
                        <>
                          {activeCodeResult.output ? (
                            <pre className="whitespace-pre-wrap text-secondary">
                              {activeCodeResult.output}
                            </pre>
                          ) : null}
                          {activeCodeResult.error ? (
                            <pre className="mt-1 whitespace-pre-wrap text-danger">
                              {activeCodeResult.error}
                            </pre>
                          ) : null}
                          {!activeCodeResult.output && !activeCodeResult.error ? (
                            <p className="text-muted"># Tidak ada output.</p>
                          ) : null}
                        </>
                      ) : (
                        <p className="text-muted">
                          # Tekan Run untuk menjalankan kode, atau Check untuk menilai jawaban.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Test results */}
                  {activeCodeResult?.tests.length ? (
                    <ul className="mt-3 flex flex-col gap-1.5">
                      {activeCodeResult.tests.map((test) => (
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
                </>
              )}

              {/* Hints (berlaku untuk quiz dan code) */}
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
                        [active.id]: Math.min(
                          (prev[active.id] ?? 0) + 1,
                          active.hints.length,
                        ),
                      }))
                    }
                    disabled={hintsShown >= active.hints.length}
                  >
                    {hintsShown >= active.hints.length
                      ? "Semua hint terbuka"
                      : "Buka hint"}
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
                    <ButtonLink
                      href={`/learn/${pathId}/${nextLesson.id}`}
                      size="sm"
                      variant="success"
                    >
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
            onNext={!isLastExercise ? goToNextExercise : undefined}
            description={
              isQuizExercise(active)
                ? `Jawaban benar untuk "${active.title}".`
                : `${active.tests.length} test case berhasil untuk "${active.title}". Kerja bagus!`
            }
          />
        </section>
      </div>
    </div>
  );
}

function EmptyState({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div className="flex flex-col items-center py-8 text-center">
      <span className="flex h-11 w-11 items-center justify-center rounded-node border border-border-primary bg-elevated text-muted">
        <Icon name={icon} size={22} />
      </span>
      <p className="mt-3 font-display text-sm font-bold text-text-primary">{title}</p>
      <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted">{text}</p>
    </div>
  );
}
