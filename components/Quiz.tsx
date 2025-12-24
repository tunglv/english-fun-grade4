
import React, { useState } from 'react';
import { Question } from '../types';

interface QuizProps {
  questions: Question[];
  onFinish: (score: number) => void;
  onCancel: () => void;
}

const Quiz: React.FC<QuizProps> = ({ questions, onFinish, onCancel }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIndex];

  const handleNext = () => {
    if (selectedOption === currentQuestion.correctAnswer) {
      setScore(s => s + 1);
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      const finalScore = selectedOption === currentQuestion.correctAnswer ? score + 1 : score;
      onFinish(finalScore);
    }
  };

  const handleOptionSelect = (index: number) => {
    if (showExplanation) return;
    setSelectedOption(index);
    setShowExplanation(true);
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-blue-600">English Quiz ✏️</h2>
        <button onClick={onCancel} className="text-gray-400 hover:text-red-500 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>

      <div className="mb-6">
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div 
            className="bg-blue-500 h-3 rounded-full transition-all duration-500" 
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-right text-sm text-gray-500 mt-1">Question {currentIndex + 1} of {questions.length}</p>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-6">
          {currentQuestion.text}
        </h3>
        
        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            let buttonClass = "w-full p-4 text-left rounded-2xl border-2 transition-all flex items-center justify-between ";
            
            if (showExplanation) {
              if (idx === currentQuestion.correctAnswer) {
                buttonClass += "border-green-500 bg-green-50 text-green-700";
              } else if (idx === selectedOption) {
                buttonClass += "border-red-500 bg-red-50 text-red-700";
              } else {
                buttonClass += "border-gray-100 text-gray-400";
              }
            } else {
              buttonClass += selectedOption === idx 
                ? "border-blue-500 bg-blue-50 text-blue-700" 
                : "border-gray-200 hover:border-blue-200 text-gray-700";
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                disabled={showExplanation}
                className={buttonClass}
              >
                <span className="flex items-center">
                  <span className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center mr-3 font-bold">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option}
                </span>
                {showExplanation && idx === currentQuestion.correctAnswer && (
                  <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {showExplanation && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-2xl mb-8 animate-in slide-in-from-bottom-2 duration-300">
          <p className="text-sm text-yellow-800">
            <span className="font-bold">Explanation: </span>
            {currentQuestion.explanation}
          </p>
        </div>
      )}

      <button
        onClick={handleNext}
        disabled={!showExplanation}
        className={`w-full py-4 rounded-2xl font-bold text-white transition-all transform active:scale-95 ${
          showExplanation ? 'bg-blue-500 hover:bg-blue-600' : 'bg-gray-300 cursor-not-allowed'
        }`}
      >
        {currentIndex === questions.length - 1 ? 'Finish Quiz 🎉' : 'Next Question ➡️'}
      </button>
    </div>
  );
};

export default Quiz;
