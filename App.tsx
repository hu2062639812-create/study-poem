import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import RightSidebar from './components/RightSidebar';
import LessonPath from './components/LessonPath';
import QuizInterface from './components/QuizInterface';
import LoginScreen from './components/LoginScreen';
import { ViewState, UserStats } from './types';
import { SAMPLE_QUIZ } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>(ViewState.LOGIN);
  const [activeTab, setActiveTab] = useState('study');
  const [userStats, setUserStats] = useState<UserStats>({
    hearts: 5,
    gems: 500,
    streak: 3,
    xp: 0,
  });

  const startLesson = (lessonId: string) => {
    // In a real app, fetch questions for this specific ID
    console.log(`Starting lesson ${lessonId}`);
    setView(ViewState.QUIZ);
  };

  const handleQuizComplete = () => {
    setUserStats(prev => ({
        ...prev,
        gems: prev.gems + 15,
        xp: prev.xp + 20,
    }));
    setView(ViewState.DASHBOARD);
  };

  const updateQuizStats = (correct: boolean) => {
    if (correct) {
        setUserStats(prev => ({ ...prev, xp: prev.xp + 5 }));
    } else {
        // Heart mechanism not fully enforced for demo simplicity
        setUserStats(prev => ({ ...prev, hearts: Math.max(0, prev.hearts - 1) }));
    }
  };

  // Render view logic
  if (view === ViewState.LOGIN) {
    return <LoginScreen onLogin={() => setView(ViewState.DASHBOARD)} />;
  }

  if (view === ViewState.QUIZ) {
    return (
        <QuizInterface 
            questions={SAMPLE_QUIZ} 
            onComplete={handleQuizComplete}
            onExit={() => setView(ViewState.DASHBOARD)}
            updateStats={updateQuizStats}
        />
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex justify-center">
        {activeTab === 'study' ? (
            <LessonPath onStartLesson={startLesson} />
        ) : (
            <div className="flex flex-col items-center justify-center h-full text-stone-400">
                <div className="text-6xl mb-4">🚧</div>
                <h2 className="text-2xl font-bold uppercase">Section under construction</h2>
            </div>
        )}
      </main>

      <RightSidebar stats={userStats} />

      {/* Mobile Bottom Nav (Optional for responsive completeness) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-stone-200 p-4 flex justify-around z-40">
        <button onClick={() => setActiveTab('study')} className={activeTab === 'study' ? 'text-brand-blue' : 'text-stone-400'}>Study</button>
        <button onClick={() => setActiveTab('task')} className={activeTab === 'task' ? 'text-brand-blue' : 'text-stone-400'}>Task</button>
        <button onClick={() => setActiveTab('store')} className={activeTab === 'store' ? 'text-brand-blue' : 'text-stone-400'}>Store</button>
      </div>
    </div>
  );
};

export default App;