import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useFinanceData } from './hooks/useFinanceData';
import { UI_ICONS } from './components/Icons';
import { BudgetSummary } from './components/BudgetSummary';
import { StatsCards } from './components/StatsCards';
import { MonthlyTrend } from './components/MonthlyTrend';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseForm } from './components/ExpenseForm';
import { SettingsPanel } from './components/SettingsPanel';
import { RefreshCw, Copy, Check } from 'lucide-react';

export default function App() {
  const [walletId, setWalletId] = useState<string | null>(() => localStorage.getItem('ka_wallet_id'));
  const [tempWalletId, setTempWalletId] = useState('');
  const [copied, setCopied] = useState(false);

  const {
    income, setIncome,
    ratios, setRatios,
    categories,
    expenses,
    totals,
    loading,
    addExpense, deleteExpense,
    addCategory, deleteCategory
  } = useFinanceData(walletId);

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    if (walletId) {
      localStorage.setItem('ka_wallet_id', walletId);
    }
  }, [walletId]);

  const handleCreateWallet = () => {
    const id = Math.random().toString(36).substring(2, 8).toUpperCase();
    setWalletId(id);
  };

  const handleJoinWallet = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempWalletId.length >= 4) {
      setWalletId(tempWalletId.toUpperCase());
    }
  };

  const copyWalletId = () => {
    if (walletId) {
      navigator.clipboard.writeText(walletId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!walletId) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50 p-6 text-center">
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl max-w-sm w-full border border-slate-100">
          <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-blue-200">
            <UI_ICONS.Calendar size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-slate-800 mb-2 tracking-tight">錢包 ID 同步</h1>
          <p className="text-slate-400 font-medium mb-8">輸入錢包 ID 以同步資料，或建立全新錢包</p>
          
          <form onSubmit={handleJoinWallet} className="space-y-4 mb-4">
            <input 
              type="text" 
              value={tempWalletId} 
              onChange={e => setTempWalletId(e.target.value)} 
              placeholder="輸入 6 位 ID (如: AB12CD)" 
              className="input-field text-center py-4 font-black text-xl uppercase tracking-widest"
              maxLength={6}
            />
            <button type="submit" className="w-full btn-primary py-4 shadow-lg shadow-blue-100">
              加入現有錢包
            </button>
          </form>
          
          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-slate-100"></span>
            </div>
            <span className="relative bg-white px-2 text-slate-300 text-xs font-bold uppercase">或</span>
          </div>

          <button 
            onClick={handleCreateWallet}
            className="w-full bg-slate-50 text-slate-600 font-bold py-4 rounded-2xl border border-slate-200 hover:bg-slate-100 transition-all"
          >
            建立新的共用錢包
          </button>
        </div>
      </div>
    );
  }

  if (loading && walletId) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-50">
        <RefreshCw className="animate-spin text-blue-500" size={32} />
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <header className="px-6 pt-10 pb-6 bg-white rounded-b-3xl shadow-sm border-b border-slate-100 flex justify-between items-center sticky top-0 z-30">
        <div>
          <h1 className="text-2xl font-bold text-slate-800 tracking-tight">KeepAccounts</h1>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">錢包 ID: {walletId}</p>
            <button onClick={copyWalletId} className="text-slate-300 hover:text-blue-500 transition-colors">
              {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
            </button>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setIsSettingsOpen(!isSettingsOpen)}
            className={`p-3 rounded-2xl transition-all ${isSettingsOpen ? 'bg-blue-600 text-white shadow-lg' : 'bg-slate-50 text-slate-500 hover:bg-slate-100'}`}
          >
            <UI_ICONS.Settings size={20} />
          </button>
          <button 
            onClick={() => {
              if(confirm("確定要登出當前錢包嗎？之後需要 ID 才能重新加入。")) {
                localStorage.removeItem('ka_wallet_id');
                window.location.reload();
              }
            }}
            className="p-3 bg-slate-50 rounded-2xl text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-all"
          >
            <UI_ICONS.X size={20} />
          </button>
        </div>
      </header>

      <main className="px-6 space-y-6 mt-6">
        {/* Settings */}
        <AnimatePresence>
          <SettingsPanel 
            isOpen={isSettingsOpen}
            income={income}
            ratios={ratios}
            categories={categories}
            onIncomeChange={setIncome}
            onRatioChange={setRatios}
            onAddCategory={addCategory}
            onDeleteCategory={deleteCategory}
          />
        </AnimatePresence>

        {/* Progress Bars */}
        <BudgetSummary income={income} ratios={ratios} totals={totals} />

        {/* Monthly Trend Chart */}
        <MonthlyTrend expenses={expenses} />

        {/* Comparison Stats */}
        <StatsCards expenses={expenses} />

        {/* List of records */}
        <ExpenseList 
          expenses={expenses} 
          categories={categories} 
          onDelete={deleteExpense} 
        />
      </main>

      {/* Input Module */}
      <ExpenseForm 
        categories={categories} 
        onAdd={addExpense} 
      />
    </div>
  );
}
