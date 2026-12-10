/**
 * Model konten kurikulum.
 *
 * Seluruh kurikulum adalah kode TypeScript ter-version di `src/content`,
 * bukan data database. Dengan begitu reviewer bisa mengecek setiap lesson
 * lewat git, dan progress user cukup menyimpan `lessonId`.
 */

export type PathSlug = "python" | "javascript";
export type Language = "python" | "javascript";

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

export interface Exercise {
  id: string;
  title: string;
  /** Instruksi latihan dalam markdown ringan. */
  instructions: string;
  starterCode: string;
  /** Solusi resmi, hanya ditampilkan setelah user menyerah. */
  solution: string;
  tests: TestCase[];
  hints: string[];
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
