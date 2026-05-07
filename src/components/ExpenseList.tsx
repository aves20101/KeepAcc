import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Expense, CustomCategory } from '../types';
import { UI_ICONS, ICON_MAP } from './Icons';

interface Props {
  expenses: Expense[];
  categories: CustomCategory[];
  onDelete: (id: string) => void;
}

export const ExpenseList: React.FC<Props> = ({ expenses, categories, onDelete }) => {
  const [filter, setFilter] = useState('all');

  const filtered = expenses.filter(e => filter === 'all' || e.categoryId === filter);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-1">
        <h2 className="text-lg font-bold text-slate-800">支出明細</h2>
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button onClick={() => setFilter('all')} className={`px-2 py-1 text-[10px] font-bold rounded-lg ${filter === 'all' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-400'}`}>全部</button>
          {categories.slice(0, 3).map(c => (
            <button key={c.id} onClick={() => setFilter(c.id)} className={`px-2 py-1 text-[10px] font-bold rounded-lg ${filter === c.id ? 'bg-white shadow-sm text-slate-800' : 'text-slate-400'}`}>{c.name}</button>
          ))}
        </div>
      </div>
      
      <div className="space-y-2 pb-12">
        <AnimatePresence initial={false}>
          {filtered.map((ex) => {
            const cat = categories.find(c => c.id === ex.categoryId) || categories[0];
            const Icon = ICON_MAP[cat.iconName] || UI_ICONS.Plus;
            return (
              <motion.div key={ex.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="card p-4 flex items-center justify-between group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ backgroundColor: cat.color }}><Icon size={18} /></div>
                  <div>
                    <h4 className="font-bold text-slate-700 leading-none">{ex.description}</h4>
                    <p className="text-[10px] text-slate-400 mt-1 font-bold uppercase">{cat.name} • {new Date(ex.date).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-lg font-bold text-slate-800">${ex.amount.toLocaleString()}</span>
                  <button onClick={() => onDelete(ex.id)} className="p-2 text-slate-300 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all"><UI_ICONS.Trash2 size={18} /></button>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        {filtered.length === 0 && <p className="text-center text-slate-400 py-10 text-sm">尚無紀錄</p>}
      </div>
    </div>
  );
};
