import { useState, useEffect } from 'react';
import axios from 'axios';
import { Transaction, MonthlyData } from '../types';
import { startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';

const API_URL = 'https://finanzasprojectbackend.onrender.com/api/finanzas';

export const useFinanceData = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date());

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const response = await axios.get(API_URL);
        setTransactions(response.data.map((t: any) => ({
          id: t._id,
          type: t.tipo,
          amount: t.monto,
          description: t.descripcion,
          category: t.categoria,
          date: new Date(t.fecha)
        })));
      } catch (error) {
        console.error('Error al obtener transacciones del backend:', error);
      }
    };

    fetchTransactions();
  }, []);

  const addTransaction = async (transaction: Omit<Transaction, 'id' | 'date'>) => {
    try {
      const newTransaction = {
        ...transaction,
        monto: transaction.amount,
        tipo: transaction.type, 
        fecha: new Date()
      };
      const response = await axios.post(API_URL, newTransaction);
      setTransactions(prev => [
        {
          id: response.data._id,
          type: response.data.tipo,
          amount: response.data.monto,
          category: response.data.categoria,
          description: response.data.descripcion,
          date: new Date(response.data.fecha)
        },
        ...prev
      ]);
    } catch (error) {
      console.error('Error al agregar transacción al backend:', error);
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTransactions(prev => prev.filter(t => t.id !== id));
    } catch (error) {
      console.error('Error al eliminar transacción del backend:', error);
    }
  };

  const getMonthlyData = (): MonthlyData => {
    const monthStart = startOfMonth(selectedMonth);
    const monthEnd = endOfMonth(selectedMonth);

    const monthlyTransactions = transactions.filter(t =>
      isWithinInterval(t.date, { start: monthStart, end: monthEnd })
    );

    const totalIncome = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
  

    const totalExpenses = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const savingsTransactions = transactions.filter(t => t.type === 'savings');
    const totalSavings = savingsTransactions.reduce((sum, t) => {
      return t.action === 'deposit' ? sum + t.amount : sum - t.amount;
    }, 0);

    return {
      totalIncome,
      totalExpenses,
      balance: totalIncome - totalExpenses,
      totalSavings,
      transactions: monthlyTransactions
    };
  };

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    getMonthlyData,
    selectedMonth,
    setSelectedMonth
  };
};