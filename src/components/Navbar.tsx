import React from 'react';
import { ActiveTab } from '../types';
import { BookOpen, PlayCircle, Code, FileText, Award, Network, HelpCircle } from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'questions' as ActiveTab, label: 'CO3 Solutions', icon: BookOpen },
    { id: 'visualizers' as ActiveTab, label: 'Visualizers', icon: PlayCircle },
    { id: 'sandbox' as ActiveTab, label: 'Java Sandbox', icon: Code },
    { id: 'pdf' as ActiveTab, label: 'Question Paper', icon: FileText },
    { id: 'quiz' as ActiveTab, label: 'Practice Quiz', icon: Award },
    { id: 'guide' as ActiveTab, label: 'App Guide & Glossary', icon: HelpCircle },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 p-2 rounded-xl text-white shadow-md flex items-center justify-center">
              <Network className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white flex items-center gap-2">
                CSE 2631: Algorithm Analysis & Design 1
                <span className="text-xs bg-indigo-500/25 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/40 font-medium">CO3 Graph Hub</span>
              </h1>
              <p className="text-xs text-slate-400">Complete Solutions, Java Programs & Interactive Visualizers</p>
            </div>
          </div>

          <nav className="hidden md:flex space-x-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/50'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Mobile Nav */}
        <div className="flex md:hidden overflow-x-auto py-2 space-x-1 border-t border-slate-800">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap ${
                  isActive
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
