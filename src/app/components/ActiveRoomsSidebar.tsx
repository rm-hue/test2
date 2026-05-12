'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import { Clock, Wifi, ChevronRight, Zap } from 'lucide-react';

const ACTIVE_ROOMS = [
  {
    id: 'room-001',
    code: '7f3k9p',
    name: "Arjun\'s Room",
    problem: 'Merge K Sorted Lists',
    difficulty: 'Hard',
    participants: [
      { initials: 'AK', color: 'bg-primary' },
      { initials: 'SM', color: 'bg-purple-500' },
    ],
    maxParticipants: 4,
    duration: '14m',
    language: 'Python',
    status: 'active',
  },
  {
    id: 'room-002',
    code: 'x2m7qr',
    name: 'Interview Prep',
    problem: 'LRU Cache',
    difficulty: 'Medium',
    participants: [
      { initials: 'PR', color: 'bg-orange-500' },
      { initials: 'NL', color: 'bg-pink-500' },
      { initials: 'VK', color: 'bg-teal-500' },
    ],
    maxParticipants: 4,
    duration: '31m',
    language: 'Java',
    status: 'active',
  },
  {
    id: 'room-003',
    code: 'p9nz4w',
    name: 'Daily Challenge',
    problem: 'Trapping Rain Water',
    difficulty: 'Hard',
    participants: [
      { initials: 'RG', color: 'bg-yellow-500' },
    ],
    maxParticipants: 4,
    duration: '5m',
    language: 'C++',
    status: 'waiting',
  },
  {
    id: 'room-004',
    code: 'k1vb8s',
    name: 'Study Session',
    problem: 'Number of Islands',
    difficulty: 'Medium',
    participants: [
      { initials: 'TS', color: 'bg-cyan-500' },
      { initials: 'MW', color: 'bg-rose-500' },
    ],
    maxParticipants: 3,
    duration: '47m',
    language: 'JavaScript',
    status: 'active',
  },
  {
    id: 'room-005',
    code: 'h6cq2j',
    name: 'FAANG Prep',
    problem: 'Median of Two Sorted Arrays',
    difficulty: 'Hard',
    participants: [
      { initials: 'DH', color: 'bg-indigo-500' },
      { initials: 'AP', color: 'bg-green-500' },
      { initials: 'BN', color: 'bg-red-500' },
      { initials: 'KR', color: 'bg-amber-500' },
    ],
    maxParticipants: 4,
    duration: '22m',
    language: 'Python',
    status: 'active',
  },
];

export default function ActiveRoomsSidebar() {
  const [hoveredRoom, setHoveredRoom] = useState<string | null>(null);

  const activeCount = ACTIVE_ROOMS?.filter(r => r?.status === 'active')?.length;

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden sticky top-6">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <div className="flex items-center gap-2">
          <Wifi size={14} className="text-success" />
          <h2 className="text-sm font-semibold text-foreground">Active Rooms</h2>
          <span className="badge bg-success/10 text-success text-xs px-1.5 py-0.5 rounded tabular-nums">
            {activeCount}
          </span>
        </div>
        <span className="text-xs text-muted-foreground tabular-nums">
          {ACTIVE_ROOMS?.reduce((sum, r) => sum + r?.participants?.length, 0)} online
        </span>
      </div>
      {/* Room list */}
      <div className="divide-y divide-border/50">
        {ACTIVE_ROOMS?.map((room) => (
          <Link
            key={room?.id}
            href="/collaborative-code-editor"
            className="block"
            onMouseEnter={() => setHoveredRoom(room?.id)}
            onMouseLeave={() => setHoveredRoom(null)}
          >
            <div className={`px-4 py-3 transition-all ${hoveredRoom === room?.id ? 'bg-secondary/50' : ''}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${room?.status === 'active' ? 'bg-success' : 'bg-warning'}`} />
                    <span className="text-sm font-medium text-foreground truncate">{room?.name}</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{room?.problem}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`badge text-[10px] ${
                      room?.difficulty === 'Easy' ? 'difficulty-easy' :
                      room?.difficulty === 'Medium' ? 'difficulty-medium' : 'difficulty-hard'
                    }`}>
                      {room?.difficulty}
                    </span>
                    <span className="text-[10px] font-mono text-muted-foreground">{room?.language}</span>
                    <span className="flex items-center gap-0.5 text-[10px] text-muted-foreground">
                      <Clock size={9} />
                      {room?.duration}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  {/* Participants */}
                  <div className="flex -space-x-1.5">
                    {room?.participants?.map((p) => (
                      <div
                        key={`${room?.id}-${p?.initials}`}
                        className={`w-5 h-5 rounded-full ${p?.color} flex items-center justify-center text-[9px] font-bold text-white border border-card`}
                      >
                        {p?.initials}
                      </div>
                    ))}
                    {room?.participants?.length < room?.maxParticipants && (
                      <div className="w-5 h-5 rounded-full bg-secondary border border-dashed border-border flex items-center justify-center">
                        <span className="text-[8px] text-muted-foreground">+</span>
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-muted-foreground tabular-nums font-mono">
                    #{room?.code}
                  </span>
                </div>
              </div>

              {/* Join button — visible on hover */}
              {hoveredRoom === room?.id && (
                <div className="mt-2 fade-in">
                  <button className="w-full flex items-center justify-center gap-1.5 py-1.5 text-xs font-semibold text-white bg-primary rounded-md hover:bg-blue-600 transition-all active:scale-95">
                    <Zap size={11} />
                    Join Room
                    <ChevronRight size={11} />
                  </button>
                </div>
              )}
            </div>
          </Link>
        ))}
      </div>
      {/* Footer */}
      <div className="px-4 py-3 border-t border-border bg-background/30">
        <p className="text-xs text-muted-foreground text-center">
          Rooms auto-close after 2h of inactivity
        </p>
      </div>
    </div>
  );
}