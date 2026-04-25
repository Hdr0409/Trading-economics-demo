/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { clsx } from 'clsx';

interface CalendarProps {
  isDarkMode: boolean;
}

export const Calendar: React.FC<CalendarProps> = ({ isDarkMode }) => {
  const events = [
    { time: '08:00', cur: 'EUR', event: 'German GDP (QoQ)', actual: '0.2%', forecast: '0.1%', prev: '-0.3%', impact: 'high' },
    { time: '10:30', cur: 'GBP', event: 'Manufacturing PMI', actual: '51.2', forecast: '50.5', prev: '49.9', impact: 'medium' },
    { time: '14:30', cur: 'USD', event: 'Non-Farm Payrolls', actual: '215K', forecast: '190K', prev: '200K', impact: 'high' },
    { time: '14:30', cur: 'USD', event: 'Unemployment Rate', actual: '3.8%', forecast: '3.9%', prev: '3.9%', impact: 'high' },
    { time: '16:00', cur: 'USD', event: 'ISM Manufacturing PMI', actual: '50.1', forecast: '49.8', prev: '49.5', impact: 'medium' },
    { time: '18:00', cur: 'CAD', event: 'BOC Gov Macklem Speaks', actual: '-', forecast: '-', prev: '-', impact: 'low' },
  ];

  return (
    <div className={clsx(
      "border shadow-sm overflow-hidden transition-all",
      isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-gray-200"
    )}>
      <table className="w-full text-left border-collapse">
        <thead className={clsx(
          "text-[10px] font-bold uppercase tracking-widest",
          isDarkMode ? "bg-slate-800/50 text-slate-400" : "bg-gray-50 text-slate-500"
        )}>
          <tr>
            <th className="px-4 py-3 border-b border-gray-200 dark:border-slate-800">Time</th>
            <th className="px-4 py-3 border-b border-gray-200 dark:border-slate-800">Cur</th>
            <th className="px-4 py-3 border-b border-gray-200 dark:border-slate-800">Event</th>
            <th className="px-4 py-3 border-b border-gray-200 dark:border-slate-800">Actual</th>
            <th className="px-4 py-3 border-b border-gray-200 dark:border-slate-800">Forecast</th>
            <th className="px-4 py-3 border-b border-gray-200 dark:border-slate-800">Previous</th>
          </tr>
        </thead>
        <tbody className="text-[11px]">
          {events.map((e, i) => (
            <tr key={i} className={clsx(
              "group hover:bg-gray-50 dark:hover:bg-slate-800/30 transition-colors border-b last:border-0",
              isDarkMode ? "border-slate-800" : "border-gray-100"
            )}>
              <td className="px-4 py-3 font-mono text-slate-500">{e.time}</td>
              <td className="px-4 py-3 font-bold">{e.cur}</td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <ImpactDots impact={e.impact as any} />
                  <span className="group-hover:text-[#337ab7] transition-colors">{e.event}</span>
                </div>
              </td>
              <td className={clsx(
                "px-4 py-3 font-bold",
                e.actual !== '-' && parseFloat(e.actual) > parseFloat(e.forecast) ? "text-emerald-500" : 
                e.actual !== '-' && parseFloat(e.actual) < parseFloat(e.forecast) ? "text-rose-500" : ""
              )}>{e.actual}</td>
              <td className="px-4 py-3 text-slate-500">{e.forecast}</td>
              <td className="px-4 py-3 text-slate-500">{e.prev}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

function ImpactDots({ impact }: { impact: 'high' | 'medium' | 'low' }) {
  const count = impact === 'high' ? 3 : impact === 'medium' ? 2 : 1;
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3].map(i => (
        <div key={i} className={clsx(
          "w-1.5 h-1.5 rounded-full",
          i <= count ? "bg-amber-500" : "bg-gray-200 dark:bg-slate-700"
        )}></div>
      ))}
    </div>
  );
}
