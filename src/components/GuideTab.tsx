import React from 'react';
import { BookOpen, PlayCircle, Code, FileText, Award, HelpCircle, CheckCircle2, Cpu, GitBranch, Layers } from 'lucide-react';

export const GuideTab: React.FC = () => {
  const features = [
    {
      title: 'CO3 Solutions',
      icon: BookOpen,
      desc: 'Browse all 8 main practice question sets (Q1 to Q8) with detailed sub-questions. Each item includes concept titles, mathematical derivations, step-by-step algorithms, complexity analysis, proofs, and Java implementation snippets.'
    },
    {
      title: 'Interactive Visualizers',
      icon: PlayCircle,
      desc: 'Step through interactive algorithm simulators for Dijkstra\'s Shortest Path, Prim\'s MST, BFS/DFS Tree Traversals, Topological Sort (Kahn\'s Algorithm), and Disjoint Set Union (DSU) operation counters.'
    },
    {
      title: 'Java Code Sandbox',
      icon: Code,
      desc: 'Explore production-ready Java programs built with built-in Java objects (no Scanner required) containing public static void main methods and live execution simulation console outputs.'
    },
    {
      title: 'Question Paper PDF',
      icon: FileText,
      desc: 'View or download the official ITER Siksha \'O\' Anusandhan practice question sheet PDF directly within the application.'
    },
    {
      title: 'Practice Quiz',
      icon: Award,
      desc: 'Test your graph algorithm knowledge with self-assessment quizzes featuring instant grading and expert explanations.'
    }
  ];

  const glossary = [
    { term: 'Graph G=(V,E)', definition: 'A set of vertices V and edges E connecting them.' },
    { term: 'DFS vs BFS', definition: 'Depth-First Search (stack/recursion) explores deep branches; Breadth-First Search (queue) explores level-by-level and guarantees shortest paths in unweighted graphs.' },
    { term: 'Prim\'s MST', definition: 'Greedy algorithm that builds a Minimum Spanning Tree by picking the minimum weight edge connecting visited to unvisited vertices.' },
    { term: 'Dijkstra\'s Algorithm', definition: 'Computes single-source shortest paths in weighted graphs with non-negative edge weights using a priority queue.' },
    { term: 'Topological Sort', definition: 'A linear ordering of vertices in a DAG such that for every directed edge u -> v, u comes before v.' },
    { term: 'Disjoint Set Union (DSU)', definition: 'Data structure supporting Union and Find-Set operations with path compression and union by rank.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-slate-900 border border-indigo-500/30 rounded-3xl p-8 mb-8 shadow-2xl">
        <div className="max-w-3xl">
          <span className="text-xs bg-indigo-500/20 text-indigo-300 font-semibold px-3 py-1 rounded-full border border-indigo-500/30 uppercase tracking-wider mb-4 inline-block">
            App Guide & Documentation
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-3">
            How to Use This Learning Hub
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Designed for students in Algorithm Analysis & Design 1 (CSE 2631). This hub bridges theoretical graph concepts with interactive simulations and complete Java implementations.
          </p>
        </div>
      </div>

      {/* App Sections */}
      <div className="mb-10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <HelpCircle className="w-5 h-5 text-indigo-400" />
          Key App Sections
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{f.title}</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">{f.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Graph Algorithm Glossary */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-indigo-300">
          <Cpu className="w-5 h-5" />
          CO3 Graph Algorithms Quick Glossary
        </h3>
        <p className="text-sm text-slate-400 mb-6">Essential terms and definitions referenced across the practice questions.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {glossary.map((item, idx) => (
            <div key={idx} className="bg-slate-950/70 border border-slate-800 p-4 rounded-xl">
              <h5 className="font-bold text-indigo-400 text-sm mb-1 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                {item.term}
              </h5>
              <p className="text-xs text-slate-300 leading-relaxed">{item.definition}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
