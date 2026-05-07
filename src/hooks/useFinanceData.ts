import { useState, useEffect, useMemo } from 'react';
import { 
  doc, onSnapshot, collection, query, orderBy, setDoc, addDoc, deleteDoc, updateDoc 
} from 'firebase/firestore';
import { db, initAuth } from '../services/firebase';
import { Bucket, CustomCategory, Expense, BUCKET_CONFIG } from '../types';

const INITIAL_CATEGORIES: CustomCategory[] = [
  { id: '1', name: '餐飲', iconName: 'Utensils', color: '#3b82f6', parentBucket: 'Needs' },
  { id: '2', name: '交通', iconName: 'Car', color: '#3b82f6', parentBucket: 'Needs' },
  { id: '3', name: '儲蓄', iconName: 'PiggyBank', color: '#10b981', parentBucket: 'Savings' },
  { id: '4', name: '娛樂', iconName: 'Gamepad', color: '#f59e0b', parentBucket: 'Wants' },
];

export function useFinanceData(walletId: string | null) {
  const [income, setIncome] = useState<number>(50000);
  const [ratios, setRatios] = useState<Record<Bucket, number>>({ Needs: 0.7, Savings: 0.2, Wants: 0.1 });
  const [categories, setCategories] = useState<CustomCategory[]>([]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!walletId) return;

    const start = async () => {
      await initAuth();
      
      // 1. Subscribe to Wallet Settings
      const walletRef = doc(db, 'wallets', walletId);
      const unsubWallet = onSnapshot(walletRef, (snap) => {
        if (snap.exists()) {
          const data = snap.data();
          setIncome(data.income || 50000);
          setRatios(data.ratios || { Needs: 0.7, Savings: 0.2, Wants: 0.1 });
        } else {
          // Initialize new wallet
          setDoc(walletRef, { 
            income: 50000, 
            ratios: { Needs: 0.7, Savings: 0.2, Wants: 0.1 },
            createdAt: new Date().toISOString()
          });
        }
      });

      // 2. Subscribe to Categories
      const catsRef = collection(db, 'wallets', walletId, 'categories');
      const unsubCats = onSnapshot(catsRef, (snap) => {
        const cats = snap.docs.map(d => ({ id: d.id, ...d.data() } as CustomCategory));
        if (cats.length === 0) {
          // Seed initial categories if empty
          INITIAL_CATEGORIES.forEach(c => {
            const { id, ...rest } = c;
            addDoc(catsRef, rest);
          });
        } else {
          setCategories(cats);
        }
      });

      // 3. Subscribe to Expenses
      const expsRef = collection(db, 'wallets', walletId, 'expenses');
      const q = query(expsRef, orderBy('date', 'desc'));
      const unsubExps = onSnapshot(q, (snap) => {
        setExpenses(snap.docs.map(d => ({ id: d.id, ...d.data() } as Expense)));
        setLoading(false);
      });

      return () => {
        unsubWallet();
        unsubCats();
        unsubExps();
      };
    };

    start();
  }, [walletId]);

  const updateIncome = (val: number) => {
    if (!walletId) return;
    updateDoc(doc(db, 'wallets', walletId), { income: val });
  };

  const updateRatio = (key: Bucket, val: number) => {
    if (!walletId) return;
    setRatios(prev => {
      const next = { ...prev, [key]: val };
      updateDoc(doc(db, 'wallets', walletId), { ratios: next });
      return next;
    });
  };

  const addExpense = (amount: number, description: string, categoryId: string) => {
    if (!walletId) return;
    addDoc(collection(db, 'wallets', walletId, 'expenses'), {
      amount,
      description,
      categoryId,
      date: new Date().toISOString(),
    });
  };

  const deleteExpense = (id: string) => {
    if (!walletId) return;
    deleteDoc(doc(db, 'wallets', walletId, 'expenses', id));
  };

  const addCategory = (name: string, bucket: Bucket, icon: string) => {
    if (!walletId) return;
    addDoc(collection(db, 'wallets', walletId, 'categories'), {
      name,
      iconName: icon,
      color: BUCKET_CONFIG[bucket].color,
      parentBucket: bucket,
    });
  };

  const deleteCategory = (id: string) => {
    if (!walletId || categories.length <= 1) return;
    deleteDoc(doc(db, 'wallets', walletId, 'categories', id));
  };

  // 計算邏輯
  const totals = useMemo(() => {
    const t: Record<Bucket, number> = { Needs: 0, Savings: 0, Wants: 0 };
    expenses.forEach(ex => {
      const cat = categories.find(c => c.id === ex.categoryId);
      if (cat) t[cat.parentBucket] += ex.amount;
    });
    return t;
  }, [expenses, categories]);

  return {
    income, setIncome: updateIncome,
    ratios, setRatios: updateRatio,
    categories,
    expenses,
    totals,
    loading,
    addExpense, deleteExpense,
    addCategory, deleteCategory
  };
}
