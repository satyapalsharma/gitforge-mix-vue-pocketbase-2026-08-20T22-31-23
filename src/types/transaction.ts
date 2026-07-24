export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  userId: string;
  type: TransactionType;
  amount: number;
  categoryId: string;
  description?: string;
  date: string;
  created: string;
  updated: string;
}

export interface TransactionCreate {
  type: TransactionType;
  amount: number;
  categoryId: string;
  description?: string;
  date: string;
}

export interface TransactionUpdate {
  type?: TransactionType;
  amount?: number;
  categoryId?: string;
  description?: string;
  date?: string;
}
