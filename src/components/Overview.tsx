/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Filter, RefreshCw } from 'lucide-react';
import { clsx } from 'clsx';
import { StatCard } from './StatCard';
import { LiveChart, DistributionChart } from './Charts';
import { categories } from '../utils/mock-data';
import { DashboardState } from '../types';

interface OverviewProps {
  state: DashboardState;
  isLive: boolean;
  onLiveToggle: () => void;
  isDarkMode: boolean;
}

export const Overview: React.FC<OverviewProps> = ({ state, isLive, onLiveToggle, isDarkMode }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredHistory = activeCategory === 'All' 
    ? state.history 
    : state.history.filter(h => h.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <section className="flex flex-wrap items-center justify-between gap-4 py-2 border-b border-gray-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mr-2 flex items-center gap-1.5">
            <Filter size={12} />
            Filter by:
          </div>
          <div className="flex gap-1 overflow-x-auto">
            <FilterChip 
              label="All Regions" 
              active={activeCategory === 'All'} 
              onClick={() => setActiveCategory('All')}
              isDarkMode={isDarkMode}
            />
            {categories.map(cat => (
              <React.Fragment key={cat}>
                <FilterChip 
                  label={cat} 
                  active={activeCategory === cat} 
                  onClick={() => setActiveCategory(cat)}
                  isDarkMode={isDarkMode}
                />
              </React.Fragment>
            ))}
          </div>
        </div>

        <button 
          onClick={onLiveToggle}
          className={clsx(
            "flex items-center gap-2 px-3 py-1.5 rounded transition-all text-[10px] font-black tracking-widest border",
            isLive 
              ? "bg-[#1d334e] text-white border-[#1d334e]"
              : "bg-white text-slate-400 border-gray-200 dark:bg-slate-800 dark:border-slate-700 hover:bg-slate-50"
          )}
        >
          <RefreshCw size={14} className={isLive ? "animate-spin-slow" : ""} />
          {isLive ? "REAL-TIME FEED" : "PAUSED"}
        </button>
      </section>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        <div className="md:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {state.metrics.map(metric => (
            <StatCard key={metric.id} metric={metric} />
          ))}
        </div>

        <div className="md:col-span-4">
          <LiveChart data={filteredHistory} title={`Throughput Trend: ${activeCategory}`} />
        </div>
        
        <div className="md:col-span-2">
          <DistributionChart data={state.history} onBarClick={(category) => setActiveCategory(category)} />
        </div>
      </div>
    </div>
  );
};

function FilterChip({ label, active, onClick, isDarkMode }: { label: string, active: boolean, onClick: () => void, isDarkMode: boolean }) {
  return (
    <button 
      onClick={onClick}
      className={clsx(
        "px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider transition-all border",
        active 
          ? "bg-[#337ab7] border-[#337ab7] text-white" 
          : (isDarkMode ? "bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200" : "bg-white border-gray-200 text-slate-500 hover:border-[#337ab7] hover:text-[#337ab7]")
      )}
    >
      {label}
    </button>
  );
}
