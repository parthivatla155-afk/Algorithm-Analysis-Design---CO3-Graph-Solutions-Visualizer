import React, { useState } from 'react';
import { GitBranch, ArrowRight, RotateCcw, ListTree } from 'lucide-react';

export const BfsDfsVisualizer: React.FC = () => {
  const [traversalType, setTraversalType] = useState<'bfs' | 'dfs'>('bfs');
  const [step, setStep] = useState(0);

  // BFS starting at E (Q7a)
  const bfsSteps = [
    {
      title: 'Initialize BFS at Vertex E',
      queue: ['E'],
      visited: ['E'],
      treeEdges: [],
      desc: 'Push start node E into queue. Visited = {E}.'
    },
    {
      title: 'Pop E & Explore Neighbors',
      queue: ['B', 'C', 'D', 'F'],
      visited: ['E', 'B', 'C', 'D', 'F'],
      treeEdges: ['E-B', 'E-C', 'E-D', 'E-F'],
      desc: 'Pop E. Unvisited neighbors of E are B, C, D, F. Add them to queue & tree.'
    },
    {
      title: 'Pop B & Explore Neighbors',
      queue: ['C', 'D', 'F', 'A'],
      visited: ['E', 'B', 'C', 'D', 'F', 'A'],
      treeEdges: ['E-B', 'E-C', 'E-D', 'E-F', 'B-A'],
      desc: 'Pop B. Unvisited neighbor is A. Add A to queue with parent B.'
    },
    {
      title: 'Pop C & Explore Neighbors',
      queue: ['D', 'F', 'A', 'G', 'H'],
      visited: ['E', 'B', 'C', 'D', 'F', 'A', 'G', 'H'],
      treeEdges: ['E-B', 'E-C', 'E-D', 'E-F', 'B-A', 'C-G', 'C-H'],
      desc: 'Pop C. Unvisited neighbors are G and H. Add them to queue with parent C.'
    },
    {
      title: 'BFS Traversal Complete',
      queue: [],
      visited: ['E', 'B', 'C', 'D', 'F', 'A', 'G', 'H'],
      treeEdges: ['E-B', 'E-C', 'E-D', 'E-F', 'B-A', 'C-G', 'C-H'],
      desc: 'All 8 vertices visited! Maximum queue width reached was 5.'
    }
  ];

  // DFS rooted at W (Q3b)
  const dfsSteps = [
    {
      title: 'Start DFS at Vertex W',
      stack: ['W'],
      visited: ['W'],
      treeEdges: [],
      desc: 'Initialize DFS stack with vertex W.'
    },
    {
      title: 'Visit S from W',
      stack: ['W', 'S'],
      visited: ['W', 'S'],
      treeEdges: ['W-S'],
      desc: 'W visits neighbor S.'
    },
    {
      title: 'Visit Q from S',
      stack: ['W', 'S', 'Q'],
      visited: ['W', 'S', 'Q'],
      treeEdges: ['W-S', 'S-Q'],
      desc: 'S visits neighbor Q.'
    },
    {
      title: 'Visit P from Q',
      stack: ['W', 'S', 'Q', 'P'],
      visited: ['W', 'S', 'Q', 'P'],
      treeEdges: ['W-S', 'S-Q', 'Q-P'],
      desc: 'Q visits neighbor P.'
    },
    {
      title: 'Visit R from P',
      stack: ['W', 'S', 'Q', 'P', 'R'],
      visited: ['W', 'S', 'Q', 'P', 'R'],
      treeEdges: ['W-S', 'S-Q', 'Q-P', 'P-R'],
      desc: 'P visits neighbor R.'
    },
    {
      title: 'Visit T from R',
      stack: ['W', 'S', 'Q', 'P', 'R', 'T'],
      visited: ['W', 'S', 'Q', 'P', 'R', 'T'],
      treeEdges: ['W-S', 'S-Q', 'Q-P', 'P-R', 'R-T'],
      desc: 'R visits neighbor T.'
    },
    {
      title: 'Visit U and V',
      stack: ['W', 'S', 'Q', 'P', 'R', 'T', 'U', 'V'],
      visited: ['W', 'S', 'Q', 'P', 'R', 'T', 'U', 'V'],
      treeEdges: ['W-S', 'S-Q', 'Q-P', 'P-R', 'R-T', 'T-U', 'U-V'],
      desc: 'T visits U, and U visits V. DFS tree fully constructed!'
    }
  ];

  const currentSteps = traversalType === 'bfs' ? bfsSteps : dfsSteps;
  const maxStep = currentSteps.length - 1;
  const stepData = currentSteps[step];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2">
            <GitBranch className="w-5 h-5 text-indigo-400" />
            Traversal Visualizer: {traversalType === 'bfs' ? 'BFS Tree & Queue (Q7a)' : 'DFS Tree & Stack (Q3b)'}
          </h3>
          <p className="text-sm text-slate-400">Step-by-step queue & stack traversal simulation</p>
        </div>

        <div className="flex items-center bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => { setTraversalType('bfs'); setStep(0); }}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              traversalType === 'bfs' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            BFS (Q7a)
          </button>
          <button
            onClick={() => { setTraversalType('dfs'); setStep(0); }}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              traversalType === 'dfs' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            DFS (Q3b)
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-slate-400 mb-1 font-medium">
          <span>Step {step + 1} of {currentSteps.length}</span>
          <span>{Math.round(((step + 1) / currentSteps.length) * 100)}% Completed</span>
        </div>
        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div
            className="bg-indigo-500 h-full transition-all duration-300"
            style={{ width: `${((step + 1) / currentSteps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Info */}
      <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5 mb-6">
        <h4 className="text-base font-semibold text-indigo-300 mb-1">{stepData.title}</h4>
        <p className="text-sm text-slate-200">{stepData.desc}</p>
      </div>

      {/* Visualization Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl">
          <h5 className="text-xs font-semibold text-slate-400 uppercase mb-2">
            {traversalType === 'bfs' ? 'Queue State (FIFO)' : 'Stack State (LIFO)'}
          </h5>
          <div className="flex flex-wrap gap-2 min-h-[50px] items-center">
            {((stepData as any).queue || (stepData as any).stack).length === 0 ? (
              <span className="text-xs text-slate-500 italic">Empty</span>
            ) : (
              ((stepData as any).queue || (stepData as any).stack).map((item: string, idx: number) => (
                <div key={idx} className="bg-indigo-600 px-3 py-1.5 rounded-lg font-mono font-bold text-sm shadow">
                  {item}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl">
          <h5 className="text-xs font-semibold text-slate-400 uppercase mb-2">Tree Edges Discovered</h5>
          <div className="flex flex-wrap gap-2">
            {stepData.treeEdges.length === 0 ? (
              <span className="text-xs text-slate-500 italic">No tree edges yet</span>
            ) : (
              stepData.treeEdges.map((edge: string, idx: number) => (
                <div key={idx} className="bg-slate-900 border border-slate-700 px-2.5 py-1 rounded-lg text-xs font-mono text-emerald-300 flex items-center gap-1.5">
                  <ListTree className="w-3.5 h-3.5 text-emerald-400" />
                  {edge}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          onClick={() => setStep(0)}
          className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-medium transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 rounded-xl text-sm font-medium transition-all"
          >
            Previous
          </button>
          <button
            onClick={() => setStep(Math.min(maxStep, step + 1))}
            disabled={step === maxStep}
            className="flex items-center space-x-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl text-sm font-semibold shadow-lg shadow-indigo-900/50 transition-all"
          >
            <span>Next Step</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
