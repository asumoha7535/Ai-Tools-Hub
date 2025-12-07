import React from 'react';
import { Search, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  searchTerm: string;
  onSearch: (value: string) => void;
  onAiSearch: (query: string) => void;
  isAiMode: boolean;
}

export const Hero: React.FC<HeroProps> = ({ searchTerm, onSearch, onAiSearch }) => {
  
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && searchTerm.trim()) {
      onAiSearch(searchTerm);
    }
  };

  return (
    <section className="relative pt-32 pb-6 overflow-hidden">
      <div className="relative max-w-4xl mx-auto px-4 text-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-900/30 border border-indigo-100 dark:border-indigo-800 text-xs font-bold text-indigo-600 dark:text-indigo-300 mb-6 uppercase tracking-wider">
            <Sparkles size={12} className="text-indigo-500" />
            Live Web Search Enabled
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 dark:text-white mb-6">
            Discover <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">Real-Time</span><br />
            AI Tools
          </h1>
          
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-10 max-w-xl mx-auto">
            Search for anything (e.g., "tools for accountants" or "free video generators"). We fetch the latest data from the web instantly.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative max-w-2xl mx-auto"
        >
          <div className="relative group">
             <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full opacity-30 group-hover:opacity-60 blur-lg transition duration-500" />
             
             <div className="relative flex items-center bg-white dark:bg-slate-900 rounded-full shadow-2xl p-2 pr-2 border border-slate-200 dark:border-slate-700">
                <Search className="ml-4 text-slate-400" size={24} />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => onSearch(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Describe what you need..."
                  className="w-full bg-transparent border-none focus:ring-0 text-slate-900 dark:text-white placeholder-slate-400 text-lg py-3 px-4"
                />
                <button
                  onClick={() => onAiSearch(searchTerm)}
                  className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-3 rounded-full font-bold hover:opacity-90 transition-opacity"
                >
                  Search
                </button>
             </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {['Best coding assistants', 'Free image generators', 'AI for marketing', 'Voice cloning'].map((term) => (
              <button
                key={term}
                onClick={() => {
                  onSearch(term);
                  onAiSearch(term);
                }}
                className="text-xs font-medium px-4 py-2 rounded-full bg-white/50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 transition-colors text-slate-600 dark:text-slate-400"
              >
                {term}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};