'use client';
import React, { useState, useRef, useCallback } from 'react';
import ProblemPanel from './ProblemPanel';
import CodeEditorPanel from './CodeEditorPanel';
import ChatPanel from './ChatPanel';
import ConsolePanel from './ConsolePanel';
import EditorTopBar from './EditorTopBar';
import ParticipantPresenceBar from './ParticipantPresenceBar';
import PermissionPanel from './PermissionPanel';
import MemberIDEView from './MemberIDEView';
import { PermissionProvider, usePermission } from '../context/PermissionContext';

export type Language = 'python' | 'javascript' | 'java' | 'cpp';
export type ConsoleTab = 'output' | 'testcases' | 'custominput' | 'submissions';
export type ExecutionState = 'idle' | 'running' | 'done' | 'error';

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  executionTime: number;
  memoryUsed: number;
  verdict: 'Accepted' | 'Wrong Answer' | 'Time Limit Exceeded' | 'Memory Limit Exceeded' | 'Runtime Error' | null;
  testsPassed: number;
  testsTotal: number;
}

const PANEL_MIN = 200;

const DEFAULT_CODE: Record<Language, string> = {
  python: `from typing import List

class Solution:
    def numIslands(self, grid: List[List[str]]) -> int:
        if not grid:
            return 0
        
        rows, cols = len(grid), len(grid[0])
        visited = set()
        count = 0
        
        def dfs(r: int, c: int) -> None:
            if (r < 0 or r >= rows or
                c < 0 or c >= cols or
                grid[r][c] == '0' or
                (r, c) in visited):
                return
            
            visited.add((r, c))
            dfs(r + 1, c)
            dfs(r - 1, c)
            dfs(r, c + 1)
            dfs(r, c - 1)
        
        for r in range(rows):
            for c in range(cols):
                if grid[r][c] == '1' and (r, c) not in visited:
                    count += 1
                    dfs(r, c)
        
        return count`,
  javascript: `/**
 * @param {character[][]} grid
 * @return {number}
 */
var numIslands = function(grid) {
    if (!grid || grid.length === 0) return 0;
    
    const rows = grid.length;
    const cols = grid[0].length;
    let count = 0;
    
    function dfs(r, c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === '0') {
            return;
        }
        grid[r][c] = '0'; // mark visited
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    }
    
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            if (grid[r][c] === '1') {
                count++;
                dfs(r, c);
            }
        }
    }
    
    return count;
};`,
  java: `class Solution {
    private char[][] grid;
    private int rows, cols;
    
    public int numIslands(char[][] grid) {
        this.grid = grid;
        this.rows = grid.length;
        this.cols = grid[0].length;
        int count = 0;
        
        for (int r = 0; r < rows; r++) {
            for (int c = 0; c < cols; c++) {
                if (grid[r][c] == '1') {
                    count++;
                    dfs(r, c);
                }
            }
        }
        return count;
    }
    
    private void dfs(int r, int c) {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') {
            return;
        }
        grid[r][c] = '0';
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    }
}`,
  cpp: `#include <vector>
using namespace std;

class Solution {
private:
    void dfs(vector<vector<char>>& grid, int r, int c) {
        int rows = grid.size(), cols = grid[0].size();
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] != '1') {
            return;
        }
        grid[r][c] = '0';
        dfs(grid, r + 1, c);
        dfs(grid, r - 1, c);
        dfs(grid, r, c + 1);
        dfs(grid, r, c - 1);
    }
    
public:
    int numIslands(vector<vector<char>>& grid) {
        if (grid.empty()) return 0;
        int count = 0;
        
        for (int r = 0; r < (int)grid.size(); r++) {
            for (int c = 0; c < (int)grid[0].size(); c++) {
                if (grid[r][c] == '1') {
                    count++;
                    dfs(grid, r, c);
                }
            }
        }
        return count;
    }
};`,
};

