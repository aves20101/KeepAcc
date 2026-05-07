export type Bucket = 'Needs' | 'Savings' | 'Wants';

export interface CustomCategory {
  id: string;
  name: string;
  iconName: string;
  color: string;
  parentBucket: Bucket;
}

export interface Expense {
  id: string;
  amount: number;
  categoryId: string;
  description: string;
  date: string;
}

export interface WalletInfo {
  walletId: string;
  isOwner?: boolean;
}

export const BUCKET_CONFIG = {
  Needs: { label: '必要支出', color: '#3b82f6', defaultRatio: 0.7 },
  Savings: { label: '儲蓄理財', color: '#10b981', defaultRatio: 0.2 },
  Wants: { label: '想要支出', color: '#f59e0b', defaultRatio: 0.1 },
};
