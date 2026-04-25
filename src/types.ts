/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Metric {
  id: string;
  label: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'neutral';
  change: number;
}

export interface DataPoint {
  timestamp: string;
  value: number;
  category: string;
}

export type Category = 'Sales' | 'Usage' | 'Traffic' | 'Revenue';

export interface DashboardState {
  metrics: Metric[];
  history: DataPoint[];
  lastUpdate: Date;
}
