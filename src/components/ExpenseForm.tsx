import React, { useState } from 'react';
import { CustomCategory } from '../types';
import { UI_ICONS } from './Icons';

interface Props {
  categories: CustomCategory[];
  onAdd: (amount: number, description: string, categoryId: string) => void;
}

export const ExpenseForm: React.FC<Props> = ({ categories, onAdd }) => {
  const [amount, setAmount] = useState('');
  const [desc, setDesc] = useState('');
  const [catId, setCatId] = useState(categories[0]?.id || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !desc || !catId) return;
    onAdd(parseFloat(amount), desc, catId);
    setAmount('');
    setDesc('');
  };

  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md px-6 pb-6 bg-gradient-to-t from-slate-50 via-slate-50 to-transparent pt-10 pointer-events-none z-20">
      <div className="card p-5 shadow-2xl border-t border-slate-200 pointer-events-auto ring-1 ring-black/5 bg-white/95 backdrop-blur-sm">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-2">
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="金額" className="input-field w-1/3 font-bold text-lg" required />
            <input type="text" value={desc} onChange={e => setDesc(e.target.value)} placeholder="備註..." className="input-field flex-1" required />
          </div>
          <div className="flex items-center gap-2 overflow-hidden">
            <div className="flex-1 overflow-x-auto no-scrollbar">
              <div className="flex gap-1.5 p-1 bg-slate-100 rounded-2xl w-max">
                {categories.map(cat => (
                  <button key={cat.id} type="button" onClick={() => setCatId(cat.id)} className={`px-4 py-1.5 text-[10px] font-black rounded-xl transition-all ${catId === cat.id ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400'}`}>
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
            <button type="submit" className="btn-primary flex items-center justify-center bg-blue-600 h-10 w-10 p-0 rounded-2xl flex-shrink-0">
              <UI_ICONS.Plus size={20} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
