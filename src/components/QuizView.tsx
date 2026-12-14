import React, { useState } from 'react';
import { Award, CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';

export const QuizView: React.FC = () => {
  const quizQuestions = [
    {
      id: 1,
      question: 'For an undirected un-weighted graph G=(V,E), constructing a DFS tree rooted at u implies estimating the shortest path from u to all other nodes. TRUE or FALSE?',
      options: ['TRUE', 'FALSE'],
      correctAnswer: 1,
      explanation: 'FALSE. DFS explores paths as deep as possible before backtracking, whereas BFS guarantees shortest paths in unweighted graphs.'
    },
    {
      id: 2,
      question: 'What is the running time of Depth-First Search (DFS) if the input graph is represented by an adjacency matrix instead of an adjacency list?',
      options: ['O(V + E)', 'O(V^2)', 'O(E log V)', 'O(V log V)'],
      correctAnswer: 1,
      explanation: 'O(V^2). Scanning adjacency matrix rows for all V vertices takes V × V = V^2 operations.'
    },
    {
      id: 3,
      question: 'Given an undirected graph G=(V,E) processed using UNION-FIND, how many times is FIND-SET() called for |E| edges?',
      options: ['|E|', '2|E|', '|V|', 'log |V|'],
      correctAnswer: 1,
      explanation: '2|E|. Each edge (u, v) requires checking both endpoints u and v using FIND-SET().'
    },
    {
      id: 4,
      question: 'Which graph property guarantees the presence of an odd-length cycle?',
      options: ['The graph is a tree', 'The graph is bipartite', 'The graph is NOT bipartite', 'The graph has no edges'],
      correctAnswer: 2,
      explanation: 'A graph contains an odd-length cycle if and only if it is NOT bipartite.'
    },
    {
      id: 5,
      question: 'If each edge cost in a minimum cost s-t path P is replaced by its square, must P still be a minimum cost s-t path?',
      options: ['Yes, always', 'No, squaring does not preserve optimality', 'Yes, if weights are positive', 'Only in DAGs'],
      correctAnswer: 1,
      explanation: 'FALSE. Squaring is non-linear and (a+b)^2 != a^2 + b^2, so relative path weight ordering is altered.'
    }
  ];

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const q = quizQuestions[currentIdx];

  const handleSelect = (idx: number) => {
    if (isSubmitted) return;
    setSelectedOpt(idx);
  };

  const handleSubmit = () => {
    if (selectedOpt === null) return;
    setIsSubmitted(true);
    if (selectedOpt === q.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setIsSubmitted(false);
    if (currentIdx < quizQuestions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setShowResult(false);
    setIsSubmitted(false);
  };

  if (showResult) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-2xl">
          <div className="w-16 h-16 bg-indigo-600/20 border border-indigo-500/30 rounded-2xl flex items-center justify-center mx-auto mb-4 text-indigo-400">
            <Award className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Quiz Completed!</h3>
          <p className="text-slate-400 mb-6">You scored <span className="text-indigo-400 font-bold">{score}</span> out of <span className="text-white font-bold">{quizQuestions.length}</span></p>
          <button
            onClick={handleRestart}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold shadow-lg shadow-indigo-900/50 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Retake Quiz</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-white shadow-xl">
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <span className="text-xs uppercase font-semibold text-indigo-400">Question {currentIdx + 1} of {quizQuestions.length}</span>
          <span className="text-xs bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full border border-indigo-500/30">Score: {score}</span>
        </div>

        <h3 className="text-lg sm:text-xl font-semibold text-white mb-6 leading-relaxed">{q.question}</h3>

        <div className="space-y-3 mb-8">
          {q.options.map((opt, idx) => {
            const isSelected = selectedOpt === idx;
            const isCorrect = idx === q.correctAnswer;
            let btnStyle = 'bg-slate-800/80 border-slate-700 text-slate-200 hover:bg-slate-800';

            if (isSubmitted) {
              if (isCorrect) {
                btnStyle = 'bg-emerald-950/60 border-emerald-500 text-emerald-200';
              } else if (isSelected && !isCorrect) {
                btnStyle = 'bg-rose-950/60 border-rose-500 text-rose-200';
              }
            } else if (isSelected) {
              btnStyle = 'bg-indigo-600/30 border-indigo-500 text-white ring-2 ring-indigo-500/50';
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={isSubmitted}
                className={`w-full text-left p-4 rounded-xl border font-medium transition-all flex items-center justify-between ${btnStyle}`}
              >
                <span>{opt}</span>
                {isSubmitted && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                {isSubmitted && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400" />}
              </button>
            );
          })}
        </div>

        {isSubmitted && (
          <div className="bg-slate-800/80 border border-slate-700/60 rounded-xl p-4 mb-6 text-sm text-slate-300">
            <strong className="text-indigo-300 block mb-1">Explanation:</strong>
            {q.explanation}
          </div>
        )}

        <div className="flex justify-end pt-4 border-t border-slate-800">
          {!isSubmitted ? (
            <button
              onClick={handleSubmit}
              disabled={selectedOpt === null}
              className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl font-semibold shadow-lg shadow-indigo-900/50 transition-all"
            >
              Submit Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="flex items-center space-x-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-semibold shadow-lg shadow-indigo-900/50 transition-all"
            >
              <span>Next Question</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
