import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bucket, CustomCategory, BUCKET_CONFIG } from '../types';
import { UI_ICONS, ICON_MAP } from './Icons';

interface Props {
  isOpen: boolean;
  income: number;
  ratios: Record<Bucket, number>;
  categories: CustomCategory[];
  onIncomeChange: (val: number) => void;
  onRatioChange: (key: Bucket, val: number) => void;
  onAddCategory: (name: string, bucket: Bucket, icon: string) => void;
  onDeleteCategory: (id: string) => void;
}

export const SettingsPanel: React.FC<Props> = ({ 
  isOpen, income, ratios, categories, onIncomeChange, onRatioChange, onAddCategory, onDeleteCategory 
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newCatName, setNewCatName] = useState('');
  const [newCatBucket, setNewCatBucket] = useState<Bucket>('Needs');
  const [newCatIcon, setNewCatIcon] = useState('Coffee');

  if (!isOpen) return null;

  return (
    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
      <div className="card p-6 mb-2 space-y-6 shadow-lg bg-white border-2 border-slate-50">
        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">每月收入</label>
          <div className="flex gap-2">
            <input type="number" value={income} onChange={e => onIncomeChange(parseFloat(e.target.value) || 0)} className="input-field text-xl font-bold" />
            <div className="bg-slate-50 px-4 flex items-center rounded-2xl font-bold text-slate-400">$</div>
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-2">預算法則分配 (%)</label>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(BUCKET_CONFIG) as Bucket[]).map(key => (
              <div key={key}>
                <label className="text-[10px] font-bold text-slate-400 mb-1 block">{BUCKET_CONFIG[key].label.split(' ')[0]}</label>
                <input 
                  type="number" 
                  value={Math.round(ratios[key] * 100)} 
                  onChange={e => onRatioChange(key, parseFloat(e.target.value) / 100 || 0)}
                  className="input-field py-2 text-center font-bold"
                />
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">分類管理</label>
            <button onClick={() => setIsAdding(!isAdding)} className="text-blue-600 text-xs font-bold flex items-center gap-1">
              <UI_ICONS.Plus size={14} /> 新增
            </button>
          </div>
          
          <AnimatePresence>
            {isAdding && (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="bg-slate-50 p-4 rounded-2xl mb-4 space-y-3 border border-slate-200">
                <input type="text" value={newCatName} onChange={e => setNewCatName(e.target.value)} placeholder="名稱" className="input-field py-2" />
                <div className="flex gap-2">
                  <select value={newCatBucket} onChange={e => setNewCatBucket(e.target.value as Bucket)} className="input-field py-2 text-xs">
                    <option value="Needs">必要</option>
                    <option value="Savings">儲蓄</option>
                    <option value="Wants">想要</option>
                  </select>
                  <select value={newCatIcon} onChange={e => setNewCatIcon(e.target.value)} className="input-field py-2 text-xs">
                    {Object.keys(ICON_MAP).map(icon => <option key={icon} value={icon}>{icon}</option>)}
                  </select>
                </div>
                <button onClick={() => { onAddCategory(newCatName, newCatBucket, newCatIcon); setIsAdding(false); setNewCatName(''); }} className="w-full btn-primary py-2 text-sm">確認</button>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex flex-wrap gap-2">
            {categories.map(cat => {
              const Icon = ICON_MAP[cat.iconName] || UI_ICONS.Plus;
              return (
                <div key={cat.id} className="bg-white border border-slate-100 flex items-center gap-2 px-3 py-2 rounded-xl shadow-sm">
                  <Icon size={14} style={{ color: cat.color }} />
                  <span className="text-xs font-medium text-slate-700">{cat.name}</span>
                  <button onClick={() => onDeleteCategory(cat.id)} className="text-slate-300 hover:text-rose-500"><UI_ICONS.X size={12} /></button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};
