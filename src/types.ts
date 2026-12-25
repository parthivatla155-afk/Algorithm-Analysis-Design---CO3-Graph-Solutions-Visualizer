export type LearningLevel = 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6';

export type TopicCategory = 
  | 'Graph Connectivity & DFS/BFS'
  | 'Shortest Paths (Dijkstra & Bellman)'
  | 'Minimum Spanning Trees (Prim)'
  | 'Topological Sorting & DAGs'
  | 'Cycle Detection & Odd Cycles'
  | 'Strongly Connected Components'
  | 'Union-Find & Advanced Data Structures';

export interface SubQuestion {
  id: string; // e.g., "1a", "1b"
  questionNumber: number;
  subPart: string;
  conceptName: string;
  text: string;
  learningLevel: LearningLevel;
  answerSummary: string;
  detailedSteps: string[];
  proofOrJustification: string;
  keyFormulaOrConcept: string;
  codeSnippet?: {
    language: string;
    code: string;
  };
  hasVisualizer?: 'dijkstra-prim' | 'bfs-dfs' | 'topological' | 'cycle-union';
}

export interface MainQuestion {
  number: number;
  title: string;
  topic: TopicCategory;
  subQuestions: SubQuestion[];
}

export type ActiveTab = 'questions' | 'visualizers' | 'sandbox' | 'pdf' | 'quiz' | 'guide';
