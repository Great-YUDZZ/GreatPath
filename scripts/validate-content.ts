import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { JSDOM } from "jsdom";
import { getPaths } from "../src/lib/content/loader";
import { isQuizExercise } from "../src/lib/content/types";
import type { CodeExercise, Language, LearningPath } from "../src/lib/content/types";
import { buildPreviewDocument, compileJsx } from "../src/lib/runner/web-preview";

/**
 * Validator kurikulum GreatPath.
 *
 * 1. Cek struktur: id unik, ada exercise, ada test, ada hint.
 * 2. Cek kualitas: setiap SOLUSI resmi dijalankan terhadap test-nya sendiri.
 *    Python divalidasi lewat `python3`, JavaScript lewat Node Function.
 *
 * Jalankan: npm run content:validate
 */

const errors: string[] = [];
const warnings: string[] = [];

function fail(message: string) {
  errors.push(message);
}

/** Jalankan solusi Python + test-nya di python3 lokal. */
function checkPythonExercise(exercise: CodeExercise): string | null {
  const tests = exercise.tests.map((t) => `exec(${JSON.stringify(t.code)}, _ns)`).join("\n");
  const script = `
import io, contextlib, json
_buf = io.StringIO()
_ns = {}
with contextlib.redirect_stdout(_buf):
    exec(${JSON.stringify(exercise.solution)}, _ns)
_ns["_gp_output"] = _buf.getvalue().rstrip("\\n")
${tests}
`;
  try {
    execFileSync("python3", ["-c", script], {
      encoding: "utf8",
      timeout: 5000,
      stdio: ["ignore", "pipe", "pipe"],
    });
    return null;
  } catch (err) {
    const e = err as { stderr?: string; message?: string };
    return (e.stderr || e.message || "gagal").trim().split("\n").slice(-4).join("\n");
  }
}

/** Jalankan solusi HTML/CSS/React di jsdom, memakai harness preview yang sama. */
async function checkWebExercise(
  exercise: CodeExercise,
  language: Language,
  reactRuntime: string,
): Promise<string | null> {
  const compiled =
    language === "jsx" ? compileJsx(exercise.solution) : { code: exercise.solution };
  if (compiled.error) return compiled.error;

  const doc = buildPreviewDocument({
    language,
    code: compiled.code ?? "",
    previewHtml: exercise.previewHtml,
    tests: exercise.tests.map(({ id, name, code }) => ({ id, name, code })),
    reactRuntime,
    runId: "validate",
  });

  const dom = new JSDOM(doc, {
    runScripts: "dangerously",
    pretendToBeVisual: true,
    url: "http://localhost/",
  });

  try {
    const result = await new Promise<{
      results?: Array<{ name: string; passed: boolean; message?: string }>;
    } | null>((resolve) => {
      const timer = setTimeout(() => resolve(null), 6000);
      dom.window.addEventListener("message", (event: MessageEvent) => {
        const data = (event as MessageEvent).data;
        if (data && data.type === "gp-web-result") {
          clearTimeout(timer);
          resolve(data);
        }
      });
    });

    if (!result) return "tidak ada hasil test dalam 6 detik";
    const failed = (result.results ?? []).filter((r) => !r.passed);
    if (failed.length > 0) {
      return failed.map((r) => `${r.name}: ${r.message}`).join("\n");
    }
    return null;
  } finally {
    dom.window.close();
  }
}

/** Jalankan solusi JavaScript + test-nya di Node dengan harness yang sama seperti worker. */
async function checkJsExercise(exercise: CodeExercise): Promise<string | null> {
  const logs: string[] = [];
  const fakeConsole = {
    log: (...args: unknown[]) => logs.push(args.map((a) => String(a)).join(" ")),
    info: (...args: unknown[]) => logs.push(args.map((a) => String(a)).join(" ")),
    warn: (...args: unknown[]) => logs.push(args.map((a) => String(a)).join(" ")),
    error: (...args: unknown[]) => logs.push(args.map((a) => String(a)).join(" ")),
  };
  const testEntries = exercise.tests
    .map(
      (t) =>
        `__gpTest(${JSON.stringify(t.id)}, ${JSON.stringify(t.name)}, async () => {\n${t.code}\n});`,
    )
    .join("\n");
  const wrapped = `
    "use strict";
    return (async () => {
      let __gpOutput = "";
      const __gpResults = [];
      async function __gpTest(id, name, fn) {
        __gpOutput = __gpLogs.join("\\n");
        try { await fn(); __gpResults.push({ id, name, passed: true }); }
        catch (err) { __gpResults.push({ id, name, passed: false, message: String((err && err.message) || err) }); }
      }
      ${exercise.solution}
      ${testEntries}
      return __gpResults;
    })();
  `;
  try {
    const fn = new Function("console", "__gpLogs", wrapped) as (
      c: unknown,
      l: string[],
    ) => Promise<Array<{ passed: boolean; message?: string; name: string }>>;
    const results = await fn(fakeConsole, logs);
    const failed = results.filter((r) => !r.passed);
    if (failed.length > 0) {
      return failed.map((r) => `${r.name}: ${r.message}`).join("\n");
    }
    return null;
  } catch (err) {
    return (err as Error).message;
  }
}

