import React from 'react';
import { TrendingUp, TrendingDown, Wallet, DollarSign } from 'lucide-react';
import { MonthlyData } from '../types';

interface SummaryProps {
  data: MonthlyData;
}

export const Summary: React.FC<SummaryProps> = ({ data }) => {
  const cards = [
    {
      title: 'Ingresos del Mes',
      value: data.totalIncome,
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      title: 'Gastos del Mes',
      value: data.totalExpenses,
      icon: TrendingDown,
      color: 'text-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200'
    },
    {
      title: 'Balance Mensual',
      value: data.balance,
      icon: DollarSign,
      color: data.balance >= 0 ? 'text-green-600' : 'text-red-600',
      bgColor: data.balance >= 0 ? 'bg-green-50' : 'bg-red-50',
      borderColor: data.balance >= 0 ? 'border-green-200' : 'border-red-200'
    },
    {
      title: 'Ahorros Totales',
      value: data.totalSavings,
      icon: Wallet,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card, index) => {
        const IconComponent = card.icon;
        return (
          <div
            key={index}
            className={`${card.bgColor} ${card.borderColor} border rounded-lg p-6 transition-transform hover:scale-105`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{card.title}</p>
                <p className={`text-2xl font-bold ${card.color} mt-2`}>
                  {formatCurrency(card.value)}
                </p>
              </div>
              <IconComponent className={`w-8 h-8 ${card.color}`} />
            </div>
          </div>
        );
      })}
    </div>
  );
};