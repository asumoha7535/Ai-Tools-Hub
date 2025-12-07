import React from 'react';
import { ToolCategory, PricingModel } from '../types';
import { motion } from 'framer-motion';

interface FilterBarProps {
  selectedCategories: ToolCategory[];
  onToggleCategory: (category: ToolCategory) => void;
  selectedPricing: PricingModel[];
  onTogglePricing: (pricing: PricingModel) => void;
  totalCount: number;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  selectedCategories,
  onToggleCategory,
  selectedPricing,
  onTogglePricing,
  totalCount
}) => {
  return (
    <div className="sticky top-16 z-40 py-4 bg-slate-50/90 dark:bg-dark-950/90 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        
        {/* Categories */}
        <div className="flex flex-wrap items-center gap-2">
           <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-2">
            Categories:
          </span>
          {Object.values(ToolCategory).map((category) => {
            const isSelected = selectedCategories.includes(category);
            return (
              <motion.button
                key={category}
                whileTap={{ scale: 0.95 }}
                onClick={() => onToggleCategory(category)}
                className={`px-3 py-1.5 rounded-full text-sm font-medium transition-all duration-200 border ${
                  isSelected
                    ? 'bg-primary-50 dark:bg-primary-900/30 border-primary-200 dark:border-primary-700 text-primary-700 dark:text-primary-300 shadow-sm'
                    : 'bg-white dark:bg-dark-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-dark-700'
                }`}
              >
                {category}
              </motion.button>
            );
          })}
        </div>

        {/* Pricing & Count Row */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-2">
              Pricing:
            </span>
            {Object.values(PricingModel).map((price) => {
              const isSelected = selectedPricing.includes(price);
              return (
                <button
                  key={price}
                  onClick={() => onTogglePricing(price)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors border ${
                    isSelected
                      ? 'bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900 border-transparent'
                      : 'bg-transparent border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-slate-400'
                  }`}
                >
                  {price}
                </button>
              );
            })}
          </div>

          <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            Showing {totalCount} tools
          </div>
        </div>
      </div>
    </div>
  );
};