/**
 * Model konten kurikulum.
 *
 * Seluruh kurikulum adalah kode TypeScript ter-version di `src/content`,
 * bukan data database. Dengan begitu reviewer bisa mengecek setiap lesson
 * lewat git, dan progress user cukup menyimpan `lessonId`.
 */

export type PathSlug = "python" | "javascript" | "html" | "css" | "react";
export type Language = "python" | "javascript" | "html" | "css" | "jsx";

export interface TestCase {
  id: string;
  name: string;
  /**
   * Kode test yang dijalankan SETELAH kode user, di scope yang sama.
   * Test dianggap gagal bila kode ini melempar error.
   */
  code: string;
  /** Test tersembunyi tidak ditampilkan ke user sebelum check. */
  hidden?: boolean;
}

interface ExerciseBase {
  id: string;
  title: string;
  /** Instruksi latihan dalam markdown ringan. */
  instructions: string;
  hints: string[];
}

/** Latihan menulis kode, divalidasi lewat test case. */
export interface CodeExercise extends ExerciseBase {
  kind?: "code";
  starterCode: string;
  /** Solusi resmi, ditampilkan di tab Analisis Solusi. */
  solution: string;
  tests: TestCase[];
  /**
   * HTML scaffold untuk latihan CSS: CSS user ditempel ke dokumen ini.
   * Kalau kosong, preview memakai scaffold default.
   */
  previewHtml?: string;
}

export interface QuizOption {
  id: string;
  text: string;
}

/** Soal pilihan ganda untuk mengecek pemahaman sebelum/sesudah latihan. */
export interface QuizExercise extends ExerciseBase {
  kind: "quiz";
  /** Potongan kode yang ditampilkan sebagai konteks soal. */
  codeContext?: string;
  options: QuizOption[];
  correctOptionId: string;
  /** Penjelasan yang muncul setelah user menjawab. */
  explanation: string;
}

export type Exercise = CodeExercise | QuizExercise;

export function isQuizExercise(exercise: Exercise): exercise is QuizExercise {
  return exercise.kind === "quiz";
}

export function isCodeExercise(exercise: Exercise): exercise is CodeExercise {
  return exercise.kind !== "quiz";
}

export type TheoryBlock =
  | { type: "paragraph"; text: string }
  | { type: "code"; language: Language; code: string }
  | { type: "list"; items: string[] }
  | {
      type: "callout";
      tone: "info" | "warning" | "success";
      title?: string;
      text: string;
    };

export interface Lesson {
  /** Unik global, contoh: "py-1-1". */
  id: string;
  /** Unik dalam satu path, dipakai di URL. */
  slug: string;
  title: string;
  summary: string;
  order: number;
  xpReward: number;
  theory: TheoryBlock[];
  exercises: Exercise[];
}

export interface Stage {
  id: string;
  title: string;
  description: string;
  /** Nama file ikon SVG tanpa ekstensi, dari public/icons/ui. */
  icon: string;
  lessons: Lesson[];
}

export interface LearningPath {
  id: PathSlug;
  title: string;
  tagline: string;
  description: string;
  language: Language;
  accent: "cyan" | "gold";
  /** Ikon track dari public/icons/tracks. */
  trackIcon: string;
  stages: Stage[];
}
