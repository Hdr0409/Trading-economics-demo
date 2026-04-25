/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Overview } from './components/Overview';
import { GlobalMarket } from './components/GlobalMarket';
import { Calendar } from './components/Calendar';
import { Forecast } from './components/Forecast';
import { News } from './components/News';
import { 
  generateInitialMetrics, 
  generateInitialHistory, 
  getNextPoint 
} from './utils/mock-data';
import { DashboardState } from './types';

export default function App() {
  const [activeView, setActiveView] = useState('overview');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isLive, setIsLive] = useState(true);
  const [state, setState] = useState<DashboardState>({
    metrics: generateInitialMetrics(),
    history: generateInitialHistory(30),
    lastUpdate: new Date(),
  });

  // Data Update Logic
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setState(prev => {
        const nextPoint = getNextPoint(prev.lastUpdate);
        const newHistory = [...prev.history.slice(1), nextPoint];
        
        const newMetrics = prev.metrics.map(m => ({
          ...m,
          value: m.value + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 5),
          change: Number((m.change + (Math.random() - 0.5) * 0.2).toFixed(1))
        }));

        return {
          metrics: newMetrics,
          history: newHistory,
          lastUpdate: new Date()
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <Layout
      activeView={activeView}
      onViewChange={setActiveView}
      isDarkMode={isDarkMode}
      onThemeToggle={() => setIsDarkMode(!isDarkMode)}
      lastUpdate={state.lastUpdate}
    >
      {activeView === 'overview' ? (
        <Overview 
          state={state} 
          isLive={isLive} 
          onLiveToggle={() => setIsLive(!isLive)} 
          isDarkMode={isDarkMode}
        />
      ) : activeView === 'global' ? (
        <GlobalMarket 
          history={state.history} 
          isDarkMode={isDarkMode} 
        />
      ) : activeView === 'calendar' ? (
        <Calendar isDarkMode={isDarkMode} />
      ) : activeView === 'forecast' ? (
        <Forecast history={state.history} isDarkMode={isDarkMode} />
      ) : (
        <News isDarkMode={isDarkMode} />
      )}
    </Layout>
  );
}
