import React from 'react';
import { Home, ClipboardList, Store, FolderOpen, BookOpen } from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { name: 'Study', icon: Home, id: 'study' },
    { name: 'Task', icon: ClipboardList, id: 'task' },
    { name: 'Store', icon: Store, id: 'store' },
    { name: 'Files', icon: FolderOpen, id: 'files' },
    { name: 'Guide', icon: BookOpen, id: 'guide' },
  ];

  return (
    <div className="hidden md:flex flex-col w-64 border-r-2 border-stone-200 h-screen sticky top-0 bg-white/50 backdrop-blur-sm p-4">
      <div className="mb-8 px-4 flex items-center gap-2">
         {/* Logo simulation */}
         <div className="font-serif text-3xl font-bold text-stone-800 tracking-widest border-2 border-stone-800 p-1 rounded-md">
            易学
         </div>
         <span className="text-xs text-stone-500 font-bold uppercase tracking-wide">Make learning simple</span>
      </div>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl uppercase font-bold tracking-wider transition-all duration-200 ${
                isActive
                  ? 'bg-blue-100 text-brand-blue border-2 border-brand-blue'
                  : 'text-stone-500 hover:bg-stone-100 border-2 border-transparent'
              }`}
            >
              <item.icon size={24} strokeWidth={isActive ? 2.5 : 2} />
              {item.name}
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;