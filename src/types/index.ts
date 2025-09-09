export interface Transaction {
  id: string;
  type: 'income' | 'expense' | 'savings';
  amount: number;
  category: string;
  description: string;
  date: Date;
  source?: string; // Para ingresos
  action?: 'deposit' | 'withdrawal'; // Para ahorros
}

export interface MonthlyData {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  totalSavings: number;
  transactions: Transaction[];
}