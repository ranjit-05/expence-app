// useBudget.js — Budget calculation logic
import { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { format, startOfMonth, endOfMonth, isWithinInterval, parseISO } from 'date-fns';

export function useBudget() {
  const { transactions, budget, setBudget } = useFinance();

  const metrics = useMemo(() => {
    const now = new Date();
    const monthStart = startOfMonth(now);
    const monthEnd = endOfMonth(now);

    // Filter transactions for current month
    const thisMonth = transactions.filter((t) => {
      try {
        return isWithinInterval(parseISO(t.date), { start: monthStart, end: monthEnd });
      } catch {
        return false;
      }
    });

    const totalIncome = thisMonth
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = thisMonth
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const monthlyBudget = budget.monthlyBudget || 0;
    const remaining = monthlyBudget - totalExpenses;
    const percentUsed = monthlyBudget > 0 ? Math.min((totalExpenses / monthlyBudget) * 100, 100) : 0;
    const isOverBudget = totalExpenses > monthlyBudget;

    // Category breakdown for current month expenses
    const categoryBreakdown = thisMonth
      .filter((t) => t.type === 'expense')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {});

    const currentMonth = format(now, 'MMMM yyyy');

    return {
      totalIncome,
      totalExpenses,
      monthlyBudget,
      remaining,
      percentUsed,
      isOverBudget,
      categoryBreakdown,
      currentMonth,
      netBalance: totalIncome - totalExpenses,
    };
  }, [transactions, budget]);

  return { ...metrics, setBudget, rawBudget: budget };
}
