import { transform } from "sucrase";
import type { Language } from "@/lib/content/types";

/**
 * Web Preview Runner: menyusun dokumen HTML untuk iframe sandbox
 * (HTML, CSS, dan React/JSX) lengkap dengan harness test.
 *
 * Prinsip keamanan: iframe memakai sandbox="allow-scripts" tanpa
 * allow-same-origin, jadi kode user berjalan di origin opaque dan tidak
 * bisa menyentuh halaman utama. Hasil test dikirim lewat postMessage.
 */

export interface WebTestInput {
  id: string;
  name: string;
  code: string;
}

export interface WebPreviewOptions {
  language: Language;
  code: string;
  previewHtml?: string;
  tests: WebTestInput[];
  /** Isi bundle React (window.React, window.createRoot) untuk lesson JSX. */
  reactRuntime?: string;
  runId: string;
}

export const DEFAULT_CSS_SCAFFOLD = `<main class="card">
  <h1>Judul Halaman</h1>
  <p>Paragraf contoh untuk latihan CSS.</p>
  <button class="tombol">Tombol</button>
</main>`;

/** Escape penutup tag supaya kode user tidak bisa keluar dari elemen script/style. */
function escapeInline(text: string, tag: "script" | "style"): string {
  return text.replace(new RegExp(`</${tag}`, "gi"), `<\\/${tag}`);
}

/** Transform JSX ke JavaScript biasa memakai sucrase (tanpa eval). */
export function compileJsx(code: string): { code?: string; error?: string } {
  try {
    const result = transform(code, {
      transforms: ["jsx"],
      jsxRuntime: "classic",
      production: true,
    });
    return { code: result.code };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return { error: message };
  }
}

function harnessInit(): string {
  return `<script>
window.__gpQueue = [];
window.__gpLogs = [];
(function () {
  var orig = { log: console.log, warn: console.warn, error: console.error };
  var stringify = function (v) {
    if (typeof v === "string") return v;
    try { return JSON.stringify(v); } catch (e) { return String(v); }
  };
  ["log", "warn", "error"].forEach(function (level) {
    console[level] = function () {
      var args = Array.prototype.slice.call(arguments);
      window.__gpLogs.push(args.map(stringify).join(" "));
      orig[level].apply(console, arguments);
    };
  });
})();
window.__gpTest = function (id, name, fn) {
  window.__gpQueue.push({ id: id, name: name, fn: fn });
};
window.__gpDone = function (runId) {
  var results = [];
  var next = function (index) {
    if (index >= window.__gpQueue.length) {
      parent.postMessage(
        { type: "gp-web-result", runId: runId, results: results, output: window.__gpLogs.join("\\n") },
        "*"
      );
      return;
    }
    var t = window.__gpQueue[index];
    var attempt = 0;
    var tryRun = function () {
      try {
        t.fn();
        results.push({ id: t.id, name: t.name, passed: true });
        next(index + 1);
      } catch (err) {
        var message = err && err.message ? String(err.message) : String(err);
        if (attempt < 18) {
          attempt += 1;
          setTimeout(tryRun, 25);
        } else {
          results.push({ id: t.id, name: t.name, passed: false, message: message });
          next(index + 1);
        }
      }
    };
    tryRun();
  };
  setTimeout(function () { next(0); }, 80);
};
</script>`;
}

function testScripts(tests: WebTestInput[]): string {
  return tests
    .map(
      (test) =>
        `<script>window.__gpTest(${JSON.stringify(test.id)}, ${JSON.stringify(test.name)}, function () {\n${escapeInline(test.code, "script")}\n});</script>`,
    )
    .join("\n");
}

function reportScript(runId: string): string {
  return `<script>
if (document.readyState === "complete") {
  window.__gpDone(${JSON.stringify(runId)});
} else {
  window.addEventListener("load", function () { window.__gpDone(${JSON.stringify(runId)}); });
}
</script>`;
}

export function buildPreviewDocument(options: WebPreviewOptions): string {
  const { language, code, previewHtml, tests, reactRuntime, runId } = options;
  const init = harnessInit();
  const testTags = testScripts(tests);
  const report = reportScript(runId);

  if (language === "html") {
    const isFullDocument = /<html[\s>]/i.test(code);
    if (isFullDocument) {
      let doc = code;
      if (/<head[\s>]/i.test(doc)) {
        doc = doc.replace(/<head([^>]*)>/i, (match) => `${match}\n${init}`);
      } else {
        doc = init + doc;
      }
      if (/<\/body>/i.test(doc)) {
        doc = doc.replace(/<\/body>/i, `${testTags}\n${report}\n</body>`);
      } else {
        doc += `\n${testTags}\n${report}`;
      }
      return doc;
    }
    return `<!doctype html><html><head><meta charset="utf-8" />${init}</head><body>\n${code}\n${testTags}\n${report}\n</body></html>`;
  }

  if (language === "css") {
    const scaffold =
      previewHtml && previewHtml.trim() ? previewHtml : DEFAULT_CSS_SCAFFOLD;
    return `<!doctype html><html><head><meta charset="utf-8" />${init}<style>${escapeInline(code, "style")}</style></head><body>\n${scaffold}\n${testTags}\n${report}\n</body></html>`;
  }

  // JSX: runtime React di-inline supaya tetap jalan di iframe opaque origin.
  const runtime = reactRuntime ?? "";
  return `<!doctype html><html><head><meta charset="utf-8" />${init}</head><body>
<div id="root"></div>
<script>${escapeInline(runtime, "script")}</script>
<script>${escapeInline(code, "script")}</script>
<script>
try {
  window.createRoot(document.getElementById("root")).render(window.React.createElement(App));
} catch (err) {
  window.__gpMountError = err;
}
</script>
${testTags}
${report}
</body></html>`;
}
