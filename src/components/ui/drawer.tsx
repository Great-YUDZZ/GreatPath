"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, type ReactNode } from "react";

interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  side?: "right" | "bottom";
}

/** Panel geser dengan backdrop, tutup lewat Escape atau klik backdrop. */
export function Drawer({
  open,
  onClose,
  title,
  children,
  side = "right",
}: DrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const panelMotion =
    side === "right"
      ? { initial: { x: "100%" }, animate: { x: 0 }, exit: { x: "100%" } }
      : { initial: { y: "100%" }, animate: { y: 0 }, exit: { y: "100%" } };

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[60]">
          <motion.button
            aria-label="Tutup panel"
            className="absolute inset-0 h-full w-full cursor-default bg-black/55 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            tabIndex={-1}
          />
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-label={title}
            {...panelMotion}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
            className={
              side === "right"
                ? "absolute top-0 right-0 flex h-full w-[min(92vw,440px)] flex-col border-l border-border-primary bg-graphite"
                : "absolute right-0 bottom-0 left-0 flex max-h-[80vh] flex-col rounded-t-card border-t border-border-primary bg-graphite"
            }
          >
            <header className="flex items-center justify-between border-b border-border-primary px-5 py-4">
              <h2 className="font-display text-base font-extrabold text-text-primary">
                {title}
              </h2>
              <button
                onClick={onClose}
                className="rounded-control px-2 py-1 text-secondary transition-colors hover:bg-elevated hover:text-text-primary"
                aria-label="Tutup"
              >
                ✕
              </button>
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto p-5">{children}</div>
          </motion.section>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
