import React, { useState } from 'react';
import { Play, RotateCcw, ArrowRight, ShieldCheck, Cpu } from 'lucide-react';

export const DijkstraPrimVisualizer: React.FC = () => {
  const [algoMode, setAlgoMode] = useState<'dijkstra' | 'prim'>('dijkstra');
  const [stepIndex, setStepIndex] = useState(0);

  // Dijkstra steps (Q2c / Q4a)
  const dijkstraSteps = [
    {
      title: 'Initialization',
      desc: 'Set source dist[a] = 0, and all other vertex distances to Infinity. Unvisited set = {a, b, c, d, e}.',
      distances: { a: 0, b: 'inf', c: 'inf', d: 'inf', e: 'inf' },
      visited: [],
      current: null,
      message: 'Start at source vertex \'a\'. Min priority queue initialized.'
    },
    {
      title: 'Step 1: Visit Vertex \'a\' (dist 0)',
      desc: 'Examine neighbors of \'a\':\n• a → b (weight 10) ⇒ dist[b] = 10\n• a → d (weight 5) ⇒ dist[d] = 5',
      distances: { a: 0, b: 10, c: 'inf', d: 5, e: 'inf' },
      visited: ['a'],
      current: 'a',
      message: 'Greedily picked \'a\' (distance 0). Relaxed edges to b (10) and d (5).'
    },
    {
      title: 'Step 2: Visit Vertex \'d\' (dist 5)',
      desc: 'Examine unvisited neighbors of \'d\':\n• d → b (weight 1) ⇒ dist[b] = min(10, 5+1) = 6\n• d → e (weight 4) ⇒ dist[e] = min(inf, 5+4) = 9',
      distances: { a: 0, b: 6, c: 'inf', d: 5, e: 9 },
      visited: ['a', 'd'],
      current: 'd',
      message: 'Picked vertex \'d\' (min distance 5). Updated distance to \'b\' to 6 and \'e\' to 9.'
    },
    {
      title: 'Step 3: Visit Vertex \'b\' (dist 6)',
      desc: 'Examine unvisited neighbors of \'b\':\n• b → c (weight 2) ⇒ dist[c] = min(inf, 6+2) = 8',
      distances: { a: 0, b: 6, c: 8, d: 5, e: 9 },
      visited: ['a', 'd', 'b'],
      current: 'b',
      message: 'Picked vertex \'b\' (min distance 6). Updated distance to \'c\' to 8.'
    },
    {
      title: 'Step 4: Visit Vertex \'c\' (dist 8)',
      desc: 'Examine unvisited neighbors of \'c\':\n• c → e (weight 4) ⇒ dist[e] = min(9, 8+4) = 9 (no change)',
      distances: { a: 0, b: 6, c: 8, d: 5, e: 9 },
      visited: ['a', 'd', 'b', 'c'],
      current: 'c',
      message: 'Picked vertex \'c\' (distance 8). Examined c → e (cost 12), no shorter path found.'
    },
    {
      title: 'Step 5: Visit Vertex \'e\' (dist 9)',
      desc: 'All reachable vertices have been visited and optimal shortest paths finalized.',
      distances: { a: 0, b: 6, c: 8, d: 5, e: 9 },
      visited: ['a', 'd', 'b', 'c', 'e'],
      current: 'e',
      message: 'Completed! Final Shortest Paths from \'a\': d(b)=6, d(c)=8, d(d)=5, d(e)=9.'
    }
  ];

  // Prim steps (Q2b)
  const primSteps = [
    {
      title: 'Initialization',
      desc: 'Start at vertex A. Visited = {A}. Available edges: (A,C,2), (A,B,3), (A,D,8).',
      mstEdges: [],
      visited: ['A'],
      current: 'A',
      totalWeight: 0,
      message: 'Prim\'s algorithm begins rooted at A.'
    },
    {
      title: 'Step 1: Pick min edge (A,C, weight 2)',
      desc: 'Add vertex C to MST. Visited = {A, C}. MST Edges: {(A,C)}. Total Weight = 2.',
      mstEdges: ['(A,C) [wt: 2]'],
      visited: ['A', 'C'],
      current: 'C',
      totalWeight: 2,
      message: 'Picked edge (A,C) with minimum weight 2.'
    },
    {
      title: 'Step 2: Pick min edge (A,B, weight 3)',
      desc: 'Add vertex B to MST. Visited = {A, C, B}. MST Edges: {(A,C), (A,B)}. Total Weight = 2 + 3 = 5.',
      mstEdges: ['(A,C) [wt: 2]', '(A,B) [wt: 3]'],
      visited: ['A', 'C', 'B'],
      current: 'B',
      totalWeight: 5,
      message: 'Picked edge (A,B) with minimum weight 3.'
    },
    {
      title: 'Step 3: Pick min edge (F,B, weight 1)',
      desc: 'Add vertex F to MST. Visited = {A, C, B, F}. MST Edges: {(A,C), (A,B), (F,B)}. Total Weight = 5 + 1 = 6.',
      mstEdges: ['(A,C) [wt: 2]', '(A,B) [wt: 3]', '(F,B) [wt: 1]'],
      visited: ['A', 'C', 'B', 'F'],
      current: 'F',
      totalWeight: 6,
      message: 'Picked edge (F,B) with minimum weight 1.'
    },
    {
      title: 'Step 4: Pick min edge (D,F, weight 5)',
      desc: 'Add vertex D to MST. Visited = {A, C, B, F, D}. MST Edges: {(A,C), (A,B), (F,B), (D,F)}. Total Weight = 6 + 5 = 11.',
      mstEdges: ['(A,C) [wt: 2]', '(A,B) [wt: 3]', '(F,B) [wt: 1]', '(D,F) [wt: 5]'],
      visited: ['A', 'C', 'B', 'F', 'D'],
      current: 'D',
      totalWeight: 11,
      message: 'Picked edge (D,F) with weight 5.'
    },
    {
      title: 'Step 5: Pick min edge (D,K, weight 5)',
      desc: 'Add vertex K to MST. Visited = {A, B, C, D, F, K}. MST Edges complete! Total Weight = 11 + 5 = 16.',
      mstEdges: ['(A,C) [wt: 2]', '(A,B) [wt: 3]', '(F,B) [wt: 1]', '(D,F) [wt: 5]', '(D,K) [wt: 5]'],
      visited: ['A', 'B', 'C', 'D', 'F', 'K'],
      current: 'K',
      totalWeight: 16,
      message: 'Completed! Minimum Spanning Tree constructed with total weight 16.'
    }
  ];

  const currentSteps = algoMode === 'dijkstra' ? dijkstraSteps : primSteps;
  const maxStep = currentSteps.length - 1;

  const handleNext = () => {
    if (stepIndex < maxStep) setStepIndex(stepIndex + 1);
  };

  const handlePrev = () => {
    if (stepIndex > 0) setStepIndex(stepIndex - 1);
  };

  const handleReset = () => {
    setStepIndex(0);
  };

  const stepData = currentSteps[stepIndex];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            Algorithm Visualizer: {algoMode === 'dijkstra' ? 'Dijkstra Shortest Path (Q2c/Q4a)' : 'Prim\'s MST Algorithm (Q2b)'}
          </h3>
          <p className="text-sm text-slate-400">Step-by-step greedy execution simulator with live table updates</p>
        </div>

        <div className="flex items-center bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => { setAlgoMode('dijkstra'); setStepIndex(0); }}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              algoMode === 'dijkstra' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Dijkstra's
          </button>
          <button
            onClick={() => { setAlgoMode('prim'); setStepIndex(0); }}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              algoMode === 'prim' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Prim's MST
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-slate-400 mb-1 font-medium">
          <span>Step {stepIndex + 1} of {currentSteps.length}</span>
          <span>{Math.round(((stepIndex + 1) / currentSteps.length) * 100)}% Completed</span>
        </div>
        <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
          <div
            className="bg-indigo-500 h-full transition-all duration-300"
            style={{ width: `${((stepIndex + 1) / currentSteps.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Info Card */}
      <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5 mb-6">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-base font-semibold text-indigo-300">{stepData.title}</h4>
          <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2.5 py-1 rounded-full border border-indigo-500/30">
            Current Node: {stepData.current || 'Start'}
          </span>
        </div>
        <p className="text-sm text-slate-200 whitespace-pre-line mb-3">{stepData.desc}</p>
        <div className="bg-slate-900/80 px-4 py-2.5 rounded-lg border border-slate-700/40 text-xs text-indigo-200 font-mono flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          {stepData.message}
        </div>
      </div>

      {/* Visual State Representation */}
      {algoMode === 'dijkstra' ? (
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
          {Object.entries((stepData as any).distances).map(([node, dist]) => {
            const isVisited = (stepData.visited as string[]).includes(node);
            const isCurrent = stepData.current === node;
            return (
              <div
                key={node}
                className={`p-4 rounded-xl border text-center transition-all ${
                  isCurrent
                    ? 'bg-indigo-600/30 border-indigo-500 ring-2 ring-indigo-500/50'
                    : isVisited
                    ? 'bg-slate-800 border-emerald-500/40'
                    : 'bg-slate-800/50 border-slate-700'
                }`}
              >
                <div className="text-xs text-slate-400 uppercase font-semibold mb-1">Vertex {node.toUpperCase()}</div>
                <div className="text-xl font-mono font-bold text-white mb-1">{String(dist)}</div>
                <div className="text-[10px]">
                  {isCurrent ? (
                    <span className="text-indigo-400 font-bold">CURRENT</span>
                  ) : isVisited ? (
                    <span className="text-emerald-400 font-semibold">VISITED</span>
                  ) : (
                    <span className="text-slate-500">PENDING</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl">
            <h5 className="text-xs font-semibold text-slate-400 uppercase mb-2">MST Edges Selected So Far</h5>
            <div className="space-y-1.5">
              {(stepData as any).mstEdges.length === 0 ? (
                <p className="text-xs text-slate-500 italic">No edges selected yet.</p>
              ) : (
                (stepData as any).mstEdges.map((edge: string, idx: number) => (
                  <div key={idx} className="bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-mono text-emerald-300 flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    {edge}
                  </div>
                ))
              )}
            </div>
            <div className="mt-3 pt-3 border-t border-slate-700 text-xs font-semibold text-slate-300 flex justify-between">
              <span>Total MST Cost:</span>
              <span className="text-indigo-400 font-mono text-sm font-bold">{(stepData as any).totalWeight}</span>
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl">
            <h5 className="text-xs font-semibold text-slate-400 uppercase mb-2">Visited Vertices Set</h5>
            <div className="flex flex-wrap gap-2">
              {['A', 'B', 'C', 'D', 'K', 'F'].map((v) => {
                const inVisited = (stepData.visited as string[]).includes(v);
                return (
                  <div
                    key={v}
                    className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm ${
                      inVisited ? 'bg-indigo-600 text-white shadow' : 'bg-slate-900 text-slate-500 border border-slate-800'
                    }`}
                  >
                    {v}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          onClick={handleReset}
          className="flex items-center space-x-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-medium transition-all"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </button>

        <div className="flex items-center space-x-3">
          <button
            onClick={handlePrev}
            disabled={stepIndex === 0}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed text-slate-300 rounded-xl text-sm font-medium transition-all"
          >
            Previous
          </button>
          <button
            onClick={handleNext}
            disabled={stepIndex === maxStep}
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
