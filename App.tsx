
import React, { useState, useEffect } from 'react';
import { GRADE_4_UNITS } from './constants';
import { Unit, Question } from './types';
import { generateQuiz } from './services/geminiService';
import TopicCard from './components/TopicCard';
import Quiz from './components/Quiz';
import AITutor from './components/AITutor';

const App: React.FC = () => {
  const [selectedUnit, setSelectedUnit] = useState<Unit | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [view, setView] = useState<'home' | 'quiz' | 'result'>('home');

  const handleSelectUnit = async (unit: Unit) => {
    setSelectedUnit(unit);
    setIsLoading(true);
    setView('quiz');
    
    try {
      const generatedQuestions = await generateQuiz(unit.title, unit.topics);
      setQuestions(generatedQuestions);
    } catch (error) {
      console.error("Error starting quiz", error);
      alert("Oops! Could not load the quiz. Please try again.");
      setView('home');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuizFinish = (score: number) => {
    setQuizScore(score);
    setView('result');
  };

  const resetToHome = () => {
    setSelectedUnit(null);
    setQuestions([]);
    setQuizScore(null);
    setView('home');
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white shadow-sm py-4 px-6 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={resetToHome}>
            <span className="text-3xl">🎒</span>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
              English Fun 4
            </h1>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-sm font-semibold text-gray-500">
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">Vietnamese Grade 4</span>
            <div className="flex items-center gap-1">
              <span>⭐</span> <span>120 Stars</span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-10">
        {view === 'home' && (
          <div className="animate-in fade-in slide-in-from-top-4 duration-500">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-3xl p-8 mb-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0">
                <h2 className="text-4xl font-black mb-4">Hello, Student! 👋</h2>
                <p className="text-lg opacity-90 max-w-md">
                  Welcome back to your English adventure. Pick a unit to start practicing and earn cool badges!
                </p>
              </div>
              <div className="text-8xl animate-bounce">📚</div>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <span className="bg-yellow-400 w-8 h-8 rounded-lg flex items-center justify-center text-white">1</span>
              Choose a Unit
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {GRADE_4_UNITS.map(unit => (
                <TopicCard key={unit.id} unit={unit} onSelect={handleSelectUnit} />
              ))}
            </div>
          </div>
        )}

        {view === 'quiz' && (
          <div className="py-10">
            {isLoading ? (
              <div className="flex flex-col items-center justify-center min-h-[400px]">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                <p className="text-xl font-bold text-blue-600 animate-pulse">Bunny is preparing your quiz... 🐰</p>
              </div>
            ) : (
              <Quiz 
                questions={questions} 
                onFinish={handleQuizFinish} 
                onCancel={resetToHome} 
              />
            )}
          </div>
        )}

        {view === 'result' && (
          <div className="max-w-2xl mx-auto text-center py-10 animate-in zoom-in fade-in duration-500">
            <div className="bg-white rounded-3xl p-12 shadow-2xl border-t-8 border-blue-500">
              <div className="text-8xl mb-6">
                {quizScore! >= 4 ? '🏆' : quizScore! >= 3 ? '🥈' : '🥉'}
              </div>
              <h2 className="text-4xl font-black text-gray-800 mb-2">Great Job!</h2>
              <p className="text-xl text-gray-500 mb-8">You finished the quiz for <strong>{selectedUnit?.title}</strong></p>
              
              <div className="bg-blue-50 rounded-2xl p-6 mb-8 inline-block px-12">
                <div className="text-sm text-blue-400 font-bold uppercase tracking-widest mb-1">Your Score</div>
                <div className="text-6xl font-black text-blue-600">{quizScore} / 5</div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                  <div className="text-green-600 font-bold text-2xl">+{quizScore! * 10}</div>
                  <div className="text-xs text-green-500">Exp Points</div>
                </div>
                <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
                  <div className="text-yellow-600 font-bold text-2xl">+{quizScore! >= 3 ? 5 : 2}</div>
                  <div className="text-xs text-yellow-500">Stars</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => handleSelectUnit(selectedUnit!)}
                  className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-2xl transition-all shadow-lg active:scale-95"
                >
                  Try Again 🔄
                </button>
                <button 
                  onClick={resetToHome}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-4 rounded-2xl transition-all active:scale-95"
                >
                  Back to Lessons 🏠
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <AITutor />

      {/* Footer Nav for Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-3 sm:hidden flex justify-around items-center z-40">
        <button onClick={resetToHome} className="flex flex-col items-center gap-1 text-blue-500">
          <span className="text-2xl">🏠</span>
          <span className="text-[10px] font-bold">Home</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <span className="text-2xl">🏆</span>
          <span className="text-[10px] font-bold">Leaderboard</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400">
          <span className="text-2xl">⚙️</span>
          <span className="text-[10px] font-bold">Profile</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
