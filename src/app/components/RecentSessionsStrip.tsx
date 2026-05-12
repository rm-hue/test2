import React from 'react';
import { Clock, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

const RECENT_SESSIONS = [
  {
    id: 'session-001',
    problem: 'Merge K Sorted Lists',
    difficulty: 'Hard',
    verdict: 'Accepted',
    language: 'Python',
    participants: ['AK', 'SM'],
    duration: '38m',
    timeAgo: '2h ago',
  },
  {
    id: 'session-002',
    problem: 'LRU Cache',
    difficulty: 'Medium',
    verdict: 'Wrong Answer',
    language: 'C++',
    participants: ['AK', 'PR', 'NL'],
    duration: '52m',
    timeAgo: '1d ago',
  },
  {
    id: 'session-003',
    problem: 'Two Sum',
    difficulty: 'Easy',
    verdict: 'Accepted',
    language: 'JavaScript',
    participants: ['AK'],
    duration: '8m',
    timeAgo: '2d ago',
  },
];

const PARTICIPANT_COLORS = ['bg-primary', 'bg-purple-500', 'bg-orange-500', 'bg-pink-500'];

function VerdictIcon({ verdict }: { verdict: string }) {
  if (verdict === 'Accepted') return <CheckCircle2 size={13} className="text-success" />;
  if (verdict === 'Wrong Answer') return <XCircle size={13} className="text-danger" />;
  return <AlertTriangle size={13} className="text-warning" />;
}

export default function RecentSessionsStrip() {
  return (
    <div className="mt-5">
      <div className="flex items-center gap-2 mb-3">
        <Clock size={14} className="text-muted-foreground" />
        <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
          Recent Sessions
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {RECENT_SESSIONS.map((session) => (
          <div
            key={session.id}
            className="bg-card border border-border rounded-lg px-4 py-3 flex items-center gap-3 hover:border-primary/40 transition-all cursor-pointer group"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <VerdictIcon verdict={session.verdict} />
                <span className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                  {session.problem}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <span className={`badge ${
                  session.difficulty === 'Easy' ? 'difficulty-easy' :
                  session.difficulty === 'Medium' ? 'difficulty-medium' : 'difficulty-hard'
                }`}>
                  {session.difficulty}
                </span>
                <span className="text-xs text-muted-foreground font-mono">{session.language}</span>
                <span className="text-xs text-muted-foreground">·</span>
                <span className="text-xs text-muted-foreground">{session.duration}</span>
                <span className="text-xs text-muted-foreground">·</span>
                <span className="text-xs text-muted-foreground">{session.timeAgo}</span>
              </div>
            </div>
            <div className="flex -space-x-1.5">
              {session.participants.map((p, i) => (
                <div
                  key={`${session.id}-participant-${p}`}
                  className={`w-6 h-6 rounded-full ${PARTICIPANT_COLORS[i % PARTICIPANT_COLORS.length]} flex items-center justify-center text-[10px] font-bold text-white border-2 border-card`}
                >
                  {p}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}