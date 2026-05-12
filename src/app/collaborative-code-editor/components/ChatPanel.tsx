'use client';
import React, { useState, useRef, useEffect } from 'react';
import { Send, Code2, MoreHorizontal, Users } from 'lucide-react';

// BACKEND INTEGRATION: Replace mock messages with WebSocket / Supabase Realtime subscription
interface ChatMessage {
  id: string;
  authorId: string;
  authorName: string;
  authorInitials: string;
  authorColor: string;
  content: string;
  type: 'text' | 'code';
  language?: string;
  timestamp: string;
  isSelf: boolean;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'msg-001',
    authorId: 'user-sm',
    authorName: 'Sneha Mehta',
    authorInitials: 'SM',
    authorColor: '#a855f7',
    content: "Hey! I think we should use DFS here. Let's mark visited cells in-place to save memory.",
    type: 'text',
    timestamp: '04:38',
    isSelf: false,
  },
  {
    id: 'msg-002',
    authorId: 'user-ak',
    authorName: 'Arjun Kumar',
    authorInitials: 'AK',
    authorColor: '#3b82f6',
    content: "Agreed. I started the DFS skeleton — check line 7. The base case handles out-of-bounds and water cells.",
    type: 'text',
    timestamp: '04:39',
    isSelf: true,
  },
  {
    id: 'msg-003',
    authorId: 'user-pr',
    authorName: 'Priya Rao',
    authorInitials: 'PR',
    authorColor: '#f97316',
    content: "visited.add((r, c))\ndfs(r + 1, c)\ndfs(r - 1, c)\ndfs(r, c + 1)\ndfs(r, c - 1)",
    type: 'code',
    language: 'python',
    timestamp: '04:40',
    isSelf: false,
  },
  {
    id: 'msg-004',
    authorId: 'user-sm',
    authorName: 'Sneha Mehta',
    authorInitials: 'SM',
    authorColor: '#a855f7',
    content: "Nice! Should we use a visited set or modify the grid in-place? In-place is O(1) extra space.",
    type: 'text',
    timestamp: '04:41',
    isSelf: false,
  },
  {
    id: 'msg-005',
    authorId: 'user-ak',
    authorName: 'Arjun Kumar',
    authorInitials: 'AK',
    authorColor: '#3b82f6',
    content: "Let's keep the visited set for now — cleaner for the interview. We can optimize after we confirm correctness.",
    type: 'text',
    timestamp: '04:42',
    isSelf: true,
  },
  {
    id: 'msg-006',
    authorId: 'user-pr',
    authorName: 'Priya Rao',
    authorInitials: 'PR',
    authorColor: '#f97316',
    content: "All 3 examples pass locally. Running the full suite now.",
    type: 'text',
    timestamp: '04:43',
    isSelf: false,
  },
];

export default function ChatPanel() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isCodeMode, setIsCodeMode] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function sendMessage() {
    const trimmed = input.trim();
    if (!trimmed) return;

    const newMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      authorId: 'user-ak',
      authorName: 'Arjun Kumar',
      authorInitials: 'AK',
      authorColor: '#3b82f6',
      content: trimmed,
      type: isCodeMode ? 'code' : 'text',
      language: isCodeMode ? 'python' : undefined,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false }),
      isSelf: true,
    };

    setMessages(prev => [...prev, newMsg]);
    setInput('');
    setIsCodeMode(false);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="flex flex-col h-full bg-card overflow-hidden">
      {/* Chat header */}
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <Users size={13} className="text-muted-foreground" />
          <span className="text-sm font-semibold text-foreground">Room Chat</span>
          <span className="badge bg-success/10 text-success text-[10px] px-1.5 py-0.5 rounded tabular-nums">3</span>
        </div>
        <button className="w-6 h-6 rounded flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
          <MoreHorizontal size={14} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3">
        {/* Date separator */}
        <div className="flex items-center gap-2 my-2">
          <div className="flex-1 h-px bg-border" />
          <span className="text-[10px] text-muted-foreground px-2">Today · Room #7f3k9p</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-2 ${msg.isSelf ? 'flex-row-reverse' : 'flex-row'}`}>
            {/* Avatar */}
            {!msg.isSelf && (
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0 mt-0.5"
                style={{ backgroundColor: msg.authorColor }}
              >
                {msg.authorInitials}
              </div>
            )}

            <div className={`flex flex-col gap-0.5 max-w-[85%] ${msg.isSelf ? 'items-end' : 'items-start'}`}>
              {/* Author + time */}
              {!msg.isSelf && (
                <span className="text-[10px] text-muted-foreground px-1">{msg.authorName}</span>
              )}

              {/* Bubble */}
              <div className={`rounded-lg px-3 py-2 ${msg.isSelf ? 'chat-bubble-self' : 'chat-bubble-other'}`}>
                {msg.type === 'code' ? (
                  <div>
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Code2 size={10} className="text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground font-mono">{msg.language}</span>
                    </div>
                    <pre className="code-block-chat text-[11px] text-foreground/90 whitespace-pre-wrap">
                      {msg.content}
                    </pre>
                  </div>
                ) : (
                  <p className="text-xs text-foreground/90 leading-relaxed">{msg.content}</p>
                )}
              </div>

              {/* Timestamp */}
              <span className="text-[10px] text-muted-foreground/60 px-1">{msg.timestamp}</span>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="px-3 pb-3 pt-2 border-t border-border shrink-0">
        {/* Code mode indicator */}
        {isCodeMode && (
          <div className="flex items-center gap-1.5 mb-1.5 px-1">
            <Code2 size={11} className="text-primary" />
            <span className="text-[10px] text-primary font-medium">Code snippet mode — Shift+Enter for new line</span>
          </div>
        )}

        <div className={`flex items-end gap-1.5 bg-secondary border rounded-lg px-2 py-1.5 transition-colors ${isCodeMode ? 'border-primary/50' : 'border-border'}`}>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isCodeMode ? 'Paste your code snippet...' : 'Message the room... (Enter to send)'}
            rows={isCodeMode ? 3 : 1}
            className={`flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground outline-none resize-none leading-5 ${isCodeMode ? 'font-mono' : ''}`}
          />
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={() => setIsCodeMode(m => !m)}
              title="Toggle code snippet mode"
              className={`w-6 h-6 rounded flex items-center justify-center transition-all ${isCodeMode ? 'text-primary bg-primary/10' : 'text-muted-foreground hover:text-foreground hover:bg-muted'}`}
            >
              <Code2 size={13} />
            </button>
            <button
              onClick={sendMessage}
              disabled={!input.trim()}
              className="w-6 h-6 rounded flex items-center justify-center text-primary hover:bg-primary/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
            >
              <Send size={13} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}