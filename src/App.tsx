import React from 'react';
import { PiggyBank } from 'lucide-react';
import { useFinanceData } from './hooks/useFinanceData';
import { TransactionForm } from './components/TransactionForm';
import { Summary } from './components/Summary';
import { ExpenseChart } from './components/ExpenseChart';
import { TransactionList } from './components/TransactionList';
import { MonthSelector } from './components/MonthSelector';

function App() {
  const { addTransaction, deleteTransaction, getMonthlyData, selectedMonth, setSelectedMonth } = useFinanceData();
  const monthlyData = getMonthlyData();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <PiggyBank className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">FinanceManager</h1>
                <p className="text-sm text-gray-500">Gestiona tus finanzas personales</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Month Selector */}
        <MonthSelector selectedMonth={selectedMonth} onMonthChange={setSelectedMonth} />

        {/* Summary Cards */}
        <div className="mb-8">
          <Summary data={monthlyData} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Transaction Form */}
          <div className="lg:col-span-1">
            <TransactionForm onSubmit={addTransaction} />
          </div>

          {/* Charts and Transactions */}
          <div className="lg:col-span-2 space-y-8">
            {/* Expense Chart */}
            <ExpenseChart transactions={monthlyData.transactions} />

            {/* Recent Transactions */}
            <TransactionList
              transactions={monthlyData.transactions.slice(0, 10)}
              onDelete={deleteTransaction}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;