"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
}

interface TabsProps {
  tabs: TabItem[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
}

/** Tab aksesibel dengan indikator geser (layoutId). */
export function Tabs({ tabs, active, onChange, className }: TabsProps) {
  return (
    <div
      role="tablist"
      className={cn(
        "flex flex-wrap gap-1 rounded-control border border-border-primary bg-charcoal p-1",
        className,
      )}
    >
      {tabs.map((tab) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative rounded-control px-3 py-1.5 font-display text-xs font-bold transition-colors",
              selected ? "text-text-primary" : "text-muted hover:text-secondary",
            )}
          >
            {selected ? (
              <motion.span
                layoutId="tab-indicator"
                className="absolute inset-0 rounded-control border border-border-primary bg-elevated"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            ) : null}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
