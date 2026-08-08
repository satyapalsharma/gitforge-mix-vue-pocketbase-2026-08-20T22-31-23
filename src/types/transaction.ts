export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string;
  note?: string;
  userId: string;
  created: string;
  updated: string;
}

export type TransactionInput = Omit<Transaction, "id" | "created" | "updated" | "userId">;

// Backward-compatible aliases used across the app

export type TransactionCreate = TransactionInput;

export interface TransactionUpdate extends Partial<TransactionInput> {}
