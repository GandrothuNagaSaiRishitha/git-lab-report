import React, { useState } from 'react';
import { questions } from './data/questions.js';

export default function App() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  const q = questions[current];

  return (
    <div className="min-h-screen bg-indigo-950 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-white">
        <h1 className="text-4xl font-bold mb-2">Online Quiz</h1>
        <p className="mb-6 text-white/70">Question {current + 1} of {questions.length}</p>
        <h2 className="text-2xl font-semibold mb-6">{q.question}</h2>
        <div className="space-y-3 mb-6">
          {q.options.map((option, idx) => (
            <button
              key={idx}
              disabled={answered}
              onClick={() => setSelected(idx)}
              className={`w-full p-4 rounded-xl border-2 text-left ${
                answered && idx === q.correct ? 'border-green-400 bg-green-500/30'
                : answered && idx === selected ? 'border-red-400 bg-red-500/30'
                : idx === selected ? 'border-cyan-400 bg-cyan-500/30'
                : 'border-white/30 bg-white/10'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <button
          disabled={selected === null || answered}
          onClick={() => setAnswered(true)}
          className="px-8 py-3 rounded-full bg-cyan-600 disabled:bg-gray-500/50"
        >
          Submit Answer
        </button>
      </div>
    </div>
  );
}
