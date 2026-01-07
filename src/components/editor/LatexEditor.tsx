"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import styles from "./LatexEditor.module.scss";

// Dynamically import Monaco Editor with no SSR
const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => (
    <div className={styles.loading}>
      <div className={styles.spinner} />
      <span>Loading editor...</span>
    </div>
  ),
});

interface LatexEditorProps {
  value: string;
  onChange: (value: string) => void;
  onCompile?: () => void;
}

export const LatexEditor: React.FC<LatexEditorProps> = ({
  value,
  onChange,
  onCompile,
}) => {
  const editorRef = useRef<unknown>(null);

  const handleEditorDidMount = (editor: unknown) => {
    editorRef.current = editor;
  };

  const handleChange = (value: string | undefined) => {
    onChange(value || "");
  };

  return (
    <div className={styles.container}>
      <MonacoEditor
        height="100%"
        defaultLanguage="latex"
        value={value}
        onChange={handleChange}
        onMount={handleEditorDidMount}
        theme="vs-light"
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: "var(--font-family-mono)",
          lineNumbers: "on",
          wordWrap: "on",
          scrollBeyondLastLine: false,
          automaticLayout: true,
          tabSize: 2,
          renderLineHighlight: "line",
          selectionHighlight: true,
          occurrencesHighlight: "singleFile",
          cursorBlinking: "smooth",
          cursorSmoothCaretAnimation: "on",
          smoothScrolling: true,
          padding: { top: 16, bottom: 16 },
          folding: true,
          lineDecorationsWidth: 8,
          renderWhitespace: "selection",
          bracketPairColorization: { enabled: true },
        }}
      />
    </div>
  );
};
