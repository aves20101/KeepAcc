import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from 'recharts';
import { UI_ICONS } from './Icons';
import { Expense } from '../types';

interface Props {
  expenses: Expense[];
}

export const MonthlyTrend: React.FC<Props> = ({ expenses }) => {
  const data = React.useMemo(() => {
    const months: Record<string, number> = {};
    const last6 = Array.from({ length: 6 }).map((_, i) => {
      const d = new Date();
      d.setMonth(d.getMonth() - i);
      return d.toLocaleString('zh-TW', { month: 'short' });
    }).reverse();

    last6.forEach(m => months[m] = 0);
    expenses.forEach(ex => {
      const m = new Date(ex.date).toLocaleString('zh-TW', { month: 'short' });
      if (months[m] !== undefined) months[m] += ex.amount;
    });

    return Object.entries(months).map(([name, value]) => ({ name, value }));
  }, [expenses]);

  return (
    <div className="card p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-slate-800">趨勢分析</h2>
        <UI_ICONS.TrendingUp size={20} className="text-blue-500" />
      </div>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
            <YAxis hide />
            <Tooltip cursor={{ fill: '#f8fafc' }} contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
            <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
