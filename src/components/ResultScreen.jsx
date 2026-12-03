import React from 'react';
import { RotateCcw } from 'lucide-react';
import Background from './Background.jsx';

export default function ResultScreen({ score, total, onRestart }) {
  const percentage = (score / total) * 100;
  const emoji = percentage >= 80 ? '🏆' : percentage >= 60 ? '🌟' : percentage >= 40 ? '💫' : '📚';
  const message =
    percentage >= 80 ? "Brilliant! You're a physics master!" :
    percentage >= 60 ? 'Great work! Keep exploring!' :
    percentage >= 40 ? 'Good effort! Keep learning!' :
    'Keep studying! Physics is fascinating!';

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4 relative overflow-hidden">
      <Background withDoodles={false} />
      <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 max-w-lg w-full border border-white/20 shadow-2xl relative z-10">
        <div className="text-center">
          <div className="text-6xl mb-4">{emoji}</div>
          <h2 className="text-4xl font-bold text-white mb-4">Quiz Complete!</h2>
          <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-300 mb-2">
            {score}/{total}
          </div>
          <p className="text-lg text-white/70 mb-2">{percentage.toFixed(0)}% correct</p>
          <p className="text-xl text-white/80 mb-6">{message}</p>
          <button
            onClick={onRestart}
            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center gap-2 mx-auto hover:scale-105 transition-transform shadow-lg"
          >
            <RotateCcw size={24} />
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
