import React, { useState } from 'react';
import { Search, Command } from 'lucide-react';

export const SearchBar = ({ onSearch, placeholder = 'Search AI tools, courses, roadmaps (Cmd + K)...' }) => {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    setQuery(e.target.value);
    if (onSearch) onSearch(e.target.value);
  };

  return (
    <div className="relative w-full max-w-md">
      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
        <Search className="w-4 h-4" />
      </div>
      <input
        type="text"
        value={query}
        onChange={handleChange}
        placeholder={placeholder}
        className="w-full glass-input rounded-full pl-10 pr-12 py-2 text-sm text-slate-200 placeholder-slate-400 border border-white/10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
      />
      <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 px-2 py-0.5 rounded bg-slate-800/80 border border-white/10 text-[10px] text-slate-400 font-mono">
        <Command className="w-3 h-3" />
        <span>K</span>
      </div>
    </div>
  );
};
