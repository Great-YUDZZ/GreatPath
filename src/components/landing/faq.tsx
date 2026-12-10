"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Chevron } from "@/components/ui/icon";

const FAQS = [
  {
    q: "Apakah GreatPath gratis?",
    a: "Ya, seluruh lesson dan latihan gratis. Cukup buat akun supaya progress, XP, dan streak-mu tersimpan.",
  },
  {
    q: "Bahasa apa saja yang tersedia?",
    a: "Saat ini Python dan JavaScript. Dua bahasa ini fondasi yang kuat sebelum belajar framework apa pun.",
  },
  {
    q: "Kode yang kutulis dijalankan di mana?",
    a: "Seluruhnya di browser kamu. Python berjalan lewat Pyodide (WebAssembly) dan JavaScript di Web Worker terisolasi dengan batas waktu, jadi tidak ada kode yang dikirim ke server.",
  },
  {
    q: "Bagaimana latihanku dinilai?",
    a: "Setiap soal punya test case otomatis. Kode kamu dijalankan, lalu test memeriksa hasilnya. Kalau ada yang gagal, pesan errornya menunjukkan apa yang perlu diperbaiki.",
  },
  {
    q: "Apakah butuh pengalaman coding sebelumnya?",
    a: "Tidak. Path Python dan JavaScript dimulai dari nol: print pertama, variabel, sampai project mini.",
  },
];

export function Faq() {
  const [open, setOpen] = useState<string | null>(FAQS[0]?.q ?? null);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-2">
      {FAQS.map((item) => {
        const isOpen = open === item.q;
        return (
          <div
            key={item.q}
            className="overflow-hidden rounded-card border border-border-primary bg-graphite"
          >
            <button
              onClick={() => setOpen(isOpen ? null : item.q)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-sm font-bold text-text-primary transition-colors hover:bg-elevated/60"
            >
              {item.q}
              <Chevron direction={isOpen ? "up" : "down"} className="text-muted" />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                >
                  <p className="px-5 pb-5 text-sm leading-relaxed text-secondary">
                    {item.a}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
