import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = ({ className = '' }) => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      type="button"
      aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
      className={`relative inline-flex items-center justify-center w-10 h-10 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 ${
        isDark
          ? 'bg-zinc-800/80 text-amber-400 hover:bg-zinc-700 border border-zinc-700/60'
          : 'bg-gray-100 text-zinc-800 hover:bg-gray-200 border border-gray-300'
      } ${className}`}
    >
      {isDark ? (
        <Sun className="w-5 h-5 transform rotate-0 hover:rotate-45 transition-transform duration-300" />
      ) : (
        <Moon className="w-5 h-5 transform rotate-0 hover:-rotate-12 transition-transform duration-300" />
      )}
    </button>
  );
};

export default ThemeToggle;
