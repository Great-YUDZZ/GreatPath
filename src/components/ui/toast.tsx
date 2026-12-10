"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Icon } from "./icon";

/**
 * Sistem toast ringan: pesan sukses, error, info, dan reward XP.
 * Maksimal 3 toast tampil sekaligus, hilang otomatis setelah 4,5 detik.
 */

type ToastTone = "success" | "error" | "info" | "xp";

interface ToastItem {
  id: number;
  title: string;
  description?: string;
  tone: ToastTone;
}

type ToastInput = Omit<ToastItem, "id">;

interface ToastContextValue {
  push: (toast: ToastInput) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const toneStyles: Record<ToastTone, { border: string; icon: string; iconName: string }> = {
  success: { border: "border-success/40", icon: "text-success", iconName: "check-complete" },
  error: { border: "border-danger/40", icon: "text-danger", iconName: "quiz-check" },
  info: { border: "border-info/40", icon: "text-info", iconName: "book-lesson" },
  xp: { border: "border-xp-gold/40", icon: "text-xp-gold", iconName: "certificate-award" },
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const push = useCallback((toast: ToastInput) => {
    const id = Date.now() + Math.random();
    setItems((prev) => [...prev.slice(-2), { ...toast, id }]);
    setTimeout(() => {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }, 4500);
  }, []);

  const value = useMemo(() => ({ push }), [push]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed right-4 bottom-4 z-[70] flex w-[min(92vw,360px)] flex-col gap-2"
      >
        <AnimatePresence>
          {items.map((item) => {
            const tone = toneStyles[item.tone];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className={`pointer-events-auto flex items-start gap-3 rounded-card border ${tone.border} bg-elevated p-4 shadow-[0_8px_28px_rgba(0,0,0,0.35)]`}
              >
                <span className={`mt-0.5 ${tone.icon}`}>
                  <Icon name={tone.iconName} size={20} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-text-primary">
                    {item.title}
                  </p>
                  {item.description ? (
                    <p className="mt-0.5 text-xs leading-relaxed text-secondary">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast harus dipakai di dalam ToastProvider");
  return ctx;
}
