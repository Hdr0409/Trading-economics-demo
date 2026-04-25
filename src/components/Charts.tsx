/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip,
  BarChart,
  Bar,
  Cell,
  ReferenceArea
} from 'recharts';
import { ZoomOut } from 'lucide-react';
import { DataPoint, Category } from '../types';

interface LiveChartProps {
  data: DataPoint[];
  title: string;
}

export const LiveChart: React.FC<LiveChartProps> = ({ data, title }) => {
  const [refAreaLeft, setRefAreaLeft] = React.useState<string | null>(null);
  const [refAreaRight, setRefAreaRight] = React.useState<string | null>(null);
  const [left, setLeft] = React.useState<string | number>('dataMin');
  const [right, setRight] = React.useState<string | number>('dataMax');
  const [zoomLevel, setZoomLevel] = React.useState(1);

  const zoom = () => {
    if (refAreaLeft === refAreaRight || refAreaRight === null) {
      setRefAreaLeft(null);
      setRefAreaRight(null);
      return;
    }

    // xAxis domain
    let [l, r] = [refAreaLeft, refAreaRight!];
    if (l > r) [l, r] = [r, l];

    setLeft(l);
    setRight(r);
    setRefAreaLeft(null);
    setRefAreaRight(null);
    setZoomLevel(prev => prev + 1);
  };

  const zoomOut = () => {
    setLeft('dataMin');
    setRight('dataMax');
    setZoomLevel(1);
  };

  return (
    <div className="p-6 bg-white border border-gray-200 shadow-sm h-[400px] flex flex-col dark:bg-slate-900 dark:border-slate-800" id="live-chart-container">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xs font-bold text-[#1d334e] dark:text-blue-400 uppercase tracking-widest">{title}</h3>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded border border-slate-200 dark:border-slate-700">
            <button 
              onClick={zoomOut}
              className="p-1 hover:bg-white dark:hover:bg-slate-700 rounded text-slate-400 hover:text-[#1d334e] dark:hover:text-white transition-colors"
              title="Reset Zoom"
            >
              <ZoomOut size={14} />
            </button>
            <div className="w-px h-3 bg-slate-300 dark:bg-slate-700 mx-1"></div>
            <span className="text-[10px] font-mono text-[#1d334e] dark:text-blue-400 w-8 text-center">{zoomLevel}x</span>
          </div>
          <div className="flex gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
            <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500"></span> Indicators</span>
          </div>
        </div>
      </div>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart 
            data={data}
            onMouseDown={(e) => e && setRefAreaLeft(e.activeLabel || null)}
            onMouseMove={(e) => e && refAreaLeft && setRefAreaRight(e.activeLabel || null)}
            onMouseUp={zoom}
          >
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#337ab7" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#337ab7" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" dark:stroke="#1e293b" strokeOpacity={0.5} />
            <XAxis 
              dataKey="timestamp" 
              tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} 
              axisLine={{ stroke: '#e5e7eb' }}
              tickLine={false}
              dy={10}
              domain={[left, right]}
              allowDataOverflow
            />
            <YAxis 
              tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} 
              axisLine={false}
              tickLine={false}
              domain={['auto', 'auto']}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#ffffff',
                borderRadius: '4px', 
                border: '1px solid #e5e7eb', 
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                fontSize: '11px',
                color: '#333333'
              }}
              itemStyle={{ color: '#337ab7' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#337ab7" 
              strokeWidth={2}
              fillOpacity={1} 
              fill="url(#colorValue)" 
              animationDuration={300}
            />
            {refAreaLeft && refAreaRight ? (
              <ReferenceArea 
                {...({
                  x1: refAreaLeft,
                  x2: refAreaRight,
                  fill: "#337ab7",
                  fillOpacity: 0.1
                } as any)}
              />
            ) : null}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const DistributionChart: React.FC<{ data: DataPoint[], onBarClick?: (category: Category) => void }> = ({ data, onBarClick }) => {
  const categoryCounts = data.reduce((acc, curr) => {
    acc[curr.category] = (acc[curr.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(categoryCounts).map(([name, value]) => ({ name, value }));
  const COLORS = ['#1d334e', '#337ab7', '#5c97bf', '#7eb3d3'];

  return (
    <div className="p-6 bg-white border border-gray-200 shadow-sm h-[400px] flex flex-col dark:bg-slate-900 dark:border-slate-800" id="distribution-chart-container">
      <h3 className="text-xs font-bold text-[#1d334e] dark:text-blue-400 uppercase tracking-widest mb-6">Traffic Distribution</h3>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData} margin={{ left: -20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" dark:stroke="#1e293b" strokeOpacity={0.5} />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} 
              axisLine={{ stroke: '#e5e7eb' }}
              tickLine={false}
              dy={10}
            />
            <YAxis 
              tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} 
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              cursor={{ fill: '#f3f4f6', opacity: 0.4 }}
              contentStyle={{ 
                backgroundColor: '#ffffff',
                borderRadius: '4px', 
                border: '1px solid #e5e7eb', 
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                fontSize: '11px',
                color: '#333333'
              }}
            />
            <Bar 
              dataKey="value" 
              radius={[2, 2, 0, 0]} 
              barSize={24}
              onClick={(data) => onBarClick?.(data.name as Category)}
              className="cursor-pointer"
            >
              {chartData.map((_entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-[9px] text-slate-400 text-center mt-2 border-t border-gray-100 pt-2 uppercase font-bold tracking-tighter">Click to analyze region</p>
    </div>
  );
};
