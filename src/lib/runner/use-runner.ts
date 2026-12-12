"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Language } from "@/lib/content/types";
import type { RunnerRequest, RunnerResponse } from "@/lib/runner/types";

/**
 * Hook eksekusi kode di Web Worker.
 * - Worker dihangatkan (warmup) sejak halaman dibuka, jadi Pyodide sudah
 *   mulai dimuat sebelum user menekan Run pertama kali.
 * - Setiap eksekusi punya batas waktu; worker dihentikan paksa bila
 *   melewati batas (mencegah infinite loop membekukan halaman).
 */

const TIMEOUT_MS: Partial<Record<Language, number>> = {
  python: 12_000,
  javascript: 6_000,
};

export type RunnerStatus = "idle" | "running";

export function useRunner(language: Language) {
  // HTML/CSS/JSX memakai WebPreview (iframe), bukan worker eksekusi.
  const isExecutable = language === "python" || language === "javascript";
  const workerRef = useRef<Worker | null>(null);
  const pendingRef = useRef<((res: RunnerResponse) => void) | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [status, setStatus] = useState<RunnerStatus>("idle");

  const finish = useCallback((response: RunnerResponse) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    const resolve = pendingRef.current;
    pendingRef.current = null;
    setStatus("idle");
    resolve?.(response);
  }, []);

  const createWorker = useCallback(() => {
    const file = language === "python" ? "python" : "js";
    const worker = new Worker(`/workers/${file}.worker.js`);

    worker.onmessage = (event: MessageEvent) => {
      const data = event.data;
      if (data?.type === "ready") return;
      if (data?.type === "error") {
        finish({
          ok: false,
          output: "",
          error: String(data.error ?? "Runner gagal dimuat."),
          tests: [],
        });
        return;
      }
      finish(data as RunnerResponse);
    };

    worker.onerror = (event) => {
      finish({
        ok: false,
        output: "",
        error: event.message || "Worker gagal dimuat.",
        tests: [],
      });
    };

    workerRef.current = worker;
    return worker;
  }, [language, finish]);

  // Warmup saat mount, cleanup saat unmount / ganti bahasa.
  useEffect(() => {
    if (!isExecutable) return;
    const worker = createWorker();
    worker.postMessage({ type: "warmup" });
    return () => {
      worker.terminate();
      workerRef.current = null;
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      pendingRef.current = null;
      setStatus("idle");
    };
  }, [createWorker, isExecutable]);

  const run = useCallback(
    (request: Omit<RunnerRequest, "language">): Promise<RunnerResponse> => {
      return new Promise<RunnerResponse>((resolve) => {
        if (!isExecutable) {
          resolve({
            ok: false,
            output: "",
            error: "Bahasa ini memakai preview web, bukan worker eksekusi.",
            tests: [],
          });
          return;
        }
        if (pendingRef.current) {
          resolve({
            ok: false,
            output: "",
            error: "Masih ada eksekusi yang berjalan. Tunggu sebentar.",
            tests: [],
          });
          return;
        }

        const worker = workerRef.current ?? createWorker();
        pendingRef.current = resolve;
        setStatus("running");

        timeoutRef.current = setTimeout(() => {
          worker.terminate();
          workerRef.current = null;
          finish({
            ok: false,
            timedOut: true,
            output: "",
            error:
              "Waktu eksekusi habis. Kemungkinan ada infinite loop, worker dihentikan.",
            tests: [],
          });
        }, TIMEOUT_MS[language] ?? 6_000);

        worker.postMessage({ ...request, language });
      });
    },
    [createWorker, finish, language, isExecutable],
  );

  return { run, status, isRunning: status === "running" };
}
