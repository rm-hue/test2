'use client';
import React from 'react';

import { Play, Send, ChevronDown, PanelLeft, MessageSquare, Clock, Loader2, RotateCcw, Settings2, Shield, Eye } from 'lucide-react';
import type { Language, ExecutionState } from './EditorScreen';

const LANGUAGES: { value: Language; label: string; badge: string }[] = [
  { value: 'python', label: 'Python', badge: '3.11' },
  { value: 'javascript', label: 'JavaScript', badge: 'Node 20' },
  { value: 'java', label: 'Java', badge: '21' },
  { value: 'cpp', label: 'C++', badge: 'GCC 13' },
];

interface Props {
  language: Language;
  onLanguageChange: (l: Language) => void;
  onRun: () => void;
  onSubmit: () => void;
  executionState: ExecutionState;
  problemOpen: boolean;
  chatOpen: boolean;
  onToggleProblem: () => void;
  onToggleChat: () => void;
  readOnly?: boolean;
  isHost?: boolean;
  onTogglePermissions?: () => void;
  permissionPanelOpen?: boolean;
}

export default function EditorTopBar({
  language,
  onLanguageChange,
  onRun,
  onSubmit,
  executionState,
  problemOpen,
  chatOpen,
  onToggleProblem,
  onToggleChat,
  readOnly = false,
  isHost = false,
  onTogglePermissions,
  permissionPanelOpen = false,
}: Props) {
  const isRunning = executionState === 'running';

  return (
    <div className="h-11 bg-card border-b border-border flex items-center px-3 gap-2 shrink-0">
      {/* Problem panel toggle */}
      <button
        onClick={onToggleProblem}
        title={problemOpen ? 'Hide problem panel' : 'Show problem panel'}
        className={`w-7 h-7 rounded flex items-center justify-center transition-all ${
          problemOpen ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
        }`}
      >
        <PanelLeft size={14} />
      </button>

      <div className="h-4 w-px bg-border mx-1" />

      {/* Problem title */}
      <div className="hidden md:flex items-center gap-2 text-sm">
        <span className="text-muted-foreground">200.</span>
        <span className="font-medium text-foreground">Number of Islands</span>
        <span className="badge difficulty-medium">Medium</span>
      </div>

      {/* View-only badge for non-host members */}
      {readOnly && !isHost && (
        <div className="hidden sm:flex items-center gap-1 text-[10px] text-warning bg-warning/10 border border-warning/20 px-2 py-0.5 rounded font-medium">
          <Eye size={9} />
          View Only
        </div>
      )}

      <div className="flex-1" />

      {/* Language selector */}
      <div className="relative flex items-center">
        <select
          value={language}
          onChange={e => onLanguageChange(e.target.value as Language)}
          disabled={readOnly}
          className={`select-field pr-8 text-xs appearance-none ${readOnly ? 'opacity-60 cursor-not-allowed' : ''}`}
        >
          {LANGUAGES.map(l => (
            <option key={`lang-${l.value}`} value={l.value}>
              {l.label} ({l.badge})
            </option>
          ))}
        </select>
        <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
      </div>

      {/* Reset code */}
      <button
        title="Reset to default code"
        disabled={readOnly}
        className={`w-7 h-7 rounded flex items-center justify-center transition-all ${
          readOnly ? 'text-muted-foreground/40 cursor-not-allowed' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
        }`}
      >
        <RotateCcw size={13} />
      </button>

      <div className="h-4 w-px bg-border mx-1" />

      {/* Timer */}
      <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground font-mono tabular-nums">
        <Clock size={12} />
        <span>14:32</span>
      </div>

      <div className="h-4 w-px bg-border mx-1 hidden sm:block" />

      {/* Run button */}
      <button
        onClick={onRun}
        disabled={isRunning || readOnly}
        className={`btn-run h-8 ${readOnly ? 'opacity-40 cursor-not-allowed' : ''}`}
        title={readOnly ? 'Edit access required to run code' : 'Run code'}
      >
        {isRunning ? (
          <Loader2 size={13} className="animate-spin" />
        ) : (
          <Play size={13} fill="currentColor" />
        )}
        <span className="hidden sm:inline">Run</span>
      </button>

      {/* Submit button */}
      <button
        onClick={onSubmit}
        disabled={isRunning || readOnly}
        className={`btn-submit h-8 ${readOnly ? 'opacity-40 cursor-not-allowed' : ''}`}
        title={readOnly ? 'Edit access required to submit' : 'Submit solution'}
      >
        {isRunning ? (
          <Loader2 size={13} className="animate-spin" />
        ) : (
          <Send size={13} />
        )}
        <span className="hidden sm:inline">Submit</span>
      </button>

      <div className="h-4 w-px bg-border mx-1" />

      {/* Permissions toggle (host only) */}
      {isHost && onTogglePermissions && (
        <button
          onClick={onTogglePermissions}
          title={permissionPanelOpen ? 'Close permissions' : 'Manage permissions'}
          className={`w-7 h-7 rounded flex items-center justify-center transition-all ${
            permissionPanelOpen ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
          }`}
        >
          <Shield size={14} />
        </button>
      )}

      {/* Chat toggle */}
      <button
        onClick={onToggleChat}
        title={chatOpen ? 'Hide chat' : 'Show chat'}
        className={`w-7 h-7 rounded flex items-center justify-center transition-all relative ${
          chatOpen ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
        }`}
      >
        <MessageSquare size={14} />
        <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-success rounded-full" />
      </button>

      {/* Settings */}
      <button
        title="Editor settings"
        className="w-7 h-7 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
      >
        <Settings2 size={14} />
      </button>
    </div>
  );
}