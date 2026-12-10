import Link from "next/link";
import { Chevron, Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { LearningPath } from "@/lib/content/types";
import { isLessonUnlocked } from "@/lib/content/loader";

interface RoadmapProps {
  path: LearningPath;
  completed: ReadonlySet<string>;
  /** Lesson pertama yang belum selesai dan sudah terbuka. */
  currentLessonId?: string;
  /** Stage yang sedang dikerjakan, dibuka otomatis. */
  openStageId?: string;
}

/**
 * Roadmap vertikal expandable: satu <details> per stage berisi daftar
 * lesson dengan status selesai, terbuka, atau terkunci.
 */
export function Roadmap({
  path,
  completed,
  currentLessonId,
  openStageId,
}: RoadmapProps) {
  return (
    <div className="flex flex-col gap-3">
      {path.stages.map((stage) => {
        const completedCount = stage.lessons.filter((l) =>
          completed.has(l.id),
        ).length;
        const allDone = completedCount === stage.lessons.length;

        return (
          <details
            key={stage.id}
            id={`stage-${stage.id}`}
            open={stage.id === openStageId || allDone}
            className="group scroll-mt-24 rounded-card border border-border-primary bg-graphite [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer items-center gap-3 px-5 py-4 select-none">
              <span
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-control border",
                  allDone
                    ? "border-success/40 bg-success-bg text-success"
                    : "border-border-primary bg-elevated text-cyan-bright",
                )}
              >
                <Icon name={allDone ? "check-complete" : stage.icon} size={20} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-sm font-extrabold text-text-primary sm:text-base">
                  {stage.title}
                </span>
                <span className="block font-mono text-[11px] text-muted">
                  {completedCount}/{stage.lessons.length} lesson selesai
                </span>
              </span>
              <Chevron className="text-muted transition-transform group-open:rotate-180" />
            </summary>

            <div className="border-t border-border-primary px-3 py-3">
              <ul className="flex flex-col gap-1">
                {stage.lessons.map((lesson) => {
                  const done = completed.has(lesson.id);
                  const unlocked = isLessonUnlocked(path, lesson.id, completed);
                  const isCurrent = lesson.id === currentLessonId;

                  const inner = (
                    <>
                      <span
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-control border",
                          done
                            ? "border-success/40 bg-success-bg text-success"
                            : unlocked
                              ? "border-cyan-bright/30 bg-cyan-bright/10 text-cyan-bright"
                              : "border-border-primary bg-charcoal text-muted",
                        )}
                      >
                        <Icon
                          name={done ? "check-complete" : unlocked ? "play-run" : "lock-node"}
                          size={16}
                        />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            "block truncate font-display text-sm font-bold",
                            unlocked || done ? "text-text-primary" : "text-muted",
                          )}
                        >
                          {lesson.title}
                        </span>
                        <span className="block font-mono text-[10px] text-muted">
                          {lesson.xpReward} XP · {lesson.exercises.length} latihan
                        </span>
                      </span>
                      {isCurrent ? (
                        <span className="rounded-pill border border-cyan-bright/30 bg-cyan-bright/10 px-2 py-0.5 font-display text-[10px] font-bold text-cyan-bright">
                          Lanjut di sini
                        </span>
                      ) : done ? (
                        <span className="font-display text-[10px] font-bold text-success">
                          Selesai
                        </span>
                      ) : null}
                    </>
                  );

                  return (
                    <li key={lesson.id}>
                      {unlocked ? (
                        <Link
                          href={`/learn/${path.id}/${lesson.id}`}
                          className={cn(
                            "flex items-center gap-3 rounded-control px-2 py-2 transition-colors hover:bg-elevated",
                            isCurrent && "bg-cyan-bright/5",
                          )}
                        >
                          {inner}
                        </Link>
                      ) : (
                        <div className="flex items-center gap-3 px-2 py-2 opacity-70">
                          {inner}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </details>
        );
      })}
    </div>
  );
}
