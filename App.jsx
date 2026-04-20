// src/App.jsx
import React from 'react';
import { FinanceProvider, useFinance } from './context/FinanceContext';
import TransactionForm from './components/TransactionForm';
import Dashboard from './components/Dashboard';
import TransactionList from './components/TransactionList';

function AppContent() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-pink-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-6">
            💰 Expense Tracker
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Track your income and expenses effortlessly. Data saves automatically in your browser!
          </p>
        </div>

        <main className="space-y-8">
          <TransactionForm />
          <Dashboard />
          <TransactionList />
        </main>

        {/* Footer */}
        <div className="mt-20 text-center text-gray-500 text-sm">
          <p>Built with React + Context API + localStorage ✨</p>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <FinanceProvider>
      <AppContent />
    </FinanceProvider>
  );
}

export default App;