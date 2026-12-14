import React, { useState } from 'react';
import { Code, Copy, Check, Terminal } from 'lucide-react';

export const CodeSandbox: React.FC = () => {
  const [selectedAlgo, setSelectedAlgo] = useState<'dijkstra' | 'prim' | 'cycle' | 'union'>('dijkstra');
  const [copied, setCopied] = useState<boolean>(false);

  const codeSnippets = {
    dijkstra: {
      title: 'Dijkstra\'s Shortest Path Algorithm (Python & C++)',
      python: `import heapq

def dijkstra(graph, start):
    distances = {node: float('inf') for node in graph}
    distances[start] = 0
    pq = [(0, start)]
    
    while pq:
        current_dist, u = heapq.heappop(pq)
        
        if current_dist > distances[u]:
            continue
            
        for v, weight in graph[u].items():
            distance = current_dist + weight
            if distance < distances[v]:
                distances[v] = distance
                heapq.heappush(pq, (distance, v))
                
    return distances`,
      cpp: `#include <iostream>
#include <vector>
#include <queue>

using namespace std;

const int INF = 1e9;

void dijkstra(int start, int n, vector<vector<pair<int, int>>>& adj) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
    vector<int> dist(n, INF);
    
    dist[start] = 0;
    pq.push({0, start});
    
    while(!pq.empty()) {
        int u = pq.top().second;
        int d = pq.top().first;
        pq.pop();
        
        if(d > dist[u]) continue;
        
        for(auto& edge : adj[u]) {
            int v = edge.first;
            int weight = edge.second;
            
            if(dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                pq.push({dist[v], v});
            }
        }
    }
}`
    },
    prim: {
      title: 'Prim\'s Minimum Spanning Tree Algorithm (Python)',
      python: `import heapq

def prim_mst(graph, start_node):
    visited = set()
    min_heap = [(0, start_node, None)]
    mst = []
    total_cost = 0
    
    while min_heap:
        weight, u, parent = heapq.heappop(min_heap)
        
        if u in visited:
            continue
            
        visited.add(u)
        if parent is not None:
            mst.append((parent, u, weight))
            total_cost += weight
            
        for v, w in graph[u].items():
            if v not in visited:
                heapq.heappush(min_heap, (w, v, u))
                
    return mst, total_cost`,
      cpp: `#include <iostream>
#include <vector>
#include <queue>

using namespace std;

void primMST(int n, vector<vector<pair<int, int>>>& adj) {
    priority_queue<pair<int, pair<int, int>>, vector<pair<int, pair<int, int>>>, greater<pair<int, pair<int, int>>>> pq;
    vector<bool> visited(n, false);
    
    pq.push({0, {0, -1}}); // {weight, {node, parent}}
    int totalCost = 0;
    
    while(!pq.empty()) {
        auto top = pq.top();
        pq.pop();
        int w = top.first;
        int u = top.second.first;
        int p = top.second.second;
        
        if(visited[u]) continue;
        visited[u] = true;
        if(p != -1) totalCost += w;
        
        for(auto& edge : adj[u]) {
            int v = edge.first;
            int weight = edge.second;
            if(!visited[v]) {
                pq.push({weight, {v, u}});
            }
        }
    }
}`
    },
    cycle: {
      title: 'Undirected Cycle Detection & Path Reconstruction (Python)',
      python: `def find_undirected_cycle(adj, n):
    visited = [False] * n
    parent = [-1] * n
    
    def dfs(u, p):
        visited[u] = True
        for v in adj[u]:
            if v == p: continue
            if visited[v]:
                # Cycle found! Reconstruct path
                curr = u
                path = [v, u]
                while curr != v and curr != -1:
                    curr = parent[curr]
                    if curr != -1: path.append(curr)
                return path
            else:
                parent[v] = u
                res = dfs(v, u)
                if res: return res
        return None
        
    for i in range(n):
        if not visited[i]:
            res = dfs(i, -1)
            if res: return res
    return None`,
      cpp: `#include <iostream>
#include <vector>

using namespace std;

bool dfsCycle(int u, int p, vector<vector<int>>& adj, vector<bool>& visited, vector<int>& parent) {
    visited[u] = true;
    for(int v : adj[u]) {
        if(v == p) continue;
        if(visited[v]) return true;
        parent[v] = u;
        if(dfsCycle(v, u, adj, visited, parent)) return true;
    }
    return false;
}`
    },
    union: {
      title: 'Disjoint Set Union (DSU) with Path Compression & Union by Rank (Python)',
      python: `class DSU:
    def __init__(self, n):
        self.parent = list(range(n))
        self.rank = [0] * n
        self.components = n

    def find(self, i):
        if self.parent[i] == i:
            return i
        # Path compression
        self.parent[i] = self.find(self.parent[i])
        return self.parent[i]

    def union(self, i, j):
        root_i = self.find(i)
        root_j = self.find(j)
        
        if root_i != root_j:
            # Union by rank
            if self.rank[root_i] < self.rank[root_j]:
                self.parent[root_i] = root_j
            elif self.rank[root_i] > self.rank[root_j]:
                self.parent[root_j] = root_i
            else:
                self.parent[root_j] = root_i
                self.rank[root_i] += 1
            self.components -= 1
            return True
        return False`,
      cpp: `#include <vector>
using namespace std;

struct DSU {
    vector<int> parent, rank;
    int components;
    DSU(int n) {
        parent.resize(n);
        rank.assign(n, 0);
        for(int i=0; i<n; i++) parent[i] = i;
        components = n;
    }
    int find(int i) {
        if(parent[i] == i) return i;
        return parent[i] = find(parent[i]);
    }
    bool unite(int i, int j) {
        int ri = find(i), rj = find(j);
        if(ri != rj) {
            if(rank[ri] < rank[rj]) parent[ri] = rj;
            else if(rank[ri] > rank[rj]) parent[rj] = ri;
            else { parent[rj] = ri; rank[ri]++; }
            components--;
            return true;
        }
        return false;
    }
};`
    }
  };

  const currentSnippet = codeSnippets[selectedAlgo];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">Algorithm Code Sandbox</h2>
        <p className="text-slate-400">Production-grade Python & C++ implementations for CO3 Graph Algorithms.</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: 'dijkstra' as const, label: 'Dijkstra\'s Shortest Path' },
          { id: 'prim' as const, label: 'Prim\'s MST' },
          { id: 'cycle' as const, label: 'Cycle Detection & Path' },
          { id: 'union' as const, label: 'Disjoint Set Union (DSU)' },
        ].map((algo) => (
          <button
            key={algo.id}
            onClick={() => setSelectedAlgo(algo.id)}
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Python Snippet */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col">
          <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700/60 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-indigo-300 text-sm font-semibold">
              <Terminal className="w-4 h-4" />
              <span>Python 3 Implementation</span>
            </div>
            <button
              onClick={() => handleCopy(currentSnippet.python)}
              className="flex items-center space-x-1.5 px-3 py-1 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-xs font-medium transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>
          <div className="p-4 bg-slate-950 flex-1 overflow-x-auto">
            <pre className="text-xs font-mono text-emerald-300 leading-relaxed">
              <code>{currentSnippet.python}</code>
            </pre>
          </div>
        </div>

        {/* C++ Snippet */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col">
          <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700/60 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-indigo-300 text-sm font-semibold">
              <Code className="w-4 h-4" />
              <span>C++17 Implementation</span>
            </div>
            <button
              onClick={() => handleCopy(currentSnippet.cpp)}
              className="flex items-center space-x-1.5 px-3 py-1 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-xs font-medium transition-all"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy Code'}</span>
            </button>
          </div>
          <div className="p-4 bg-slate-950 flex-1 overflow-x-auto">
            <pre className="text-xs font-mono text-cyan-300 leading-relaxed">
              <code>{currentSnippet.cpp}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
