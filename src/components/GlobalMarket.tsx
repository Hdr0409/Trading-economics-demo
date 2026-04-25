/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Globe, Shield, Zap, Server } from 'lucide-react';
import { StatCard } from './StatCard';
import { LiveChart } from './Charts';
import { DataPoint, Metric } from '../types';
import { clsx } from 'clsx';

interface GlobalMarketProps {
  history: DataPoint[];
  isDarkMode: boolean;
}

export const GlobalMarket: React.FC<GlobalMarketProps> = ({ history, isDarkMode }) => {
  const regions: Metric[] = [
    { id: 'us-east', label: 'AWS-US-EAST', value: 24, unit: 'ms', trend: 'up', change: 2.1 },
    { id: 'eu-west', label: 'GCP-EUROPE', value: 42, unit: 'ms', trend: 'neutral', change: 0.5 },
    { id: 'asia-sea', label: 'AZURE-SEA', value: 89, unit: 'ms', trend: 'down', change: -5.4 },
    { id: 'global-avg', label: 'Global Avg', value: 51, unit: 'ms', trend: 'up', change: 1.2 },
  ];

  return (
    <div className="space-y-8">
      {/* Region Status Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {regions.map(region => (
          <StatCard key={region.id} metric={region} />
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Node Performance Chart */}
        <div className="lg:col-span-2">
          <LiveChart data={history} title="Global Latency Propagation" />
        </div>

        {/* Global Security Logs */}
        <div className={clsx(
          "bg-white border border-gray-200 shadow-sm p-6 flex flex-col h-[400px] dark:bg-slate-900 dark:border-slate-800",
        )}>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100 dark:border-slate-800">
            <h3 className={clsx(
              "text-[11px] font-bold uppercase tracking-wider",
              isDarkMode ? "text-blue-400" : "text-[#1d334e]"
            )}>Market News & Logs</h3>
            <span className="flex items-center gap-1.5 text-[9px] text-[#337ab7] font-black tracking-widest">
              <Zap size={10} className="animate-pulse" />
              LIVE FEED
            </span>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto pr-2 font-mono text-[10px]">
            <EventLog time="14:52:01" msg="Interest rate projection updated for EU region" type="info" isDarkMode={isDarkMode} />
            <EventLog time="14:51:55" msg="Crude oil futures stabilized. Market reacting." type="success" isDarkMode={isDarkMode} />
            <EventLog time="14:51:42" msg="Volatility alert: High frequency trading surge" type="warning" isDarkMode={isDarkMode} />
            <EventLog time="14:51:30" msg="Central Bank: New policy statement released" type="info" isDarkMode={isDarkMode} />
            <EventLog time="14:51:15" msg="Tech sector indices showing 1.2% recovery" type="success" isDarkMode={isDarkMode} />
            <EventLog time="14:51:02" msg="Global trade balance report: Q1 preliminary" type="info" isDarkMode={isDarkMode} />
          </div>

          <div className={clsx(
            "mt-4 p-2.5 rounded border flex items-center justify-between",
            isDarkMode ? "bg-slate-800 border-slate-700" : "bg-slate-50 border-gray-200"
          )}>
            <div className="flex items-center gap-2">
              <Shield size={14} className="text-[#337ab7]" />
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">SECURE TRANSACTION PROTOCOL</span>
            </div>
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 bg-[#337ab7] rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function EventLog({ time, msg, type, isDarkMode }: { time: string, msg: string, type: 'success' | 'warning' | 'error' | 'info', isDarkMode: boolean }) {
  const colors = {
    success: 'text-emerald-600 dark:text-emerald-400',
    warning: 'text-amber-600 dark:text-amber-400',
    error: 'text-rose-600 dark:text-rose-400',
    info: isDarkMode ? 'text-slate-400' : 'text-slate-500'
  };

  return (
    <div className="flex gap-3 group">
      <span className={clsx("font-bold opacity-80", colors[type])}>[{time}]</span>
      <span className={clsx(
        "transition-colors",
        isDarkMode ? "text-slate-300 group-hover:text-white" : "text-slate-600 group-hover:text-slate-900"
      )}>{msg}</span>
    </div>
  );
}
