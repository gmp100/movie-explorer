import React from 'react';
import { Search, Heart, Film } from 'lucide-react';

const Navigation = ({ currentView, onViewChange, favoritesCount }) => {
  const navItems = [
    {
      id: 'search',
      label: 'Search',
      icon: Search,
      count: null,
    },
    {
      id: 'favorites',
      label: 'Favorites',
      icon: Heart,
      count: favoritesCount,
    },
  ];

  return (
    <nav className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl">
            <Film className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">Movie Explorer</h1>
            <p className="text-gray-400 text-sm">Discover your next favorite film</p>
          </div>
        </div>
      </div>

      <div className="flex space-x-1 bg-white/10 backdrop-blur-md p-1 rounded-2xl border border-white/20">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex items-center space-x-2 px-4 py-3 rounded-xl transition-all duration-200 flex-1 justify-center ${
                isActive
                  ? 'bg-white text-gray-900 shadow-lg'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
              {item.count !== null && item.count > 0 && (
                <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                  isActive 
                    ? 'bg-purple-600 text-white' 
                    : 'bg-purple-500/30 text-purple-200'
                }`}>
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default Navigation;