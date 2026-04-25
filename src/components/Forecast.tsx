/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { clsx } from 'clsx';
import { TrendingUp, ArrowRight } from 'lucide-react';
import { LiveChart } from './Charts';
import { DataPoint } from '../types';

interface ForecastProps {
  history: DataPoint[];
  isDarkMode: boolean;
}

export const Forecast: React.FC<ForecastProps> = ({ history, isDarkMode }) => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ForecastCard 
          title="GDP Growth" 
          value="2.4%" 
          target="Q3 2026" 
          confidence="High" 
          isDarkMode={isDarkMode} 
        />
        <ForecastCard 
          title="Inflation Rate" 
          value="3.1%" 
          target="Dec 2026" 
          confidence="Medium" 
          isDarkMode={isDarkMode} 
        />
        <ForecastCard 
          title="Market Volatility" 
          value="Low" 
          target="Next 30 Days" 
          confidence="High" 
          isDarkMode={isDarkMode} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <LiveChart data={history} title="Projected Throughput (ML Model V2)" />
        </div>
        <div className={clsx(
          "p-6 border shadow-sm flex flex-col justify-center gap-4",
          isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-gray-200"
        )}>
           <div className="w-12 h-12 bg-[#337ab7]/10 rounded-full flex items-center justify-center text-[#337ab7] mb-2">
             <TrendingUp size={24} />
           </div>
           <h4 className="text-sm font-bold uppercase tracking-widest text-slate-500">Analysis Summary</h4>
           <p className="text-[11px] leading-relaxed text-slate-400">
             Our predictive models indicate a 75% probability of continued expansion across the tech indices. Recent fiscal policy adjustments are expected to dampen volatility slightly over the coming weeks.
           </p>
           <button className="mt-4 flex items-center justify-between px-4 py-2 bg-[#1d334e] text-white text-[10px] font-bold uppercase tracking-widest rounded hover:bg-[#162a41] transition-colors">
              Read More Analysis
              <ArrowRight size={14} />
           </button>
        </div>
      </div>
    </div>
  );
};

function ForecastCard({ title, value, target, confidence, isDarkMode }: any) {
  return (
    <div className={clsx(
      "p-5 border shadow-sm group hover:border-[#337ab7] transition-all",
      isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-gray-200"
    )}>
      <div className="flex justify-between items-start mb-4">
        <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">{title}</span>
        <span className={clsx(
          "px-2 py-0.5 rounded text-[9px] font-black tracking-widest uppercase",
          confidence === 'High' ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400" : 
          "bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400"
        )}>{confidence} CONFIDENCE</span>
      </div>
      <div className="text-3xl font-bold tracking-tighter text-[#1d334e] dark:text-white mb-1">{value}</div>
      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
        Target: <span className="text-slate-400 font-medium">{target}</span>
      </div>
    </div>
  );
}
