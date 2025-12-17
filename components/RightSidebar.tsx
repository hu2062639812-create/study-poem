import React from 'react';
import { Heart, Gem, Flame } from 'lucide-react';
import { UserStats, LeaderboardUser } from '../types';
import { MOCK_LEADERBOARD } from '../constants';

interface RightSidebarProps {
  stats: UserStats;
}

const RightSidebar: React.FC<RightSidebarProps> = ({ stats }) => {
  return (
    <div className="hidden lg:flex flex-col w-80 p-6 h-screen sticky top-0 gap-8">
      {/* Top Stats */}
      <div className="flex justify-between items-center gap-4">
        <div className="flex items-center gap-2 group cursor-pointer">
          <img src="https://d35aaqx5ub95lt.cloudfront.net/images/icons/398e4298a3b39ce566050e5c041949ef.svg" className="w-7 h-7" alt="flags" /> 
           {/* Placeholder for language flag */}
        </div>
        
        <div className="flex items-center gap-1 text-brand-red font-bold">
          <Flame fill="currentColor" size={20} />
          <span>{stats.streak}</span>
        </div>

        <div className="flex items-center gap-1 text-brand-blue font-bold">
          <Gem fill="currentColor" size={20} />
          <span>{stats.gems}</span>
        </div>

        <div className="flex items-center gap-1 text-brand-red font-bold">
          <Heart fill="currentColor" size={20} />
          <span>{stats.hearts}</span>
        </div>
      </div>

      {/* Daily Tasks Panel */}
      <div className="border-2 border-stone-200 rounded-2xl p-4 bg-white">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-stone-700 text-lg">Daily tasks</h3>
        </div>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm font-bold text-stone-600 mb-1">
              <span>Earn 50 XP</span>
              <span>10/50</span>
            </div>
            <div className="h-3 w-full bg-stone-200 rounded-full overflow-hidden">
               <div className="h-full bg-brand-yellow w-[20%] rounded-full"></div>
            </div>
          </div>
          <button className="text-brand-blue font-bold text-sm uppercase hover:text-blue-400 transition-colors">
            Show All
          </button>
        </div>
      </div>

      {/* Leaderboard */}
      <div className="border-2 border-stone-200 rounded-2xl p-4 bg-white">
        <h3 className="font-bold text-stone-700 text-lg mb-4">The Charts</h3>
        <div className="space-y-2">
          {MOCK_LEADERBOARD.map((user, idx) => (
            <div 
              key={idx} 
              className={`flex items-center gap-3 p-2 rounded-xl ${user.isCurrentUser ? 'bg-blue-50 border-2 border-blue-200' : ''}`}
            >
              <span className={`font-bold w-6 text-center ${idx < 3 ? 'text-brand-yellow' : 'text-stone-400'}`}>
                {idx + 1}
              </span>
              <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full bg-stone-200" />
              <div className="flex-1">
                <p className={`text-sm font-bold ${user.isCurrentUser ? 'text-brand-blue' : 'text-stone-600'}`}>
                  {user.name}
                </p>
                <p className="text-xs text-stone-400">{user.xp} XP</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;