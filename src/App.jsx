import React, { useState } from 'react';
import { Sparkles, Zap, Atom, Rocket, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { questions } from './data/questions.js';
import Background from './components/Background.jsx';
import ResultScreen from './components/ResultScreen.jsx';

export default function App() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);

  const q = questions[current];

  const handleSelect = (idx) => {
    if (answered) return;
    setSelected(idx);
  };

  const handleSubmit = () => {
    if (selected === null) return;
    setAnswered(true);

    if (selected === q.correct) {
      setScore(score + 1);
      setShowExplanation(true);
    } else {
      const nextAttempts = attempts + 1;
      setAttempts(nextAttempts);
      // After three wrong attempts the solution is revealed.
      if (nextAttempts >= 3) setShowExplanation(true);
    }
  };

  const handleTryAgain = () => {
    setSelected(null);
    setAnswered(false);
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setSelected(null);
      setAnswered(false);
      setAttempts(0);
      setShowExplanation(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
    setAttempts(0);
    setShowExplanation(false);
  };

  if (finished) {
    return <ResultScreen score={score} total={questions.length} onRestart={handleRestart} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 flex items-center justify-center p-4 relative overflow-hidden">
      <Background />

      <div className="max-w-3xl w-full relative z-10">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Atom className="text-cyan-300 animate-spin" size={40} style={{ animationDuration: '3s' }} />
            <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-pink-300">
              Cosmic Physics Quiz
            </h1>
            <Rocket className="text-pink-300" size={40} />
          </div>
          <div className="flex items-center justify-center gap-4 text-white/80">
            <span className="text-lg">Question {current + 1} of {questions.length}</span>
            <span className="text-lg">•</span>
            <span className="text-lg">Score: {score}</span>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-5xl">{q.emoji}</span>
              <div className="flex-1 bg-white/20 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-cyan-400 to-pink-400 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((current + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>
            <h2 className="text-2xl font-semibold text-white leading-relaxed">{q.question}</h2>
          </div>

          <div className="space-y-4 mb-6">
            {q.options.map((option, idx) => {
              const isCorrect = idx === q.correct;
              const isSelected = idx === selected;
              let bgClass = 'bg-white/10 hover:bg-white/20';
              let borderClass = 'border-white/30';
              if (answered) {
                // Only reveal the right option once the solution is shown (or the student got it right),
                // otherwise a wrong attempt would give the answer away and make hints pointless.
                if (isCorrect && showExplanation) { bgClass = 'bg-green-500/30'; borderClass = 'border-green-400'; }
                else if (isSelected) { bgClass = 'bg-red-500/30'; borderClass = 'border-red-400'; }
              } else if (isSelected) {
                bgClass = 'bg-cyan-500/30'; borderClass = 'border-cyan-400';
              }
              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={answered}
                  className={`w-full p-5 rounded-2xl border-2 ${bgClass} ${borderClass} text-white text-left transition-all flex items-center justify-between`}
                >
                  <span className="text-lg font-medium">{option}</span>
                  {answered && showExplanation && isCorrect && <CheckCircle className="text-green-400" size={28} />}
                  {answered && isSelected && !isCorrect && <XCircle className="text-red-400" size={28} />}
                </button>
              );
            })}
          </div>

          <div className="flex justify-center">
            {!answered ? (
              <button
                onClick={handleSubmit}
                disabled={selected === null}
                className={`px-10 py-4 rounded-full font-bold text-lg transition-all flex items-center gap-2 shadow-lg ${
                  selected === null
                    ? 'bg-gray-500/50 text-gray-300 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white hover:scale-105'
                }`}
              >
                <Zap size={24} />
                Submit Answer
              </button>
            ) : showExplanation ? (
              <button
                onClick={handleNext}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all flex items-center gap-2 shadow-lg"
              >
                {current < questions.length - 1 ? 'Next Question' : 'See Results'}
                <Sparkles size={24} />
              </button>
            ) : (
              <button
                onClick={handleTryAgain}
                className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-10 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all flex items-center gap-2 shadow-lg"
              >
                <RotateCcw size={24} />
                Try Again
              </button>
            )}
          </div>

          {answered && (
            <div className="mt-6 p-6 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
              {selected === q.correct ? (
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-4xl">🎉</div>
                    <h3 className="text-2xl font-bold text-green-300">Brilliant! Correct Answer!</h3>
                  </div>
                  <p className="text-white/90 text-lg leading-relaxed">{q.explanation}</p>
                </div>
              ) : showExplanation ? (
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-4xl">💡</div>
                    <h3 className="text-2xl font-bold text-yellow-300">Solution Revealed</h3>
                  </div>
                  <p className="text-white/90 mb-3 text-lg">
                    The correct answer is: <span className="font-bold text-green-300">{q.options[q.correct]}</span>
                  </p>
                  <p className="text-white/90 text-lg leading-relaxed">{q.explanation}</p>
                </div>
              ) : (
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="text-4xl">💭</div>
                    <h3 className="text-2xl font-bold text-orange-300">Hint {attempts}/3</h3>
                  </div>
                  <p className="text-white/90 text-lg leading-relaxed">{q.hints[attempts - 1]}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
