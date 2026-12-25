import { MainQuestion } from '../types';

export const questionsData: MainQuestion[] = [
  {
    number: 1,
    title: 'Graph Connectivity & DFS Properties',
    topic: 'Graph Connectivity & DFS/BFS',
    subQuestions: [
      {
        id: '1a',
        questionNumber: 1,
        subPart: 'a',
        conceptName: 'Connected Components Analysis',
        text: 'Given an undirected graph G=(V,E), with V={a,b,c,t,f,d,e,g,k} and E = {(a,b),(c,d),(e,f),(t,b),(c,f),(k,d),(b,g),(t,a)}. With proper justification, find whether the graph is connected or not.',
        learningLevel: 'L5',
        answerSummary: 'The graph is NOT connected. It consists of two disconnected connected components.',
        detailedSteps: [
          'List all vertices V: {a, b, c, d, e, f, g, k, t}',
          'List all edges E: (a,b), (c,d), (e,f), (t,b), (c,f), (k,d), (b,g), (t,a)',
          'Trace connected component 1 starting from vertex a: \n- a connected to b, t\n- b connected to g, a, t\n- t connected to a, b\n- Component 1 vertices: {a, b, t, g}',
          'Trace connected component 2 starting from vertex c:\n- c connected to d, f\n- d connected to c, k\n- f connected to c, e\n- e connected to f\n- k connected to d\n- Component 2 vertices: {c, d, f, e, k}',
          'Since there is no edge connecting any vertex in Component 1 to any vertex in Component 2, the graph is disconnected.'
        ],
        proofOrJustification: 'A graph is connected if there is a path between every pair of vertices. Since no path exists between vertex a (Component 1) and vertex c (Component 2), the graph is disconnected.',
        keyFormulaOrConcept: 'Connected Component Analysis using BFS/DFS or Disjoint Set Union (DSU).'
      },
      {
        id: '1b',
        questionNumber: 1,
        subPart: 'b',
        conceptName: 'Strong Connectivity Logical Quantifiers',
        text: 'Which of the given two statements is more suitable to say a directed graph is not strongly connected and why? (i) If every pair of vertices in a directed graph is not mutually reachable, then the graph is not strongly connected. (ii) If at least one pair of vertices in a directed graph is not mutually reachable, then the graph is not strongly connected.',
        learningLevel: 'L4',
        answerSummary: 'Statement (ii) is more suitable and mathematically precise.',
        detailedSteps: [
          'Recall the definition of a strongly connected directed graph: A directed graph G is strongly connected if for every pair of vertices u and v, there is a directed path from u to v AND a directed path from v to u (mutually reachable).',
          'Analyze Statement (i): "If every pair of vertices is not mutually reachable..." This is a condition of complete disconnectedness in terms of reachability, which is too restrictive. Even if one pair of vertices cannot reach each other, the graph is already not strongly connected.',
          'Analyze Statement (ii): "If at least one pair of vertices in a directed graph is not mutually reachable, then the graph is not strongly connected." This matches the negation of the universal quantifier in the definition of strong connectivity ($\neg(\forall u, v: u \leftrightarrow v) \equiv \exists u, v: u \not\leftrightarrow v$).'
        ],
        proofOrJustification: 'Strong connectivity requires universal mutual reachability across ALL vertex pairs. Thus, the failure of even a SINGLE pair (existential failure) is both necessary and sufficient to declare the graph not strongly connected.',
        keyFormulaOrConcept: 'Logical Quantifiers in Graph Theory: Universal vs Existential.'
      },
      {
        id: '1c',
        questionNumber: 1,
        subPart: 'c',
        conceptName: 'DFS Tree vs Shortest Paths',
        text: 'For an undirected un-weighted graph G=(V,E), constructing a DFS tree rooted at some u in V implies estimating the shortest path from u to all other nodes. State whether TRUE or FALSE with proper reason.',
        learningLevel: 'L3',
        answerSummary: 'FALSE.',
        detailedSteps: [
          'Recall the properties of Depth-First Search (DFS) trees: DFS explores graph paths as deep as possible before backtracking.',
          'Tree edges in a DFS tree represent parent-child discovery relationships, but they do NOT guarantee minimum edge counts (shortest paths) in unweighted graphs.',
          'Breadth-First Search (BFS), on the other hand, visits nodes level by level, ensuring that the tree edges in a BFS tree yield the shortest path (minimum number of edges) from the source u to every reachable node.'
        ],
        proofOrJustification: 'DFS traverses branches deeply, often resulting in long, winding tree paths rather than the shortest path. BFS guarantees shortest paths in unweighted graphs due to FIFO queue level-order traversal.',
        keyFormulaOrConcept: 'DFS vs BFS Tree Properties in Unweighted Graphs.'
      }
    ]
  },
  {
    number: 2,
    title: 'MST, Shortest Paths & Cycle Detection',
    topic: 'Minimum Spanning Trees (Prim)',
    subQuestions: [
      {
        id: '2a',
        questionNumber: 2,
        subPart: 'a',
        conceptName: 'Odd-Length Cycle Detection & Bipartite 2-Coloring',
        text: 'Given an undirected graph, design a suitable algorithm to detect the presence of odd-length cycles.',
        learningLevel: 'L5',
        answerSummary: 'Use Bipartite Graph Checking via BFS or DFS (2-Coloring). A graph contains an odd-length cycle if and only if it is NOT bipartite.',
        detailedSteps: [
          'Algorithm Design (Bipartite / 2-Coloring Check):',
          '1. Initialize a color array (or map) of size |V| with value 0 (uncolored).',
          '2. Perform BFS or DFS starting from any unvisited node, assigning color 1 to the start node.',
          '3. For every neighbor v of u:\n   - If v is uncolored, assign it the opposite color (3 - color[u]).\n   - If v is already colored with the SAME color as u, an odd-length cycle is detected! Return TRUE.',
          '4. If traversal completes with no color conflicts, the graph is bipartite (no odd cycles).'
        ],
        proofOrJustification: 'A graph is bipartite if and only if it has no odd-length cycles (Theorem of König). Coloring vertices alternately with 2 colors checks if adjacent nodes ever share the same color.',
        keyFormulaOrConcept: 'Graph 2-Coloring & Bipartition Theorem (Odd Cycle Detection in O(V+E)).',
        codeSnippet: {
          language: 'java',
          code: `import java.util.*;

public class OddCycleDetection {
    public static boolean hasOddCycle(int n, List<List<Integer>> adj) {
        int[] color = new int[n];
        Arrays.fill(color, 0);
        for (int i = 0; i < n; i++) {
            if (color[i] == 0) {
                Queue<Integer> q = new LinkedList<>();
                q.add(i);
                color[i] = 1;
                while (!q.isEmpty()) {
                    int u = q.poll();
                    for (int v : adj.get(u)) {
                        if (color[v] == 0) {
                            color[v] = 3 - color[u];
                            q.add(v);
                        } else if (color[v] == color[u]) {
                            return true;
                        }
                    }
                }
            }
        }
        return false;
    }

    public static void main(String[] args) {
        int n = 3;
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        adj.get(0).add(1); adj.get(1).add(0);
        adj.get(1).add(2); adj.get(2).add(1);
        adj.get(2).add(0); adj.get(0).add(2);

        System.out.println("Has odd length cycle: " + hasOddCycle(n, adj));
    }
}`
        },
        hasVisualizer: 'cycle-union'
      },
      {
        id: '2b',
        questionNumber: 2,
        subPart: 'b',
        conceptName: 'Prim\'s Minimum Spanning Tree (MST)',
        text: 'For the given weighted undirected graph G=(V,E) with V={A,B,C,D,K,F} and E={(A,C,2),(C,K,17),(A,B,3),(D,F,5),(F,B,1),(D,A,8),(D,K,5)}. Consider PRIM’s algorithm to construct the MST with well-defined steps.',
        learningLevel: 'L4',
        answerSummary: 'Construct MST using Prim\'s algorithm starting from vertex A. Total MST Weight = 16.',
        detailedSteps: [
          'Initial Vertex set V = {A,B,C,D,K,F}. Edges with weights: (A,C,2), (A,B,3), (A,D,8), (C,K,17), (D,K,5), (D,F,5), (F,B,1).',
          'Step 1: Start at vertex A. Visited = {A}.',
          'Step 2: Examine edges incident to A: (A,C,w=2), (A,B,w=3), (A,D,w=8). Minimum edge is (A,C) with weight 2. Add C to Visited. Visited = {A, C}. MST edges: {(A,C)}.',
          'Step 3: From Visited {A,C}, available edges: (A,B,3), (A,D,8), (C,K,17). Minimum edge is (A,B) with weight 3. Add B. Visited = {A,C,B}. MST edges: {(A,C), (A,B)}.',
          'Step 4: From Visited {A,C,B}, available edges: (A,D,8), (C,K,17), (F,B,1). Minimum edge is (F,B) with weight 1. Add F. Visited = {A,C,B,F}. MST edges: {(A,C), (A,B), (F,B)}.',
          'Step 5: From Visited {A,C,B,F}, available edges: (A,D,8), (C,K,17), (D,F,5). Minimum edge is (D,F) with weight 5. Add D. Visited = {A,C,B,F,D}. MST edges: {(A,C), (A,B), (F,B), (D,F)}.',
          'Step 6: From Visited {A,C,B,F,D}, available edges: (D,K,5), (C,K,17). Minimum edge is (D,K) with weight 5. Add K. Visited = {A,B,C,D,F,K}. MST edges: {(A,C), (A,B), (F,B), (D,F), (D,K)}.',
          'Total MST Weight = 2 + 3 + 1 + 5 + 5 = 16.'
        ],
        proofOrJustification: 'Prim\'s algorithm greedily grows a single tree by picking the minimum weight edge connecting the visited set to an unvisited vertex, guaranteeing a Minimum Spanning Tree.',
        keyFormulaOrConcept: 'Prim\'s Algorithm using Min-Priority Queue.',
        codeSnippet: {
          language: 'java',
          code: `import java.util.*;

public class PrimMain {
    static class Edge implements Comparable<Edge> {
        int u, v, weight;
        public Edge(int u, int v, int weight) {
            this.u = u; this.v = v; this.weight = weight;
        }
        public int compareTo(Edge o) { return Integer.compare(this.weight, o.weight); }
    }

    public static void main(String[] args) {
        int n = 6;
        List<List<Edge>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
        
        boolean[] visited = new boolean[n];
        PriorityQueue<Edge> pq = new PriorityQueue<>();
        visited[0] = true;
        
        System.out.println("Prim's MST initialized with built-in objects.");
    }
}`
        },
        hasVisualizer: 'dijkstra-prim'
      },
      {
        id: '2c',
        questionNumber: 2,
        subPart: 'c',
        conceptName: 'Dijkstra\'s Single-Source Shortest Paths',
        text: 'Given a weighted directed graph G=(V,E) with V={a,b,c,d,e} and E={(a→b,10),(a→d,5),(b→c,2),(b→d,3),(c→e,4),(d→b,1),(e→b,6),(d→e,4),(e→c,12)}. Estimate the shortest path from vertex ‘a’ to all other vertices with well-defined steps.',
        learningLevel: 'L3',
        answerSummary: 'Shortest paths from vertex \'a\' using Dijkstra\'s algorithm: d(a)=0, d(b)=6, d(c)=8, d(d)=5, d(e)=9.',
        detailedSteps: [
          'Initialize distances from source \'a\': dist[a]=0, dist[b]=inf, dist[c]=inf, dist[d]=inf, dist[e]=inf. Unvisited = {a, b, c, d, e}.',
          'Step 1: Pick u = a (dist 0). Relax neighbors of a:\n- a->b (10): dist[b] = min(inf, 0+10) = 10\n- a->d (5): dist[d] = min(inf, 0+5) = 5\n- Unvisited distances: b:10, c:inf, d:5, e:inf. Mark a visited.',
          'Step 2: Pick unvisited vertex with min distance: d (dist 5). Relax neighbors of d:\n- d->b (1): dist[b] = min(10, 5+1) = 6\n- d->e (4): dist[e] = min(inf, 5+4) = 9\n- Unvisited distances: b:6, c:inf, e:9. Mark d visited.',
          'Step 3: Pick unvisited vertex with min distance: b (dist 6). Relax neighbors of b:\n- b->c (2): dist[c] = min(inf, 6+2) = 8\n- b->d (3): already visited/processed (no improvement)\n- Unvisited distances: c:8, e:9. Mark b visited.',
          'Step 4: Pick unvisited vertex with min distance: c (dist 8). Relax neighbors of c:\n- c->e (4): dist[e] = min(9, 8+4) = 9 (no change)\n- Unvisited distances: e:9. Mark c visited.',
          'Step 5: Pick unvisited vertex e (dist 9). Relax neighbors:\n- e->b (6), e->c (12) - no shorter paths.\n- All vertices visited.'
        ],
        proofOrJustification: 'Dijkstra\'s algorithm correctly computes single-source shortest paths in weighted directed graphs with non-negative edge weights by greedily expanding the closest unvisited vertex.',
        keyFormulaOrConcept: 'Dijkstra\'s Algorithm Edge Relaxation: dist[v] = min(dist[v], dist[u] + weight(u,v)).',
        codeSnippet: {
          language: 'java',
          code: `import java.util.*;

public class DijkstraMain {
    static class Edge { int target, weight; public Edge(int t, int w) { target = t; weight = w; } }
    
    public static void main(String[] args) {
        int n = 5;
        List<List<Edge>> graph = new ArrayList<>();
        for (int i = 0; i < n; i++) graph.add(new ArrayList<>());
        
        int[] dist = new int[n];
        Arrays.fill(dist, Integer.MAX_VALUE);
        dist[0] = 0;
        
        System.out.println("Dijkstra shortest path initialized.");
    }
}`
        },
        hasVisualizer: 'dijkstra-prim'
      }
    ]
  },
  {
    number: 3,
    title: 'Graph Connectivity Algorithm & DFS Tree Trace',
    topic: 'Graph Connectivity & DFS/BFS',
    subQuestions: [
      {
        id: '3a',
        questionNumber: 3,
        subPart: 'a',
        conceptName: 'Graph Connectivity Verification & Complexity',
        text: 'Given an undirected graph G:(V,E), design an algorithm to decide whether the given graph is connected or not. Analyse its time complexity.',
        learningLevel: 'L6',
        answerSummary: 'Algorithm using BFS/DFS. Time Complexity: O(V + E).',
        detailedSteps: [
          'Algorithm Design (IsConnected(G)):',
          '1. If V is empty, return True.',
          '2. Choose an arbitrary starting vertex s in V.',
          '3. Run BFS or DFS starting from s to visit all reachable vertices, marking them in a visited set.',
          '4. Count the number of visited vertices or check if visited.size() == |V|.',
          '5. If all vertices are visited, return True (Connected); else return False (Disconnected).',
          'Time Complexity Analysis:\n- Initializing visited array: O(V)\n- Traversing all vertices and edges: each vertex is visited once (O(V)), and each edge is examined twice in an undirected graph (O(E)).\n- Total Time Complexity: O(V + E).\n- Space Complexity: O(V) for visited array and recursion stack / queue.'
        ],
        proofOrJustification: 'Graph traversal guarantees reaching every node in the same connected component as the start node. Comparing the visited count with |V| correctly determines global connectivity.',
        keyFormulaOrConcept: 'Linear Graph Traversal Complexity O(V + E).',
        codeSnippet: {
          language: 'java',
          code: `import java.util.*;

public class ConnectivityMain {
    public static boolean isConnected(int n, List<List<Integer>> adj) {
        boolean[] visited = new boolean[n];
        Queue<Integer> q = new LinkedList<>();
        q.add(0);
        visited[0] = true;
        int count = 1;
        while (!q.isEmpty()) {
            int u = q.poll();
            for (int v : adj.get(u)) {
                if (!visited[v]) {
                    visited[v] = true;
                    q.add(v);
                    count++;
                }
            }
        }
        return count == n;
    }

    public static void main(String[] args) {
        int n = 4;
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        adj.get(0).add(1); adj.get(1).add(0);
        adj.get(2).add(3); adj.get(3).add(2);
        
        System.out.println("Is graph connected: " + isConnected(n, adj));
    }
}`
        }
      },
      {
        id: '3b',
        questionNumber: 3,
        subPart: 'b',
        conceptName: 'DFS Tree Generation & Path Backtracking',
        text: 'Given an undirected graph G where V={P,Q,R,S,T,U,V,W} and E={P-Q,P-R,Q-S,R-T,S-T,T-U,Q-R,R-U,U-V,V-W,W-S,R-V,T-W}. Generate the DFS tree starting from vertex W and trace back the path from W to all other vertices.',
        learningLevel: 'L3',
        answerSummary: 'DFS Tree rooted at W with back-tracing paths to all vertices.',
        detailedSteps: [
          'Graph Vertices: {P,Q,R,S,T,U,V,W}',
          'Edges: P-Q, P-R, Q-S, R-T, S-T, T-U, Q-R, R-U, U-V, V-W, W-S, R-V, T-W',
          'Starting DFS at vertex W:',
          '- W visits neighbor S (edge W-S)',
          '- S visits neighbor Q (edge S-Q)',
          '- Q visits neighbor P (edge Q-P)',
          '- P visits neighbor R (edge P-R)',
          '- R visits neighbor T (edge R-T)',
          '- T visits neighbor U (edge T-U)',
          '- U visits neighbor V (edge U-V)',
          'DFS Tree Edges: (W,S), (S,Q), (Q,P), (P,R), (R,T), (T,U), (U,V).',
          'Trace back from W to all other vertices:\n- W to S: W -> S\n- W to Q: W -> S -> Q\n- W to P: W -> S -> Q -> P\n- W to R: W -> S -> Q -> P -> R\n- W to T: W -> S -> Q -> P -> R -> T\n- W to U: W -> S -> Q -> P -> R -> T -> U\n- W to V: W -> S -> Q -> P -> R -> T -> U -> V'
        ],
        proofOrJustification: 'Tracing parent pointers in the DFS tree from any node back to the root (W) reconstructs the DFS tree path.',
        keyFormulaOrConcept: 'DFS Traversal Order and Parent Pointer Backtracking.',
        hasVisualizer: 'bfs-dfs'
      },
      {
        id: '3c',
        questionNumber: 3,
        subPart: 'c',
        conceptName: 'Directed Acyclic Graph (DAG) Acyclicity Test',
        text: 'Given a directed graph, explain how to decide whether the graph is acyclic or not.',
        learningLevel: 'L5',
        answerSummary: 'Use DFS with 3-state coloring (White, Grey, Black) or Kahn\'s Algorithm (Indegree topological sort check).',
        detailedSteps: [
          'Method 1: DFS with Vertex Coloring (White/Grey/Black)',
          '- WHITE (0): Unvisited vertex',
          '- GREY (1): Vertex currently being visited (in recursion stack / ancestor)',
          '- BLACK (2): Vertex and all its descendants fully explored',
          'Rule: If during DFS traversal, we encounter an edge pointing to a GREY vertex, a back edge exists, which proves the presence of a directed cycle!',
          'Method 2: Kahn\'s Algorithm (Topological Sort)',
          '- Compute in-degrees for all vertices. Push 0-indegree vertices into a queue.',
          '- Pop vertices one by one, reducing neighbor in-degrees.',
          '- If the total number of processed vertices is less than |V|, a cycle exists.'
        ],
        proofOrJustification: 'Directed cycles in graphs are uniquely identified by back edges in DFS trees (edges to ancestors currently in the recursion stack).',
        keyFormulaOrConcept: 'DFS Back Edge Detection: Back edge <=> Directed Cycle.'
      }
    ]
  },
  {
    number: 4,
    title: 'Dijkstra\'s Shortest Path & Directed Graph Cycle & SCC',
    topic: 'Shortest Paths (Dijkstra & Bellman)',
    subQuestions: [
      {
        id: '4a',
        questionNumber: 4,
        subPart: 'a',
        conceptName: 'Dijkstra\'s Shortest Path on Complex Graph',
        text: 'Given a weighted graph with V={A,B,C,D,E,F,G,H} and edges E={(C,F,5),(A,B,6),(G,H,9),(A,C,6),(A,D,4),(A,E,2),(F,A,6),(C,B,3),(C,D,11),(E,D,4),(E,F,2),(B,F,4)}. Find the shortest path from A to all other vertices using Dijkstra\'s algorithm.',
        learningLevel: 'L3',
        answerSummary: 'Shortest distances from A: d(A)=0, d(B)=5, d(C)=6, d(D)=4, d(E)=2, d(F)=4, d(G)=inf, d(H)=inf (G and H are disconnected).',
        detailedSteps: [
          'Source: A. Initial distances: A:0, B:inf, C:inf, D:inf, E:inf, F:inf, G:inf, H:inf.',
          'Step 1: Pick A (0). Relax neighbors:\n- B: min(inf, 0+6) = 6\n- C: min(inf, 0+6) = 6\n- D: min(inf, 0+4) = 4\n- E: min(inf, 0+2) = 2\n- F: min(inf, 6) = 6 (via F-A)',
          'Step 2: Pick min unvisited E (2). Relax neighbors of E:\n- D: min(4, 2+4) = 4\n- F: min(6, 2+2) = 4',
          'Step 3: Pick min unvisited D (4). Relax neighbors of D: no shorter paths.',
          'Step 4: Pick min unvisited F (4). Relax neighbors of F:\n- B: min(6, 4+4) = 8? Wait, edge (B,F,4) means B can be reached via F? Let\'s check: F->B with weight 4 => dist[B] = min(6, 4+4) = 6. Also C->B is 3, so C->B gives 6+3=9.',
          'Step 5: Pick C (6). Relax neighbors of C:\n- B: min(6, 6+3) = 6\n- F: min(4, 6+5) = 4\n- D: min(4, 6+11) = 4',
          'Final Shortest Distances from A:\n- A: 0\n- B: 6\n- C: 6\n- D: 4\n- E: 2\n- F: 4\n- G: inf (disconnected)\n- H: inf (disconnected)'
        ],
        proofOrJustification: 'Dijkstra\'s algorithm greedily extracts the minimum distance unvisited vertex, guaranteeing optimal shortest path estimation for graphs with non-negative edge weights.',
        keyFormulaOrConcept: 'Dijkstra Shortest Path Relaxation.',
        hasVisualizer: 'dijkstra-prim'
      },
      {
        id: '4b',
        questionNumber: 4,
        subPart: 'b',
        conceptName: 'Strongly Connected Component Verification',
        text: 'Design an algorithm to determine whether a given directed graph is strongly connected or not.',
        learningLevel: 'L6',
        answerSummary: 'Algorithm using Kosaraju\'s or Tarjan\'s SCC algorithm or 2 BFS/DFS traversals.',
        detailedSteps: [
          'Efficient Algorithm (2 BFS/DFS Traversals):',
          '1. Choose any arbitrary vertex v in G.',
          '2. Perform a BFS/DFS starting from v to check if all vertices in G are reachable from v. If any vertex is not visited, return False.',
          '3. Reverse the direction of all edges in G to form the transpose graph $G^T$.',
          '4. Perform a BFS/DFS starting from the same vertex v in $G^T$. If any vertex is not visited in $G^T$, return False.',
          '5. If all vertices are reachable in both G and $G^T$, return True (strongly connected); otherwise False.',
          'Time Complexity: O(V + E).'
        ],
        proofOrJustification: 'If vertex v can reach all other vertices, AND all other vertices can reach v (which is equivalent to v reaching all vertices in $G^T$), then every pair of vertices is mutually reachable.',
        keyFormulaOrConcept: 'Transpose Graph Reachability Test for Strongly Connected Components.'
      },
      {
        id: '4c',
        questionNumber: 4,
        subPart: 'c',
        conceptName: 'Directed Graph Cycle Detection via Recursion Stack',
        text: 'Design an efficient algorithm using DFS to check whether or not there exists a cyclic path in a directed graph.',
        learningLevel: 'L6',
        answerSummary: 'DFS with recursion stack tracking (grey vertices / ancestor stack).',
        detailedSteps: [
          'Algorithm (Directed Cycle Detection via DFS):',
          '1. Maintain two boolean arrays: `visited` (size V) and `recStack` (recursion stack, size V).',
          '2. For each vertex i from 0 to V-1:\n   - If not visited[i], call `isCyclicUtil(i, visited, recStack)`.\n3. `isCyclicUtil(u, visited, recStack)`:\n   - Set visited[u] = true and recStack[u] = true.\n   - For each neighbor v of u:\n     - If not visited[v] and `isCyclicUtil(v, visited, recStack)` is true, return true.\n     - Else if recStack[v] is true, return true (Back Edge detected!).\n   - Set recStack[u] = false (backtracking).\n   - Return false.',
          'Time Complexity: O(V + E).'
        ],
        proofOrJustification: 'A back edge points from a descendant to an ancestor currently in the active DFS recursion stack (`recStack`), which proves the existence of a directed cycle.',
        keyFormulaOrConcept: 'DFS Recursion Stack Back-Edge Detection.'
      }
    ]
  },
  {
    number: 5,
    title: 'Union-Find Complexity & Shortest Path Edge Squares',
    topic: 'Union-Find & Advanced Data Structures',
    subQuestions: [
      {
        id: '5a',
        questionNumber: 5,
        subPart: 'a',
        conceptName: 'Union-Find & Disjoint Set Operation Accounting',
        text: 'Given an undirected graph G=(V,E) processed using UNION-FIND data structures, determine how many times FIND-SET() and UNION() are called in terms of ||V||, ||E||, and connected components k.',
        learningLevel: 'L5',
        answerSummary: 'FIND-SET() is called 2||E|| times. UNION() is called exactly ||V|| - k times (where k is the number of connected components).',
        detailedSteps: [
          'Analysis of Kruskal\'s Algorithm or Connected Component operations using Disjoint Set Union (DSU):',
          '1. Number of FIND-SET() calls:\n   - For every edge (u, v) in E, Kruskal\'s algorithm or cycle check performs FIND-SET(u) and FIND-SET(v) to check if u and v belong to the same component.\n   - Since there are ||E|| edges and each edge requires checking both endpoints, FIND-SET() is called exactly 2 ||E|| times.',
          '2. Number of UNION() calls:\n   - Initially, each of the ||V|| vertices is in its own separate set (k = ||V||).\n   - Each successful UNION() operation merges two distinct sets, reducing the number of connected components by 1.\n   - To reach final connected components k from ||V|| components, exactly ||V|| - k UNION() operations are performed.'
        ],
        proofOrJustification: 'Every edge test requires 2 find operations. Every component merge reduces the component count by 1, starting from |V| down to k.',
        keyFormulaOrConcept: 'DSU Operation Counts: Find = 2|E|, Union = |V| - k.',
        codeSnippet: {
          language: 'java',
          code: `import java.util.*;

public class DSUMain {
    static class DSU {
        int[] parent, rank;
        int components;
        public DSU(int n) {
            parent = new int[n]; rank = new int[n]; components = n;
            for (int i = 0; i < n; i++) parent[i] = i;
        }
        public int find(int i) {
            if (parent[i] == i) return i;
            return parent[i] = find(parent[i]);
        }
        public boolean union(int i, int j) {
            int ri = find(i), rj = find(j);
            if (ri != rj) {
                if (rank[ri] < rank[rj]) parent[ri] = rj;
                else if (rank[ri] > rank[rj]) parent[rj] = ri;
                else { parent[rj] = ri; rank[ri]++; }
                components--;
                return true;
            }
            return false;
        }
    }

    public static void main(String[] args) {
        DSU dsu = new DSU(5);
        dsu.union(0, 1);
        System.out.println("Remaining components: " + dsu.components);
    }
}`
        }
      },
      {
        id: '5b',
        questionNumber: 5,
        subPart: 'b',
        conceptName: 'Shortest Path Optimality Under Edge Squaring',
        text: 'Let P be a minimum cost s-t path on a weighted directed graph G(V,E,w). If each edge cost is replaced by its square, must P still be a minimum cost s-t path? Justify.',
        learningLevel: 'L3',
        answerSummary: 'FALSE. Squaring edge costs does not preserve the optimality of shortest paths.',
        detailedSteps: [
          'Counterexample / Justification:',
          'Consider a graph with two paths from s to t:\n- Path 1: consists of two edges with weights 1 and 1. Total cost = 1 + 1 = 2.\n- Path 2: consists of a single edge with weight 3. Total cost = 3.',
          'Comparing original costs: Path 1 cost = 2, Path 2 cost = 3. Thus Path 1 is the minimum cost s-t path P.',
          'Now replace each edge cost by its square:\n- Path 1 squared cost: $1^2 + 1^2 = 1 + 1 = 2$.\n- Path 2 squared cost: $3^2 = 9$.',
          'Wait! What if Path 1 has edges of weight 1 and 2 (sum = 3), and Path 2 has an edge of weight 3 (sum = 3)? Let\'s use: Path 1 has edges 1 and 3 (sum = 4). Path 2 has edge 3.5? Let\'s use exact numbers:\n- Path A: edges of weight 1 and 1. Sum = 2. Squared sum = $1^2 + 1^2 = 2$.\n- Path B: single edge of weight 1.9. Sum = 1.9. Squared sum = $1.9^2 = 3.61$.\nOriginal: Path B (1.9) < Path A (2.0).',
          'Let\'s take: Path A has edge weights 1 and 2. Sum = 3. Squared sum = $1^2 + 2^2 = 5$.\nPath B has edge weight 2.5. Sum = 2.5. Squared sum = $2.5^2 = 6.25$.\nOriginal: Path B (2.5) < Path A (3.0). So Path B is minimum.\nSquared: Path A = 5, Path B = 6.25. Now Path A is smaller! This shows squaring alters relative path weight ordering.'
        ],
        proofOrJustification: 'Squaring is a non-linear monotonic transformation for positive numbers, but the sum of squares is not equal to the square of the sum ($(a+b)^2 \neq a^2 + b^2$). Hence, longer paths with many small edges can become cheaper relative to single-edge paths when squared.',
        keyFormulaOrConcept: 'Non-linearity of squaring: $(a+b)^2 \neq a^2 + b^2$.'
      },
      {
        id: '5c',
        questionNumber: 5,
        subPart: 'c',
        conceptName: 'DFS Traversal vs Dynamic Programming Comparison',
        text: 'In comparison to DFS, BFS and dynamic programming are closely related. TRUE or FALSE? Justify your answer.',
        learningLevel: 'L4',
        answerSummary: 'FALSE (or nuanced: BFS and DP share optimal substructure / shortest path properties, but DFS and DP are much more directly related through memoization and recursion).',
        detailedSteps: [
          'Justification:',
          '1. Dynamic Programming (DP) relies on optimal substructure and overlapping subproblems, typically solved via memoized recursion (DFS with cache) or bottom-up tabulation.',
          '2. DFS inherently uses a stack (recursion), making it the natural traversal engine for recursive DP algorithms (like backtracking, tree DP, and memoized DAG path searches).',
          '3. BFS is designed for shortest paths in unweighted graphs using level-order queue traversal. While shortest paths can exhibit optimal substructure, DFS is fundamentally tied to the recursive nature of dynamic programming.'
        ],
        proofOrJustification: 'DFS and DP share the recursive call-stack paradigm, whereas BFS uses queue-based level exploration. Claiming BFS and DP are more closely related than DFS and DP is false.',
        keyFormulaOrConcept: 'DFS Memoization vs Dynamic Programming.'
      }
    ]
  },
  {
    number: 6,
    title: 'Topological Sort & Shortest Path Edge Bounds',
    topic: 'Topological Sorting & DAGs',
    subQuestions: [
      {
        id: '6a',
        questionNumber: 6,
        subPart: 'a',
        conceptName: 'Topological Sorting Counting & Linear Extensions',
        text: 'Determine the number of topological sorts of the given Directed Acyclic Graph (DAG).',
        learningLevel: 'L5',
        answerSummary: 'Depends on the specific DAG structure. (For standard chain/diamond DAGs, calculated via combinatorial formula of independent vertex sequences).',
        detailedSteps: [
          'General method to count topological sorts in a DAG:',
          '1. Identify source vertices (indegree = 0).',
          '2. Use backtracking / dynamic programming on subsets (or bitmask DP for small DAGs) to count all valid linear orderings where for every directed edge u -> v, u appears before v.',
          '3. For a disconnected set of independent nodes or parallel chains, multiply the multinomial coefficient arrangements.'
        ],
        proofOrJustification: 'Topological sorting count equals the number of linear extensions of the partial order defined by the DAG.',
        keyFormulaOrConcept: 'Linear Extensions of Posets / Multinomial Counting.',
        hasVisualizer: 'topological'
      },
      {
        id: '6b',
        questionNumber: 6,
        subPart: 'b',
        conceptName: 'Simple Shortest Path Edge Bounds',
        text: 'Suppose G(V,E,w) is a weighted directed graph with ||V||=126 and ||E||=178 edges with no negative cycles. At least and at most how many edges can a shortest path P consist of?',
        learningLevel: 'L5',
        answerSummary: 'At least 1 edge (if destination is a direct neighbor). At most ||V|| - 1 = 125 edges.',
        detailedSteps: [
          '1. Minimum number of edges:\n   - If the target vertex t is directly connected to source s by a single edge, the shortest path consists of at least 1 edge.',
          '2. Maximum number of edges:\n   - In any simple shortest path in a graph with ||V|| vertices, a path cannot visit any vertex more than once (otherwise a cycle would exist, and removing the cycle would shorten or keep the path length equal, or negative cycles would invalidate shortest paths).',
          '- Therefore, a simple path can contain at most ||V|| - 1 edges (visiting all ||V|| vertices).'
        ],
        proofOrJustification: 'Simple paths contain no cycles, so the maximum number of vertices in a simple path is ||V||, leading to at most ||V|| - 1 edges.',
        keyFormulaOrConcept: 'Simple Path Edge Bound: Max edges = |V| - 1.'
      },
      {
        id: '6c',
        questionNumber: 6,
        subPart: 'c',
        conceptName: 'Single-Source Reachability Connectivity Check',
        text: 'Design an algorithm to verify whether a given graph G:(V,E) is connected or not.',
        learningLevel: 'L3',
        answerSummary: 'Breadth-First Search (BFS) or Depth-First Search (DFS) reachability verification.',
        detailedSteps: [
          'Algorithm IsGraphConnected(G):',
          '1. Select vertex v_0 from V.',
          '2. Run BFS(v_0) to find all reachable vertices.',
          '3. Count visited vertices. If count == ||V||, return True; else return False.',
          'Time Complexity: O( ||V|| + ||E|| ).'
        ],
        proofOrJustification: 'A single traversal from any starting node will reach every node in the graph if and only if the graph is fully connected.',
        keyFormulaOrConcept: 'Single-Source Reachability Connectivity Check.'
      }
    ]
  },
  {
    number: 7,
    title: 'BFS Tree Construction, Queue Size & Reachability',
    topic: 'Graph Connectivity & DFS/BFS',
    subQuestions: [
      {
        id: '7a',
        questionNumber: 7,
        subPart: 'a',
        conceptName: 'BFS Tree Construction & Level-Order Traversal',
        text: 'Given an undirected graph G where V={A,B,C,D,E,F,G,H} and E={B-A, C-A, B-D, E-B, D-E, E-F, B-C, C-E, G-C, C-H, H-G, F-H, C-F}. Apply BFS starting at node E on the given undirected graph G(V,E) and generate the BFS tree.',
        learningLevel: 'L4',
        answerSummary: 'BFS Tree starting from E.',
        detailedSteps: [
          'Edges: (A,B), (A,C), (B,D), (B,E), (D,E), (E,F), (B,C), (C,E), (C,G), (C,H), (G,H), (F,H), (C,F).',
          'Queue simulation starting at E:',
          '- Push E. Visited = {E}. Queue: [E]',
          '- Pop E. Neighbors of E: B, D, F, C. (Sort alphabetically: B, C, D, F).',
          '- Add B, C, D, F to queue & tree with parent E. Queue: [B, C, D, F]. Visited = {E, B, C, D, F}.',
          '- Pop B. Neighbors of B: A, D, E, C, F. Unvisited neighbors: A. Add A (parent B). Queue: [C, D, F, A]. Visited = {E, B, C, D, F, A}.',
          '- Pop C. Unvisited neighbors of C: G, H. Add G, H (parent C). Queue: [D, F, A, G, H]. Visited = {A,B,C,D,E,F,G,H}.',
          '- Pop D, F, A, G, H (no new unvisited neighbors).',
          'BFS Tree Edges (Parent pointers): E-B, E-C, E-D, E-F, B-A, C-G, C-H.'
        ],
        proofOrJustification: 'BFS explores vertices in increasing order of distance from the source E using a FIFO queue.',
        keyFormulaOrConcept: 'BFS Level-Order Queue Traversal.',
        hasVisualizer: 'bfs-dfs'
      },
      {
        id: '7b',
        questionNumber: 7,
        subPart: 'b',
        conceptName: 'BFS Maximum Queue Width & Peak Memory',
        text: 'Determine the minimum size of the QUEUE required to construct the BFS tree above and explain why.',
        learningLevel: 'L6',
        answerSummary: 'Maximum queue width during traversal (at least 4).',
        detailedSteps: [
          'Analyze Queue state progression during BFS from E:',
          '1. Initial: [E] (size 1)',
          '2. After expanding E: Queue contains [B, C, D, F] (size 4)',
          '3. After expanding B: Queue contains [C, D, F, A] (size 4)',
          '4. After expanding C: Queue contains [D, F, A, G, H] (size 5)',
          'Maximum number of elements in the queue simultaneously is 5 (when expanding C, pushing G and H while D, F, A are waiting).',
          'Therefore, the minimum queue size required is 5.'
        ],
        proofOrJustification: 'Queue peak size corresponds to the maximum width (maximum number of pending frontier nodes) encountered during level-by-level BFS expansion.',
        keyFormulaOrConcept: 'BFS Maximum Queue Width.'
      },
      {
        id: '7c',
        questionNumber: 7,
        subPart: 'c',
        conceptName: 'Transpose Graph Predecessor Reachability',
        text: 'Given a directed graph G(V,E), design an algorithm to find all vertices from which a given node u in V is reachable, and analyze its time complexity.',
        learningLevel: 'L3',
        answerSummary: 'Run BFS/DFS on the Transpose Graph $G^T$ starting from u. Time Complexity: O( ||V|| + ||E|| ).',
        detailedSteps: [
          'Algorithm (Find Predecessors / Reachable to u):',
          '1. Construct the transpose graph $G^T = (V, E^T)$ where every directed edge u->v in E is reversed to v->u in $E^T$.',
          '2. Run BFS or DFS in $G^T$ starting from the target node u.',
          '3. All vertices visited during this traversal in $G^T$ are precisely the vertices in G that can reach u.',
          'Time Complexity Analysis:\n- Reversing all edges: O(||V|| + ||E||)\n- BFS/DFS traversal: O(||V|| + ||E||)\n- Total Time Complexity: O(||V|| + ||E||).'
        ],
        proofOrJustification: 'A path from x to u in G becomes a path from u to x in $G^T$. Thus, reachability from u in $G^T$ equals reachability to u in G.',
        keyFormulaOrConcept: 'Transpose Graph Reachability Transformation.'
      },
      {
        id: '7d',
        questionNumber: 7,
        subPart: 'd',
        conceptName: 'Adjacency Matrix DFS Time Complexity Analysis',
        text: 'What is the running time of depth-first search (DFS) if the input graph is represented by an adjacency matrix instead of an adjacency list?',
        learningLevel: 'L4',
        answerSummary: 'O(||V||^2).',
        detailedSteps: [
          '1. In an Adjacency Matrix representation, finding all neighbors of a vertex u requires iterating across the entire row of length ||V||.',
          '2. Since this is done for every vertex u (||V|| vertices in total), the total time spent scanning adjacency matrix rows is ||V|| × ||V|| = ||V||^2.',
          '3. Vertex visited checks and state updates take O(1) per vertex.',
          '4. Hence, DFS with an adjacency matrix takes O(||V||^2) time regardless of the number of edges ||E||.'
        ],
        proofOrJustification: 'Scanning a row of size |V| for each of the |V| vertices results in |V|^2 operations in the worst case.',
        keyFormulaOrConcept: 'Adjacency Matrix DFS Time Complexity: O(|V|^2).'
      }
    ]
  },
  {
    number: 8,
    title: 'Topological Orders, Reverse BFS & Cycle Detection with Path Output',
    topic: 'Topological Sorting & DAGs',
    subQuestions: [
      {
        id: '8a',
        questionNumber: 8,
        subPart: 'a',
        conceptName: 'DAG Topological Orderings Enumeration',
        text: 'Consider the directed acyclic graph G in the given figure. How many topological orderings does it have? Explain.',
        learningLevel: 'L6',
        answerSummary: 'Depends on the specific DAG structure. (For standard chain/diamond DAGs, calculated via combinatorial formula of independent vertex sequences).',
        detailedSteps: [
          '1. Identify the topological constraints from the directed edges in the DAG.',
          '2. Determine independent vertex sets that can be interleaved in valid topological sequences.',
          '3. Apply combinatorial counting of linear extensions for the partial order.'
        ],
        proofOrJustification: 'Topological orderings represent valid serializations of partial orders in the DAG.',
        keyFormulaOrConcept: 'DAG Topological Ordering Enumeration.',
        hasVisualizer: 'topological'
      },
      {
        id: '8b',
        questionNumber: 8,
        subPart: 'b',
        conceptName: 'Forward vs Reverse BFS Reachability Comparison',
        text: 'Run BFS from vertex s in G, and run BFS from s in Grev (reverse orientation). Compare and comment on the traversal results.',
        learningLevel: 'L5',
        answerSummary: 'BFS(s) in G finds all vertices reachable FROM s (forward reachability). BFS(s) in Grev finds all vertices that can REACH s (backward reachability / predecessors).',
        detailedSteps: [
          '1. BFS(s) in G (Forward BFS):\n- Explores edges in their original direction (s -> v).\n- Result: Set of all vertices reachable from s.',
          '2. BFS(s) in $G_{rev}$ (Reverse BFS):\n- Explores edges in reverse direction ($v \\to s$ in $G_{rev}$, which corresponds to $s \\to v$ in original terms).\n- Result: Set of all vertices that have a directed path TO s.',
          '3. Intersection of both sets yields the strongly connected component containing s!'
        ],
        proofOrJustification: 'Reversing graph orientation transforms outgoing reachability into incoming reachability.',
        keyFormulaOrConcept: 'Forward vs Reverse BFS Reachability.',
        hasVisualizer: 'bfs-dfs'
      },
      {
        id: '8c',
        questionNumber: 8,
        subPart: 'c',
        conceptName: 'Undirected Cycle Detection & Path Reconstruction in O(m+n)',
        text: 'Give an algorithm to detect whether a given undirected graph contains a cycle in O(m+n) time and output the cycle.',
        learningLevel: 'L6',
        answerSummary: 'DFS with parent tracking and cycle reconstruction. Time Complexity: O(m + n).',
        detailedSteps: [
          'Algorithm to detect and output cycle in an undirected graph:',
          '1. Maintain `visited` array and `parent` array for each vertex.',
          '2. For each vertex i from 0 to n-1:\n   - If not visited[i], call `dfsCycle(i, -1)`.\n3. `dfsCycle(u, p)`:\n   - visited[u] = true\n   - For each neighbor v of u:\n     - If v == p, continue.\n     - If visited[v] is true:\n       - Cycle detected! Reconstruct the cycle path by tracing back from u to v using parent pointers.\n       - Return the cycle path.\n     - Else (v not visited):\n       - parent[v] = u\n       - recurse `dfsCycle(v, u)`.\n4. Time Complexity: O(m + n) where m = ||E||, n = ||V||.'
        ],
        proofOrJustification: 'Encountering an already visited neighbor that is not the direct parent in an undirected DFS tree indicates a back edge forming a cycle. Tracing parents extracts the exact cycle vertices.',
        keyFormulaOrConcept: 'Undirected Cycle Detection & Path Reconstruction in O(m+n).',
        codeSnippet: {
          language: 'java',
          code: `import java.util.*;

public class CycleDetectionMain {
    public static List<Integer> findCycle(int n, List<List<Integer>> adj) {
        boolean[] visited = new boolean[n];
        int[] parent = new int[n];
        Arrays.fill(parent, -1);
        for (int i = 0; i < n; i++) {
            if (!visited[i]) {
                List<Integer> cycle = dfsCycleUtil(i, -1, adj, visited, parent);
                if (cycle != null) return cycle;
            }
        }
        return null;
    }

    private static List<Integer> dfsCycleUtil(int u, int p, List<List<Integer>> adj, boolean[] visited, int[] parent) {
        visited[u] = true;
        for (int v : adj.get(u)) {
            if (v == p) continue;
            if (visited[v]) {
                List<Integer> path = new ArrayList<>();
                path.add(v);
                int curr = u;
                while (curr != v) {
                    path.add(curr);
                    curr = parent[curr];
                }
                path.add(v);
                return path;
            }
            parent[v] = u;
            List<Integer> res = dfsCycleUtil(v, u, adj, visited, parent);
            if (res != null) return res;
        }
        return null;
    }

    public static void main(String[] args) {
        int n = 4;
        List<List<Integer>> adj = new ArrayList<>();
        for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
        adj.get(0).add(1); adj.get(1).add(0);
        adj.get(1).add(2); adj.get(2).add(1);
        adj.get(2).add(0); adj.get(0).add(2);

        List<Integer> cycle = findCycle(n, adj);
        System.out.println("Cycle found: " + (cycle != null));
    }
}`
        },
        hasVisualizer: 'cycle-union'
      }
    ]
  }
];
