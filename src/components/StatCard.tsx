/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Metric } from '../types';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface StatCardProps {
  metric: Metric;
}

export const StatCard: React.FC<StatCardProps> = ({ metric }) => {
  const isPositive = metric.trend === 'up';
  const isNegative = metric.trend === 'down';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-4 bg-white border border-gray-200 shadow-sm flex flex-col justify-between group hover:border-[#1d334e] transition-all dark:bg-slate-900 dark:border-slate-800"
      id={`stat-card-${metric.id}`}
    >
      <div className="flex justify-between items-start mb-2">
        <span className="text-[11px] font-bold text-[#1d334e] dark:text-blue-400 uppercase tracking-wider">{metric.label}</span>
        <div className={cn(
          "px-1.5 py-0.5 rounded text-[10px] font-black tracking-tighter",
          isPositive ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" : 
          isNegative ? "bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400" : "bg-slate-50 text-slate-600"
        )}>
          {isPositive ? '+' : ''}{metric.change}%
        </div>
      </div>
      
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-bold text-slate-900 dark:text-white tracking-tighter tabular-nums">
          {metric.unit === '$' ? `$${metric.value.toLocaleString()}` : metric.value.toLocaleString()}
        </span>
        <span className="text-[10px] font-bold text-slate-400 uppercase">{metric.unit !== '$' ? metric.unit : ''}</span>
      </div>

      <div className="mt-4 pt-3 border-t border-gray-100 dark:border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {isPositive ? (
            <TrendingUp size={12} className="text-emerald-500" />
          ) : isNegative ? (
            <TrendingDown size={12} className="text-rose-500" />
          ) : (
            <Minus size={12} className="text-slate-400" />
          )}
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
            {isPositive ? 'Expansion' : isNegative ? 'Contraction' : 'Stable'}
          </span>
        </div>
        <div className="w-12 h-4 overflow-hidden opacity-30 group-hover:opacity-100 transition-opacity">
          <div className="flex items-end gap-0.5 h-full">
            {[40, 70, 45, 90, 65].map((h, i) => (
              <div key={i} className="flex-1 bg-[#1d334e] dark:bg-blue-500" style={{ height: `${h}%` }}></div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
