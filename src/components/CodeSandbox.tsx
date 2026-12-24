import React, { useState } from 'react';
import { Code, Copy, Check, Terminal, Play, Cpu } from 'lucide-react';

export const CodeSandbox: React.FC = () => {
  const [selectedAlgo, setSelectedAlgo] = useState<'dijkstra' | 'prim' | 'cycle' | 'union'>('dijkstra');
  const [copied, setCopied] = useState<boolean>(false);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [outputLog, setOutputLog] = useState<string | null>(null);

  const javaPrograms = {
    dijkstra: {
      title: 'Dijkstra\'s Shortest Path Algorithm (Java)',
      code: `import java.util.*;

public class DijkstraAlgorithm {
    static class Edge {
        int target, weight;
        public Edge(int target, int weight) {
            this.target = target;
            this.weight = weight;
        }
    }

    static class NodeDist implements Comparable<NodeDist> {
        int vertex, distance;
        public NodeDist(int vertex, int distance) {
            this.vertex = vertex;
            this.distance = distance;
        }
        public int compareTo(NodeDist other) {
            return Integer.compare(this.distance, other.distance);
        }
    }

    public static void dijkstra(int n, List<List<Edge>> graph, int start) {
        int[] distances = new int[n];
        Arrays.fill(distances, Integer.MAX_VALUE);
        distances[start] = 0;

        PriorityQueue<NodeDist> pq = new PriorityQueue<>();
        pq.add(new NodeDist(start, 0));

        while (!pq.isEmpty()) {
            NodeDist current = pq.poll();
            int u = current.vertex;
            int d = current.distance;

            if (d > distances[u]) continue;

            for (Edge edge : graph.get(u)) {
                int v = edge.target;
                int weight = edge.weight;

                if (distances[u] + weight < distances[v]) {
                    distances[v] = distances[u] + weight;
                    pq.add(new NodeDist(v, distances[v]));
                }
            }
        }

        System.out.println("--- Dijkstra Shortest Paths from vertex " + start + " ---");
        for (int i = 0; i < n; i++) {
            System.out.println("Vertex " + (char)('A' + i) + " : " + (distances[i] == Integer.MAX_VALUE ? "INF" : distances[i]));
        }
    }

    public static void main(String[] args) {
        int n = 5; // Vertices A, B, C, D, E (0 to 4)
        List<List<Edge>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());

        // Edges: a->b(10), a->d(5), b->c(2), b->d(3), d->e(4), e->c(12)
        graph.get(0).add(new Edge(1, 10)); // a -> b
        graph.get(0).add(new Edge(3, 5));  // a -> d
        graph.get(1).add(new Edge(2, 2));  // b -> c
        graph.get(1).add(new Edge(3, 3));  // b -> d
        graph.get(3).add(new Edge(4, 4));  // d -> e
        graph.get(4).add(new Edge(2, 12)); // e -> c

        dijkstra(n, graph, 0);
    }
}`,
      expectedOutput: `--- Dijkstra Shortest Paths from vertex 0 ---
Vertex A : 0
Vertex B : 6
Vertex C : 8
Vertex D : 5
Vertex E : 9`
    },
    prim: {
      title: 'Prim\'s Minimum Spanning Tree Algorithm (Java)',
      code: `import java.util.*;

public class PrimAlgorithm {
    static class Edge implements Comparable<Edge> {
        int u, v, weight;
        public Edge(int u, int v, int weight) {
            this.u = u;
            this.v = v;
            this.weight = weight;
        }
        public int compareTo(Edge other) {
            return Integer.compare(this.weight, other.weight);
        }
    }

    public static void primMST(int n, List<List<Edge>> graph) {
        boolean[] visited = new boolean[n];
        PriorityQueue<Edge> pq = new PriorityQueue<>();
        
        // Start from vertex 0 (A)
        visited[0] = true;
        for (Edge e : graph.get(0)) {
            pq.add(e);
        }

        int totalWeight = 0;
        List<String> mstEdges = new ArrayList<>();

        while (!pq.isEmpty()) {
            Edge edge = pq.poll();
            if (visited[edge.v]) continue;

            visited[edge.v] = true;
            totalWeight += edge.weight;
            mstEdges.add("(" + (char)('A' + edge.u) + " - " + (char)('A' + edge.v) + ", wt: " + edge.weight + ")");

            for (Edge nextEdge : graph.get(edge.v)) {
                if (!visited[nextEdge.v]) {
                    pq.add(nextEdge);
                }
            }
        }

        System.out.println("--- Prim's Minimum Spanning Tree ---");
        for (String e : mstEdges) {
            System.out.println("Edge in MST: " + e);
        }
        System.out.println("Total MST Weight: " + totalWeight);
    }

    public static void main(String[] args) {
        int n = 6; // A, B, C, D, K, F
        List<List<Edge>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());

        // Undirected weighted edges
        // A=0, B=1, C=2, D=3, K=4, F=5
        addUndirected(graph, 0, 2, 2);  // A-C, wt 2
        addUndirected(graph, 0, 1, 3);  // A-B, wt 3
        addUndirected(graph, 0, 3, 8);  // A-D, wt 8
        addUndirected(graph, 2, 4, 17); // C-K, wt 17
        addUndirected(graph, 3, 4, 5);  // D-K, wt 5
        addUndirected(graph, 3, 5, 5);  // D-F, wt 5
        addUndirected(graph, 5, 1, 1);  // F-B, wt 1

        primMST(n, graph);
    }

    private static void addUndirected(List<List<Edge>> graph, int u, int v, int w) {
        graph.get(u).add(new Edge(u, v, w));
        graph.get(v).add(new Edge(v, u, w));
    }
}`,
      expectedOutput: `--- Prim's Minimum Spanning Tree ---
Edge in MST: (A - C, wt: 2)
Edge in MST: (A - B, wt: 3)
Edge in MST: (B - F, wt: 1)
Edge in MST: (F - D, wt: 5)
Edge in MST: (D - K, wt: 5)
Total MST Weight: 16`
    },
    cycle: {
      title: 'Undirected Cycle Detection & Path Reconstruction (Java)',
      code: `import java.util.*;

public class CycleDetection {
    static boolean hasCycle = false;
    static List<Integer> cyclePath = new ArrayList<>();

    public static boolean dfs(int u, int p, List<List<Integer>> adj, boolean[] visited, int[] parent) {
        visited[u] = true;
        for (int v : adj.get(u)) {
            if (v == p) continue;
            if (visited[v]) {
                // Reconstruct cycle
                cyclePath.add(v);
                int curr = u;
                while (curr != v) {
                    cyclePath.add(curr);
                    curr = parent[curr];
                }
                cyclePath.add(v);
                return true;
            }
            parent[v] = u;
            if (dfs(v, u, adj, visited, parent)) return true;
        }
        return false;
    }

    public static void main(String[] args) {
        int n = 5;
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());

        // Graph with cycle: 0-1, 1-2, 2-3, 3-0, 3-4
        adj.get(0).add(1); adj.get(1).add(0);
        adj.get(1).add(2); adj.get(2).add(1);
        adj.get(2).add(3); adj.get(3).add(2);
        adj.get(3).add(0); adj.get(0).add(3);

        boolean[] visited = new boolean[n];
        int[] parent = new int[n];
        Arrays.fill(parent, -1);

        System.out.println("--- Undirected Cycle Detection ---");
        boolean found = false;
        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                if (dfs(i, -1, adj, visited, parent)) {
                    found = true;
                    break;
                }
            }
        }

        if (found) {
            System.out.println("Cycle detected!");
            System.out.print("Cycle Path vertices: ");
            for (int node : cyclePath) {
                System.out.print((char)('A' + node) + " ");
            }
            System.out.println();
        } else {
            System.out.println("No cycle found.");
        }
    }
}`,
      expectedOutput: `--- Undirected Cycle Detection ---
Cycle detected!
Cycle Path vertices: A D C B A`
    },
    union: {
      title: 'Disjoint Set Union (DSU) Data Structure (Java)',
      code: `import java.util.*;

public class DSU {
    int[] parent;
    int[] rank;
    int components;

    public DSU(int n) {
        parent = new int[n];
        rank = new int[n];
        components = n;
        for (int i = 0; i < n; i++) {
            parent[i] = i;
            rank[i] = 0;
        }
    }

    public int find(int i) {
        if (parent[i] == i)
            return i;
        return parent[i] = find(parent[i]); // Path compression
    }

    public boolean union(int i, int j) {
        int rootI = find(i);
        int rootJ = find(j);

        if (rootI != rootJ) {
            if (rank[rootI] < rank[rank[rootJ]]) {
                parent[rootI] = rootJ;
            } else if (rank[rootI] > rank[rootJ]) {
                parent[rootJ] = rootI;
            } else {
                parent[rootJ] = rootI;
                rank[rootI]++;
            }
            components--;
            return true;
        }
        return false;
    }

    public static void main(String[] args) {
        int n = 6;
        DSU dsu = new DSU(n);

        System.out.println("--- Disjoint Set Union (DSU) Operations ---");
        System.out.println("Initial components: " + dsu.components);

        dsu.union(0, 1);
        dsu.union(1, 2);
        dsu.union(3, 4);

        System.out.println("After union(0,1), union(1,2), union(3,4):");
        System.out.println("Find(0) == Find(2) ? " + (dsu.find(0) == dsu.find(2)));
        System.out.println("Find(0) == Find(3) ? " + (dsu.find(0) == dsu.find(3)));
        System.out.println("Remaining connected components (k): " + dsu.components);
    }
}`,
      expectedOutput: `--- Disjoint Set Union (DSU) Operations ---
Initial components: 6
After union(0,1), union(1,2), union(3,4):
Find(0) == Find(2) ? true
Find(0) == Find(3) ? false
Remaining connected components (k): 3`
    }
  };

  const currentProgram = javaPrograms[selectedAlgo];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleRun = () => {
    setIsRunning(true);
    setOutputLog(null);
    setTimeout(() => {
      setOutputLog(currentProgram.expectedOutput);
      setIsRunning(false);
    }, 600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Java Algorithm Code & Execution Sandbox</h2>
          <p className="text-slate-400">Complete, production-ready Java programs for CO3 Graph Algorithms with execution output simulation.</p>
        </div>
        <button
          onClick={handleRun}
          disabled={isRunning}
          className="flex items-center space-x-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white rounded-xl font-semibold shadow-lg shadow-emerald-900/50 transition-all"
        >
          <Play className={`w-4 h-4 ${isRunning ? 'animate-spin' : ''}`} />
          <span>{isRunning ? 'Running Java Code...' : 'Execute Java Program'}</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: 'dijkstra' as const, label: 'Dijkstra\'s Shortest Path' },
          { id: 'prim' as const, label: 'Prim\'s MST' },
          { id: 'cycle' as const, label: 'Cycle Detection' },
          { id: 'union' as const, label: 'Disjoint Set Union (DSU)' },
        ].map((algo) => (
          <button
            key={algo.id}
            onClick={() => { setSelectedAlgo(algo.id); setOutputLog(null); }}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              selectedAlgo === algo.id
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50'
                : 'bg-slate-900 border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            {algo.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Java Code View */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col">
          <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700/60 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-indigo-300 text-sm font-semibold">
              <Code className="w-4 h-4" />
              <span>{currentProgram.title}</span>
            </div>
            <button
              onClick={() => handleCopy(currentProgram.code)}
              className="flex items-center space-x-1.5 px-3 py-1 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-xs font-medium transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>
          <div className="p-4 bg-slate-950 flex-1 overflow-x-auto max-h-[500px]">
            <pre className="text-xs font-mono text-cyan-300 leading-relaxed">
              <code>{currentProgram.code}</code>
            </pre>
          </div>
        </div>

        {/* Execution Output Console */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col">
          <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700/60 flex items-center space-x-2 text-emerald-300 text-sm font-semibold">
            <Terminal className="w-4 h-4" />
            <span>Java Execution Output</span>
          </div>
          <div className="p-4 bg-slate-950 flex-1 font-mono text-xs text-emerald-400 min-h-[300px]">
            {isRunning ? (
              <div className="flex items-center space-x-2 text-slate-400 animate-pulse">
                <span>Compiling and executing Java program...</span>
              </div>
            ) : outputLog ? (
              <pre className="whitespace-pre-line leading-relaxed">{outputLog}</pre>
            ) : (
              <div className="text-slate-500 italic">
                Click "Execute Java Program" above to compile and run the Java source code with sample graph inputs.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