async function checkPath(path: LearningPath) {
  const lessonIds = new Set<string>();
  const slugs = new Set<string>();
  let totalExercises = 0;

  if (path.stages.length === 0) fail(`${path.id}: path tanpa stage.`);

  for (const stage of path.stages) {
    if (stage.lessons.length === 0) fail(`${path.id}/${stage.id}: stage tanpa lesson.`);

    for (const lesson of stage.lessons) {
      const where = `${path.id}/${stage.id}/${lesson.id}`;

      if (lessonIds.has(lesson.id)) fail(`${where}: id lesson duplikat.`);
      lessonIds.add(lesson.id);

      if (slugs.has(lesson.slug)) fail(`${where}: slug "${lesson.slug}" duplikat.`);
      slugs.add(lesson.slug);

      if (lesson.xpReward <= 0) fail(`${where}: xpReward harus > 0.`);
      if (lesson.theory.length === 0) fail(`${where}: theory kosong.`);
      if (lesson.exercises.length === 0) fail(`${where}: tidak ada exercise.`);

      const exerciseIds = new Set<string>();
      for (const exercise of lesson.exercises) {
        totalExercises += 1;
        if (exerciseIds.has(exercise.id)) {
          fail(`${where}: id exercise duplikat: ${exercise.id}`);
        }
        exerciseIds.add(exercise.id);

        if (exercise.hints.length === 0) {
          warnings.push(`${where}/${exercise.id}: tanpa hint.`);
        }

        if (isQuizExercise(exercise)) {
          // Quiz: opsi cukup, id unik, jawaban benar ada di opsi, ada penjelasan.
          if (exercise.options.length < 2) {
            fail(`${where}/${exercise.id}: quiz butuh minimal 2 opsi.`);
          }
          const optionIds = new Set(exercise.options.map((o) => o.id));
          if (optionIds.size !== exercise.options.length) {
            fail(`${where}/${exercise.id}: id opsi quiz duplikat.`);
          }
          if (!optionIds.has(exercise.correctOptionId)) {
            fail(`${where}/${exercise.id}: correctOptionId tidak ada di opsi.`);
          }
          if (!exercise.explanation.trim()) {
            fail(`${where}/${exercise.id}: quiz tanpa penjelasan.`);
          }
          continue;
        }

        if (!exercise.starterCode.trim()) fail(`${where}/${exercise.id}: starterCode kosong.`);
        if (!exercise.solution.trim()) fail(`${where}/${exercise.id}: solution kosong.`);
        if (exercise.tests.length === 0) fail(`${where}/${exercise.id}: tidak ada test.`);

        // Solusi harus lolos test-nya sendiri.
        if (exercise.tests.length > 0 && exercise.solution.trim()) {
          const language = path.language;
          let problem: string | null;
          if (language === "python") {
            problem = checkPythonExercise(exercise);
          } else if (language === "javascript") {
            problem = await checkJsExercise(exercise);
          } else {
            // HTML/CSS/JSX divalidasi di jsdom dengan harness preview yang sama.
            const reactRuntime =
              language === "jsx"
                ? existsSync("public/preview/react-preview.js")
                  ? readFileSync("public/preview/react-preview.js", "utf8")
                  : ""
                : "";
            if (language === "jsx" && !reactRuntime) {
              problem = "public/preview/react-preview.js belum dibuat (npm run build:preview).";
            } else {
              problem = await checkWebExercise(exercise, language, reactRuntime);
            }
          }
          if (problem) {
            fail(
              `${where}/${exercise.id}: solusi tidak lolos test.\n      ${problem.replace(/\n/g, "\n      ")}`,
            );
          }
        }
      }
    }
  }

  console.log(
    `  ${path.id.padEnd(12)} ${path.stages.length} stage, ${lessonIds.size} lesson, ${totalExercises} exercise`,
  );
}

async function main() {
  console.log("Validasi kurikulum GreatPath...");
  for (const path of getPaths()) await checkPath(path);

  for (const warning of warnings) console.warn(`  WARN  ${warning}`);

  if (errors.length > 0) {
    console.error(`\n${errors.length} error ditemukan:`);
    for (const error of errors) console.error(`  ERROR ${error}`);
    process.exit(1);
  }

  console.log(`\nOK. ${warnings.length} warning, 0 error.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
