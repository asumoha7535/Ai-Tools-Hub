import React from 'react';
import { Tool } from '../types';
import { ToolCard } from './ToolCard';
import { motion, AnimatePresence } from 'framer-motion';

interface ToolGridProps {
  tools: Tool[];
  isLoading?: boolean;
}

const SkeletonCard = () => (
  <div className="h-full bg-white dark:bg-dark-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 animate-pulse">
    <div className="flex gap-4 mb-4">
      <div className="w-14 h-14 bg-slate-200 dark:bg-slate-700 rounded-xl" />
      <div className="flex-1 space-y-2 py-1">
        <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-1/3" />
        <div className="h-5 bg-slate-200 dark:bg-slate-700 rounded w-3/4" />
      </div>
    </div>
    <div className="space-y-2 mb-6">
      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-full" />
      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6" />
      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-4/6" />
    </div>
    <div className="flex gap-2 mb-4">
      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16" />
      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-20" />
    </div>
    <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-between">
      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-16" />
      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-12" />
    </div>
  </div>
);

export const ToolGrid: React.FC<ToolGridProps> = ({ tools, isLoading }) => {
  
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
        {[...Array(8)].map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (tools.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="p-6 bg-slate-100 dark:bg-dark-800/50 rounded-full mb-6">
          <svg className="w-10 h-10 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">No tools found</h3>
        <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-sm mx-auto">
          Try adjusting your search terms or use the <strong>Deep Search</strong> button to search the entire web.
        </p>
      </div>
    );
  }

  return (
    <motion.div 
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20"
      layout
    >
      <AnimatePresence mode="popLayout">
        {tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
};