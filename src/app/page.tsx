import React from 'react';
import AppLayout from '@/components/AppLayout';
import ProblemTableSection from './components/ProblemTableSection';
import ActiveRoomsSidebar from './components/ActiveRoomsSidebar';
import RecentSessionsStrip from './components/RecentSessionsStrip';
import LobbyHeader from './components/LobbyHeader';

export default function ProblemRoomLobbyPage() {
  return (
    <AppLayout>
      <div className="w-full max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 2xl:px-16 py-6">
        <LobbyHeader />
        <RecentSessionsStrip />
        <div className="flex gap-6 mt-6">
          {/* Problem table — left, flexible */}
          <div className="flex-1 min-w-0">
            <ProblemTableSection />
          </div>
          {/* Active rooms — right sidebar */}
          <div className="w-80 xl:w-96 shrink-0">
            <ActiveRoomsSidebar />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}