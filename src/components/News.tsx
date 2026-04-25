/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { clsx } from 'clsx';
import { Clock, ExternalLink } from 'lucide-react';

interface NewsProps {
  isDarkMode: boolean;
}

export const News: React.FC<NewsProps> = ({ isDarkMode }) => {
  const articles = [
    { title: 'Global Markets Stagnate Ahead of Central Bank Meeting', source: 'Reuters', time: '12m ago', category: 'Markets', summary: 'Investors maintain cautious stance as key interest rate decisions loom, affecting major currency pairs and global indices.' },
    { title: 'Tech Giants Announce Strategic Collaboration in AI Infrastructure', source: 'Bloomberg', time: '45m ago', category: 'Tech', summary: 'New initiatives aim to standardize large language model deployment, potentially reducing operational costs by 30%.' },
    { title: 'Oil Prices Dip Amid Oversupply Concerns in US Markets', source: 'CNBC', time: '1h ago', category: 'Energy', summary: 'Crude futures saw a 2% decline following inventory reports, leading to mixed reactions across energy sector stocks.' },
    { title: 'Inflation Data Shows Surprising Resilience in EU Zone', source: 'FT', time: '3h ago', category: 'Economy', summary: 'Consumer price indices remain above target levels, prompting discussions on continued monetary tightening strategies.' },
    { title: 'Emerging Market Bonds Gain Traction Among Institutional Investors', source: 'Wall Street Journal', time: '5h ago', category: 'Investing', summary: 'Shift in risk appetite favors high-yield sovereign debt from developing Asian economies in current fiscal climate.' },
  ];

  return (
    <div className="space-y-6 max-w-4xl">
      {articles.map((article, i) => (
        <div key={i} className={clsx(
          "p-6 border shadow-sm group hover:border-[#337ab7] transition-all",
          isDarkMode ? "bg-slate-900 border-slate-800" : "bg-white border-gray-200"
        )}>
          <div className="flex items-center gap-3 mb-3">
            <span className="px-2 py-0.5 bg-[#337ab7]/10 text-[#337ab7] text-[9px] font-black uppercase tracking-widest rounded">
              {article.category}
            </span>
            <div className="flex items-center gap-1.5 text-slate-400 text-[10px] font-bold">
              <Clock size={12} />
              {article.time}
            </div>
            <span className="text-slate-500 text-[10px] ml-auto font-bold uppercase">{article.source}</span>
          </div>
          <h4 className="text-lg font-bold text-[#1d334e] dark:text-white group-hover:text-[#337ab7] transition-colors mb-2 cursor-pointer">
            {article.title}
          </h4>
          <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
            {article.summary}
          </p>
          <button className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-[#337ab7] hover:underline">
            Read Full Article
            <ExternalLink size={12} />
          </button>
        </div>
      ))}
    </div>
  );
};
