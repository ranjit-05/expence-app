// components/BudgetCard.jsx
import { motion } from 'framer-motion';
import { MdWarning, MdCheckCircle } from 'react-icons/md';
import { formatINR } from '../utils/currencyFormatter';

export function BudgetCard({ totalExpenses, monthlyBudget, percentUsed, remaining, isOverBudget }) {
  const barColor = percentUsed > 90
    ? 'var(--expense)'
    : percentUsed > 70
    ? 'var(--gold)'
    : 'var(--income)';

  return (
    <div
      style={{
        background: 'var(--bg-card)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: `1px solid ${isOverBudget ? 'rgba(255,61,113,0.3)' : 'var(--border)'}`,
        boxShadow: 'var(--shadow-card)',
        borderRadius: 'var(--radius-xl)',
        padding: '24px',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '20px',
        }}
      >
        <div>
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '6px' }}>
            Monthly Budget
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              fontSize: '28px',
              color: 'var(--text-primary)',
            }}
          >
            {formatINR(monthlyBudget)}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 12px',
            borderRadius: '20px',
            background: isOverBudget ? 'var(--expense-bg)' : 'var(--income-bg)',
            color: isOverBudget ? 'var(--expense)' : 'var(--income)',
            fontSize: '13px',
            fontWeight: 600,
          }}
        >
          {isOverBudget ? <MdWarning /> : <MdCheckCircle />}
          {isOverBudget ? 'Over Budget' : 'On Track'}
        </div>
      </div>

      {/* Progress Bar */}
      <div style={{ marginBottom: '16px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '8px',
            fontSize: '13px',
          }}
        >
          <span style={{ color: 'var(--text-secondary)' }}>
            Spent: <span style={{ color: 'var(--expense)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{formatINR(totalExpenses)}</span>
          </span>
          <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
            {percentUsed.toFixed(1)}%
          </span>
        </div>

        <div
          style={{
            height: '10px',
            background: 'var(--bg-surface)',
            borderRadius: '99px',
            overflow: 'hidden',
          }}
        >
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentUsed}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            style={{
              height: '100%',
              background: barColor,
              borderRadius: '99px',
              boxShadow: `0 0 10px ${barColor}60`,
            }}
          />
        </div>
      </div>

      {/* Remaining */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '12px',
          background: 'var(--bg-surface)',
          borderRadius: 'var(--radius-md)',
          fontSize: '13px',
        }}
      >
        <span style={{ color: 'var(--text-muted)' }}>Remaining</span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontWeight: 700,
            color: remaining >= 0 ? 'var(--income)' : 'var(--expense)',
          }}
        >
          {remaining >= 0 ? '+' : ''}{formatINR(remaining)}
        </span>
      </div>
    </div>
  );
}
