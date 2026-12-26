import React, { useState } from 'react';
import { questionsData } from '../data/questionsData';
import { MainQuestion, SubQuestion, TopicCategory, LearningLevel } from '../types';
import { Search, ChevronDown, ChevronUp, BookOpen, CheckCircle, Sparkles, ExternalLink } from 'lucide-react';

interface QuestionsListProps {
  onJumpToVisualizer?: (vizType: string) => void;
}

export const QuestionsList: React.FC<QuestionsListProps> = ({ onJumpToVisualizer }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');
  const [expandedSubQs, setExpandedSubQs] = useState<{ [id: string]: boolean }>({ '1a': true });

  const topics: string[] = [
    'All',
    'Graph Connectivity & DFS/BFS',
    'Shortest Paths (Dijkstra & Bellman)',
    'Minimum Spanning Trees (Prim)',
    'Topological Sorting & DAGs',
    'Cycle Detection & Odd Cycles',
    'Union-Find & Advanced Data Structures'
  ];

  const levels: string[] = ['All', 'L1', 'L2', 'L3', 'L4', 'L5', 'L6'];

  const toggleSubQ = (id: string) => {
    setExpandedSubQs(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredQuestions = questionsData.map(mainQ => {
    const filteredSub = mainQ.subQuestions.filter(sub => {
      const matchesSearch = sub.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            sub.answerSummary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            mainQ.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTopic = selectedTopic === 'All' || mainQ.topic === selectedTopic;
      const matchesLevel = selectedLevel === 'All' || sub.learningLevel === selectedLevel;
      return matchesSearch && matchesTopic && matchesLevel;
    });
    return { ...mainQ, subQuestions: filteredSub };
  }).filter(mainQ => mainQ.subQuestions.length > 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-indigo-900/50 via-slate-900 to-slate-900 border border-indigo-500/30 rounded-3xl p-8 mb-8 shadow-2xl">
        <div className="max-w-3xl">
          <span className="text-xs bg-indigo-500/20 text-indigo-300 font-semibold px-3 py-1 rounded-full border border-indigo-500/30 uppercase tracking-wider mb-4 inline-block">
            Course Outcome 3 (CO3) Practice Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            Algorithm Analysis & Design (CSE 2631)
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            Comprehensive step-by-step solutions, mathematical proofs, time complexity analyses, and interactive visualizations for all Practice Set 03 graph algorithm questions.
          </p>
          <div className="flex flex-wrap gap-3 text-xs text-slate-400">
            <span className="bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">8 Main Problem Sets</span>
            <span className="bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">24+ Sub-Questions Solved</span>
            <span className="bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">Levels L1 to L6</span>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 mb-8 shadow-xl flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search questions, topics, algorithms..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {topics.map(t => <option key={t} value={t}>{t}</option>)}
          </select>

          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {levels.map(l => <option key={l} value={l}>Level: {l}</option>)}
          </select>
        </div>
      </div>

      {/* Questions Accordion List */}
      <div className="space-y-6">
        {filteredQuestions.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400">
            <p className="text-lg font-medium mb-1">No questions found</p>
            <p className="text-sm text-slate-500">Try adjusting your search query or filter criteria.</p>
          </div>
        ) : (
          filteredQuestions.map((mainQ) => (
            <div key={mainQ.number} className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="bg-slate-800/60 px-6 py-4 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center space-x-3">
                  <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-white text-sm shadow">
                    Q{mainQ.number}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">{mainQ.title}</h3>
                    <span className="text-xs text-indigo-400 font-medium">{mainQ.topic}</span>
                  </div>
                </div>
                <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-lg border border-slate-700 w-fit">
                  {mainQ.subQuestions.length} sub-question{mainQ.subQuestions.length > 1 ? 's' : ''}
                </span>
              </div>

              <div className="divide-y divide-slate-800/80">
                {mainQ.subQuestions.map((sub) => {
                  const isExpanded = !!expandedSubQs[sub.id];
                  return (
                    <div key={sub.id} className="p-6 transition-colors hover:bg-slate-800/30">
                      <div className="flex items-start justify-between gap-4 cursor-pointer" onClick={() => toggleSubQ(sub.id)}>
                        <div className="flex items-start space-x-3">
                          <span className="bg-indigo-500/20 text-indigo-300 font-mono text-xs font-bold px-2.5 py-1 rounded-lg border border-indigo-500/30 mt-0.5">
                            ({sub.subPart})
                          </span>
                          <div>
                            <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1">{sub.conceptName}</div>
                            <p className="text-base sm:text-lg text-slate-100 font-medium leading-relaxed">
                              {sub.text}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2 shrink-0">
                          <span className={`text-xs font-bold px-3 py-1 rounded-md border ${
                            sub.learningLevel === 'L6' ? 'bg-purple-950/60 border-purple-500/50 text-purple-300' :
                            sub.learningLevel === 'L5' ? 'bg-blue-950/60 border-blue-500/50 text-blue-300' :
                            sub.learningLevel === 'L4' ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300' :
                            'bg-amber-950/60 border-amber-500/50 text-amber-300'
                          }`}>
                            {sub.learningLevel}
                          </span>
                          <button className="text-slate-400 hover:text-white p-1">
                            {isExpanded ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                          </button>
                        </div>
                      </div>

                      {isExpanded && (
                        <div className="mt-6 pt-6 border-t border-slate-800 space-y-6">
                          {/* Answer summary */}
                          <div className="bg-indigo-950/40 border border-indigo-900/50 rounded-xl p-5">
                            <h4 className="text-xs uppercase font-bold text-indigo-400 mb-1.5 flex items-center gap-2">
                              <CheckCircle className="w-4 h-4 text-emerald-400" />
                              Final Answer & Summary
                            </h4>
                            <p className="text-base font-semibold text-slate-100">{sub.answerSummary}</p>
                          </div>

                          {/* Detailed steps */}
                          <div className="space-y-3">
                            <h4 className="text-xs uppercase font-bold text-slate-400">Step-by-Step Explanation & Walkthrough</h4>
                            <div className="space-y-3 bg-slate-950/60 border border-slate-800 rounded-xl p-5">
                              {sub.detailedSteps.map((step, idx) => (
                                <div key={idx} className="text-base text-slate-300 flex items-start gap-3 leading-relaxed">
                                  <span className="text-indigo-400 font-mono font-bold shrink-0 mt-0.5">{idx + 1}.</span>
                                  <span>{step}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Proof / Justification */}
                          <div className="bg-slate-800/50 border border-slate-700/80 rounded-xl p-5">
                            <h4 className="text-xs uppercase font-bold text-slate-400 mb-1.5">Mathematical Proof & Justification</h4>
                            <p className="text-base text-slate-300 leading-relaxed">{sub.proofOrJustification}</p>
                          </div>

                          {/* Key Concept */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-slate-300 bg-slate-950 px-5 py-3.5 rounded-xl border border-slate-800">
                            <span><strong>Core Concept:</strong> {sub.keyFormulaOrConcept}</span>
                            {sub.hasVisualizer && (
                              <button
                                onClick={() => onJumpToVisualizer && onJumpToVisualizer(sub.hasVisualizer!)}
                                className="flex items-center space-x-1.5 text-indigo-400 hover:text-indigo-300 font-semibold transition-colors"
                              >
                                <Sparkles className="w-4 h-4" />
                                <span>Launch Visualizer</span>
                              </button>
                            )}
                          </div>

                          {/* Code Snippet if present */}
                          {sub.codeSnippet && (
                            <div className="rounded-xl overflow-hidden border border-slate-700">
                              <div className="bg-slate-800 px-5 py-3 text-xs font-mono text-slate-300 border-b border-slate-700 flex items-center justify-between">
                                <span>Java Implementation</span>
                              </div>
                              <pre className="p-5 bg-slate-950 text-sm font-mono text-cyan-300 overflow-x-auto leading-relaxed">
                                <code>{sub.codeSnippet.code}</code>
                              </pre>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
