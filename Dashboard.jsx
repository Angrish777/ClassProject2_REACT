// src/components/Dashboard.jsx
import React from 'react';
import { TrendingUp, TrendingDown, DollarSign } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const Dashboard = () => {
  const { totals, budget, setBudget } = useFinance();

  // Safety check: Avoid division by zero if budget is 0
  const spentPercentage = budget > 0 ? (totals.expenses / budget) * 100 : 0;
  const isOverBudget = spentPercentage > 100;

  return (
    <>
      {/* Cards Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Balance Card */}
        <div className="bg-gradient-to-br from-green-400 to-green-500 text-white p-8 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <DollarSign className="w-6 h-6" />
            </div>
            <TrendingUp className="w-8 h-8 opacity-90" />
          </div>
          <h3 className="text-3xl font-bold">${totals.balance.toFixed(2)}</h3>
          <p className="text-green-100">Total Balance</p>
        </div>

        {/* Income Card */}
        <div className="bg-gradient-to-br from-blue-400 to-blue-500 text-white p-8 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-3xl font-bold">${totals.income.toFixed(2)}</h3>
          <p className="text-blue-100">Total Income</p>
        </div>

        {/* Expenses Card */}
        <div className="bg-gradient-to-br from-red-400 to-red-500 text-white p-8 rounded-2xl shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <TrendingDown className="w-6 h-6" />
            </div>
          </div>
          <h3 className="text-3xl font-bold">${totals.expenses.toFixed(2)}</h3>
          <p className="text-red-100">Total Expenses</p>
        </div>
      </div>

      {/* Budget Progress Bar Container */}
      <div className="bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h3 className="text-2xl font-bold text-gray-800">Monthly Budget</h3>
            <p className="text-gray-600">
              {spentPercentage.toFixed(1)}% of ${budget.toLocaleString()}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-500 font-medium">Set Budget:</label>
            <input
              type="number"
              defaultValue={budget}
              onBlur={(e) => setBudget(Number(e.target.value))}
              className="w-32 p-2 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>
        
        <div className="relative pt-4">
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className={`h-4 rounded-full transition-all duration-1000 ease-out ${
                isOverBudget
                  ? 'bg-red-500'
                  : 'bg-gradient-to-r from-blue-500 to-green-500'
              }`}
              style={{ width: `${Math.min(spentPercentage, 100)}%` }}
            />
          </div>
          {isOverBudget && (
            <div className="absolute -top-4 right-0">
              <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold animate-pulse shadow-sm">
                Over Budget!
              </span>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Dashboard;