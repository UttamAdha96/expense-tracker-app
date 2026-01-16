// app/_types/Transaction.ts
export type Transaction = {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  description: string;
  date: string; // ISO date string
};
