// src/components/TransactionList.jsx
import React, { useState } from 'react';
import { Trash2, Search } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const TransactionList = () => {
  const { transactions, deleteTransaction, categories } = useFinance();
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = transactions.filter(transaction => {
    const matchesCategory = filterCategory === 'All' || transaction.category === filterCategory;
    const matchesSearch = transaction.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Filters */}
      <div className="p-6 border-b bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="flex-1 max-w-md relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 min-w-[120px]"
          >
            <option>All</option>
            {categories.map(cat => (
              <option key={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Transactions */}
      <div className="max-h-96 overflow-y-auto">
        {filteredTransactions.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            <Search className="w-16 h-16 mx-auto mb-6 opacity-30" />
            <p className="text-xl font-medium mb-2">No transactions match your filters</p>
            <p className="text-sm">Try adjusting search or category filter</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredTransactions.map(transaction => (
              <div key={transaction.id} className="p-6 hover:bg-gray-50 relative group">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        transaction.type === 'income'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {transaction.category}
                      </span>
                      <h4 className="font-semibold text-lg text-gray-900 leading-tight">
                        {transaction.title}
                      </h4>
                    </div>
                    <p className="text-sm text-gray-500">
                      {new Date(transaction.date || transaction.id).toLocaleDateString('en-US', {
                        weekday: 'short',
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  
                  <div className="text-right ml-6 flex-shrink-0">
                    <p className={`text-2xl font-bold ${
                      transaction.type === 'income' 
                        ? 'text-green-600' 
                        : 'text-red-600'
                    }`}>
                      {transaction.type === 'income' ? '+' : '-'}$
                      {Math.abs(transaction.amount).toFixed(2)}
                    </p>
                  </div>
                </div>
                
                {/* Delete button - positioned properly */}
                <button
                  onClick={() => deleteTransaction(transaction.id)}
                  className="absolute top-6 right-6 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200 opacity-0 group-hover:opacity-100 invisible group-hover:visible"
                  title="Delete transaction"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Summary */}
      {filteredTransactions.length > 0 && (
        <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border-t">
          <p className="text-sm text-gray-600">
            Showing {filteredTransactions.length} of {transactions.length} transactions
          </p>
        </div>
      )}
    </div>
  );
};

export default TransactionList;