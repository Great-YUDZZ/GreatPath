import { cssPath } from "@/content/css";
import { htmlPath } from "@/content/html";
import { javascriptPath } from "@/content/javascript";
import { pythonPath } from "@/content/python";
import { reactPath } from "@/content/react";
import type { Language, LearningPath, Lesson, Stage } from "./types";

/**
 * Loader kurikulum. Konten adalah kode statis, jadi semua fungsi di sini
 * sinkron dan bisa dipanggil dari Server Component tanpa query database.
 */

const PATHS: LearningPath[] = [pythonPath, javascriptPath, htmlPath, cssPath, reactPath];

export function getPaths(): LearningPath[] {
  return PATHS;
}

export function getPath(slug: string): LearningPath | undefined {
  return PATHS.find((p) => p.id === slug);
}

export function getPathOrThrow(slug: string): LearningPath {
  const path = getPath(slug);
  if (!path) throw new Error(`Learning path tidak ditemukan: ${slug}`);
  return path;
}

export interface FlatLesson {
  lesson: Lesson;
  stage: Stage;
  path: LearningPath;
  /** Posisi global 0-based di dalam path. */
  index: number;
}

export function getFlatLessons(path: LearningPath): FlatLesson[] {
  const flat: FlatLesson[] = [];
  for (const stage of path.stages) {
    for (const lesson of stage.lessons) {
      flat.push({ lesson, stage, path, index: flat.length });
    }
  }
  return flat;
}

export function findLesson(
  pathSlug: string,
  lessonId: string,
): FlatLesson | undefined {
  const path = getPath(pathSlug);
  if (!path) return undefined;
  return getFlatLessons(path).find((f) => f.lesson.id === lessonId);
}

export function getNextLesson(
  path: LearningPath,
  lessonId: string,
): FlatLesson | undefined {
  const flat = getFlatLessons(path);
  const current = flat.findIndex((f) => f.lesson.id === lessonId);
  if (current < 0) return undefined;
  return flat[current + 1];
}

export interface PathTotals {
  lessons: number;
  stages: number;
  xp: number;
}

export function getPathTotals(path: LearningPath): PathTotals {
  const lessons = path.stages.flatMap((s) => s.lessons);
  return {
    lessons: lessons.length,
    stages: path.stages.length,
    xp: lessons.reduce((sum, l) => sum + l.xpReward, 0),
  };
}

export interface PathCompletion {
  completedLessons: number;
  totalLessons: number;
  completedStages: number;
  totalStages: number;
  isComplete: boolean;
}

/** Hitung progress dari daftar lessonId yang sudah selesai. */
export function computePathCompletion(
  path: LearningPath,
  completedLessonIds: ReadonlySet<string>,
): PathCompletion {
  const totals = getPathTotals(path);
  const completedLessons = path.stages
    .flatMap((s) => s.lessons)
    .filter((l) => completedLessonIds.has(l.id)).length;
  const completedStages = path.stages.filter(
    (s) => s.lessons.length > 0 && s.lessons.every((l) => completedLessonIds.has(l.id)),
  ).length;

  return {
    completedLessons,
    totalLessons: totals.lessons,
    completedStages,
    totalStages: totals.stages,
    isComplete: totals.lessons > 0 && completedLessons === totals.lessons,
  };
}

/** Lesson terkunci bila lesson sebelumnya di path belum selesai. */
export function isLessonUnlocked(
  path: LearningPath,
  lessonId: string,
  completedLessonIds: ReadonlySet<string>,
): boolean {
  const flat = getFlatLessons(path);
  const index = flat.findIndex((f) => f.lesson.id === lessonId);
  if (index <= 0) return true;
  return completedLessonIds.has(flat[index - 1].lesson.id);
}

export function getLanguageLabel(language: Language): string {
  const labels: Record<Language, string> = {
    python: "Python",
    javascript: "JavaScript",
    html: "HTML",
    css: "CSS",
    jsx: "React JSX",
  };
  return labels[language];
}