function EditorScreenInner() {
  const [language, setLanguage] = useState<Language>('python');
  const [code, setCode] = useState<string>(DEFAULT_CODE['python']);
  const [consoleTab, setConsoleTab] = useState<ConsoleTab>('output');
  const [executionState, setExecutionState] = useState<ExecutionState>('idle');
  const [executionResult, setExecutionResult] = useState<ExecutionResult | null>(null);
  const [chatOpen, setChatOpen] = useState(true);
  const [problemOpen, setProblemOpen] = useState(true);
  const [permissionPanelOpen, setPermissionPanelOpen] = useState(false);
  const [consoleHeight, setConsoleHeight] = useState(220);
  const [problemWidth, setProblemWidth] = useState(300);
  const [chatWidth, setChatWidth] = useState(300);
  const [customInput, setCustomInput] = useState('[[1,1,4,1,5],[1,1,0,1,0]]\n2');

  const { canCurrentUserEdit, monitoringMemberId, isHost } = usePermission();

  const containerRef = useRef<HTMLDivElement>(null);
  const isDraggingLeft = useRef(false);
  const isDraggingRight = useRef(false);
  const isDraggingConsole = useRef(false);

  // Panel resize handlers
  const startDragLeft = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    isDraggingLeft.current = true;
    const startX = e.clientX;
    const startWidth = problemWidth;
    function onMove(mv: MouseEvent) {
      if (!isDraggingLeft.current) return;
      const delta = mv.clientX - startX;
      setProblemWidth(Math.max(PANEL_MIN, Math.min(500, startWidth + delta)));
    }
    function onUp() {
      isDraggingLeft.current = false;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    }
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [problemWidth]);

  const startDragRight = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    isDraggingRight.current = true;
    const startX = e.clientX;
    const startWidth = chatWidth;
    function onMove(mv: MouseEvent) {
      if (!isDraggingRight.current) return;
      const delta = startX - mv.clientX;
      setChatWidth(Math.max(PANEL_MIN, Math.min(480, startWidth + delta)));
    }
    function onUp() {
      isDraggingRight.current = false;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    }
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [chatWidth]);

  const startDragConsole = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    const startY = e.clientY;
    const startH = consoleHeight;
    function onMove(mv: MouseEvent) {
      const delta = startY - mv.clientY;
      setConsoleHeight(Math.max(120, Math.min(420, startH + delta)));
    }
    function onUp() {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    }
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  }, [consoleHeight]);

  // Simulate code execution
  // BACKEND INTEGRATION: Replace with actual Judge0 / Docker sandbox API call
  function handleRun() {
    setExecutionState('running');
    setConsoleTab('output');
    setTimeout(() => {
      setExecutionResult({
        stdout: `[[0,0,0,0,0,0],[0,0,1,1,0,0],[0,1,1,1,1,0],[0,1,1,1,1,0],[0,0,1,1,0,0],[0,0,0,0,0,0]]`,
        stderr: '',
        executionTime: 47,
        memoryUsed: 18.3,
        verdict: null,
        testsPassed: 3,
        testsTotal: 3,
      });
      setExecutionState('done');
    }, 1800);
  }

  // BACKEND INTEGRATION: Replace with actual submission endpoint
  function handleSubmit() {
    setExecutionState('running');
    setConsoleTab('testcases');
    setTimeout(() => {
      setExecutionResult({
        stdout: `[[0,0,0,0,0,0],[0,0,1,1,0,0],[0,1,1,1,1,0],[0,1,1,1,1,0],[0,0,1,1,0,0],[0,0,0,0,0,0]]`,
        stderr: '',
        executionTime: 52,
        memoryUsed: 19.1,
        verdict: 'Accepted',
        testsPassed: 23,
        testsTotal: 23,
      });
      setExecutionState('done');
    }, 2400);
  }

  function handleLanguageChange(lang: Language) {
    setLanguage(lang);
    setCode(DEFAULT_CODE[lang]);
  }

  // Right panel: permission panel takes priority over chat, monitoring view is in editor area
  const rightPanelContent = permissionPanelOpen ? 'permissions' : chatOpen ? 'chat' : 'none';

  return (
    <div className="flex flex-col h-full overflow-hidden bg-background" ref={containerRef}>
      {/* Top bar */}
      <EditorTopBar
        language={language}
        onLanguageChange={handleLanguageChange}
        onRun={handleRun}
        onSubmit={handleSubmit}
        executionState={executionState}
        problemOpen={problemOpen}
        chatOpen={chatOpen && !permissionPanelOpen}
        onToggleProblem={() => setProblemOpen(o => !o)}
        onToggleChat={() => {
          if (permissionPanelOpen) {
            setPermissionPanelOpen(false);
            setChatOpen(true);
          } else {
            setChatOpen(o => !o);
          }
        }}
        readOnly={!canCurrentUserEdit}
        isHost={isHost}
        onTogglePermissions={() => {
          setPermissionPanelOpen(o => !o);
          if (!permissionPanelOpen) setChatOpen(false);
        }}
        permissionPanelOpen={permissionPanelOpen}
      />

      {/* Presence bar */}
      <ParticipantPresenceBar onOpenPermissions={() => {
        setPermissionPanelOpen(true);
        setChatOpen(false);
      }} />

      {/* Main IDE area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Problem panel */}
        {problemOpen && (
          <>
            <div style={{ width: problemWidth }} className="shrink-0 overflow-hidden flex flex-col border-r border-border">
              <ProblemPanel />
            </div>
            {/* Left resize handle */}
            <div
              className="panel-resize-handle"
              onMouseDown={startDragLeft}
            />
          </>
        )}

        {/* Editor + Console (or member monitor view) */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
          {monitoringMemberId ? (
            /* Host monitoring a member's IDE */
            <MemberIDEView memberId={monitoringMemberId} />
          ) : (
            <>
              {/* Code editor */}
              <div className="flex-1 overflow-hidden">
                <CodeEditorPanel
                  code={code}
                  language={language}
                  onChange={setCode}
                  readOnly={!canCurrentUserEdit}
                />
              </div>

              {/* Console resize handle */}
              <div
                className="h-1 cursor-row-resize bg-border hover:bg-primary transition-colors"
                onMouseDown={startDragConsole}
              />

              {/* Console */}
              <div style={{ height: consoleHeight }} className="shrink-0 overflow-hidden border-t border-border">
                <ConsolePanel
                  activeTab={consoleTab}
                  onTabChange={setConsoleTab}
                  executionState={executionState}
                  executionResult={executionResult}
                  customInput={customInput}
                  onCustomInputChange={setCustomInput}
                />
              </div>
            </>
          )}
        </div>

        {/* Right panel: Chat or Permissions */}
        {rightPanelContent !== 'none' && (
          <>
            {/* Right resize handle */}
            <div
              className="panel-resize-handle"
              onMouseDown={startDragRight}
            />
            <div style={{ width: chatWidth }} className="shrink-0 overflow-hidden flex flex-col border-l border-border">
              {rightPanelContent === 'permissions' ? (
                <PermissionPanel onClose={() => {
                  setPermissionPanelOpen(false);
                  setChatOpen(true);
                }} />
              ) : (
                <ChatPanel />
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function EditorScreen() {
  return (
    <PermissionProvider>
      <EditorScreenInner />
    </PermissionProvider>
  );
}