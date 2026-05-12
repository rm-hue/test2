import React from 'react';
import AppLayout from '@/components/AppLayout';
import EditorScreen from './components/EditorScreen';

export default function CollaborativeCodeEditorPage() {
  return (
    <AppLayout fullHeight hideNav={false}>
      <EditorScreen />
    </AppLayout>
  );
}