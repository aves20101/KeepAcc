import React from 'react';
import { UI_ICONS } from './Icons';
import { Expense } from '../types';

interface Props {
  expenses: Expense[];
}

export const StatsCards: React.FC<Props> = ({ expenses }) => {
  const { totalSpent, avgPerTime, avgPerDay } = React.useMemo(() => {
    const total = expenses.reduce((sum, e) => sum + e.amount, 0);
    const avgT = expenses.length > 0 ? total / expenses.length : 0;
    
    let days = 1;
    if (expenses.length > 0) {
      const dates = expenses.map(e => new Date(e.date).getTime());
      const min = Math.min(...dates);
      const max = Math.max(...dates, new Date().getTime());
      days = Math.max(1, Math.ceil((max - min) / (1000 * 60 * 60 * 24)));
    }

    return { totalSpent: total, avgPerTime: avgT, avgPerDay: total / days };
  }, [expenses]);

  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="card p-5 flex flex-col items-center justify-center text-center">
        <div className="bg-amber-50 p-3 rounded-2xl text-amber-500 mb-3">
          <UI_ICONS.TrendingUp size={24} />
        </div>
        <span className="text-slate-400 text-xs font-bold uppercase tracking-wide">平均(每次)</span>
        <span className="text-xl font-bold text-slate-800 mt-1">${avgPerTime.toFixed(0)}</span>
      </div>
      <div className="card p-5 flex flex-col items-center justify-center text-center">
        <div className="bg-indigo-50 p-3 rounded-2xl text-indigo-500 mb-3">
          <UI_ICONS.Calendar size={24} />
        </div>
        <span className="text-slate-400 text-xs font-bold uppercase tracking-wide">平均(每日)</span>
        <span className="text-xl font-bold text-slate-800 mt-1">${avgPerDay.toFixed(0)}</span>
      </div>
    </div>
  );
};
