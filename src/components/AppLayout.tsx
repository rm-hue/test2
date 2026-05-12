import React from 'react';
import TopNav from './TopNav';

interface AppLayoutProps {
  children: React.ReactNode;
  hideNav?: boolean;
  fullHeight?: boolean;
}

export default function AppLayout({ children, hideNav = false, fullHeight = false }: AppLayoutProps) {
  return (
    <div className={`min-h-screen bg-background flex flex-col ${fullHeight ? 'h-screen overflow-hidden' : ''}`}>
      {!hideNav && <TopNav />}
      <main className={`flex-1 ${fullHeight ? 'overflow-hidden flex flex-col' : ''}`}>
        {children}
      </main>
    </div>
  );
}