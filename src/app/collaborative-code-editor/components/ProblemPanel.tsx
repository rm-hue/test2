'use client';
import React, { useState } from 'react';
import { BookOpen, Lightbulb, BarChart2, ThumbsUp, ThumbsDown, ChevronRight } from 'lucide-react';

type ProblemTab = 'description' | 'hints' | 'solutions';

const PROBLEM_TABS: { id: ProblemTab; label: string; icon: React.ReactNode }[] = [
  { id: 'description', label: 'Description', icon: <BookOpen size={13} /> },
  { id: 'hints', label: 'Hints', icon: <Lightbulb size={13} /> },
  { id: 'solutions', label: 'Solutions', icon: <BarChart2 size={13} /> },
];

export default function ProblemPanel() {
  const [activeTab, setActiveTab] = useState<ProblemTab>('description');
  const [hintsRevealed, setHintsRevealed] = useState<number[]>([]);

  function revealHint(i: number) {
    setHintsRevealed(prev => prev.includes(i) ? prev : [...prev, i]);
  }

  return (
    <div className="flex flex-col h-full bg-card overflow-hidden">
      {/* Tabs */}
      <div className="flex items-center gap-1 px-3 pt-2 pb-0 border-b border-border shrink-0">
        {PROBLEM_TABS.map(tab => (
          <button
            key={`ptab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-t-md transition-all border-b-2 -mb-px ${
              activeTab === tab.id
                ? 'text-primary border-primary bg-primary/5' :'text-muted-foreground border-transparent hover:text-foreground hover:bg-secondary/50'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-4 text-sm">
        {activeTab === 'description' && (
          <div className="space-y-5">
            {/* Header */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-muted-foreground text-xs font-mono">200.</span>
                <h1 className="text-base font-bold text-foreground">Number of Islands</h1>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="badge difficulty-medium">Medium</span>
                <span className="text-xs text-muted-foreground tabular-nums">57.8% acceptance</span>
                <div className="flex items-center gap-1 ml-auto">
                  <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-success transition-colors">
                    <ThumbsUp size={12} /> <span>9.4K</span>
                  </button>
                  <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-danger transition-colors ml-2">
                    <ThumbsDown size={12} /> <span>412</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="text-sm text-foreground/90 leading-relaxed space-y-3">
              <p>
                Given an <code className="font-mono text-xs bg-secondary px-1.5 py-0.5 rounded text-primary">m x n</code> 2D binary grid{' '}
                <code className="font-mono text-xs bg-secondary px-1.5 py-0.5 rounded text-primary">grid</code> which represents a map of{' '}
                <code className="font-mono text-xs bg-secondary px-1.5 py-0.5 rounded text-primary">&apos;1&apos;</code>s (land) and{' '}
                <code className="font-mono text-xs bg-secondary px-1.5 py-0.5 rounded text-primary">&apos;0&apos;</code>s (water), return{' '}
                <em>the number of islands</em>.
              </p>
              <p>
                An <strong>island</strong> is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.
                You may assume all four edges of the grid are all surrounded by water.
              </p>
            </div>

            {/* Examples */}
            <div className="space-y-4">
              {/* Example 1 */}
              <div className="rounded-lg border border-border overflow-hidden">
                <div className="px-3 py-2 bg-secondary/50 border-b border-border">
                  <span className="text-xs font-semibold text-muted-foreground">Example 1</span>
                </div>
                <div className="px-3 py-3 space-y-2">
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground">Input: </span>
                    <code className="font-mono text-xs text-foreground/80">
                      grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]
                    </code>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground">Output: </span>
                    <code className="font-mono text-xs text-success font-bold">1</code>
                  </div>
                </div>
              </div>

              {/* Example 2 */}
              <div className="rounded-lg border border-border overflow-hidden">
                <div className="px-3 py-2 bg-secondary/50 border-b border-border">
                  <span className="text-xs font-semibold text-muted-foreground">Example 2</span>
                </div>
                <div className="px-3 py-3 space-y-2">
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground">Input: </span>
                    <code className="font-mono text-xs text-foreground/80">
                      grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]
                    </code>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground">Output: </span>
                    <code className="font-mono text-xs text-success font-bold">3</code>
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-muted-foreground">Explanation: </span>
                    <span className="text-xs text-foreground/80">There are 3 islands in the grid.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Constraints */}
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Constraints</h3>
              <ul className="space-y-1.5">
                {[
                  'm == grid.length',
                  'n == grid[i].length',
                  '1 ≤ m, n ≤ 300',
                  "grid[i][j] is '0' or '1'",
                ].map((c) => (
                  <li key={`constraint-${c}`} className="flex items-start gap-2 text-xs text-foreground/80">
                    <ChevronRight size={12} className="text-muted-foreground mt-0.5 shrink-0" />
                    <code className="font-mono">{c}</code>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tags */}
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Related Topics</h3>
              <div className="flex flex-wrap gap-1.5">
                {['Array', 'Depth-First Search', 'Breadth-First Search', 'Union Find', 'Matrix'].map(tag => (
                  <span key={`prob-tag-${tag}`} className="problem-tag">{tag}</span>
                ))}
              </div>
            </div>

            {/* Similar problems */}
            <div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Similar Problems</h3>
              <div className="space-y-1">
                {[
                  { num: 130, title: 'Surrounded Regions', diff: 'Medium' },
                  { num: 286, title: 'Walls and Gates', diff: 'Medium' },
                  { num: 305, title: 'Number of Islands II', diff: 'Hard' },
                ].map(p => (
                  <div key={`similar-${p.num}`} className="flex items-center gap-2 py-1">
                    <span className="text-xs text-muted-foreground font-mono w-8">{p.num}.</span>
                    <span className="text-xs text-primary hover:underline cursor-pointer flex-1">{p.title}</span>
                    <span className={`badge text-[10px] ${p.diff === 'Medium' ? 'difficulty-medium' : 'difficulty-hard'}`}>{p.diff}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'hints' && (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground mb-4">
              Hints are revealed one at a time. Try to solve the problem before revealing hints.
            </p>
            {[
              'Think about using DFS or BFS to explore connected components.',
              "For each unvisited land cell ('1'), start a traversal and mark all connected land cells as visited.",
              'You can either use a visited set, or modify the grid in-place by marking visited cells as \'0\'.',
            ].map((hint, i) => (
              <div key={`hint-${i}`} className="border border-border rounded-lg overflow-hidden">
                <div className="flex items-center justify-between px-3 py-2 bg-secondary/50">
                  <span className="text-xs font-semibold text-muted-foreground">Hint {i + 1}</span>
                  {!hintsRevealed.includes(i) && (
                    <button
                      onClick={() => revealHint(i)}
                      className="text-xs text-primary hover:text-blue-400 transition-colors"
                      disabled={i > 0 && !hintsRevealed.includes(i - 1)}
                    >
                      {i > 0 && !hintsRevealed.includes(i - 1) ? 'Reveal previous first' : 'Reveal'}
                    </button>
                  )}
                </div>
                <div className="px-3 py-3">
                  {hintsRevealed.includes(i) ? (
                    <p className="text-sm text-foreground/90 fade-in">{hint}</p>
                  ) : (
                    <div className="h-4 rounded skeleton-shimmer w-3/4" />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'solutions' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-foreground">Community Solutions</h3>
              <span className="text-xs text-muted-foreground">1,247 solutions</span>
            </div>
            {[
              { author: 'NeetCode', approach: 'DFS Iterative', votes: 4821, lang: 'Python', time: 'O(m×n)', space: 'O(m×n)' },
              { author: 'lee215', approach: 'Union Find', votes: 2934, lang: 'Java', time: 'O(m×n·α)', space: 'O(m×n)' },
              { author: 'votrubac', approach: 'BFS with deque', votes: 1872, lang: 'C++', time: 'O(m×n)', space: 'O(min(m,n))' },
            ].map(s => (
              <div key={`solution-${s.author}`} className="border border-border rounded-lg p-3 hover:border-primary/40 transition-all cursor-pointer">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-[10px] font-bold text-primary">
                      {s.author[0]}
                    </div>
                    <span className="text-sm font-medium text-foreground">{s.author}</span>
                    <span className="text-xs text-muted-foreground">·</span>
                    <span className="text-xs font-mono text-muted-foreground">{s.lang}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <ThumbsUp size={11} />
                    <span>{s.votes.toLocaleString()}</span>
                  </div>
                </div>
                <p className="text-xs font-medium text-foreground">{s.approach}</p>
                <div className="flex items-center gap-3 mt-1">
                  <span className="text-[10px] text-muted-foreground">Time: <code className="font-mono text-foreground/70">{s.time}</code></span>
                  <span className="text-[10px] text-muted-foreground">Space: <code className="font-mono text-foreground/70">{s.space}</code></span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}