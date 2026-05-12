'use client';
import React, { useState } from 'react';
import { Plus, Hash, Users, Zap } from 'lucide-react';
import CreateRoomModal from './CreateRoomModal';
import JoinRoomModal from './JoinRoomModal';

export default function LobbyHeader() {
  const [createOpen, setCreateOpen] = useState(false);
  const [joinOpen, setJoinOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground tracking-tight">Problem Set</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Select a problem to solve, or join an active collaboration room
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Stats */}
          <div className="hidden lg:flex items-center gap-4 mr-4">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Zap size={14} className="text-warning" />
              <span className="tabular-nums font-medium text-foreground">2,847</span>
              <span>problems</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Users size={14} className="text-primary" />
              <span className="tabular-nums font-medium text-foreground">143</span>
              <span>online now</span>
            </div>
          </div>
          <button
            onClick={() => setJoinOpen(true)}
            className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-muted-foreground bg-secondary border border-border rounded-lg hover:text-foreground hover:border-primary/50 transition-all"
          >
            <Hash size={14} />
            Join Room
          </button>
          <button
            onClick={() => setCreateOpen(true)}
            className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-white bg-primary rounded-lg hover:bg-blue-600 transition-all active:scale-95"
          >
            <Plus size={14} />
            Create Room
          </button>
        </div>
      </div>

      {createOpen && <CreateRoomModal onClose={() => setCreateOpen(false)} />}
      {joinOpen && <JoinRoomModal onClose={() => setJoinOpen(false)} />}
    </>
  );
}