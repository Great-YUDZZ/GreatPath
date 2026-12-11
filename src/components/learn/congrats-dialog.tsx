"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

/**
 * Popup ucapan selamat saat latihan lolos semua test.
 * Tanpa dependency konfeti: partikel kecil dianimasikan dengan framer-motion,
 * dan seluruh animasi dimatikan bila user memilih reduced motion.
 */
export function CongratsDialog({
  open,
  onClose,
  onNext,
  nextLabel = "Latihan berikutnya",
  description,
}: {
  open: boolean;
  onClose: () => void;
  onNext?: () => void;
  nextLabel?: string;
  description?: string;
}) {
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          key="congrats-overlay"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
        >
          <button
            aria-label="Tutup popup"
            tabIndex={-1}
            onClick={onClose}
            className="absolute inset-0 h-full w-full cursor-default bg-black/60 backdrop-blur-[2px]"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="congrats-title"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 24 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.15 } }}
            transition={{ type: "spring", stiffness: 380, damping: 26 }}
            className="relative w-full max-w-sm overflow-hidden rounded-card border border-success/30 bg-graphite p-6 text-center shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
          >
            {!reduce ? <Confetti /> : null}

            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-pill border border-success/30 bg-success-bg text-success">
              <motion.span
                initial={reduce ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.08, type: "spring", stiffness: 400, damping: 18 }}
              >
                <Icon name="check-complete" size={30} />
              </motion.span>
            </div>

            <h2
              id="congrats-title"
              className="mt-4 font-display text-xl font-extrabold text-text-primary"
            >
              Latihan lolos!
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-secondary">
              {description ?? "Semua test case berhasil. Jawabanmu benar."}
            </p>

            <div className="mt-5 flex flex-col gap-2">
              {onNext ? <Button onClick={onNext}>{nextLabel}</Button> : null}
              <Button variant="ghost" onClick={onClose}>
                Tutup
              </Button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Confetti() {
  const colors = ["#FCAD00", "#17C986", "#38BDF2", "#F27435", "#9B98E6"];
  const pieces = Array.from({ length: 14 }, (_, i) => ({
    left: 8 + ((i * 37) % 84),
    color: colors[i % colors.length],
    delay: (i % 5) * 0.04,
    drift: ((i * 53) % 120) - 60,
    rotate: ((i * 47) % 200) - 100,
  }));

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((piece, i) => (
        <motion.span
          key={i}
          className="absolute top-8 h-2 w-2 rounded-pill"
          style={{ left: `${piece.left}%`, backgroundColor: piece.color }}
          initial={{ y: -16, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: 150,
            x: piece.drift,
            opacity: [0, 1, 1, 0],
            rotate: piece.rotate,
          }}
          transition={{ duration: 1.15, delay: piece.delay, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
