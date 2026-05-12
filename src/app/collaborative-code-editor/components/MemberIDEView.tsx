'use client';
import React from 'react';
import { Eye } from 'lucide-react';
import { usePermission } from '../context/PermissionContext';


interface MemberIDEViewProps {
  memberId: string;
}

export default function MemberIDEView({ memberId }: MemberIDEViewProps) {
  const { participants } = usePermission();
  const member = participants.find(p => p.id === memberId);

  if (!member) return null;

  const lines = member.currentCode.split('\n');

  return (
    <div className="flex flex-col h-full bg-background overflow-hidden border-l-2 border-primary/30">
      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/5 border-b border-primary/20 shrink-0">
        <div
          className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0"
          style={{ backgroundColor: member.color }}
        >
          {member.initials}
        </div>
        <span className="text-xs font-medium text-foreground">{member.name}</span>
        <span className="text-[10px] text-muted-foreground">·</span>
        <span className="text-[10px] text-muted-foreground font-mono">{member.currentProblem}</span>
        <div className="ml-auto flex items-center gap-1.5">
          <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${
            member.status === 'editing' ? 'bg-success/10 text-success' :
            member.status === 'viewing'? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
          }`}>
            {member.status}
          </span>
          <span className="text-[10px] text-muted-foreground font-mono bg-secondary px-1.5 py-0.5 rounded">
            {member.currentLanguage}
          </span>
          {member.line && (
            <span className="text-[10px] text-muted-foreground font-mono">L{member.line}</span>
          )}
        </div>
      </div>

      {/* Read-only code view */}
      <div className="flex-1 overflow-auto">
        <div className="flex min-h-full">
          {/* Line numbers */}
          <div className="editor-gutter select-none shrink-0 py-4 pr-3 pl-3 text-right">
            {lines.map((_, i) => (
              <div
                key={`ml-${i + 1}`}
                className={`text-xs font-mono leading-6 tabular-nums ${
                  member.line === i + 1
                    ? 'text-primary font-bold' :'text-muted-foreground/40'
                }`}
              >
                {i + 1}
              </div>
            ))}
          </div>

          {/* Code content */}
          <div className="relative flex-1 py-4 pl-2 pr-4">
            {/* Active line highlight */}
            {member.line && (
              <div
                className="absolute left-0 right-0 bg-primary/5 pointer-events-none"
                style={{
                  top: (member.line - 1) * 24 + 16,
                  height: 24,
                }}
              />
            )}
            {/* Cursor indicator */}
            {member.line && (
              <div
                className="absolute w-0.5 rounded-full pointer-events-none"
                style={{
                  top: (member.line - 1) * 24 + 16,
                  left: 8,
                  height: 24,
                  backgroundColor: member.color,
                }}
              />
            )}
            <pre className="text-xs font-mono leading-6 text-foreground/80 whitespace-pre-wrap break-all">
              {member.currentCode || <span className="text-muted-foreground italic">No code yet...</span>}
            </pre>
          </div>
        </div>
      </div>

      {/* View-only badge */}
      <div className="flex items-center gap-1.5 px-3 py-1.5 border-t border-border bg-card shrink-0">
        <Eye size={10} className="text-muted-foreground" />
        <span className="text-[10px] text-muted-foreground">Monitoring {member.name.split(' ')[0]}'s IDE — read-only view</span>
      </div>
    </div>
  );
}
