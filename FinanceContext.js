// src/context/FinanceContext.js
import React, { createContext, useContext, useReducer, useEffect } from 'react';

const FinanceContext = createContext();

const CATEGORIES = ['Food', 'Travel', 'Rent', 'Shopping', 'Salary', 'Other'];

const financeReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions]
      };
    
    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload)
      };
    
    case 'SET_BUDGET':
      return {
        ...state,
        budget: action.payload
      };
    
    case 'SET_TRANSACTIONS':
      return {
        ...state,
        transactions: action.payload || []
      };
    
    default:
      return state;
  }
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within FinanceProvider');
  }
  return context;
};

export const FinanceProvider = ({ children }) => {
  const [state, dispatch] = useReducer(financeReducer, {
    transactions: [],
    budget: 2000
  });

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(state.transactions));
    localStorage.setItem('budget', state.budget.toString());
  }, [state.transactions, state.budget]);

  // Load from localStorage
  useEffect(() => {
    try {
      const savedTransactions = localStorage.getItem('transactions');
      const savedBudget = localStorage.getItem('budget');
      
      if (savedTransactions) {
        dispatch({ 
          type: 'SET_TRANSACTIONS', 
          payload: JSON.parse(savedTransactions) 
        });
      }
      if (savedBudget) {
        dispatch({ 
          type: 'SET_BUDGET', 
          payload: Number(savedBudget) || 2000 
        });
      }
    } catch (error) {
      console.error('Error loading from localStorage:', error);
    }
  }, []);

  const addTransaction = (transactionData) => {
    const transaction = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9), // Unique ID
      ...transactionData,
      amount: Number(transactionData.amount),
      date: new Date().toISOString()
    };
    dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
  };

  const deleteTransaction = (id) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  };

  const setBudget = (budget) => {
    dispatch({ type: 'SET_BUDGET', payload: Number(budget) || 0 });
  };

  const totals = (() => {
    const income = state.transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);
    
    const expenses = state.transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);
    
    return { 
      income, 
      expenses, 
      balance: income - expenses 
    };
  })();

  const value = {
    transactions: state.transactions,
    budget: state.budget,
    totals,
    addTransaction,
    deleteTransaction,
    setBudget,
    categories: CATEGORIES
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
};