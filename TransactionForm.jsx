// src/components/TransactionForm.jsx
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const TransactionForm = () => {
  // Local form state
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: 'Food',
    type: 'expense'
  });

  const { addTransaction, categories } = useFinance();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Create transaction object with unique ID
    const transaction = {
      id: Date.now().toString(), // Simple unique ID
      ...formData,
      amount: Number(formData.amount) // Convert to number
    };

    // DATA FLOW: Form → Context → All components re-render with new data
    addTransaction(transaction);
    
    // Reset form
    setFormData({
      title: '',
      amount: '',
      category: 'Food',
      type: 'expense'
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-8 rounded-2xl shadow-lg mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
        <Plus className="w-8 h-8 text-green-500" />
        Add Transaction
      </h2>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Title
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Grocery shopping"
            required
          />
        </div>

        {/* Amount */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Amount ($)
          </label>
          <input
            type="number"
            step="0.01"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0.00"
            required
          />
        </div>

        {/* Category */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Category
          </label>
          <select
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Type */}
        <div className="md:col-span-2">
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value="expense"
                checked={formData.type === 'expense'}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-5 h-5 text-blue-600"
              />
              <span className="text-sm font-medium text-gray-700 flex items-center gap-1">
                <Minus className="w-4 h-4 text-red-500" />
                Expense
              </span>
            </label>
            
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value="income"
                checked={formData.type === 'income'}
                onChange={(e) => setFormData({...formData, type: e.target.value})}
                className="w-5 h-5 text-green-600"
              />
              <span className="text-sm font-medium text-gray-700 flex items-center gap-1">
                <Plus className="w-4 h-4 text-green-500" />
                Income
              </span>
            </label>
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full mt-6 bg-gradient-to-r from-blue-500 to-blue-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
      >
        <Plus className="w-5 h-5" />
        Add Transaction
      </button>
    </form>
  );
};

export default TransactionForm;