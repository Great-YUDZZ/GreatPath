import type { ReactNode } from "react";
import type { TheoryBlock } from "@/lib/content/types";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

/** Renderer markdown ringan: `code` dan **bold** saja, cukup untuk instruksi. */
export function InlineText({ text }: { text: string }) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
          return (
            <code
              key={index}
              className="rounded-control bg-elevated px-1.5 py-0.5 font-mono text-[0.92em] text-cyan-bright"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={index} className="font-bold text-text-primary">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
}

const calloutStyles = {
  info: {
    wrap: "border-info/30 bg-info-bg/60",
    icon: "text-info",
    title: "text-info",
    iconName: "book-lesson",
  },
  warning: {
    wrap: "border-warning/30 bg-warning-bg/60",
    icon: "text-warning",
    title: "text-warning",
    iconName: "quiz-check",
  },
  success: {
    wrap: "border-success/30 bg-success-bg/60",
    icon: "text-success",
    title: "text-success",
    iconName: "check-complete",
  },
} as const;

export function CodeBlock({ code, language }: { code: string; language: string }) {
  return (
    <div className="overflow-hidden rounded-control border border-border-primary bg-code-editor">
      <div className="flex items-center gap-2 border-b border-white/5 px-3 py-2">
        <span className="h-2 w-2 rounded-pill bg-heart-coral/70" />
        <span className="h-2 w-2 rounded-pill bg-xp-gold/70" />
        <span className="h-2 w-2 rounded-pill bg-success/70" />
        <span className="ml-1 font-mono text-[10px] text-muted">{language}</span>
      </div>
      <pre className="overflow-x-auto p-3.5 font-mono text-[12.5px] leading-relaxed text-text-primary">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export function TheoryPanel({ blocks }: { blocks: TheoryBlock[] }) {
  return (
    <div className="flex flex-col gap-4">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "paragraph":
            return (
              <p key={index} className="text-sm leading-relaxed text-secondary">
                <InlineText text={block.text} />
              </p>
            );
          case "code":
            return (
              <CodeBlock key={index} code={block.code} language={block.language} />
            );
          case "list":
            return (
              <ul key={index} className="flex flex-col gap-1.5">
                {block.items.map((item, i) => (
                  <li
                    key={i}
                    className="flex gap-2 text-sm leading-relaxed text-secondary"
                  >
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-pill bg-cyan-bright" />
                    <span>
                      <InlineText text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "callout": {
            const style = calloutStyles[block.tone];
            return (
              <aside
                key={index}
                className={cn(
                  "flex gap-3 rounded-control border p-3.5",
                  style.wrap,
                )}
              >
                <span className={cn("mt-0.5 shrink-0", style.icon)}>
                  <Icon name={style.iconName} size={18} />
                </span>
                <div className="min-w-0">
                  {block.title ? (
                    <p className={cn("font-display text-xs font-bold uppercase tracking-wide", style.title)}>
                      {block.title}
                    </p>
                  ) : null}
                  <p className="mt-0.5 text-sm leading-relaxed text-secondary">
                    <InlineText text={block.text} />
                  </p>
                </div>
              </aside>
            );
          }
          default:
            return null;
        }
      })}
    </div>
  );
}
