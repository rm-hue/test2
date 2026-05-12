'use client';
import React, { useState } from 'react';
import { Wifi, Users, Copy, Check, Shield, Eye, Edit3, Monitor } from 'lucide-react';
import { usePermission } from '../context/PermissionContext';

interface Props {
  onOpenPermissions: () => void;
}

export default function ParticipantPresenceBar({ onOpenPermissions }: Props) {
  const [copied, setCopied] = useState(false);
  const { participants, isHost, canCurrentUserEdit, currentUserId, setMonitoringMemberId, monitoringMemberId } = usePermission();
  const roomCode = '7f3k9p';

  function copyCode() {
    navigator.clipboard?.writeText(roomCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleMonitor(memberId: string) {
    setMonitoringMemberId(monitoringMemberId === memberId ? null : memberId);
  }

  return (
    <div className="h-9 bg-background border-b border-border flex items-center px-3 gap-3 shrink-0">
      {/* Sync status */}
      <div className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-success sync-pulse" />
        <span className="text-xs text-muted-foreground hidden sm:inline">Synced</span>
      </div>
      <div className="h-3 w-px bg-border" />

      {/* Participants */}
      <div className="flex items-center gap-2">
        <Users size={12} className="text-muted-foreground" />
        <div className="flex items-center gap-1.5">
          {participants?.map((p) => {
            const isCurrentUser = p.id === currentUserId;
            const isMonitoring = monitoringMemberId === p.id;
            const canMonitor = isHost && !isCurrentUser;

            return (
              <div key={p?.id} className="flex items-center gap-1 group relative">
                {/* Avatar with hover monitor button */}
                <div className="relative">
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0 transition-opacity ${canMonitor ? 'group-hover:opacity-60' : ''} ${isMonitoring ? 'ring-2 ring-offset-1 ring-offset-background' : ''}`}
                    style={{
                      backgroundColor: p?.color,
                      ...(isMonitoring ? { ringColor: p?.color } : {}),
                    }}
                  >
                    {p?.initials}
                  </div>
                  {/* Monitor button — appears on hover over avatar, only for host viewing members */}
                  {canMonitor && (
                    <button
                      onClick={() => handleMonitor(p.id)}
                      title={isMonitoring ? `Stop monitoring ${p.name?.split(' ')?.[0]}` : `Monitor ${p.name?.split(' ')?.[0]}'s IDE`}
                      className={`absolute inset-0 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all z-10 ${
                        isMonitoring
                          ? 'bg-primary/90 text-white' :'bg-zinc-900/80 text-white hover:bg-primary/80'
                      }`}
                    >
                      <Monitor size={9} />
                    </button>
                  )}
                  {/* Active monitoring ring indicator */}
                  {isMonitoring && (
                    <span
                      className="absolute -inset-0.5 rounded-full border-2 pointer-events-none animate-pulse"
                      style={{ borderColor: p?.color }}
                    />
                  )}
                </div>

                <div className="hidden sm:flex items-center gap-1">
                  <span className="text-xs font-medium text-foreground">{p?.name?.split(' ')?.[0]}</span>
                  {p.role === 'host' && (
                    <span className="text-[9px] text-primary font-medium">host</span>
                  )}
                  {p.role === 'member' && (
                    <span className={`text-[9px] ${p.canEdit ? 'text-success' : 'text-muted-foreground'}`}>
                      {p.canEdit ? 'editing' : 'viewing'}
                    </span>
                  )}
                </div>

                {/* Tooltip */}
                <div className="absolute top-7 left-0 bg-card border border-border rounded px-2 py-1.5 text-xs text-foreground whitespace-nowrap z-20 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg min-w-[160px]">
                  <div className="font-medium mb-0.5">{p?.name}</div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    {p.role === 'host' ? (
                      <><Shield size={9} className="text-primary" /><span className="text-primary">Room Host</span></>
                    ) : p.canEdit ? (
                      <><Edit3 size={9} className="text-success" /><span className="text-success">Can Edit</span></>
                    ) : (
                      <><Eye size={9} /><span>View Only</span></>
                    )}
                  </div>
                  {p.line && <div className="text-muted-foreground/70 text-[10px] mt-0.5">Line {p.line}</div>}
                  {canMonitor && (
                    <div className="mt-1 pt-1 border-t border-border/50 flex items-center gap-1 text-[10px] text-primary">
                      <Monitor size={8} />
                      <span>{isMonitoring ? 'Click to stop monitoring' : 'Hover avatar to monitor IDE'}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Host permission indicator / member status */}
      <div className="h-3 w-px bg-border" />
      {isHost ? (
        <button
          onClick={onOpenPermissions}
          className="flex items-center gap-1.5 text-[10px] text-primary hover:text-primary/80 bg-primary/5 hover:bg-primary/10 border border-primary/20 rounded px-2 py-0.5 transition-colors font-medium"
          title="Manage permissions"
        >
          <Shield size={10} />
          <span className="hidden sm:inline">Manage Access</span>
        </button>
      ) : (
        <div className={`flex items-center gap-1 text-[10px] px-2 py-0.5 rounded border font-medium ${
          canCurrentUserEdit
            ? 'text-success bg-success/5 border-success/20' : 'text-warning bg-warning/5 border-warning/20'
        }`}>
          {canCurrentUserEdit ? <Edit3 size={9} /> : <Eye size={9} />}
          <span className="hidden sm:inline">{canCurrentUserEdit ? 'Edit Access' : 'View Only'}</span>
        </div>
      )}

      <div className="ml-auto flex items-center gap-2">
        {/* Room code */}
        <div className="flex items-center gap-1.5 bg-secondary border border-border rounded px-2 py-0.5">
          <span className="text-[10px] text-muted-foreground font-mono">#{roomCode}</span>
          <button
            onClick={copyCode}
            className="text-muted-foreground hover:text-foreground transition-colors"
            title="Copy room code"
          >
            {copied ? <Check size={10} className="text-success" /> : <Copy size={10} />}
          </button>
        </div>

        {/* Connection */}
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <Wifi size={10} className="text-success" />
          <span className="hidden sm:inline">{participants.length} connected</span>
        </div>
      </div>
    </div>
  );
}