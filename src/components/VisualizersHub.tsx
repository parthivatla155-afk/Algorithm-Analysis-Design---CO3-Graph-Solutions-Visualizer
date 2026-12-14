import React, { useState } from 'react';
import { DijkstraPrimVisualizer } from './visualizers/DijkstraPrimVisualizer';
import { BfsDfsVisualizer } from './visualizers/BfsDfsVisualizer';
import { TopologicalSortVisualizer } from './visualizers/TopologicalSortVisualizer';
import { CycleUnionVisualizer } from './visualizers/CycleUnionVisualizer';
import { Cpu, GitBranch, Layers, ShieldAlert } from 'lucide-react';

export const VisualizersHub: React.FC = () => {
  const [activeViz, setActiveViz] = useState<'dijkstra-prim' | 'bfs-dfs' | 'topological' | 'cycle-union'>('dijkstra-prim');

  const vizButtons = [
    { id: 'dijkstra-prim' as const, label: 'Dijkstra & Prim Simulator', icon: Cpu },
    { id: 'bfs-dfs' as const, label: 'BFS & DFS Tree Tracer', icon: GitBranch },
    { id: 'topological' as const, label: 'Topological Sort & DAGs', icon: Layers },
    { id: 'cycle-union' as const, label: 'Cycle Detection & DSU', icon: ShieldAlert },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Interactive Graph Algorithm Visualizers</h2>
        <p className="text-slate-400">Step through execution states, priority queues, and algorithmic proofs for CO3 graph problems.</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {vizButtons.map((btn) => {
          const Icon = btn.icon;
          const isSelected = activeViz === btn.id;
          return (
            <button
              key={btn.id}
              onClick={() => setActiveViz(btn.id)}
              className={`flex items-center space-x-3 p-4 rounded-xl border text-left transition-all ${
                isSelected
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-900/40'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon className={`w-5 h-5 ${isSelected ? 'text-white' : 'text-indigo-400'}`} />
              <span className="text-sm font-semibold">{btn.label}</span>
            </button>
          );
        })}
      </div>

      <div>
        {activeViz === 'dijkstra-prim' && <DijkstraPrimVisualizer />}
        {activeViz === 'bfs-dfs' && <BfsDfsVisualizer />}
        {activeViz === 'topological' && <TopologicalSortVisualizer />}
        {activeViz === 'cycle-union' && <CycleUnionVisualizer />}
      </div>
    </div>
  );
};
