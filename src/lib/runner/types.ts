import type { Language } from "@/lib/content/types";

/** Kontrak pesan antara UI dan Web Worker eksekusi kode. */

export interface RunnerTestCase {
  id: string;
  name: string;
  code: string;
}

export interface RunnerRequest {
  language: Language;
  code: string;
  tests: RunnerTestCase[];
}

export interface TestOutcome {
  id: string;
  name: string;
  passed: boolean;
  message?: string;
}

export interface RunnerResponse {
  /** False bila kode user crash sebelum test selesai. */
  ok: boolean;
  /** stdout Python atau console.log JavaScript. */
  output: string;
  error?: string;
  tests: TestOutcome[];
  /** Diisi oleh hook saat worker dihentikan karena melewati batas waktu. */
  timedOut?: boolean;
}
