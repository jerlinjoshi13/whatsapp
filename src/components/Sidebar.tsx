import React from 'react';
import { MessageCircle, Settings, User, Video } from 'lucide-react';

interface SidebarProps {
  currentView: 'inbox' | 'settings' | 'profile' | 'reels';
  onViewChange: (view: 'inbox' | 'settings' | 'profile' | 'reels') => void;
  onShowReels: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange, onShowReels }) => {
  return (
    <div className="w-16 bg-gray-800 flex flex-col items-center py-4 space-y-4">
      <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
        <MessageCircle className="w-5 h-5 text-white" />
      </div>
      
      <div className="flex-1 flex flex-col space-y-4">
        <button
          onClick={() => onViewChange('inbox')}
          className={`p-3 rounded-lg transition-colors ${
            currentView === 'inbox' 
              ? 'bg-green-500 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          <MessageCircle className="w-5 h-5" />
        </button>
        
        <button
          onClick={() => onViewChange('reels')}
          className={`p-3 rounded-lg transition-colors ${
            currentView === 'reels' 
              ? 'bg-green-500 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          <Video className="w-5 h-5" />
        </button>
        
        <button
          onClick={() => onViewChange('profile')}
          className={`p-3 rounded-lg transition-colors ${
            currentView === 'profile' 
              ? 'bg-green-500 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          <User className="w-5 h-5" />
        </button>
        
        <button
          onClick={() => onViewChange('settings')}
          className={`p-3 rounded-lg transition-colors ${
            currentView === 'settings' 
              ? 'bg-green-500 text-white' 
              : 'text-gray-300 hover:bg-gray-700'
          }`}
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default Sidebar;