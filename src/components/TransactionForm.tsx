import React, { useState } from 'react';
import { Plus, DollarSign, ShoppingCart, Wallet } from 'lucide-react';

interface TransactionFormProps {
  onSubmit: (transaction: {
    type: 'income' | 'expense' | 'savings';
    amount: number;
    category: string;
    source?: string;
    action?: 'deposit' | 'withdrawal';
  }) => void;
}

const expenseCategories = [
  'Alimentación',
  'Transporte',
  'Entretenimiento',
  'Salud',
  'Educación',
  'Servicios',
  'Ropa',
  'Hogar',
  'Otros'
];

const incomeCategories = [
  'NTT',
  'Padre',
  'Madre',
  'Markup'
];

export const TransactionForm: React.FC<TransactionFormProps> = ({ onSubmit }) => {
  const [activeTab, setActiveTab] = useState<'income' | 'expense' | 'savings'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [source, setSource] = useState('');
  const [action, setAction] = useState<'deposit' | 'withdrawal'>('deposit');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) return;

    onSubmit({
      type: activeTab,
      amount: parseFloat(amount),
      category: activeTab === "expense"
        ? category || 'Otros'
        : activeTab === "income"
          ? source || 'Otros'
          : 'Ahorros',
      source: activeTab === 'income' ? source : undefined,
      action: activeTab === 'savings' ? action : undefined
    });

    // Reset form
    setAmount('');
    setCategory('');
    setSource('');
  };

  const tabs = [
    { id: 'income' as const, label: 'Ingresos', icon: DollarSign, color: 'text-green-600' },
    { id: 'expense' as const, label: 'Gastos', icon: ShoppingCart, color: 'text-red-600' },
    { id: 'savings' as const, label: 'Ahorros', icon: Wallet, color: 'text-blue-600' }
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-6">Registrar Transacción</h2>

      {/* Tabs */}
      <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-6">
        {tabs.map(tab => {
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center py-2 px-3 rounded-md text-sm font-medium transition-colors ${activeTab === tab.id
                ? 'bg-white shadow-sm text-gray-900'
                : 'text-gray-600 hover:text-gray-900'
                }`}
            >
              <IconComponent className={`w-4 h-4 mr-2 ${activeTab === tab.id ? tab.color : ''}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Monto ($)
          </label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0.00"
            required
          />
        </div>

        {activeTab === 'income' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Fuente
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Seleccionar fuente</option>
              {incomeCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        )}

        {activeTab === 'expense' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Categoría
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">Seleccionar categoría</option>
              {expenseCategories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        )}

        {activeTab === 'savings' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Acción
            </label>
            <div className="flex space-x-4">
              <label className="flex items-center">
                <input
                  type="radio"
                  value="deposit"
                  checked={action === 'deposit'}
                  onChange={(e) => setAction(e.target.value as 'deposit' | 'withdrawal')}
                  className="mr-2"
                />
                Depósito
              </label>
              <label className="flex items-center">
                <input
                  type="radio"
                  value="withdrawal"
                  checked={action === 'withdrawal'}
                  onChange={(e) => setAction(e.target.value as 'deposit' | 'withdrawal')}
                  className="mr-2"
                />
                Retiro
              </label>
            </div>
          </div>
        )}


        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center"
        >
          <Plus className="w-4 h-4 mr-2" />
          Agregar {activeTab === 'income' ? 'Ingreso' : activeTab === 'expense' ? 'Gasto' : 'Ahorro'}
        </button>
      </form>
    </div>
  );
};