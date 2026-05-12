'use client';
import React, { useState } from 'react';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';
import AppLogo from '@/components/ui/AppLogo';
import { Code2, Users, Zap, GitBranch } from 'lucide-react';

const FEATURES = [
  {
    id: 'feat-sync',
    icon: <Users size={18} className="text-primary" />,
    title: 'Real-time Collaboration',
    desc: 'See teammates\' cursors live. CRDT-based sync means no conflicts.',
  },
  {
    id: 'feat-exec',
    icon: <Zap size={18} className="text-accent" />,
    title: 'Instant Code Execution',
    desc: 'Run Python, Java, C++, and JavaScript against custom test cases in under 100ms.',
  },
  {
    id: 'feat-langs',
    icon: <Code2 size={18} className="text-purple-400" />,
    title: 'Multi-Language IDE',
    desc: 'Syntax highlighting, tab completion, and smart indentation across all supported languages.',
  },
  {
    id: 'feat-rooms',
    icon: <GitBranch size={18} className="text-orange-400" />,
    title: 'Shareable Rooms',
    desc: 'Create a room, share a 6-character code, and your team is in — no accounts required for guests.',
  },
];

export default function AuthScreen() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left brand panel */}
      <div className="hidden lg:flex lg:w-[52%] xl:w-[55%] flex-col bg-card border-r border-border relative overflow-hidden">
        {/* Background grid pattern */}
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />

        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: 'var(--primary)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-8 blur-3xl pointer-events-none" style={{ background: 'var(--accent)' }} />

        <div className="relative z-10 flex flex-col h-full px-12 py-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <AppLogo size={36} />
            <span className="text-xl font-bold text-foreground tracking-tight">CodeCollab</span>
          </div>

          {/* Hero */}
          <div className="flex-1 flex flex-col justify-center mt-12">
            <div className="mb-2">
              <span className="text-xs font-semibold text-primary uppercase tracking-widest bg-primary/10 px-3 py-1 rounded-full">
                Real-time pair programming
              </span>
            </div>
            <h1 className="text-4xl xl:text-5xl font-bold text-foreground leading-tight mt-4">
              Code together,<br />
              <span className="text-primary">ship faster.</span>
            </h1>
            <p className="text-base text-muted-foreground mt-4 max-w-md leading-relaxed">
              A collaborative IDE built for engineering interviews, pair programming sessions,
              and algorithm problem-solving — with real-time sync, not screen sharing.
            </p>

            {/* Features */}
            <div className="mt-10 space-y-4">
              {FEATURES?.map(f => (
                <div key={f?.id} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-secondary border border-border flex items-center justify-center shrink-0">
                    {f?.icon}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{f?.title}</p>
                    <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">{f?.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom stats */}
          <div className="flex items-center gap-8 pt-8 border-t border-border mt-8">
            {[
              { value: '2,847', label: 'Problems' },
              { value: '143', label: 'Online now' },
              { value: '4', label: 'Languages' },
            ]?.map(stat => (
              <div key={`stat-${stat?.label}`}>
                <div className="text-xl font-bold tabular-nums text-foreground">{stat?.value}</div>
                <div className="text-xs text-muted-foreground">{stat?.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Right form panel */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-10 lg:px-16">
        {/* Mobile logo */}
        <div className="flex items-center gap-2 mb-8 lg:hidden">
          <AppLogo size={28} />
          <span className="text-lg font-bold text-foreground">CodeCollab</span>
        </div>

        <div className="w-full max-w-md">
          {/* Mode tabs */}
          <div className="flex bg-secondary border border-border rounded-xl p-1 mb-8">
            <button
              onClick={() => setMode('login')}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                mode === 'login' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('signup')}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${
                mode === 'signup' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Form */}
          {mode === 'login' ? (
            <LoginForm onSwitchToSignup={() => setMode('signup')} />
          ) : (
            <SignupForm onSwitchToLogin={() => setMode('login')} />
          )}
        </div>
      </div>
    </div>
  );
}