/* GreatPath · JavaScript runner
 * Berjalan di Web Worker terisolasi. Kode user dieksekusi di scope
 * function bersama dengan harness test, lalu hasilnya dikirim balik.
 * Timeout dan terminasi worker ditangani oleh halaman utama.
 */

function formatValue(value) {
  if (typeof value === "string") return value;
  try {
    const seen = new WeakSet();
    return JSON.stringify(value, (_key, v) => {
      if (typeof v === "object" && v !== null) {
        if (seen.has(v)) return "[Circular]";
        seen.add(v);
      }
      if (typeof v === "bigint") return `${v}n`;
      return v;
    });
  } catch {
    try {
      return String(value);
    } catch {
      return "[Unprintable]";
    }
  }
}

self.onmessage = async (event) => {
  const data = event.data || {};

  if (data.type === "warmup") {
    self.postMessage({ type: "ready" });
    return;
  }

  const code = String(data.code ?? "");
  const tests = Array.isArray(data.tests) ? data.tests : [];
  const logs = [];

  const fakeConsole = {
    log: (...args) => logs.push(args.map(formatValue).join(" ")),
    info: (...args) => logs.push(args.map(formatValue).join(" ")),
    warn: (...args) => logs.push(args.map(formatValue).join(" ")),
    error: (...args) => logs.push(args.map(formatValue).join(" ")),
    debug: (...args) => logs.push(args.map(formatValue).join(" ")),
  };

  const testEntries = tests
    .map(
      (t) =>
        `__gpTest(${JSON.stringify(t.id)}, ${JSON.stringify(t.name)}, async () => {\n${t.code}\n});`,
    )
    .join("\n");

  // Kode user dan test berbagi satu function scope, sehingga fungsi/variabel
  // yang dibuat user bisa dipakai oleh test.
  const wrapped = `
    "use strict";
    return (async () => {
      let __gpOutput = "";
      const __gpResults = [];
      async function __gpTest(id, name, fn) {
        __gpOutput = __gpLogs.join("\\n");
        try {
          await fn();
          __gpResults.push({ id, name, passed: true });
        } catch (err) {
          const message = err && err.message ? String(err.message) : String(err);
          __gpResults.push({ id, name, passed: false, message });
        }
      }
      ${code}
      ${testEntries}
      return __gpResults;
    })();
  `;

  try {
    const fn = new Function("console", "__gpLogs", wrapped);
    const results = await fn(fakeConsole, logs);
    self.postMessage({
      ok: true,
      output: logs.join("\n"),
      tests: results,
    });
  } catch (err) {
    const message = err && err.message ? String(err.message) : String(err);
    self.postMessage({
      ok: false,
      output: logs.join("\n"),
      error: message,
      tests: [],
    });
  }
};
