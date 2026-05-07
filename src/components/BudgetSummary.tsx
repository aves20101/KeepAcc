import React from 'react';
import { motion } from 'motion/react';
import { Bucket, BUCKET_CONFIG } from '../types';
import { UI_ICONS } from './Icons';

interface Props {
  income: number;
  ratios: Record<Bucket, number>;
  totals: Record<Bucket, number>;
}

export const BudgetSummary: React.FC<Props> = ({ income, ratios, totals }) => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-1">
        <h2 className="text-lg font-bold text-slate-800">預算執行狀況</h2>
        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg">
          {Math.round(ratios.Needs * 10)} : {Math.round(ratios.Savings * 10)} : {Math.round(ratios.Wants * 10)}
        </span>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {(Object.keys(BUCKET_CONFIG) as Bucket[]).map((key) => {
          const config = BUCKET_CONFIG[key];
          const target = income * ratios[key];
          const spent = totals[key];
          const remaining = target - spent;
          const progress = Math.min(100, target > 0 ? (spent / target) * 100 : 0);

          return (
            <motion.div key={key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="card p-5 relative overflow-hidden">
              {progress >= 90 && (
                <div className="absolute top-0 right-0 p-2 bg-rose-50 rounded-bl-xl flex items-center gap-1">
                  <UI_ICONS.AlertCircle size={10} className="text-rose-500" />
                  <span className="text-[10px] font-black text-rose-500 uppercase">Alert</span>
                </div>
              )}
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl text-white" style={{ backgroundColor: config.color }}>
                    <h3 className="text-xs font-black">{key[0]}</h3>
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-700">{config.label}</h3>
                    <p className="text-xs text-slate-400 font-medium">目標: ${target.toLocaleString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-lg font-bold text-slate-800">${spent.toLocaleString()}</span>
                  <p className={`text-[10px] font-black ${remaining >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {remaining >= 0 ? `剩餘 ${Math.round(100-progress)}%` : `超支 $${Math.abs(remaining).toLocaleString()}`}
                  </p>
                </div>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }} className={`h-full rounded-full ${progress >= 100 ? 'bg-rose-500' : ''}`} style={{ backgroundColor: progress < 100 ? config.color : undefined }} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
