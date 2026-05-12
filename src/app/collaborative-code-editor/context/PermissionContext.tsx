'use client';
import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Language } from '../components/EditorScreen';

export interface Participant {
  id: string;
  initials: string;
  name: string;
  color: string;
  role: 'host' | 'member';
  canEdit: boolean;
  currentCode: string;
  currentLanguage: Language;
  currentProblem: string;
  status: 'editing' | 'viewing' | 'idle';
  line: number | null;
}

interface PermissionContextValue {
  currentUserId: string;
  isHost: boolean;
  participants: Participant[];
  canCurrentUserEdit: boolean;
  grantEdit: (userId: string) => void;
  revokeEdit: (userId: string) => void;
  updateMemberState: (userId: string, code: string, language: Language, line: number | null, status: Participant['status']) => void;
  monitoringMemberId: string | null;
  setMonitoringMemberId: (id: string | null) => void;
}

const PermissionContext = createContext<PermissionContextValue | null>(null);

const INITIAL_PARTICIPANTS: Participant[] = [
  {
    id: 'user-ak',
    initials: 'AK',
    name: 'Arjun Kumar',
    color: '#3b82f6',
    role: 'host',
    canEdit: true,
    currentCode: '',
    currentLanguage: 'python',
    currentProblem: '200. Number of Islands',
    status: 'editing',
    line: 14,
  },
  {
    id: 'user-sm',
    initials: 'SM',
    name: 'Sneha Mehta',
    color: '#a855f7',
    role: 'member',
    canEdit: false,
    currentCode: `from typing import List\n\nclass Solution:\n    def numIslands(self, grid: List[List[str]]) -> int:\n        # Sneha's approach: BFS\n        from collections import deque\n        if not grid: return 0\n        rows, cols = len(grid), len(grid[0])\n        visited = set()\n        count = 0\n        \n        def bfs(r, c):\n            queue = deque([(r, c)])\n            visited.add((r, c))\n            while queue:\n                row, col = queue.popleft()\n                for dr, dc in [(1,0),(-1,0),(0,1),(0,-1)]:\n                    nr, nc = row+dr, col+dc\n                    if 0<=nr<rows and 0<=nc<cols and grid[nr][nc]=='1' and (nr,nc) not in visited:\n                        visited.add((nr, nc))\n                        queue.append((nr, nc))\n        \n        for r in range(rows):\n            for c in range(cols):\n                if grid[r][c]=='1' and (r,c) not in visited:\n                    count += 1\n                    bfs(r, c)\n        return count`,
    currentLanguage: 'python',
    currentProblem: '200. Number of Islands',
    status: 'viewing',
    line: 7,
  },
  {
    id: 'user-pr',
    initials: 'PR',
    name: 'Priya Rao',
    color: '#f97316',
    role: 'member',
    canEdit: true,
    currentCode: `var numIslands = function(grid) {\n    if (!grid || grid.length === 0) return 0;\n    const rows = grid.length;\n    const cols = grid[0].length;\n    let count = 0;\n    \n    function dfs(r, c) {\n        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === '0') return;\n        grid[r][c] = '0';\n        dfs(r + 1, c); dfs(r - 1, c);\n        dfs(r, c + 1); dfs(r, c - 1);\n    }\n    \n    for (let r = 0; r < rows; r++) {\n        for (let c = 0; c < cols; c++) {\n            if (grid[r][c] === '1') { count++; dfs(r, c); }\n        }\n    }\n    return count;\n};`,
    currentLanguage: 'javascript',
    currentProblem: '200. Number of Islands',
    status: 'editing',
    line: 3,
  },
];

export function PermissionProvider({ children }: { children: React.ReactNode }) {
  const [participants, setParticipants] = useState<Participant[]>(INITIAL_PARTICIPANTS);
  const [monitoringMemberId, setMonitoringMemberId] = useState<string | null>(null);

  // Current user is the host (Arjun Kumar)
  const currentUserId = 'user-ak';
  const isHost = true;

  const canCurrentUserEdit = participants.find(p => p.id === currentUserId)?.canEdit ?? false;

  const grantEdit = useCallback((userId: string) => {
    setParticipants(prev =>
      prev.map(p => p.id === userId ? { ...p, canEdit: true } : p)
    );
  }, []);

  const revokeEdit = useCallback((userId: string) => {
    setParticipants(prev =>
      prev.map(p => p.id === userId ? { ...p, canEdit: false } : p)
    );
  }, []);

  const updateMemberState = useCallback((
    userId: string,
    code: string,
    language: Language,
    line: number | null,
    status: Participant['status']
  ) => {
    setParticipants(prev =>
      prev.map(p => p.id === userId ? { ...p, currentCode: code, currentLanguage: language, line, status } : p)
    );
  }, []);

  return (
    <PermissionContext.Provider value={{
      currentUserId,
      isHost,
      participants,
      canCurrentUserEdit,
      grantEdit,
      revokeEdit,
      updateMemberState,
      monitoringMemberId,
      setMonitoringMemberId,
    }}>
      {children}
    </PermissionContext.Provider>
  );
}

export function usePermission() {
  const ctx = useContext(PermissionContext);
  if (!ctx) throw new Error('usePermission must be used within PermissionProvider');
  return ctx;
}
