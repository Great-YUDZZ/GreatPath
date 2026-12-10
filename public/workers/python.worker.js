/* GreatPath · Python runner
 * Memuat Pyodide (WebAssembly) dari CDN di dalam Web Worker, menjalankan
 * kode user, lalu menjalankan test di namespace yang sama.
 * Timeout dan terminasi worker ditangani oleh halaman utama.
 */

const PYODIDE_VERSION = "0.29.5";
const PYODIDE_BASE = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;

let pyodidePromise = null;

function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      importScripts(`${PYODIDE_BASE}pyodide.js`);
      const py = await loadPyodide({ indexURL: PYODIDE_BASE });
      // Pesan input() yang jelas: tidak ada input interaktif di browser.
      py.runPython(
        "import builtins\n" +
          "def _gp_input(prompt=''):\n" +
          "    raise RuntimeError('input() tidak didukung di editor browser. Pakai variabel biasa.')\n" +
          "builtins.input = _gp_input\n",
      );
      return py;
    })();
  }
  return pyodidePromise;
}

function cleanError(err) {
  const raw = err && err.message ? String(err.message) : String(err);
  const lines = raw.trim().split("\n").filter(Boolean);
  // Ambil maksimal 12 baris terakhir supaya traceback panjang tetap terbaca.
  return lines.slice(-12).join("\n");
}

self.onmessage = async (event) => {
  const data = event.data || {};

  if (data.type === "warmup") {
    try {
      await getPyodide();
      self.postMessage({ type: "ready" });
    } catch (err) {
      self.postMessage({ type: "error", error: cleanError(err) });
    }
    return;
  }

  const code = String(data.code ?? "");
  const tests = Array.isArray(data.tests) ? data.tests : [];
  const logs = [];

  try {
    const py = await getPyodide();

    py.setStdout({ batched: (text) => logs.push(text) });
    py.setStderr({ batched: (text) => logs.push(text) });

    const namespace = py.globals.get("dict")();
    const results = [];
    let fatalError = null;

    try {
      py.runPython(code, { globals: namespace });
      // Ekspos stdout yang sudah terkumpul ke test, supaya latihan print
      // bisa divalidasi: assert _gp_output == "Halo"
      py.runPython(`_gp_output = ${JSON.stringify(logs.join("\n"))}`, {
        globals: namespace,
      });
      for (const test of tests) {
        try {
          py.runPython(test.code, { globals: namespace });
          results.push({ id: test.id, name: test.name, passed: true });
        } catch (err) {
          results.push({
            id: test.id,
            name: test.name,
            passed: false,
            message: cleanError(err),
          });
        }
      }
    } catch (err) {
      fatalError = cleanError(err);
    } finally {
      namespace.destroy();
    }

    self.postMessage({
      ok: fatalError === null,
      output: logs.join("\n"),
      error: fatalError ?? undefined,
      tests: results,
    });
  } catch (err) {
    self.postMessage({
      ok: false,
      output: logs.join("\n"),
      error: cleanError(err),
      tests: [],
    });
  }
};
