// pages/Dashboard.jsx
import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useFinance } from '../context/FinanceContext';
import { useBudget } from '../hooks/useBudget';
import { StatCard } from '../components/StatCard';
import { BudgetCard } from '../components/BudgetCard';
import { SpendingPieChart } from '../components/Charts/SpendingPieChart';
import { MdArrowForward, MdTrendingUp, MdTrendingDown, MdSwapHoriz } from 'react-icons/md';
import { formatCompact, CATEGORY_COLORS } from '../utils/currencyFormatter';
import { format, parseISO } from 'date-fns';

export default function Dashboard() {
  const { transactions } = useFinance();
  const budget = useBudget();

  // Compute analytics from all transactions
  const analytics = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0);

    const netBalance = totalIncome - totalExpenses;

    // Category breakdown for pie chart
    const catMap = {};
    transactions.filter((t) => t.type === 'expense').forEach((t) => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount;
    });
    const pieData = Object.entries(catMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    const topCategory = pieData[0] || null;

    // Recent 5 transactions
    const recent = [...transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5);

    return { totalIncome, totalExpenses, netBalance, pieData, topCategory, recent };
  }, [transactions]);

  const cardGrid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '16px',
    marginBottom: '28px',
  };

  return (
    <div>
      {/* Page Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 600 }}>
          Overview
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>
          {budget.currentMonth} — Activity Summary
        </p>
      </div>

      {/* Stat Cards */}
      <div style={cardGrid}>
        <StatCard
          label="Total Income"
          value={formatCompact(analytics.totalIncome)}
          icon="💰"
          color="var(--income)"
          sub={`${transactions.filter((t) => t.type === 'income').length} transactions`}
          delay={0}
        />
        <StatCard
          label="Total Expenses"
          value={formatCompact(analytics.totalExpenses)}
          icon="💸"
          color="var(--expense)"
          sub={`${transactions.filter((t) => t.type === 'expense').length} transactions`}
          delay={0.05}
        />
        <StatCard
          label="Net Balance"
          value={formatCompact(Math.abs(analytics.netBalance))}
          icon={analytics.netBalance >= 0 ? '📈' : '📉'}
          color={analytics.netBalance >= 0 ? 'var(--income)' : 'var(--expense)'}
          sub={analytics.netBalance >= 0 ? 'Savings' : 'Deficit'}
          delay={0.1}
        />
        {analytics.topCategory && (
          <StatCard
            label="Top Category"
            value={analytics.topCategory.name}
            icon={analytics.topCategory.name === 'Food' ? '🍔' : analytics.topCategory.name === 'Rent' ? '🏠' : '📊'}
            color={CATEGORY_COLORS[analytics.topCategory.name] || 'var(--gold)'}
            sub={formatCompact(analytics.topCategory.value) + ' spent'}
            delay={0.15}
          />
        )}
      </div>

      {/* Middle Row: Budget + Pie */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
          marginBottom: '28px',
        }}
      >
        {/* Budget Card */}
        <BudgetCard {...budget} />

        {/* Pie Chart */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{
            background: 'var(--bg-card)',
            backdropFilter: 'blur(24px)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-card)',
            borderRadius: 'var(--radius-xl)',
            padding: '24px',
          }}
        >
          <div style={{ marginBottom: '16px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, fontFamily: 'var(--font-display)' }}>
              Spending by Category
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
              All time breakdown
            </p>
          </div>
          <SpendingPieChart data={analytics.pieData} />
        </motion.div>
      </div>

      {/* Recent Transactions */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        style={{
          background: 'var(--bg-card)',
          backdropFilter: 'blur(24px)',
          border: '1px solid var(--border)',
          boxShadow: 'var(--shadow-card)',
          borderRadius: 'var(--radius-xl)',
          padding: '24px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '18px',
          }}
        >
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 600, fontFamily: 'var(--font-display)' }}>
              Recent Activity
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
              Latest updates
            </p>
          </div>
          <Link
            to="/transactions"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '13px',
              color: 'var(--gold)',
              fontWeight: 600,
              padding: '7px 14px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid rgba(234,170,0,0.3)',
              background: 'var(--gold-glow)',
              transition: 'all 0.15s',
            }}
          >
            View All <MdArrowForward size={16} />
          </Link>
        </div>

        {/* Recent List */}
        {analytics.recent.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)', fontSize: '14px' }}>
            <MdSwapHoriz size={32} style={{ marginBottom: '8px', opacity: 0.4 }} />
            <p>No transactions yet</p>
            <Link to="/transactions/new" style={{ color: 'var(--gold)', fontWeight: 600 }}>
              Add your first transaction →
            </Link>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {analytics.recent.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  background: 'var(--bg-surface)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: t.type === 'income' ? 'var(--income)' : 'var(--expense)',
                      flexShrink: 0,
                      boxShadow: `0 0 6px ${t.type === 'income' ? 'var(--income)' : 'var(--expense)'}`,
                    }}
                  />
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600 }}>{t.title}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                      {t.category} · {t.date}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontWeight: 700,
                    fontSize: '14px',
                    color: t.type === 'income' ? 'var(--income)' : 'var(--expense)',
                  }}
                >
                  {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
