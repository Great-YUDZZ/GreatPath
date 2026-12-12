"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Language } from "@/lib/content/types";
import type { TestOutcome } from "@/lib/runner/types";
import {
  buildPreviewDocument,
  compileJsx,
  type WebTestInput,
} from "@/lib/runner/web-preview";

export interface WebCheckRequest {
  runId: string;
  tests: WebTestInput[];
}

export interface WebCheckResult {
  ok: boolean;
  output: string;
  error?: string;
  tests: TestOutcome[];
  timedOut?: boolean;
}

interface WebPreviewProps {
  language: Language;
  code: string;
  previewHtml?: string;
  checkRequest: WebCheckRequest | null;
  onCheckResult: (runId: string, result: WebCheckResult) => void;
  height?: number;
}

/**
 * Preview live di iframe sandbox untuk path HTML, CSS, dan React.
 *
 * Keamanan: sandbox hanya "allow-scripts" (tanpa allow-same-origin), jadi
 * kode user tidak bisa mengakses halaman utama. Test berjalan DI DALAM
 * iframe dan mengirim hasil lewat postMessage yang divalidasi event.source.
 */
export function WebPreview({
  language,
  code,
  previewHtml,
  checkRequest,
  onCheckResult,
  height = 320,
}: WebPreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const checkPendingRef = useRef(false);
  const activeRunIdRef = useRef<string | null>(null);
  const [doc, setDoc] = useState("");
  const [reactRuntime, setReactRuntime] = useState("");

  const compiled = useMemo(
    () => (language === "jsx" ? compileJsx(code) : { code }),
    [language, code],
  );

  const needsRuntime = language === "jsx";

  // Muat bundle React sekali dari public/preview.
  useEffect(() => {
    if (!needsRuntime || reactRuntime) return;
    let cancelled = false;
    fetch("/preview/react-preview.js")
      .then((res) => (res.ok ? res.text() : ""))
      .then((text) => {
        if (!cancelled && text) setReactRuntime(text);
      })
      .catch(() => {
        /* dibiarkan: preview menampilkan pesan menunggu */
      });
    return () => {
      cancelled = true;
    };
  }, [needsRuntime, reactRuntime]);

  // Preview live dengan debounce, tidak menimpa saat check berjalan.
  useEffect(() => {
    if (compiled.error) return;
    if (needsRuntime && !reactRuntime) return;
    const timer = setTimeout(() => {
      if (checkPendingRef.current) return;
      setDoc(
        buildPreviewDocument({
          language,
          code: compiled.code ?? "",
          previewHtml,
          tests: [],
          reactRuntime,
          runId: "live",
        }),
      );
    }, 500);
    return () => clearTimeout(timer);
  }, [compiled, language, previewHtml, reactRuntime, needsRuntime]);

  // Permintaan Check: bangun dokumen dengan test lalu tunggu hasil.
  useEffect(() => {
    if (!checkRequest) return;

    if (compiled.error) {
      onCheckResult(checkRequest.runId, {
        ok: false,
        output: "",
        error: compiled.error,
        tests: [],
      });
      return;
    }
    if (needsRuntime && !reactRuntime) {
      onCheckResult(checkRequest.runId, {
        ok: false,
        output: "",
        error: "Runtime React belum siap, coba lagi sebentar.",
        tests: [],
      });
      return;
    }

    checkPendingRef.current = true;
    activeRunIdRef.current = checkRequest.runId;

    setDoc(
      buildPreviewDocument({
        language,
        code: compiled.code ?? "",
        previewHtml,
        tests: checkRequest.tests,
        reactRuntime,
        runId: checkRequest.runId,
      }),
    );

    const timer = setTimeout(() => {
      if (checkPendingRef.current) {
        checkPendingRef.current = false;
        activeRunIdRef.current = null;
        onCheckResult(checkRequest.runId, {
          ok: false,
          output: "",
          error:
            "Waktu eksekusi preview habis. Kemungkinan infinite loop, coba periksa kode loop-mu.",
          tests: [],
          timedOut: true,
        });
      }
    }, 6000);

    return () => clearTimeout(timer);
    // compiled sengaja tidak masuk dependency: check memakai snapshot saat diminta.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkRequest]);

  // Terima hasil test dari iframe.
  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (!iframeRef.current || event.source !== iframeRef.current.contentWindow) {
        return;
      }
      const data = event.data as {
        type?: string;
        runId?: string;
        results?: TestOutcome[];
        output?: string;
      } | null;
      if (!data || data.type !== "gp-web-result") return;
      if (!checkPendingRef.current || data.runId !== activeRunIdRef.current) return;

      checkPendingRef.current = false;
      activeRunIdRef.current = null;
      onCheckResult(data.runId ?? "", {
        ok: true,
        output: typeof data.output === "string" ? data.output : "",
        tests: Array.isArray(data.results) ? data.results : [],
      });
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onCheckResult]);

  const loadingRuntime = needsRuntime && !reactRuntime;

  return (
    <div className="overflow-hidden rounded-editor border border-border-primary">
      <div className="flex items-center justify-between border-b border-border-primary bg-graphite px-3 py-1.5">
        <span className="font-mono text-[10px] font-bold tracking-wider text-muted uppercase">
          Preview
        </span>
        <span className="font-mono text-[10px] text-muted">
          {language === "jsx" ? "React" : language.toUpperCase()}
        </span>
      </div>

      {compiled.error ? (
        <div className="bg-code-editor p-4 font-mono text-xs leading-relaxed whitespace-pre-wrap text-danger">
          {compiled.error}
        </div>
      ) : loadingRuntime ? (
        <div className="flex items-center justify-center bg-code-editor px-4 py-10 text-xs text-muted" style={{ height }}>
          Menyiapkan runtime React...
        </div>
      ) : (
        <iframe
          ref={iframeRef}
          title="Preview kode"
          sandbox="allow-scripts"
          srcDoc={doc}
          className="w-full bg-white"
          style={{ height }}
        />
      )}
    </div>
  );
}

/** Helper kecil untuk membuat runId unik di sisi client. */
export function makeRunId(): string {
  return `run-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function useStableCallback<T extends (...args: never[]) => unknown>(fn: T): T {
  const ref = useRef(fn);
  useEffect(() => {
    ref.current = fn;
  }, [fn]);
  return useCallback(((...args: Parameters<T>) => ref.current(...args)) as T, []);
}
