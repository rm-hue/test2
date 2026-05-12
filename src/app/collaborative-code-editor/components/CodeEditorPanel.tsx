'use client';
import React, { useState } from 'react';
import { Eye, Lock, Loader2 } from 'lucide-react';
import dynamic from 'next/dynamic';
import type { Language } from './EditorScreen';

const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center bg-background">
      <Loader2 size={18} className="animate-spin text-muted-foreground" />
    </div>
  ),
});

interface Props {
  code: string;
  language: Language;
  onChange: (code: string) => void;
  readOnly?: boolean;
}

const MONACO_LANG: Record<Language, string> = {
  python: 'python',
  javascript: 'javascript',
  java: 'java',
  cpp: 'cpp',
};

// Cursor positions for simulated collaborators
const COLLAB_CURSORS = [
  { id: 'cursor-sm', name: 'Sneha', color: '#a855f7', line: 7, col: 12 },
  { id: 'cursor-pr', name: 'Priya', color: '#f97316', line: 3, col: 28 },
];

export default function CodeEditorPanel({ code, language, onChange, readOnly = false }: Props) {
  const [cursorPos, setCursorPos] = useState({ line: 1, col: 1 });
  const lineCount = code.split('\n').length;

  function handleEditorMount(editor: any, monaco: any) {
    // Track cursor position
    editor.onDidChangeCursorPosition((e: any) => {
      setCursorPos({ line: e.position.lineNumber, col: e.position.column });
    });

    // Add simulated collaborator decorations
    if (!readOnly) {
      const decorations = COLLAB_CURSORS.map(cursor => ({
        range: new monaco.Range(cursor.line, cursor.col, cursor.line, cursor.col + 1),
        options: {
          className: `collab-cursor-${cursor.id}`,
          hoverMessage: { value: cursor.name },
          beforeContentClassName: `collab-cursor-before-${cursor.id}`,
        },
      }));
      editor.createDecorationsCollection(decorations);
    }
  }

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Editor header */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-card border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-2.5 h-2.5 rounded-full bg-danger/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-warning/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-success/60" />
          </div>
          <span className="text-xs text-muted-foreground font-mono">
            solution.{language === 'cpp' ? 'cpp' : language === 'java' ? 'java' : language === 'javascript' ? 'js' : 'py'}
          </span>
          {readOnly && (
            <div className="flex items-center gap-1 text-[10px] text-warning bg-warning/10 border border-warning/20 px-1.5 py-0.5 rounded font-medium">
              <Eye size={9} />
              View Only
            </div>
          )}
        </div>
        <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono tabular-nums">
          {/* Collaborator cursors legend */}
          {!readOnly && (
            <div className="flex items-center gap-2">
              {COLLAB_CURSORS.map(c => (
                <div key={c.id} className="flex items-center gap-1">
                  <div className="w-1.5 h-3 rounded-sm" style={{ backgroundColor: c.color }} />
                  <span className="text-[10px]">{c.name}</span>
                </div>
              ))}
            </div>
          )}
          <span>Ln {cursorPos.line}, Col {cursorPos.col}</span>
          <span>{lineCount} lines</span>
        </div>
      </div>

      {/* View-only overlay banner */}
      {readOnly && (
        <div className="flex items-center gap-2 px-3 py-1.5 bg-warning/5 border-b border-warning/20 shrink-0">
          <Lock size={11} className="text-warning shrink-0" />
          <span className="text-[11px] text-warning/90">
            You are in <strong>view-only mode</strong>. The host hasn't granted you edit access yet.
          </span>
        </div>
      )}

      {/* Monaco Editor */}
      <div className="flex-1 overflow-hidden">
        <MonacoEditor
          height="100%"
          language={MONACO_LANG[language]}
          value={code}
          onChange={(val) => !readOnly && onChange(val ?? '')}
          onMount={handleEditorMount}
          theme="vs-dark"
          options={{
            fontSize: 13,
            fontFamily: 'var(--font-mono), "Fira Code", "Cascadia Code", Consolas, monospace',
            fontLigatures: true,
            lineNumbers: 'on',
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: 'off',
            tabSize: 4,
            insertSpaces: true,
            readOnly: readOnly,
            cursorStyle: 'line',
            renderLineHighlight: 'line',
            smoothScrolling: true,
            cursorBlinking: 'smooth',
            bracketPairColorization: { enabled: true },
            padding: { top: 12, bottom: 12 },
            scrollbar: {
              verticalScrollbarSize: 6,
              horizontalScrollbarSize: 6,
            },
            overviewRulerLanes: 0,
            hideCursorInOverviewRuler: true,
            overviewRulerBorder: false,
            renderWhitespace: 'none',
            contextmenu: true,
            quickSuggestions: !readOnly,
            suggestOnTriggerCharacters: !readOnly,
            acceptSuggestionOnEnter: readOnly ? 'off' : 'on',
          }}
        />
      </div>
    </div>
  );
}