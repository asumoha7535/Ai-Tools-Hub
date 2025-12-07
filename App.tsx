import React, { useState, useEffect, useMemo } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FilterBar } from './components/FilterBar';
import { ToolGrid } from './components/ToolGrid';
import { useDarkMode } from './hooks/useDarkMode';
import { ToolCategory, PricingModel, Tool } from './types';
import { searchAiTools, getTrendingTools, getApiKeyStatus } from './services/gemini';
import { Sparkles, RefreshCw, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

function App() {
  const { isDark, toggle } = useDarkMode();
  
  // App State
  const [tools, setTools] = useState<Tool[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [lastExecutedQuery, setLastExecutedQuery] = useState('Trending Tools');
  const [selectedCategories, setSelectedCategories] = useState<ToolCategory[]>([]);
  const [selectedPricing, setSelectedPricing] = useState<PricingModel[]>([]);

  // Initial Fetch (Trending Tools)
  useEffect(() => {
    fetchInitialTools();
  }, []);

  const fetchInitialTools = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const trending = await getTrendingTools();
      setTools(trending);
    } catch (err: any) {
      const errorMsg = err?.message || "Failed to load trending tools. Please try again.";
      console.error("Fetch error:", err);
      
      // Check if it's an API key error and provide helpful message
      if (errorMsg.includes('API key') || errorMsg.includes('invalid')) {
        const keyStatus = getApiKeyStatus();
        setError(`⚠️ ${keyStatus.message}. Please add your GEMINI_API_KEY to .env.local and restart the server.`);
      } else {
        setError(errorMsg);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Search
  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setLastExecutedQuery(query);
    setTools([]); // Clear current view to show loading state

    try {
      const results = await searchAiTools(query);
      if (results.length === 0) {
        setError("No tools found for that query. Try something more general.");
      } else {
        setTools(results);
      }
    } catch (err: any) {
      const errorMsg = err?.message || "Could not perform search. Please check your connection.";
      console.error("Search error:", err);
      
      // Check if it's an API key error and provide helpful message
      if (errorMsg.includes('API key') || errorMsg.includes('invalid')) {
        const keyStatus = getApiKeyStatus();
        setError(`⚠️ ${keyStatus.message}. Please add your GEMINI_API_KEY to .env.local and restart the server.`);
      } else {
        setError(errorMsg);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle Filters
  const handleToggleCategory = (category: ToolCategory) => {
    setSelectedCategories(prev => prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]);
  };

  const handleTogglePricing = (pricing: PricingModel) => {
    setSelectedPricing(prev => prev.includes(pricing) ? prev.filter(p => p !== pricing) : [...prev, pricing]);
  };

  // Filter Logic (Client-side filtering of the API results)
  const filteredTools = useMemo(() => {
    return tools.filter(tool => {
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(tool.category);
      const matchesPricing = selectedPricing.length === 0 || selectedPricing.includes(tool.pricing);
      
      return matchesCategory && matchesPricing;
    });
  }, [tools, selectedCategories, selectedPricing]);

  return (
    <div className="min-h-screen transition-colors duration-300 flex flex-col font-sans">
      <Header 
        isDark={isDark} 
        toggleTheme={toggle} 
        searchTerm={searchQuery}
        onSearch={(val) => {
          setSearchQuery(val);
          if (val.trim()) {
            handleSearch(val);
          }
        }}
      />
      
      <main className="flex-grow relative z-10">
        <Hero 
          searchTerm={searchQuery} 
          onSearch={setSearchQuery}
          onAiSearch={handleSearch}
          isAiMode={true}
        />
        
        {/* Status Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3"
              >
                <div className={`p-2.5 rounded-xl text-white shadow-lg ${isLoading ? 'bg-slate-400' : 'bg-gradient-to-br from-indigo-500 to-purple-600'}`}>
                   {isLoading ? <RefreshCw size={20} className="animate-spin" /> : <Sparkles size={20} />}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    {isLoading ? 'Scanning the web...' : 'Live Results'}
                    {!isLoading && <span className="px-2 py-0.5 rounded-full bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold border border-green-200 dark:border-green-800">Updated Now</span>}
                  </h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Source: <span className="font-semibold text-slate-700 dark:text-slate-300">{lastExecutedQuery}</span> via Google Search
                  </p>
                </div>
              </motion.div>
           </div>

           {error && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-3 text-red-700 dark:text-red-300 mb-6">
                <AlertCircle size={20} />
                <p>{error}</p>
                <button onClick={() => fetchInitialTools()} className="ml-auto text-sm font-bold underline hover:no-underline">Retry</button>
              </motion.div>
            )}
        </div>

        <FilterBar 
          selectedCategories={selectedCategories}
          onToggleCategory={handleToggleCategory}
          selectedPricing={selectedPricing}
          onTogglePricing={handleTogglePricing}
          totalCount={filteredTools.length}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 mb-20">
           <ToolGrid tools={filteredTools} isLoading={isLoading} />
        </div>
      </main>

      <footer className="relative z-10 bg-white/40 dark:bg-dark-950/40 backdrop-blur-md border-t border-slate-200/50 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-500 dark:text-slate-400">
            © 2025 AI Tools Hub • Powered by <strong className="text-indigo-600 dark:text-indigo-400">Gemini 2.5</strong> & Google Search
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;