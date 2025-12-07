import React, { useState } from 'react';
import { ExternalLink, Sparkles, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { Tool, PricingModel } from '../types';

interface ToolCardProps {
  tool: Tool;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool }) => {
  const [imgError, setImgError] = useState(false);

  // Fallback logo if favicon fails
  const fallbackLogo = `https://ui-avatars.com/api/?name=${encodeURIComponent(tool.name)}&background=6366f1&color=fff&size=128&font-size=0.5`;

  const getPricingColor = (pricing: PricingModel) => {
    switch (pricing) {
      case PricingModel.Free: return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20';
      case PricingModel.Paid: return 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20';
      default: return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col h-full bg-white/70 dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl border border-white/40 dark:border-slate-700/50 shadow-xl shadow-slate-200/50 dark:shadow-black/40 overflow-hidden"
    >
      {/* Decorative Gradient Blob on Hover */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary-500/20 rounded-full blur-3xl group-hover:bg-primary-500/30 transition-colors duration-500" />
      
      <div className="relative p-6 flex flex-col h-full z-10">
        <div className="flex items-start justify-between mb-4">
          {/* Logo Container */}
          <div className="relative p-0.5 rounded-2xl bg-gradient-to-br from-white to-slate-100 dark:from-slate-800 dark:to-slate-900 shadow-md ring-1 ring-black/5 dark:ring-white/10 group-hover:scale-105 transition-transform duration-300">
             <img 
              src={imgError ? fallbackLogo : tool.logo} 
              alt={`${tool.name} icon`} 
              className="w-12 h-12 rounded-xl object-contain p-1"
              onError={() => setImgError(true)}
            />
          </div>
          
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide border ${getPricingColor(tool.pricing)}`}>
            {tool.pricing}
          </span>
        </div>

        <div className="mb-3">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-tight mb-1 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
            {tool.name}
          </h3>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide flex items-center gap-1">
             <span className="w-1.5 h-1.5 rounded-full bg-primary-500" />
             {tool.category}
          </p>
        </div>

        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6 line-clamp-3">
          {tool.description}
        </p>

        <div className="mt-auto pt-4 border-t border-slate-200/60 dark:border-slate-700/60">
          <div className="flex flex-wrap gap-2 mb-4">
            {tool.features.map((feature, idx) => (
              <span key={idx} className="text-[10px] px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700">
                {feature}
              </span>
            ))}
          </div>
          
          <a
            href={tool.website}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-sm hover:bg-primary-600 dark:hover:bg-primary-200 transition-all shadow-lg shadow-slate-900/20"
          >
            <Globe size={16} />
            Visit Website
          </a>
        </div>
      </div>
    </motion.div>
  );
};