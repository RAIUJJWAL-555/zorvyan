import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { mockTransactions } from '../data/mockData';

const AppContext = createContext();

export const useAppContext = () => {
  return useContext(AppContext);
};

export const AppProvider = ({ children }) => {
  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });

  // Role state
  const [role, setRole] = useState(() => {
    return localStorage.getItem('role') || 'Viewer';
  });

  // Transactions state
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('transactions');
    return saved ? JSON.parse(saved) : mockTransactions;
  });

  // Global filters
  const [filters, setFilters] = useState({
    search: '',
    type: 'All',
    category: 'All',
  });

  // Apply Theme
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Persist role
  useEffect(() => {
    localStorage.setItem('role', role);
  }, [role]);

  // Persist transactions
  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const addTransaction = (transaction) => {
    setTransactions((prev) => [{ ...transaction, id: uuidv4() }, ...prev]);
  };

  const editTransaction = (updatedTransaction) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === updatedTransaction.id ? updatedTransaction : t))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const updateFilters = (newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  const value = {
    theme,
    toggleTheme,
    role,
    setRole,
    transactions,
    addTransaction,
    editTransaction,
    deleteTransaction,
    filters,
    updateFilters,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
