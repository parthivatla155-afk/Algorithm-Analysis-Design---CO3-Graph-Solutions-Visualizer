import React, { useState } from 'react';
import { Layers, CheckCircle2, ArrowRight } from 'lucide-react';

export const TopologicalSortVisualizer: React.FC = () => {
  const [indegrees, setIndegrees] = useState<{ [node: string]: number }>({
    A: 0,
    B: 1,
    C: 1,
    D: 2,
    E: 1
  });

  const [queue, setQueue] = useState<string[]>(['A']);
  const [topoOrder, setTopoOrder] = useState<string[]>([]);
  const [log, setLog] = useState<string>('Initialized Kahn\'s algorithm. Nodes with 0 indegree added to queue: [A]');
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const handleStepKahn = () => {
    if (queue.length === 0 || isFinished) {
      setIsFinished(true);
      setLog('Topological sort completed successfully!');
      return;
    }

    const curr = queue[0];
    const newQueue = queue.slice(1);
    const newOrder = [...topoOrder, curr];
    setTopoOrder(newOrder);

    // Simulated graph edges: A->B, A->C, B->D, C->D, C->E
    const updatedIndeg = { ...indegrees };
    let newlyUnlocked: string[] = [];

    if (curr === 'A') {
      updatedIndeg['B'] -= 1; if (updatedIndeg['B'] === 0) newlyUnlocked.push('B');
      updatedIndeg['C'] -= 1; if (updatedIndeg['C'] === 0) newlyUnlocked.push('C');
    } else if (curr === 'B') {
      updatedIndeg['D'] -= 1; if (updatedIndeg['D'] === 0) newlyUnlocked.push('D');
    } else if (curr === 'C') {
      updatedIndeg['D'] -= 1; if (updatedIndeg['D'] === 0) newlyUnlocked.push('D');
      updatedIndeg['E'] -= 1; if (updatedIndeg['E'] === 0) newlyUnlocked.push('E');
    }

    const finalQueue = [...newQueue, ...newlyUnlocked];
    setIndegrees(updatedIndeg);
    setQueue(finalQueue);
    setLog(`Processed node '${curr}'. Decremented dependent indegrees. Unlocked: ${newlyUnlocked.join(', ') || 'None'}.`);

    if (newOrder.length === 5) {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setIndegrees({ A: 0, B: 1, C: 1, D: 2, E: 1 });
    setQueue(['A']);
    setTopoOrder([]);
    setLog('Reset Kahn\'s topological sort simulation.');
    setIsFinished(false);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-xl">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Layers className="w-5 h-5 text-indigo-400" />
            Topological Sort & DAGs (Q6a / Q8a)
          </h3>
          <p className="text-sm text-slate-400">Kahn's Algorithm (In-degree & Queue Simulation)</p>
        </div>
      </div>

      <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-5 mb-6">
        <h4 className="text-base font-semibold text-indigo-300 mb-1">Simulation Log</h4>
        <p className="text-sm text-slate-200 font-mono">{log}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl">
          <h5 className="text-xs font-semibold text-slate-400 uppercase mb-3">Vertex In-Degrees</h5>
          <div className="space-y-2">
            {Object.entries(indegrees).map(([node, deg]) => (
              <div key={node} className="flex justify-between items-center bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-700 text-sm">
                <span className="font-bold text-indigo-300">Node {node}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${deg === 0 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-300'}`}>
                  in-deg: {deg}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl">
          <h5 className="text-xs font-semibold text-slate-400 uppercase mb-3">Zero In-Degree Queue</h5>
          <div className="flex flex-wrap gap-2 min-h-[60px] items-center">
            {queue.length === 0 ? (
              <span className="text-xs text-slate-500 italic">Queue is empty</span>
            ) : (
              queue.map((node, i) => (
                <div key={i} className="bg-indigo-600 px-3 py-1.5 rounded-lg font-mono font-bold text-sm shadow">
                  {node}
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl">
          <h5 className="text-xs font-semibold text-slate-400 uppercase mb-3">Topological Order</h5>
          <div className="flex flex-wrap gap-2 min-h-[60px] items-center">
            {topoOrder.length === 0 ? (
              <span className="text-xs text-slate-500 italic">No nodes ordered yet</span>
            ) : (
              topoOrder.map((node, i) => (
                <div key={i} className="bg-emerald-600 px-3 py-1.5 rounded-lg font-mono font-bold text-sm shadow flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {node}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <button
          onClick={handleReset}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-sm font-medium transition-all"
        >
          Reset Simulation
        </button>

        <button
          onClick={handleStepKahn}
          disabled={isFinished}
          className="flex items-center space-x-2 px-5 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl text-sm font-semibold shadow-lg shadow-indigo-900/50 transition-all"
        >
          <span>{isFinished ? 'Completed' : 'Process Next Node'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
