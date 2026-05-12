'use client';
import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Search, ChevronUp, ChevronDown, ChevronsUpDown, CheckCircle2, Lock, Star, Filter } from 'lucide-react';

const PROBLEMS = [
  { id: 'prob-001', num: 1, title: 'Two Sum', difficulty: 'Easy', acceptance: 49.2, tags: ['Array', 'Hash Table'], solved: true, starred: false, submissions: 14820341, premium: false },
  { id: 'prob-002', num: 2, title: 'Add Two Numbers', difficulty: 'Medium', acceptance: 41.8, tags: ['Linked List', 'Recursion'], solved: true, starred: true, submissions: 8293041, premium: false },
  { id: 'prob-003', num: 3, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', acceptance: 34.1, tags: ['Hash Table', 'Sliding Window'], solved: false, starred: false, submissions: 10293847, premium: false },
  { id: 'prob-004', num: 4, title: 'Median of Two Sorted Arrays', difficulty: 'Hard', acceptance: 38.7, tags: ['Array', 'Binary Search', 'Divide and Conquer'], solved: false, starred: true, submissions: 4829301, premium: false },
  { id: 'prob-005', num: 5, title: 'Longest Palindromic Substring', difficulty: 'Medium', acceptance: 33.9, tags: ['String', 'Dynamic Programming'], solved: false, starred: false, submissions: 6738291, premium: false },
  { id: 'prob-021', num: 21, title: 'Merge Two Sorted Lists', difficulty: 'Easy', acceptance: 62.4, tags: ['Linked List', 'Recursion'], solved: true, starred: false, submissions: 9182736, premium: false },
  { id: 'prob-023', num: 23, title: 'Merge K Sorted Lists', difficulty: 'Hard', acceptance: 52.1, tags: ['Linked List', 'Heap', 'Divide and Conquer'], solved: true, starred: true, submissions: 3847291, premium: false },
  { id: 'prob-042', num: 42, title: 'Trapping Rain Water', difficulty: 'Hard', acceptance: 60.3, tags: ['Array', 'Two Pointers', 'Stack'], solved: false, starred: false, submissions: 4928374, premium: false },
  { id: 'prob-046', num: 46, title: 'Permutations', difficulty: 'Medium', acceptance: 77.2, tags: ['Array', 'Backtracking'], solved: false, starred: false, submissions: 5839201, premium: false },
  { id: 'prob-146', num: 146, title: 'LRU Cache', difficulty: 'Medium', acceptance: 41.3, tags: ['Hash Table', 'Linked List', 'Design'], solved: false, starred: true, submissions: 2938471, premium: false },
  { id: 'prob-200', num: 200, title: 'Number of Islands', difficulty: 'Medium', acceptance: 57.8, tags: ['Array', 'DFS', 'BFS', 'Union Find'], solved: true, starred: false, submissions: 6728391, premium: false },
  { id: 'prob-295', num: 295, title: 'Find Median from Data Stream', difficulty: 'Hard', acceptance: 51.6, tags: ['Heap', 'Design', 'Two Pointers'], solved: false, starred: false, submissions: 1928374, premium: true },
];

const DIFFICULTY_FILTERS = ['All', 'Easy', 'Medium', 'Hard'];
const ALL_TAGS = ['Array', 'Hash Table', 'Linked List', 'Binary Search', 'Dynamic Programming', 'Tree', 'Graph', 'DFS', 'BFS', 'Stack', 'Heap'];

type SortField = 'num' | 'title' | 'acceptance' | 'difficulty';
type SortDir = 'asc' | 'desc' | null;

function formatCount(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(0) + 'K';
  return n.toString();
}

export default function ProblemTableSection() {
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const [sortField, setSortField] = useState<SortField>('num');
  const [sortDir, setSortDir] = useState<SortDir>('asc');
  const [showTagFilter, setShowTagFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [showSolved, setShowSolved] = useState<'all' | 'solved' | 'unsolved'>('all');
  const pageSize = 10;

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : d === 'desc' ? null : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  }

  const filtered = useMemo(() => {
    let list = [...PROBLEMS];
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(p => p.title.toLowerCase().includes(q) || p.num.toString().includes(q));
    }
    if (difficultyFilter !== 'All') list = list.filter(p => p.difficulty === difficultyFilter);
    if (tagFilter) list = list.filter(p => p.tags.includes(tagFilter));
    if (showSolved === 'solved') list = list.filter(p => p.solved);
    if (showSolved === 'unsolved') list = list.filter(p => !p.solved);
    if (sortField && sortDir) {
      list.sort((a, b) => {
        let av: number | string = a[sortField] as number | string;
        let bv: number | string = b[sortField] as number | string;
        if (sortField === 'difficulty') {
          const order: Record<string, number> = { Easy: 0, Medium: 1, Hard: 2 };
          av = order[a.difficulty];
          bv = order[b.difficulty];
        }
        if (av < bv) return sortDir === 'asc' ? -1 : 1;
        if (av > bv) return sortDir === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return list;
  }, [search, difficultyFilter, tagFilter, sortDir, sortField, showSolved]);

  const totalPages = Math.ceil(filtered.length / pageSize);
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function SortIcon({ field }: { field: SortField }) {
    if (sortField !== field || !sortDir) return <ChevronsUpDown size={12} className="text-muted-foreground/50" />;
    return sortDir === 'asc'
      ? <ChevronUp size={12} className="text-primary" />
      : <ChevronDown size={12} className="text-primary" />;
  }

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-2 px-4 py-3 border-b border-border">
        {/* Search */}
        <div className="relative flex-1 min-w-[180px] max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search problems..."
            value={search}
            onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
            className="input-field pl-8 py-2 text-sm h-8"
          />
        </div>

        {/* Difficulty filter */}
        <div className="flex items-center gap-1">
          {DIFFICULTY_FILTERS.map(d => (
            <button
              key={`diff-${d}`}
              onClick={() => { setDifficultyFilter(d); setCurrentPage(1); }}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
                difficultyFilter === d
                  ? 'bg-primary text-white' :'bg-secondary text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        {/* Solved filter */}
        <select
          value={showSolved}
          onChange={e => { setShowSolved(e.target.value as 'all' | 'solved' | 'unsolved'); setCurrentPage(1); }}
          className="select-field text-xs h-8"
        >
          <option value="all">All Status</option>
          <option value="solved">Solved</option>
          <option value="unsolved">Unsolved</option>
        </select>

        {/* Tag filter */}
        <div className="relative">
          <button
            onClick={() => setShowTagFilter(!showTagFilter)}
            className={`flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-md transition-all border ${
              tagFilter
                ? 'border-primary/50 text-primary bg-primary/10' :'border-border text-muted-foreground hover:text-foreground bg-secondary'
            }`}
          >
            <Filter size={12} />
            {tagFilter || 'Tags'}
          </button>
          {showTagFilter && (
            <div className="absolute top-full mt-1 left-0 bg-card border border-border rounded-lg shadow-xl z-20 p-2 w-56 fade-in">
              <button
                onClick={() => { setTagFilter(null); setShowTagFilter(false); setCurrentPage(1); }}
                className="w-full text-left px-2 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-secondary rounded transition-all"
              >
                Clear filter
              </button>
              <div className="h-px bg-border my-1" />
              <div className="flex flex-wrap gap-1 max-h-40 overflow-y-auto">
                {ALL_TAGS.map(tag => (
                  <button
                    key={`tag-${tag}`}
                    onClick={() => { setTagFilter(tag); setShowTagFilter(false); setCurrentPage(1); }}
                    className={`problem-tag cursor-pointer hover:border-primary/50 transition-all ${tagFilter === tag ? 'border-primary text-primary' : ''}`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <span className="ml-auto text-xs text-muted-foreground tabular-nums">
          {filtered.length} problems
        </span>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-background/50">
              <th className="w-8 px-4 py-2.5 text-left">
                <span className="sr-only">Status</span>
              </th>
              <th className="w-8 px-2 py-2.5 text-left">
                <span className="sr-only">Star</span>
              </th>
              <th
                className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-colors select-none"
                onClick={() => handleSort('num')}
              >
                <span className="flex items-center gap-1">#<SortIcon field="num" /></span>
              </th>
              <th
                className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-colors select-none"
                onClick={() => handleSort('title')}
              >
                <span className="flex items-center gap-1">Title<SortIcon field="title" /></span>
              </th>
              <th
                className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-colors select-none"
                onClick={() => handleSort('difficulty')}
              >
                <span className="flex items-center gap-1">Difficulty<SortIcon field="difficulty" /></span>
              </th>
              <th className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Tags
              </th>
              <th
                className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider cursor-pointer hover:text-foreground transition-colors select-none"
                onClick={() => handleSort('acceptance')}
              >
                <span className="flex items-center gap-1">Acceptance<SortIcon field="acceptance" /></span>
              </th>
              <th className="px-3 py-2.5 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Submissions
              </th>
            </tr>
          </thead>
          <tbody>
            {paginated.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-16 text-center">
                  <div className="flex flex-col items-center gap-2">
                    <Search size={32} className="text-muted-foreground/30" />
                    <p className="text-sm font-medium text-muted-foreground">No problems match your filters</p>
                    <p className="text-xs text-muted-foreground/70">Try adjusting your search or difficulty filter</p>
                  </div>
                </td>
              </tr>
            ) : paginated.map((problem, idx) => (
              <tr
                key={problem.id}
                className={`border-b border-border/50 hover:bg-secondary/30 transition-colors group ${idx % 2 === 0 ? '' : 'bg-background/20'}`}
              >
                {/* Solved */}
                <td className="px-4 py-3">
                  {problem.solved ? (
                    <CheckCircle2 size={15} className="text-success" />
                  ) : problem.premium ? (
                    <Lock size={14} className="text-warning" />
                  ) : (
                    <div className="w-3.5 h-3.5 rounded-full border border-border/50" />
                  )}
                </td>
                {/* Star */}
                <td className="px-2 py-3">
                  <button className={`transition-colors ${problem.starred ? 'text-warning' : 'text-muted-foreground/30 hover:text-warning'}`}>
                    <Star size={13} fill={problem.starred ? 'currentColor' : 'none'} />
                  </button>
                </td>
                {/* Number */}
                <td className="px-3 py-3 text-xs text-muted-foreground tabular-nums font-mono">
                  {problem.num}
                </td>
                {/* Title */}
                <td className="px-3 py-3">
                  <Link
                    href="/collaborative-code-editor"
                    className="text-sm font-medium text-foreground hover:text-primary transition-colors group-hover:text-primary"
                  >
                    {problem.title}
                    {problem.premium && (
                      <Lock size={11} className="inline ml-1.5 text-warning" />
                    )}
                  </Link>
                </td>
                {/* Difficulty */}
                <td className="px-3 py-3">
                  <span className={`badge ${
                    problem.difficulty === 'Easy' ? 'difficulty-easy' :
                    problem.difficulty === 'Medium' ? 'difficulty-medium' : 'difficulty-hard'
                  }`}>
                    {problem.difficulty}
                  </span>
                </td>
                {/* Tags */}
                <td className="px-3 py-3">
                  <div className="flex flex-wrap gap-1">
                    {problem.tags.slice(0, 2).map(tag => (
                      <span key={`${problem.id}-tag-${tag}`} className="problem-tag">{tag}</span>
                    ))}
                    {problem.tags.length > 2 && (
                      <span className="problem-tag">+{problem.tags.length - 2}</span>
                    )}
                  </div>
                </td>
                {/* Acceptance */}
                <td className="px-3 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          problem.acceptance >= 60 ? 'bg-success' :
                          problem.acceptance >= 40 ? 'bg-warning' : 'bg-danger'
                        }`}
                        style={{ width: `${problem.acceptance}%` }}
                      />
                    </div>
                    <span className="text-xs tabular-nums text-muted-foreground font-mono">
                      {problem.acceptance.toFixed(1)}%
                    </span>
                  </div>
                </td>
                {/* Submissions */}
                <td className="px-3 py-3 text-xs tabular-nums text-muted-foreground font-mono">
                  {formatCount(problem.submissions)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-background/30">
        <span className="text-xs text-muted-foreground tabular-nums">
          Showing {Math.min((currentPage - 1) * pageSize + 1, filtered.length)}–{Math.min(currentPage * pageSize, filtered.length)} of {filtered.length}
        </span>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="px-2 py-1 text-xs rounded border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            Prev
          </button>
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => i + 1).map(page => (
            <button
              key={`page-${page}`}
              onClick={() => setCurrentPage(page)}
              className={`w-7 h-7 text-xs rounded transition-all ${
                currentPage === page
                  ? 'bg-primary text-white font-semibold' :'text-muted-foreground hover:text-foreground hover:bg-secondary border border-border'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="px-2 py-1 text-xs rounded border border-border text-muted-foreground hover:text-foreground hover:border-primary/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}