/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ActiveTab } from './types';
import { Navbar } from './components/Navbar';
import { QuestionsList } from './components/QuestionsList';
import { VisualizersHub } from './components/VisualizersHub';
import { CodeSandbox } from './components/CodeSandbox';
import { PdfViewerTab } from './components/PdfViewerTab';
import { QuizView } from './components/QuizView';
import { GuideTab } from './components/GuideTab';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('questions');

  const handleJumpToVisualizer = (vizType: string) => {
    setActiveTab('visualizers');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="flex-1">
        {activeTab === 'questions' && <QuestionsList onJumpToVisualizer={handleJumpToVisualizer} />}
        {activeTab === 'visualizers' && <VisualizersHub />}
        {activeTab === 'sandbox' && <CodeSandbox />}
        {activeTab === 'pdf' && <PdfViewerTab />}
        {activeTab === 'quiz' && <QuizView />}
        {activeTab === 'guide' && <GuideTab />}
      </main>

      <footer className="bg-slate-950 border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        <p>CSE 2631 Algorithm Analysis & Design 1 — CO3 Graph Algorithms Solutions & Interactive Learning Hub</p>
      </footer>
    </div>
  );
}
