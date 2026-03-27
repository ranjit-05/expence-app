// pages/Analytics.jsx
import { useMemo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useFinance } from '../context/FinanceContext';
import { SpendingPieChart } from '../components/Charts/SpendingPieChart';
import { MonthlyTrendChart } from '../components/Charts/MonthlyTrendChart';
import { IncomeExpenseChart } from '../components/Charts/IncomeExpenseChart';
import { StatCard } from '../components/StatCard';
import { formatCompact, CATEGORY_COLORS } from '../utils/currencyFormatter';
import { format, parseISO, startOfMonth } from 'date-fns';
import { MdTrendingUp, MdAttachMoney, MdBarChart } from 'react-icons/md';

function ChartCard({ title, subtitle, children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      style={{
        background: 'var(--bg-card)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-card)',
        borderRadius: 'var(--radius-xl)',
        padding: '24px',
      }}
    >
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '15px', fontWeight: 700 }}>
          {title}
        </h3>
        {subtitle && (
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {subtitle}
          </p>
        )}
      </div>
      {children}
    </motion.div>
  );
}

export default function Analytics() {
  const { transactions } = useFinance();
  const [exchangeInfo, setExchangeInfo] = useState(null);

  // Compute analytics data
  const data = useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0);

    const netBalance = totalIncome - totalExpenses;

    // Spending by category (pie)
    const catMap = {};
    transactions.filter((t) => t.type === 'expense').forEach((t) => {
      catMap[t.category] = (catMap[t.category] || 0) + t.amount;
    });
    const pieData = Object.entries(catMap)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    const topCategory = pieData[0]?.name || '—';

    // Monthly trend data (last 6 months)
    const monthlyMap = {};
    transactions.forEach((t) => {
      try {
        const month = format(startOfMonth(parseISO(t.date)), 'MMM yyyy');
        if (!monthlyMap[month]) monthlyMap[month] = { month, income: 0, expenses: 0 };
        if (t.type === 'income') monthlyMap[month].income += t.amount;
        else monthlyMap[month].expenses += t.amount;
      } catch {}
    });

    const monthlyData = Object.values(monthlyMap).sort(
      (a, b) => new Date('01 ' + a.month) - new Date('01 ' + b.month)
    );

    // Savings rate
    const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome) * 100 : 0;

    // Recurring vs one-time
    const recurringTotal = transactions
      .filter((t) => t.recurring && t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0);

    return {
      totalIncome,
      totalExpenses,
      netBalance,
      pieData,
      topCategory,
      monthlyData,
      savingsRate,
      recurringTotal,
      txCount: transactions.length,
    };
  }, [transactions]);

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '32px', fontWeight: 600 }}>
          Insights
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>
          Deep dive into your financial patterns
        </p>
      </div>

      {/* KPI Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '16px',
          marginBottom: '28px',
        }}
      >
        <StatCard
          label="Total Income"
          value={formatCompact(data.totalIncome)}
          icon="💰"
          color="var(--income)"
          sub={`${transactions.filter((t) => t.type === 'income').length} transactions`}
          delay={0}
        />
        <StatCard
          label="Total Expenses"
          value={formatCompact(data.totalExpenses)}
          icon="💸"
          color="var(--expense)"
          sub={`${transactions.filter((t) => t.type === 'expense').length} transactions`}
          delay={0.05}
        />
        <StatCard
          label="Net Balance"
          value={formatCompact(Math.abs(data.netBalance))}
          icon={data.netBalance >= 0 ? '📈' : '📉'}
          color={data.netBalance >= 0 ? 'var(--income)' : 'var(--expense)'}
          sub={data.netBalance >= 0 ? 'Total savings' : 'Total deficit'}
          delay={0.1}
        />
        <StatCard
          label="Savings Rate"
          value={`${data.savingsRate.toFixed(1)}%`}
          icon="🎯"
          color="var(--gold)"
          sub={data.savingsRate >= 20 ? '✅ Healthy rate' : '⚠️ Below 20%'}
          delay={0.15}
        />
        <StatCard
          label="Top Category"
          value={data.topCategory}
          icon="🏷️"
          color={CATEGORY_COLORS[data.topCategory] || 'var(--blue)'}
          sub="Highest spending"
          delay={0.2}
        />
        <StatCard
          label="Recurring Costs"
          value={formatCompact(data.recurringTotal)}
          icon="🔁"
          color="var(--purple)"
          sub="Monthly commitments"
          delay={0.25}
        />
      </div>

      {/* Charts Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '20px',
          marginBottom: '20px',
        }}
      >
        <ChartCard
          title="Spending by Category"
          subtitle="Proportional expense distribution"
          delay={0.3}
        >
          <SpendingPieChart data={data.pieData} />
        </ChartCard>

        <ChartCard
          title="Monthly Spending Trend"
          subtitle="Income vs expenses over time"
          delay={0.35}
        >
          <MonthlyTrendChart data={data.monthlyData} />
        </ChartCard>
      </div>

      {/* Full-width bar chart */}
      <ChartCard
        title="Income vs Expenses Comparison"
        subtitle="Side-by-side monthly comparison"
        delay={0.4}
      >
        <IncomeExpenseChart data={data.monthlyData} />
      </ChartCard>

      {/* Category detail table */}
      {data.pieData.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          style={{
            background: 'var(--bg-card)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-card)',
            borderRadius: 'var(--radius-xl)',
            padding: '24px',
            marginTop: '20px',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '15px',
              fontWeight: 700,
              marginBottom: '16px',
            }}
          >
            Category Breakdown Table
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '13px',
              }}
            >
              <thead>
                <tr>
                  {['Category', 'Amount', '% of Total', 'Transactions'].map((h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: h === 'Category' ? 'left' : 'right',
                        padding: '8px 12px',
                        color: 'var(--text-muted)',
                        fontWeight: 600,
                        fontSize: '11px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.8px',
                        borderBottom: '1px solid var(--border)',
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.pieData.map((row, i) => {
                  const pct = data.totalExpenses > 0 ? (row.value / data.totalExpenses) * 100 : 0;
                  const count = transactions.filter(
                    (t) => t.type === 'expense' && t.category === row.name
                  ).length;
                  return (
                    <tr
                      key={row.name}
                      style={{
                        background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
                      }}
                    >
                      <td style={{ padding: '10px 12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span
                          style={{
                            width: '10px',
                            height: '10px',
                            borderRadius: '50%',
                            background: CATEGORY_COLORS[row.name] || '#888',
                            flexShrink: 0,
                            display: 'inline-block',
                          }}
                        />
                        {row.name}
                      </td>
                      <td
                        style={{
                          padding: '10px 12px',
                          textAlign: 'right',
                          fontFamily: 'var(--font-mono)',
                          fontWeight: 600,
                          color: 'var(--expense)',
                        }}
                      >
                        {formatCompact(row.value)}
                      </td>
                      <td
                        style={{
                          padding: '10px 12px',
                          textAlign: 'right',
                          color: 'var(--text-secondary)',
                          fontFamily: 'var(--font-mono)',
                        }}
                      >
                        {pct.toFixed(1)}%
                      </td>
                      <td
                        style={{
                          padding: '10px 12px',
                          textAlign: 'right',
                          color: 'var(--text-muted)',
                        }}
                      >
                        {count}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  );
}
