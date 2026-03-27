// useTransactions.js — CRUD + filter/sort/search logic
import { useState, useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';

export function useTransactions() {
  const { transactions, addTransaction, deleteTransaction, updateTransaction } = useFinance();

  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [sortBy, setSortBy] = useState('date-desc');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const filtered = useMemo(() => {
    let result = [...transactions];

    // Search by title or notes
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          (t.notes && t.notes.toLowerCase().includes(q))
      );
    }

    // Filter by category
    if (filterCategory !== 'All') {
      result = result.filter((t) => t.category === filterCategory);
    }

    // Filter by type
    if (filterType !== 'All') {
      result = result.filter((t) => t.type === filterType);
    }

    // Filter by date range
    if (dateFrom) {
      result = result.filter((t) => t.date >= dateFrom);
    }
    if (dateTo) {
      result = result.filter((t) => t.date <= dateTo);
    }

    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc':
          return new Date(b.date) - new Date(a.date);
        case 'date-asc':
          return new Date(a.date) - new Date(b.date);
        case 'amount-desc':
          return b.amount - a.amount;
        case 'amount-asc':
          return a.amount - b.amount;
        case 'category':
          return a.category.localeCompare(b.category);
        default:
          return 0;
      }
    });

    return result;
  }, [transactions, search, filterCategory, filterType, sortBy, dateFrom, dateTo]);

  return {
    transactions,
    filtered,
    search,
    setSearch,
    filterCategory,
    setFilterCategory,
    filterType,
    setFilterType,
    sortBy,
    setSortBy,
    dateFrom,
    setDateFrom,
    dateTo,
    setDateTo,
    addTransaction,
    deleteTransaction,
    updateTransaction,
  };
}
