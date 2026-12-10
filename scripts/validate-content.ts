import { getPaths } from "../src/lib/content/loader";
import type { LearningPath } from "../src/lib/content/types";

/**
 * Validator kurikulum: dijalankan di CI/lokal untuk memastikan semua
 * lesson dan exercise konsisten sebelum konten baru di-push.
 *
 * Jalankan: npm run content:validate
 */

const errors: string[] = [];
const warnings: string[] = [];

function fail(message: string) {
  errors.push(message);
}

function checkPath(path: LearningPath) {
  const lessonIds = new Set<string>();
  const slugs = new Set<string>();
  let totalExercises = 0;

  if (path.stages.length === 0) fail(`${path.id}: path tanpa stage.`);

  path.stages.forEach((stage, stageIndex) => {
    if (stage.lessons.length === 0) {
      fail(`${path.id}/${stage.id}: stage tanpa lesson.`);
    }

    stage.lessons.forEach((lesson, lessonIndex) => {
      const where = `${path.id}/${stage.id}/${lesson.id}`;

      if (lessonIds.has(lesson.id)) fail(`${where}: id lesson duplikat.`);
      lessonIds.add(lesson.id);

      if (slugs.has(lesson.slug)) fail(`${where}: slug "${lesson.slug}" duplikat.`);
      slugs.add(lesson.slug);

      if (lesson.stageId !== undefined) {
        // field lama, tidak dipakai lagi
      }
      if (lesson.order !== lessonIndex + 1) {
        warnings.push(`${where}: order ${lesson.order} tidak berurutan (${lessonIndex + 1}).`);
      }
      if (lesson.xpReward <= 0) fail(`${where}: xpReward harus > 0.`);
      if (lesson.theory.length === 0) fail(`${where}: theory kosong.`);
      if (lesson.exercises.length === 0) fail(`${where}: tidak ada exercise.`);

      const exerciseIds = new Set<string>();
      lesson.exercises.forEach((exercise) => {
        totalExercises += 1;
        if (exerciseIds.has(exercise.id)) {
          fail(`${where}: id exercise duplikat: ${exercise.id}`);
        }
        exerciseIds.add(exercise.id);

        if (!exercise.starterCode.trim()) fail(`${where}/${exercise.id}: starterCode kosong.`);
        if (!exercise.solution.trim()) fail(`${where}/${exercise.id}: solution kosong.`);
        if (exercise.tests.length === 0) fail(`${where}/${exercise.id}: tidak ada test.`);
        if (exercise.hints.length === 0) {
          warnings.push(`${where}/${exercise.id}: tanpa hint.`);
        }
      });
    });

    if (stageIndex > 0 && stage.lessons.length < 3) {
      warnings.push(`${path.id}/${stage.id}: hanya ${stage.lessons.length} lesson.`);
    }
  });

  console.log(
    `  ${path.id.padEnd(12)} ${path.stages.length} stage, ${lessonIds.size} lesson, ${totalExercises} exercise`,
  );
}

console.log("Validasi kurikulum GreatPath...");
for (const path of getPaths()) checkPath(path);

for (const warning of warnings) console.warn(`  WARN  ${warning}`);

if (errors.length > 0) {
  console.error(`\n${errors.length} error ditemukan:`);
  for (const error of errors) console.error(`  ERROR ${error}`);
  process.exit(1);
}

console.log(`\nOK. ${warnings.length} warning, 0 error.`);
