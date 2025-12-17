import React, { useState, useEffect } from 'react';
import { X, Volume2, HelpCircle, Check } from 'lucide-react';
import { QuizQuestion } from '../types';
import { getGeminiExplanation } from '../services/geminiService';

interface QuizInterfaceProps {
  questions: QuizQuestion[];
  onComplete: () => void;
  onExit: () => void;
  updateStats: (correct: boolean) => void;
}

const QuizInterface: React.FC<QuizInterfaceProps> = ({ questions, onComplete, onExit, updateStats }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [selectedWords, setSelectedWords] = useState<string[]>([]); // For assemble type
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [aiExplanation, setAiExplanation] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = ((currentIndex) / questions.length) * 100;

  // Reset state on question change
  useEffect(() => {
    setSelectedOption(null);
    setSelectedWords([]);
    setStatus('idle');
    setAiExplanation(null);
  }, [currentIndex]);

  const handleCheck = () => {
    let isCorrect = false;

    if (currentQuestion.type === 'multiple-choice' || currentQuestion.type === 'fill-blank') {
      isCorrect = selectedOption === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === 'assemble') {
      isCorrect = JSON.stringify(selectedWords) === JSON.stringify(currentQuestion.correctAnswer);
    }

    if (isCorrect) {
      setStatus('correct');
      updateStats(true);
      const sound = new Audio('https://codeskulptor-demos.commondatastorage.googleapis.com/pang/pop.mp3'); 
      sound.volume = 0.5;
      sound.play().catch(() => {});
    } else {
      setStatus('wrong');
      updateStats(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const fetchAiHelp = async () => {
    setIsAiLoading(true);
    const result = await getGeminiExplanation(
        '静夜思', 
        `Explain the line "${currentQuestion.poemLine || currentQuestion.prompt}" and specifically answer: ${currentQuestion.prompt}`
    );
    setAiExplanation(result);
    setIsAiLoading(false);
  };

  // Render Functions based on type
  const renderQuestionContent = () => {
    switch (currentQuestion.type) {
        case 'multiple-choice':
        case 'fill-blank':
            return (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-lg mt-8">
                    {currentQuestion.options.map((opt, idx) => (
                        <button
                            key={idx}
                            onClick={() => status === 'idle' && setSelectedOption(opt)}
                            className={`
                                p-4 rounded-2xl border-2 border-b-4 text-lg font-bold transition-all
                                ${selectedOption === opt 
                                    ? 'bg-blue-100 border-brand-blue text-brand-blue' 
                                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'}
                            `}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
            );
        case 'assemble':
            return (
                <div className="w-full max-w-2xl mt-8">
                     {/* Answer Area */}
                    <div className="flex flex-wrap gap-2 min-h-[60px] border-b-2 border-stone-200 mb-8 p-2">
                        {selectedWords.map((word, idx) => (
                            <button 
                                key={`sel-${idx}`}
                                onClick={() => {
                                    if(status !== 'idle') return;
                                    setSelectedWords(prev => prev.filter((_, i) => i !== idx));
                                }}
                                className="px-4 py-2 bg-white rounded-xl border-2 border-b-4 border-stone-200 text-stone-700 font-bold shadow-sm"
                            >
                                {word}
                            </button>
                        ))}
                    </div>

                    {/* Options Bank */}
                    <div className="flex flex-wrap gap-3 justify-center">
                        {currentQuestion.options.map((word, idx) => {
                            const isUsed = selectedWords.filter(w => w === word).length >= currentQuestion.options.filter(w => w === word).length;
                            // Simplistic duplication check logic for demo
                            const actuallyUsed = selectedWords.includes(word);
                            
                            return (
                            <button
                                key={idx}
                                disabled={actuallyUsed}
                                onClick={() => setSelectedWords(prev => [...prev, word])}
                                className={`
                                    px-4 py-2 rounded-xl border-2 border-b-4 text-lg font-bold transition-all
                                    ${actuallyUsed
                                        ? 'bg-stone-200 border-stone-200 text-transparent pointer-events-none'
                                        : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50 active:translate-y-[2px] active:border-b-2'}
                                `}
                            >
                                {word}
                            </button>
                        )})}
                    </div>
                </div>
            );
        default: return null;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white max-w-4xl mx-auto shadow-2xl overflow-hidden relative">
      {/* Header */}
      <div className="px-6 py-6 flex items-center justify-between gap-4">
        <button onClick={onExit} className="text-stone-300 hover:text-stone-400">
            <X size={28} />
        </button>
        <div className="flex-1 h-4 bg-stone-100 rounded-full overflow-hidden">
            <div 
                className="h-full bg-brand-green transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
            ></div>
        </div>
        <div className="text-brand-red font-bold flex items-center gap-1">
            <span className="text-xl">❤️</span> 5
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 md:px-16 pb-32 flex flex-col items-center">
        <h2 className="text-2xl md:text-3xl font-bold text-stone-700 mt-4 mb-8 text-center leading-relaxed">
            {currentQuestion.prompt}
        </h2>

        {currentQuestion.poemLine && (
            <div className="mb-8 flex items-center gap-4 bg-stone-50 p-4 rounded-xl border-2 border-stone-100">
                 <button className="bg-brand-blue text-white p-3 rounded-xl shadow-sm hover:bg-blue-400">
                    <Volume2 size={24} />
                 </button>
                 <div className="text-xl md:text-2xl poem-text text-stone-800">
                    {currentQuestion.poemLine}
                 </div>
            </div>
        )}

        {renderQuestionContent()}
      </div>

      {/* Footer / Feedback Area */}
      <div className={`
        fixed bottom-0 w-full max-w-4xl border-t-2 p-4 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4 transition-colors duration-300
        ${status === 'correct' ? 'bg-green-100 border-green-200' : 
          status === 'wrong' ? 'bg-red-100 border-red-200' : 'bg-white border-stone-200'}
      `}>
        {status === 'idle' ? (
             <div className="w-full flex justify-between items-center">
                <button 
                    onClick={fetchAiHelp}
                    className="flex items-center gap-2 text-stone-500 font-bold hover:bg-stone-100 px-4 py-2 rounded-xl transition-colors"
                >
                    <HelpCircle size={20} />
                    {isAiLoading ? 'Asking Scholar...' : 'Ask AI Explain'}
                </button>
                {aiExplanation && (
                    <div className="absolute bottom-24 left-4 right-4 bg-white p-4 rounded-xl border-2 border-stone-200 shadow-xl z-50 text-sm text-stone-600">
                        <div className="font-bold mb-1 text-brand-purple">Scholar Says:</div>
                        {aiExplanation}
                        <button onClick={() => setAiExplanation(null)} className="absolute top-2 right-2"><X size={16}/></button>
                    </div>
                )}
                <button 
                    onClick={handleCheck}
                    disabled={(!selectedOption && selectedWords.length === 0)}
                    className={`
                        flex-1 md:flex-none md:w-40 py-3 rounded-2xl font-extrabold uppercase tracking-wide text-white transition-all
                        ${(!selectedOption && selectedWords.length === 0) 
                            ? 'bg-stone-300 cursor-not-allowed' 
                            : 'bg-brand-green shadow-[0_4px_0_0_#46a302] active:translate-y-[4px] active:shadow-none hover:bg-green-500'}
                    `}
                >
                    Check
                </button>
             </div>
        ) : (
            <>
                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center bg-white ${status === 'correct' ? 'text-brand-green' : 'text-brand-red'}`}>
                        {status === 'correct' ? <Check size={40} strokeWidth={4} /> : <X size={40} strokeWidth={4} />}
                    </div>
                    <div>
                        <h3 className={`text-2xl font-extrabold ${status === 'correct' ? 'text-brand-green' : 'text-brand-red'}`}>
                            {status === 'correct' ? 'Excellent!' : 'Correct solution:'}
                        </h3>
                        {status === 'wrong' && (
                            <p className="text-red-800 font-medium">
                                {Array.isArray(currentQuestion.correctAnswer) 
                                    ? currentQuestion.correctAnswer.join('') 
                                    : currentQuestion.correctAnswer}
                            </p>
                        )}
                    </div>
                </div>
                
                <button 
                    onClick={handleNext}
                    className={`
                        w-full md:w-40 py-3 rounded-2xl font-extrabold uppercase tracking-wide text-white transition-all
                        ${status === 'correct' 
                            ? 'bg-brand-green shadow-[0_4px_0_0_#46a302] hover:bg-green-500' 
                            : 'bg-brand-red shadow-[0_4px_0_0_#ea2b2b] hover:bg-red-500'}
                        active:translate-y-[4px] active:shadow-none
                    `}
                >
                    Continue
                </button>
            </>
        )}
      </div>
    </div>
  );
};

export default QuizInterface;