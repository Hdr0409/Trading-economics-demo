/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  Settings, 
  Bell, 
  Search, 
  Globe, 
  Database, 
  Cpu,
  Moon,
  Sun
} from 'lucide-react';
import { clsx } from 'clsx';

interface LayoutProps {
  children: React.ReactNode;
  activeView: string;
  onViewChange: (view: string) => void;
  isDarkMode: boolean;
  onThemeToggle: () => void;
  lastUpdate: Date;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeView, 
  onViewChange, 
  isDarkMode, 
  onThemeToggle,
  lastUpdate
}) => {
  return (
    <div className={clsx(
      "flex min-h-screen font-sans transition-colors duration-300",
      isDarkMode ? "theme-dark" : "theme-light"
    )}>
      {/* Sidebar */}
      <aside className={clsx(
        "w-64 border-r p-6 hidden lg:flex flex-col gap-8 transition-colors shrink-0",
        isDarkMode ? "bg-[#1f2937] border-slate-700" : "bg-white border-slate-200"
      )}>
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 te-navy flex items-center justify-center text-white font-bold text-lg">
            T
          </div>
          <h1 className={clsx(
            "text-lg font-bold tracking-tight",
            isDarkMode ? "text-white" : "text-[#1d334e]"
          )}>ECONOMICS</h1>
        </div>

        <nav className="flex flex-col gap-1">
          <NavItem 
            label="INDICATORS" 
            active={activeView === 'overview'} 
            onClick={() => onViewChange('overview')}
            isDarkMode={isDarkMode}
          />
          <NavItem 
            label="MARKETS" 
            active={activeView === 'global'} 
            onClick={() => onViewChange('global')}
            isDarkMode={isDarkMode}
          />
          <NavItem 
            label="CALENDAR" 
            active={activeView === 'calendar'}
            onClick={() => onViewChange('calendar')}
            isDarkMode={isDarkMode}
          />
          <NavItem 
            label="FORECAST" 
            active={activeView === 'forecast'}
            onClick={() => onViewChange('forecast')}
            isDarkMode={isDarkMode}
          />
          <NavItem 
            label="NEWS" 
            active={activeView === 'news'}
            onClick={() => onViewChange('news')}
            isDarkMode={isDarkMode}
          />
        </nav>

        <div className="mt-auto space-y-4">
          <NavItem label="SETTINGS" isDarkMode={isDarkMode} />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto flex flex-col">
        {/* Navy Header - Trading Economics Style */}
        <header className="te-navy text-white px-4 md:px-8 py-3 flex items-center justify-between shadow-md">
          <div className="flex items-center gap-6">
            <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
              <Activity size={16} className="text-blue-400" />
              {activeView === 'overview' ? 'Market Overview' : 
               activeView === 'global' ? 'Global Distribution' :
               activeView === 'calendar' ? 'Economic Calendar' :
               activeView === 'forecast' ? 'Economic Forecasts' : 'Financial News Feed'}
            </h2>
            <div className="hidden md:flex gap-4 text-[11px] font-medium opacity-80">
              <span className="hover:opacity-100 cursor-pointer transition-opacity">GDP</span>
              <span className="hover:opacity-100 cursor-pointer transition-opacity">INFLATION</span>
              <span className="hover:opacity-100 cursor-pointer transition-opacity">UNEMPLOYMENT</span>
              <span className="hover:opacity-100 cursor-pointer transition-opacity">INTEREST RATE</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-white/10 rounded border border-white/20 transition-all hover:bg-white/20">
              <Search size={14} className="text-white/70" />
              <input 
                type="text" 
                placeholder="Search indicators..." 
                className="bg-transparent border-none text-[11px] w-32 placeholder:text-white/50 focus:outline-none text-white"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={onThemeToggle}
                className="p-2 hover:bg-white/10 rounded transition-all"
                title="Toggle Theme"
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button className="p-2 hover:bg-white/10 rounded transition-all relative">
                <Bell size={18} />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
              </button>
              <div className="h-4 w-px bg-white/20 mx-1"></div>
              <div className="flex items-center gap-2 pl-1">
                <div className="w-7 h-7 rounded bg-blue-500 flex items-center justify-center font-bold text-[10px]">
                  MH
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 flex-1">
          <div className="mb-8 border-b border-slate-300/50 pb-4">
             <h3 className={clsx(
               "text-2xl font-light",
               isDarkMode ? "text-white" : "text-slate-800"
             )}>
               {activeView === 'overview' ? 'World Economic Indicators' : 
                activeView === 'global' ? 'Global Market Performance' :
                activeView === 'calendar' ? 'Upcoming Economic Events' :
                activeView === 'forecast' ? 'Predictive Analysis & Forecasts' : 'Latest Financial Headlines'}
             </h3>
             <p className="text-slate-500 text-xs mt-1">
               Updated on {lastUpdate.toLocaleDateString()} {lastUpdate.toLocaleTimeString()} • Sources: World Bank, IMF, Bloomberg
             </p>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
};

function NavItem({ 
  label, 
  active = false, 
  onClick, 
  isDarkMode 
}: { 
  label: string, 
  active?: boolean, 
  onClick?: () => void,
  isDarkMode: boolean
}) {
  return (
    <button 
      onClick={onClick}
      className={clsx(
        "flex items-center w-full gap-3 px-4 py-2 text-[11px] font-bold tracking-wider transition-all text-left uppercase border-l-2",
        active 
          ? (isDarkMode ? "bg-slate-800 border-blue-500 text-white" : "bg-slate-100 border-[#1d334e] text-[#1d334e]")
          : (isDarkMode ? "border-transparent text-slate-400 hover:bg-slate-800 hover:text-slate-200" : "border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-900")
      )}
    >
      {label}
    </button>
  );
}
