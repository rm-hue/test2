'use client';
import React from 'react';
import { Terminal, FlaskConical, FileInput, History, CheckCircle2, XCircle, Clock, Cpu, Loader2, AlertTriangle } from 'lucide-react';
import type { ConsoleTab, ExecutionState, ExecutionResult } from './EditorScreen';

interface Props {
  activeTab: ConsoleTab;
  onTabChange: (t: ConsoleTab) => void;
  executionState: ExecutionState;
  executionResult: ExecutionResult | null;
  customInput: string;
  onCustomInputChange: (v: string) => void;
}

const CONSOLE_TABS: { id: ConsoleTab; label: string; icon: React.ReactNode }[] = [
  { id: 'output', label: 'Output', icon: <Terminal size={12} /> },
  { id: 'testcases', label: 'Test Cases', icon: <FlaskConical size={12} /> },
  { id: 'custominput', label: 'Custom Input', icon: <FileInput size={12} /> },
  { id: 'submissions', label: 'Submissions', icon: <History size={12} /> },
];

const MOCK_TEST_CASES = [
  {
    id: 'tc-001',
    input: '[["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]',
    expected: '1',
    actual: '1',
  },
  {
    id: 'tc-002',
    input: '[["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]',
    expected: '3',
    actual: '3',
  },
  {
    id: 'tc-003',
    input: '[["1","0","0","0","0"],["0","0","0","0","0"],["0","0","1","0","0"],["0","0","0","0","1"]]',
    expected: '3',
    actual: '3',
  },
];

const MOCK_SUBMISSIONS = [
  { id: 'sub-001', verdict: 'Accepted', lang: 'Python', time: '52ms', memory: '19.1 MB', passed: '23/23', date: '2 min ago' },
  { id: 'sub-002', verdict: 'Wrong Answer', lang: 'Python', time: '48ms', memory: '18.7 MB', passed: '18/23', date: '8 min ago' },
  { id: 'sub-003', verdict: 'Time Limit Exceeded', lang: 'Python', time: '>2000ms', memory: '—', passed: '12/23', date: '22 min ago' },
  { id: 'sub-004', verdict: 'Accepted', lang: 'JavaScript', time: '71ms', memory: '42.3 MB', passed: '23/23', date: '1d ago' },
];

function VerdictBadge({ verdict }: { verdict: string }) {
  const cls =
    verdict === 'Accepted' ? 'verdict-accepted' :
    verdict === 'Wrong Answer' ? 'verdict-wrong' :
    verdict === 'Time Limit Exceeded' ? 'verdict-tle' :
    verdict === 'Memory Limit Exceeded' ? 'verdict-mle' : 'verdict-re';
  return <span className={`badge ${cls} text-[10px]`}>{verdict}</span>;
}

