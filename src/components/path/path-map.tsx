import { cn } from "@/lib/utils";
import type { LearningPath } from "@/lib/content/types";

export type StageState = "completed" | "current" | "locked";

interface PathMapProps {
  path: LearningPath;
  stageStates: Record<string, StageState>;
  completedCounts: Record<string, { completed: number; total: number }>;
}

/**
 * Peta serpentine S-curve ala PathForge: node squircle bertumpuk di
 * sepanjang garis putus-putus vertikal, label bergantian kiri dan kanan.
 */
export function PathMap({ path, stageStates, completedCounts }: PathMapProps) {
  return (
    <div className="relative flex flex-col gap-8 sm:gap-10" aria-label="Peta learning path">
      <div
        aria-hidden="true"
        className="path-dotted absolute inset-y-2 left-1/2 w-[3px] -translate-x-1/2 opacity-60"
      />

      {path.stages.map((stage, index) => {
        const state = stageStates[stage.id] ?? "locked";
        const counts = completedCounts[stage.id] ?? { completed: 0, total: 0 };
        const left = index % 2 === 0;

        return (
          <div key={stage.id} className="relative flex items-center">
            <div className={cn("flex-1", left ? "order-1 text-right pr-4 sm:pr-6" : "order-3 text-left pl-4 sm:pl-6")}>
              <a
                href={`#stage-${stage.id}`}
                className="group inline-flex flex-col gap-0.5"
              >
                <span
                  className={cn(
                    "font-display text-sm font-extrabold transition-colors sm:text-base",
                    state === "locked"
                      ? "text-muted"
                      : "text-text-primary group-hover:text-cyan-bright",
                  )}
                >
                  {stage.title}
                </span>
                <span className="font-mono text-[11px] text-muted">
                  {counts.completed}/{counts.total} lesson
                </span>
              </a>
            </div>

            <div className="order-2 relative z-10">
              {state === "current" ? (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-pulse rounded-node border-2 border-cyan-bright/50"
                />
              ) : null}
              <span
                className={cn(
                  "flex h-14 w-14 items-center justify-center rounded-node border-2 font-display text-lg font-extrabold shadow-[0_4px_0_0_rgba(0,0,0,0.35)]",
                  state === "completed" &&
                    "border-success bg-success-bg text-success",
                  state === "current" && "border-cyan-bright bg-cta text-white",
                  state === "locked" &&
                    "border-border-primary bg-elevated text-muted",
                )}
                aria-label={`Stage ${index + 1}: ${stage.title} (${state})`}
              >
                {index + 1}
              </span>
            </div>

            <div className={cn("flex-1", left ? "order-3" : "order-1")} />
          </div>
        );
      })}

      <div className="relative flex items-center justify-center">
        <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-pill border-2 border-xp-gold/50 bg-charcoal text-xp-gold">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="8" r="6" />
            <path d="M8.2 13 7 22l5-3 5 3-1.2-9" />
          </svg>
        </span>
      </div>
    </div>
  );
}
