import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';
import { fetchExchangeRates } from '../services/api';

export const FinanceContext = createContext();

// Custom hook for consuming context
export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('useFinance must be used within FinanceProvider');
  return context;
};

// Sample data to showcase the app on first load
const SAMPLE_TRANSACTIONS = [
  {
    id: 'sample-1',
    title: 'Monthly Salary',
    amount: 85000,
    category: 'Income',
    type: 'income',
    date: '2025-03-01',
    notes: 'Regular salary from company',
    recurring: true,
  },
  {
    id: 'sample-2',
    title: 'House Rent',
    amount: 22000,
    category: 'Rent',
    type: 'expense',
    date: '2025-03-01',
    notes: 'Monthly rent for 2BHK apartment',
    recurring: true,
  },
  {
    id: 'sample-3',
    title: 'Grocery Shopping',
    amount: 4200,
    category: 'Food',
    type: 'expense',
    date: '2025-03-03',
    notes: 'Weekly grocery at BigBasket',
    recurring: false,
  },
  {
    id: 'sample-4',
    title: 'Netflix Subscription',
    amount: 649,
    category: 'Subscriptions',
    type: 'expense',
    date: '2025-03-05',
    notes: 'Monthly streaming plan',
    recurring: true,
  },
  {
    id: 'sample-5',
    title: 'Freelance Project',
    amount: 30000,
    category: 'Income',
    type: 'income',
    date: '2025-03-08',
    notes: 'UI/UX design project payment',
    recurring: false,
  },
  {
    id: 'sample-6',
    title: 'Uber Rides',
    amount: 1400,
    category: 'Travel',
    type: 'expense',
    date: '2025-03-10',
    notes: 'Weekly commute and outings',
    recurring: false,
  },
  {
    id: 'sample-7',
    title: 'Amazon Shopping',
    amount: 5800,
    category: 'Shopping',
    type: 'expense',
    date: '2025-03-12',
    notes: 'Electronics and home essentials',
    recurring: false,
  },
  {
    id: 'sample-8',
    title: 'Gym Membership',
    amount: 2500,
    category: 'Health',
    type: 'expense',
    date: '2025-03-01',
    notes: 'Monthly fitness membership',
    recurring: true,
  },
  {
    id: 'sample-9',
    title: 'Electricity Bill',
    amount: 1950,
    category: 'Utilities',
    type: 'expense',
    date: '2025-03-15',
    notes: 'Monthly electricity bill',
    recurring: true,
  },
  {
    id: 'sample-10',
    title: 'Swiggy Orders',
    amount: 2100,
    category: 'Food',
    type: 'expense',
    date: '2025-03-18',
    notes: 'Food delivery this month',
    recurring: false,
  },
  {
    id: 'sample-11',
    title: 'Spotify Premium',
    amount: 119,
    category: 'Subscriptions',
    type: 'expense',
    date: '2025-03-01',
    notes: 'Music streaming',
    recurring: true,
  },
  {
    id: 'sample-12',
    title: 'Doctor Visit',
    amount: 800,
    category: 'Health',
    type: 'expense',
    date: '2025-03-20',
    notes: 'Regular health checkup',
    recurring: false,
  },
  {
    id: 'sample-13',
    title: 'Internet Bill',
    amount: 999,
    category: 'Utilities',
    type: 'expense',
    date: '2025-03-05',
    notes: 'Monthly broadband plan',
    recurring: true,
  },
  {
    id: 'sample-14',
    title: 'Movie Night',
    amount: 760,
    category: 'Entertainment',
    type: 'expense',
    date: '2025-03-22',
    notes: 'Tickets + popcorn at PVR',
    recurring: false,
  },
  {
    id: 'sample-15',
    title: 'Dividend Income',
    amount: 4500,
    category: 'Income',
    type: 'income',
    date: '2025-03-25',
    notes: 'Quarterly dividend from mutual funds',
    recurring: false,
  },
];

const DEFAULT_BUDGET = { monthlyBudget: 50000 };

export function FinanceProvider({ children }) {
  // Lazy state initialization from localStorage
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem('ff_transactions');
      return stored ? JSON.parse(stored) : SAMPLE_TRANSACTIONS;
    } catch {
      return SAMPLE_TRANSACTIONS;
    }
  });

  const [budget, setBudgetState] = useState(() => {
    try {
      const stored = localStorage.getItem('ff_budget');
      return stored ? JSON.parse(stored) : DEFAULT_BUDGET;
    } catch {
      return DEFAULT_BUDGET;
    }
  });

  const [exchangeRates, setExchangeRates] = useState(null);
  const [currency, setCurrency] = useState('INR');
  const [ratesLoading, setRatesLoading] = useState(false);

  // Persist transactions to localStorage when they change
  useEffect(() => {
    try {
      localStorage.setItem('ff_transactions', JSON.stringify(transactions));
    } catch (err) {
      console.error('Failed to save transactions:', err);
    }
  }, [transactions]);

  // Persist budget to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('ff_budget', JSON.stringify(budget));
    } catch (err) {
      console.error('Failed to save budget:', err);
    }
  }, [budget]);

  // Fetch exchange rates on mount
  useEffect(() => {
    setRatesLoading(true);
    fetchExchangeRates('INR')
      .then((rates) => setExchangeRates(rates))
      .catch(() => console.warn('Exchange rates unavailable, using defaults'))
      .finally(() => setRatesLoading(false));
  }, []);

  // CRUD operations
  function addTransaction(data) {
    const newTx = {
      ...data,
      id: uuidv4(),
      amount: Number(data.amount),
    };
    setTransactions((prev) => [newTx, ...prev]);
    toast.success('Transaction added!');
  }

  function deleteTransaction(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
    toast.success('Transaction deleted');
  }

  function updateTransaction(id, data) {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...data, amount: Number(data.amount) } : t))
    );
    toast.success('Transaction updated!');
  }

  function setBudget(data) {
    setBudgetState(data);
    toast.success('Budget updated!');
  }

  const value = {
    transactions,
    budget,
    exchangeRates,
    ratesLoading,
    currency,
    setCurrency,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    setBudget,
  };

  return (
    <FinanceContext.Provider value={value}>
      {children}
    </FinanceContext.Provider>
  );
}
