import React from 'react';
import { Trash2, ArrowUpCircle, ArrowDownCircle, Wallet } from 'lucide-react';
import { Transaction } from '../types';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Transacciones Recientes</h3>
        <div className="text-center text-gray-500 py-8">
          No hay transacciones registradas este mes
        </div>
      </div>
    );
  }

  const getTransactionIcon = (transaction: Transaction) => {
    switch (transaction.type) {
      case 'income':
        return <ArrowUpCircle className="w-5 h-5 text-green-600" />;
      case 'expense':
        return <ArrowDownCircle className="w-5 h-5 text-red-600" />;
      case 'savings':
        return <Wallet className="w-5 h-5 text-blue-600" />;
      default:
        return null;
    }
  };

  const getTransactionColor = (transaction: Transaction) => {
    switch (transaction.type) {
      case 'income':
        return 'text-green-600';
      case 'expense':
        return 'text-red-600';
      case 'savings':
        return 'text-blue-600';
      default:
        return 'text-gray-600';
    }
  };

  const formatAmount = (transaction: Transaction) => {
    let amount = transaction.amount;
    if (transaction.type === 'expense' || (transaction.type === 'savings' && transaction.action === 'withdrawal')) {
      amount = -amount;
    }
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Transacciones Recientes</h3>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center space-x-3">
              {getTransactionIcon(transaction)}
              <div>
                <p className="font-medium text-gray-900">{transaction.description}</p>
                <p className="text-sm text-gray-500">
                  {transaction.category} • {format(transaction.date, 'dd MMM yyyy', { locale: es })}
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <span className={`font-semibold ${getTransactionColor(transaction)}`}>
                {formatAmount(transaction)}
              </span>
              <button
                onClick={() => onDelete(transaction.id)}
                className="text-gray-400 hover:text-red-500 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};