export type TransactionType = "income" | "expense";

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  categoryId: string;
  date: string; // ISO Date string completely representing date and time
  note: string;
}

export interface MonthlySummary {
  month: string; // YYYY-MM format
  income: number;
  expense: number;
}
