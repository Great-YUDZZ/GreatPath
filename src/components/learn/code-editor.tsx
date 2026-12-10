"use client";

import { javascript } from "@codemirror/lang-javascript";
import { python } from "@codemirror/lang-python";
import CodeMirror from "@uiw/react-codemirror";
import type { Language } from "@/lib/content/types";

interface CodeEditorProps {
  value: string;
  onChange?: (value: string) => void;
  language: Language;
  height?: string;
  readOnly?: boolean;
  ariaLabel?: string;
}

/** Editor kode CodeMirror 6 dengan tema gelap yang selaras PathForge. */
export function CodeEditor({
  value,
  onChange,
  language,
  height = "280px",
  readOnly = false,
  ariaLabel = "Editor kode",
}: CodeEditorProps) {
  return (
    <div
      className="gp-editor overflow-hidden rounded-editor border border-border-primary bg-code-editor"
      aria-label={ariaLabel}
    >
      <CodeMirror
        value={value}
        height={height}
        theme="dark"
        readOnly={readOnly}
        onChange={onChange}
        extensions={[language === "python" ? python() : javascript()]}
        basicSetup={{
          lineNumbers: true,
          foldGutter: false,
          highlightActiveLine: true,
          highlightActiveLineGutter: true,
          autocompletion: true,
          bracketMatching: true,
          closeBrackets: true,
          indentOnInput: true,
        }}
      />
    </div>
  );
}
