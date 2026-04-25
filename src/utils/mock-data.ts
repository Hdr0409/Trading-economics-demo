/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DataPoint, Metric, Category } from '../types';
import { format } from 'date-fns';

export const categories: Category[] = ['Sales', 'Usage', 'Traffic', 'Revenue'];

export const generateInitialMetrics = (): Metric[] => [
  { id: '1', label: 'Total Sales', value: 1240, unit: 'items', trend: 'up', change: 12.5 },
  { id: '2', label: 'Active Users', value: 850, unit: 'users', trend: 'up', change: 3.2 },
  { id: '3', label: 'Server Load', value: 45, unit: '%', trend: 'down', change: -1.5 },
  { id: '4', label: 'Net Revenue', value: 15400, unit: '$', trend: 'up', change: 8.9 },
];

export const generateInitialHistory = (points: number = 20): DataPoint[] => {
  const history: DataPoint[] = [];
  const now = new Date();
  
  for (let i = points; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 5000);
    history.push({
      timestamp: format(time, 'HH:mm:ss'),
      value: Math.floor(Math.random() * 100) + 50,
      category: categories[Math.floor(Math.random() * categories.length)],
    });
  }
  return history;
};

export const getNextPoint = (lastTime: Date): DataPoint => {
  return {
    timestamp: format(new Date(), 'HH:mm:ss'),
    value: Math.floor(Math.random() * 100) + 50,
    category: categories[Math.floor(Math.random() * categories.length)],
  };
};
