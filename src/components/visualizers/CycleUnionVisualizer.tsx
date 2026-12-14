import React, { useState } from 'react';
import { ShieldAlert, Play, CheckCircle2, RefreshCw } from 'lucide-react';

export const CycleUnionVisualizer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cycle' | 'union'>('cycle');

  // Union-Find interactive calculator (Q5a)
  const [numVertices, setNumVertices] = useState<number>(6);
  const [numEdges, setNumEdges] = useState<number>(8);
  const [components, setComponents] = useState<number>(1);

  // Cycle detection demo (Q8c)
  const [detectedCycle, setDetectedCycle] = useState<string[]>(['A', 'B', 'C', 'A']);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-indigo-400" />
            Cycle Detection & Union-Find (Q2a / Q5a / Q8c)
          </h3>
          <p className="text-sm text-slate-400">Interactive DSU operation counter and cycle path reconstructor</p>
        </div>

        <div className="flex items-center bg-slate-800 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('cycle')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'cycle' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Cycle Path Detection (Q8c)
          </button>
          <button
            onClick={() => setActiveTab('union')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'union' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'
            }`}
          >
            Union-Find Operations (Q5a)
          </button>
        </div>
      </div>

      {activeTab === 'cycle' ? (
        <div>
          <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5 mb-6">
            <h4 className="text-base font-semibold text-indigo-300 mb-2">Undirected Graph Cycle Path Output</h4>
            <p className="text-sm text-slate-200 mb-4">
              When a back edge is encountered during DFS (where a neighbor is already visited and is not the direct parent), the cycle path is reconstructed using parent pointers in O(m+n) time.
            </p>
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 flex items-center gap-3">
              <span className="text-xs uppercase font-semibold text-indigo-400">Detected Cycle Path:</span>
              <div className="flex items-center gap-2 font-mono font-bold text-emerald-400">
                {detectedCycle.map((node, idx) => (
                  <React.Fragment key={idx}>
                    <span className="bg-slate-800 px-3 py-1 rounded-lg border border-slate-700">{node}</span>
                    {idx < detectedCycle.length - 1 && <span className="text-slate-500">→</span>}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-indigo-950/40 border border-indigo-900/50 rounded-xl p-5">
            <h5 className="text-xs font-semibold text-indigo-300 uppercase mb-2">Odd-Length Cycle Check (Bipartite Theorem - Q2a)</h5>
            <p className="text-sm text-slate-300">
              A graph contains an odd-length cycle if and only if it is NOT bipartite. Using 2-coloring via BFS/DFS, if any neighbor is colored with the same color as the current node, an odd cycle is confirmed.
            </p>
          </div>
        </div>
      ) : (
        <div>
          <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5 mb-6">
            <h4 className="text-base font-semibold text-indigo-300 mb-2">Disjoint Set Union (DSU) Operation Calculator (Q5a)</h4>
            <p className="text-sm text-slate-200 mb-4">
              Enter graph parameters ||V||, ||E||, and desired final connected components k to instantly calculate FIND-SET() and UNION() call counts.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-xs text-slate-400 mb-1 font-semibold uppercase">Vertices (||V||)</label>
                <input
                  type="number"
                  value={numVertices}
                  onChange={(e) => setNumVertices(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1 font-semibold uppercase">Edges (||E||)</label>
                <input
                  type="number"
                  value={numEdges}
                  onChange={(e) => setNumEdges(parseInt(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-400 mb-1 font-semibold uppercase">Connected Components (k)</label>
                <input
                  type="number"
                  value={components}
                  onChange={(e) => setComponents(parseInt(e.target.value) || 1)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-white font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 text-center">
                <div className="text-xs text-slate-400 uppercase font-semibold mb-1">FIND-SET() Calls</div>
                <div className="text-3xl font-mono font-bold text-indigo-400">2 × ||E|| = {2 * numEdges}</div>
                <div className="text-xs text-slate-500 mt-1">Each edge endpoint checked twice</div>
              </div>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 text-center">
                <div className="text-xs text-slate-400 uppercase font-semibold mb-1">UNION() Calls</div>
                <div className="text-3xl font-mono font-bold text-emerald-400">||V|| - k = {Math.max(0, numVertices - components)}</div>
                <div className="text-xs text-slate-500 mt-1">Merges reducing component count from |V| to k</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