export default function ConsolePanel({
  activeTab,
  onTabChange,
  executionState,
  executionResult,
  customInput,
  onCustomInputChange,
}: Props) {
  return (
    <div className="flex flex-col h-full bg-card overflow-hidden">
      {/* Tabs */}
      <div className="flex items-center px-2 border-b border-border shrink-0 bg-background/50">
        {CONSOLE_TABS.map(tab => (
          <button
            key={`ctab-${tab.id}`}
            onClick={() => onTabChange(tab.id)}
            className={`console-tab flex items-center gap-1.5 ${activeTab === tab.id ? 'active' : ''}`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}

        {/* Execution summary inline */}
        {executionState === 'running' && (
          <div className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground px-3">
            <Loader2 size={12} className="animate-spin text-primary" />
            <span>Running...</span>
          </div>
        )}
        {executionState === 'done' && executionResult && (
          <div className="ml-auto flex items-center gap-3 text-xs px-3">
            {executionResult.verdict === 'Accepted' ? (
              <span className="flex items-center gap-1 text-success">
                <CheckCircle2 size={12} />
                {executionResult.testsPassed}/{executionResult.testsTotal} passed
              </span>
            ) : executionResult.verdict ? (
              <span className="flex items-center gap-1 text-danger">
                <XCircle size={12} />
                {executionResult.verdict}
              </span>
            ) : (
              <span className="flex items-center gap-1 text-success">
                <CheckCircle2 size={12} />
                {executionResult.testsPassed}/{executionResult.testsTotal} passed
              </span>
            )}
            <span className="flex items-center gap-1 text-muted-foreground">
              <Clock size={11} />
              {executionResult.executionTime}ms
            </span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <Cpu size={11} />
              {executionResult.memoryUsed} MB
            </span>
          </div>
        )}
      </div>

      {/* Tab content */}
      <div className="flex-1 overflow-y-auto">
        {/* Output tab */}
        {activeTab === 'output' && (
          <div className="p-3 h-full">
            {executionState === 'idle' && (
              <div className="flex flex-col items-center justify-center h-full gap-2 text-muted-foreground">
                <Terminal size={24} className="opacity-30" />
                <p className="text-xs">Run your code to see output here</p>
              </div>
            )}
            {executionState === 'running' && (
              <div className="flex flex-col items-center justify-center h-full gap-2">
                <Loader2 size={24} className="animate-spin text-primary" />
                <p className="text-xs text-muted-foreground">Executing on remote sandbox...</p>
              </div>
            )}
            {executionState === 'done' && executionResult && (
              <div className="space-y-3 fade-in">
                {/* Verdict */}
                {executionResult.verdict && (
                  <div className={`flex items-center gap-2 p-2 rounded-lg border ${
                    executionResult.verdict === 'Accepted' ?'border-success/20 bg-success/5' :'border-danger/20 bg-danger/5'
                  }`}>
                    {executionResult.verdict === 'Accepted'
                      ? <CheckCircle2 size={14} className="text-success" />
                      : <XCircle size={14} className="text-danger" />
                    }
                    <span className={`text-sm font-semibold ${executionResult.verdict === 'Accepted' ? 'text-success' : 'text-danger'}`}>
                      {executionResult.verdict}
                    </span>
                    <span className="text-xs text-muted-foreground ml-auto">
                      {executionResult.testsPassed}/{executionResult.testsTotal} test cases passed
                    </span>
                  </div>
                )}

                {/* Performance */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-secondary/50 rounded-lg p-2.5">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                      <Clock size={11} />
                      Runtime
                    </div>
                    <div className="text-base font-bold tabular-nums text-foreground">
                      {executionResult.executionTime}<span className="text-xs font-normal text-muted-foreground ml-0.5">ms</span>
                    </div>
                    <div className="text-[10px] text-muted-foreground">Beats 78.4% of Python</div>
                  </div>
                  <div className="bg-secondary/50 rounded-lg p-2.5">
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground mb-1">
                      <Cpu size={11} />
                      Memory
                    </div>
                    <div className="text-base font-bold tabular-nums text-foreground">
                      {executionResult.memoryUsed}<span className="text-xs font-normal text-muted-foreground ml-0.5">MB</span>
                    </div>
                    <div className="text-[10px] text-muted-foreground">Beats 61.2% of Python</div>
                  </div>
                </div>

                {/* Stdout */}
                {executionResult.stdout && (
                  <div>
                    <div className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">stdout</div>
                    <pre className="code-block-chat text-xs text-foreground/90 whitespace-pre-wrap">
                      {executionResult.stdout}
                    </pre>
                  </div>
                )}

                {/* Stderr */}
                {executionResult.stderr && (
                  <div>
                    <div className="text-[10px] font-semibold text-danger uppercase tracking-wider mb-1.5 flex items-center gap-1">
                      <AlertTriangle size={10} /> stderr
                    </div>
                    <pre className="code-block-chat text-xs text-danger/90 whitespace-pre-wrap border-danger/20">
                      {executionResult.stderr}
                    </pre>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Test Cases tab */}
        {activeTab === 'testcases' && (
          <div className="p-3 space-y-2">
            {executionState === 'idle' && (
              <p className="text-xs text-muted-foreground py-4 text-center">Run your code to see test case results</p>
            )}
            {executionState === 'running' && (
              <div className="flex items-center justify-center py-8 gap-2">
                <Loader2 size={16} className="animate-spin text-primary" />
                <span className="text-xs text-muted-foreground">Running test cases...</span>
              </div>
            )}
            {executionState === 'done' && MOCK_TEST_CASES.map((tc, i) => {
              const passed = tc.actual === tc.expected;
              return (
                <div key={tc.id} className={`rounded-lg border p-3 ${passed ? 'test-pass border-success/20' : 'test-fail border-danger/20'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    {passed
                      ? <CheckCircle2 size={13} className="text-success" />
                      : <XCircle size={13} className="text-danger" />
                    }
                    <span className="text-xs font-semibold text-foreground">Case {i + 1}</span>
                    <span className={`text-[10px] font-medium ml-auto ${passed ? 'text-success' : 'text-danger'}`}>
                      {passed ? 'Passed' : 'Failed'}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div>
                      <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Input</span>
                      <pre className="code-block-chat mt-1 text-[11px] text-foreground/80 whitespace-pre-wrap break-all">{tc.input}</pre>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Expected</span>
                        <pre className="code-block-chat mt-1 text-[11px] text-success/90">{tc.expected}</pre>
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Your Output</span>
                        <pre className={`code-block-chat mt-1 text-[11px] ${passed ? 'text-success/90' : 'text-danger/90'}`}>{tc.actual}</pre>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Custom Input tab */}
        {activeTab === 'custominput' && (
          <div className="p-3 h-full flex flex-col gap-3">
            <div>
              <label className="block text-[10px] font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                stdin / function arguments
              </label>
              <p className="text-[11px] text-muted-foreground mb-2">
                Enter raw input data. Each line corresponds to one argument or stdin line passed to your solution.
              </p>
              <textarea
                value={customInput}
                onChange={e => onCustomInputChange(e.target.value)}
                rows={5}
                className="input-field font-mono text-xs leading-5 resize-none"
                placeholder={`[["1","1","0"],["0","1","0"],["0","0","1"]]`}
              />
            </div>
            <div className="text-[10px] text-muted-foreground bg-secondary/40 rounded px-3 py-2 border border-border">
              <strong className="text-foreground">Tip:</strong> When using custom input, the Run button will execute your code against this stdin instead of the default test cases.
            </div>
          </div>
        )}

        {/* Submissions tab */}
        {activeTab === 'submissions' && (
          <div className="p-3 space-y-2">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-semibold text-foreground">Your Submissions</h3>
              <span className="text-[10px] text-muted-foreground">{MOCK_SUBMISSIONS.length} total</span>
            </div>
            {MOCK_SUBMISSIONS.map(sub => (
              <div key={sub.id} className="bg-secondary/30 border border-border rounded-lg px-3 py-2.5 hover:border-primary/30 transition-all cursor-pointer">
                <div className="flex items-center justify-between">
                  <VerdictBadge verdict={sub.verdict} />
                  <span className="text-[10px] text-muted-foreground">{sub.date}</span>
                </div>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="text-[10px] font-mono text-muted-foreground">{sub.lang}</span>
                  <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Clock size={9} />{sub.time}
                  </span>
                  <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Cpu size={9} />{sub.memory}
                  </span>
                  <span className="text-[10px] text-muted-foreground ml-auto">{sub.passed} cases</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}