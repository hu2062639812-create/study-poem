import React from 'react';
import { Star, Lock, Check } from 'lucide-react';
import { LessonNode } from '../types';
import { LESSON_PATH } from '../constants';

interface LessonPathProps {
  onStartLesson: (lessonId: string) => void;
}

const LessonPath: React.FC<LessonPathProps> = ({ onStartLesson }) => {
  return (
    <div className="flex-1 max-w-2xl mx-auto py-12 px-4 pb-32">
        {/* Header Unit Info */}
        <div className="mb-12 bg-brand-green text-white p-6 rounded-2xl flex items-center justify-between shadow-[0_4px_0_0_#46a302]">
            <div>
                <h2 className="text-xl font-extrabold uppercase mb-1">Unit 1</h2>
                <p className="text-green-100 font-medium">Introduction to Tang Poetry</p>
            </div>
            <button className="bg-white text-brand-green px-4 py-2 rounded-xl font-bold uppercase text-sm shadow-sm hover:bg-green-50 transition-colors">
                Guidebook
            </button>
        </div>

      <div className="flex flex-col items-center space-y-4 relative">
        {/* SVG Path line could go here, but simple flex spacing works for now */}
        
        {LESSON_PATH.map((node, index) => {
            // Calculate horizontal offset for winding path effect
            let translateX = 'translate-x-0';
            if (node.position === 'left') translateX = '-translate-x-16';
            if (node.position === 'right') translateX = 'translate-x-16';

            const isLocked = node.status === 'locked';
            const isCompleted = node.status === 'completed';
            const isActive = node.status === 'active';

            // Dynamic colors based on status
            let bgColor = 'bg-stone-200';
            let iconColor = 'text-stone-400';
            let shadowColor = '#e5e7eb';
            let yOffset = 'translate-y-0';

            if (isCompleted) {
                bgColor = 'bg-brand-yellow';
                iconColor = 'text-white';
                shadowColor = '#e5b200';
            } else if (isActive) {
                bgColor = 'bg-brand-green';
                iconColor = 'text-white';
                shadowColor = '#46a302';
            }

          return (
            <div key={node.id} className={`relative z-10 ${translateX}`}>
              <button
                disabled={isLocked}
                onClick={() => !isLocked && onStartLesson(node.id)}
                className={`
                    w-20 h-20 rounded-full flex items-center justify-center text-3xl
                    transition-all duration-150 transform active:translate-y-[4px] active:shadow-none
                    ${bgColor} ${iconColor}
                `}
                style={{
                    boxShadow: isLocked ? 'none' : `0 6px 0 0 ${shadowColor}`,
                }}
              >
                {isLocked ? <Lock size={28} className="opacity-50" /> : 
                 isCompleted ? <Check size={32} strokeWidth={4} /> :
                 <span>{node.icon}</span>
                }
              </button>

              {/* Floating Star Progress for active/completed */}
              {!isLocked && (
                 <div className="absolute -top-2 -right-2 flex">
                    {[...Array(3)].map((_, i) => (
                        <Star 
                            key={i} 
                            size={14} 
                            fill={i < node.stars ? "#ffc800" : "#e5e7eb"} 
                            className="text-yellow-500"
                            strokeWidth={0}
                        />
                    ))}
                 </div>
              )}
              
              {isActive && (
                <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-lg border-2 border-stone-200 text-stone-600 font-bold text-sm whitespace-nowrap shadow-sm animate-bounce">
                    START
                    <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-t-2 border-l-2 border-stone-200 transform rotate-45"></div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      
      {/* Floating Character */}
      <div className="fixed bottom-10 left-10 hidden md:block w-32 animate-pulse">
        {/* Placeholder for a cute mascot character */}
        <img src="https://picsum.photos/128/128?random=99" className="rounded-full shadow-lg border-4 border-white" alt="Character" />
      </div>
    </div>
  );
};

export default LessonPath;