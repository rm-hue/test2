'use client';
import React, { useState } from 'react';
import Link from 'next/link';
import AppLogo from '@/components/ui/AppLogo';
import { Bell, ChevronDown, Settings, LogOut, User, Hash } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Problems', href: '/' },
  { label: 'Editor', href: '/collaborative-code-editor' },
];

export default function TopNav() {
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="h-14 bg-card border-b border-border flex items-center px-4 gap-4 shrink-0 z-50">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 shrink-0">
        <AppLogo size={28} />
        <span className="font-bold text-base tracking-tight text-foreground hidden sm:block">
          CodeCollab
        </span>
      </Link>
      {/* Room indicator */}
      <div className="flex items-center gap-1.5 px-3 py-1 rounded-md bg-secondary border border-border text-xs text-muted-foreground font-mono">
        <Hash size={12} />
        <span>room-7f3k9p</span>
        <span className="w-1.5 h-1.5 rounded-full bg-success sync-pulse ml-1" />
      </div>
      <nav className="flex items-center gap-1 ml-2">
        {NAV_LINKS?.map((link) => (
          <Link
            key={`nav-${link?.label}`}
            href={link?.href}
            className="nav-tab"
          >
            {link?.label}
          </Link>
        ))}
      </nav>
      <div className="ml-auto flex items-center gap-2">
        {/* Notifications */}
        <button className="relative w-8 h-8 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
          <Bell size={16} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
        </button>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-secondary transition-all"
          >
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-white">
              AK
            </div>
            <span className="text-sm font-medium text-foreground hidden sm:block">Arjun K.</span>
            <ChevronDown size={14} className="text-muted-foreground hidden sm:block" />
          </button>

          {userMenuOpen && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-card border border-border rounded-lg shadow-xl z-50 py-1 fade-in">
              <div className="px-3 py-2 border-b border-border">
                <p className="text-sm font-medium text-foreground">Arjun Kumar</p>
                <p className="text-xs text-muted-foreground">arjun@codecollab.dev</p>
              </div>
              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
                <User size={14} /> Profile
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
                <Settings size={14} /> Settings
              </button>
              <div className="border-t border-border mt-1">
                <Link
                  href="/sign-up-login"
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-danger hover:bg-secondary transition-all"
                  onClick={() => setUserMenuOpen(false)}
                >
                  <LogOut size={14} /> Sign out
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}