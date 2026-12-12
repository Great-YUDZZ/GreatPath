import { mkdir } from "node:fs/promises";
import { build } from "esbuild";

/**
 * Membuat bundle React untuk preview iframe:
 * public/preview/react-preview.js mengekspos window.React, window.createRoot.
 *
 * Jalankan ulang bila versi React berubah: npm run build:preview
 */

await mkdir("public/preview", { recursive: true });

await build({
  stdin: {
    contents: `
      import * as React from "react";
      import { createRoot } from "react-dom/client";
      window.React = React;
      window.createRoot = createRoot;
      window.ReactDOM = { createRoot };
      // Hook diekspos global supaya latihan bisa menulis useState(...) langsung.
      window.useState = React.useState;
      window.useEffect = React.useEffect;
      window.useRef = React.useRef;
      window.useMemo = React.useMemo;
      window.useCallback = React.useCallback;
    `,
    resolveDir: process.cwd(),
    loader: "js",
  },
  bundle: true,
  minify: true,
  format: "iife",
  outfile: "public/preview/react-preview.js",
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "info",
});
