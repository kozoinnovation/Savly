export type Category =
  | "食費"
  | "交通費"
  | "娯楽"
  | "光熱費"
  | "医療"
  | "服飾"
  | "通信"
  | "貯蓄"
  | "収入"
  | "その他";

export interface Transaction {
  id: string;
  userId: string;
  date: string;
  amount: number;
  category: Category;
  description?: string;
  receiptUrl?: string | null;
  createdAt: string;
  updatedAt: string;
  synced: boolean;
}

export type TransactionInput = Omit<
  Transaction,
  "id" | "createdAt" | "updatedAt" | "synced"
>;

export interface Budget {
  id: string;
  userId: string;
  category: Category;
  amount: number;
  month: string;
  createdAt: string;
  updatedAt: string;
}

