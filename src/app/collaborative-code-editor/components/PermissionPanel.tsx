'use client';
import React, { useState } from 'react';
import { Shield, ShieldOff, Eye, Edit3, X, ChevronDown, Monitor } from 'lucide-react';
import { usePermission } from '../context/PermissionContext';

export default function PermissionPanel({ onClose }: { onClose: () => void }) {
  const { participants, currentUserId, isHost, grantEdit, revokeEdit, setMonitoringMemberId, monitoringMemberId } = usePermission();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const members = participants.filter(p => p.id !== currentUserId);

  return (
    <div className="flex flex-col h-full bg-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <Shield size={13} className="text-primary" />
          <span className="text-sm font-semibold text-foreground">Permissions</span>
          {isHost && (
            <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-medium">Host</span>
          )}
        </div>
        <button
          onClick={onClose}
          className="w-6 h-6 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
        >
          <X size={13} />
        </button>
      </div>

      {/* Info banner */}
      <div className="mx-3 mt-3 mb-2 px-3 py-2 bg-primary/5 border border-primary/20 rounded-lg">
        <p className="text-[11px] text-primary/80 leading-relaxed">
          As host, you control who can edit. Members without edit access are in <strong>view-only</strong> mode. You can monitor any member's IDE in real-time.
        </p>
      </div>

      {/* Members list */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-2">
        {members.map((member) => (
          <div
            key={member.id}
            className="border border-border rounded-lg overflow-hidden bg-background"
          >
            {/* Member row */}
            <div className="flex items-center gap-2.5 px-3 py-2.5">
              {/* Avatar */}
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                style={{ backgroundColor: member.color }}
              >
                {member.initials}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium text-foreground truncate">{member.name}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded font-medium ${
                    member.status === 'editing' ? 'bg-success/10 text-success' :
                    member.status === 'viewing'? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                  }`}>
                    {member.status}
                  </span>
                </div>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-[10px] text-muted-foreground truncate">{member.currentProblem}</span>
                  {member.line && (
                    <span className="text-[10px] text-muted-foreground/60">· L{member.line}</span>
                  )}
                </div>
              </div>

              {/* Permission badge */}
              <div className={`flex items-center gap-1 text-[10px] px-2 py-1 rounded font-medium ${
                member.canEdit
                  ? 'bg-success/10 text-success border border-success/20' :'bg-muted text-muted-foreground border border-border'
              }`}>
                {member.canEdit ? <Edit3 size={9} /> : <Eye size={9} />}
                {member.canEdit ? 'Can Edit' : 'View Only'}
              </div>

              {/* Expand toggle */}
              <button
                onClick={() => setExpandedId(expandedId === member.id ? null : member.id)}
                className="w-5 h-5 rounded flex items-center justify-center text-muted-foreground hover:text-foreground transition-all"
              >
                <ChevronDown
                  size={12}
                  className={`transition-transform ${expandedId === member.id ? 'rotate-180' : ''}`}
                />
              </button>
            </div>

            {/* Expanded actions */}
            {expandedId === member.id && (
              <div className="border-t border-border px-3 py-2.5 bg-secondary/30 flex flex-col gap-2">
                {/* Toggle edit permission */}
                {member.canEdit ? (
                  <button
                    onClick={() => revokeEdit(member.id)}
                    className="flex items-center gap-2 w-full px-3 py-2 rounded-md bg-danger/10 text-danger border border-danger/20 hover:bg-danger/20 transition-colors text-xs font-medium"
                  >
                    <ShieldOff size={12} />
                    Revoke Edit Access
                  </button>
                ) : (
                  <button
                    onClick={() => grantEdit(member.id)}
                    className="flex items-center gap-2 w-full px-3 py-2 rounded-md bg-success/10 text-success border border-success/20 hover:bg-success/20 transition-colors text-xs font-medium"
                  >
                    <Shield size={12} />
                    Grant Edit Access
                  </button>
                )}

                {/* Monitor member's IDE */}
                <button
                  onClick={() => {
                    setMonitoringMemberId(monitoringMemberId === member.id ? null : member.id);
                    setExpandedId(null);
                  }}
                  className={`flex items-center gap-2 w-full px-3 py-2 rounded-md border transition-colors text-xs font-medium ${
                    monitoringMemberId === member.id
                      ? 'bg-primary/10 text-primary border-primary/30 hover:bg-primary/20' :'bg-secondary text-muted-foreground border-border hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Monitor size={12} />
                  {monitoringMemberId === member.id ? 'Stop Monitoring' : `Monitor ${member.name.split(' ')[0]}'s IDE`}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Summary footer */}
      <div className="px-3 py-2.5 border-t border-border shrink-0">
        <div className="flex items-center justify-between text-[11px] text-muted-foreground">
          <span>{members.filter(m => m.canEdit).length} of {members.length} members can edit</span>
          <div className="flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-success" />
            <span>{participants.length} connected</span>
          </div>
        </div>
      </div>
    </div>
  );
}
