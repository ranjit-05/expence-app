// pages/Budget.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useBudget } from '../hooks/useBudget';
import { BudgetCard } from '../components/BudgetCard';
import { formatINR, CATEGORY_COLORS, CATEGORY_ICONS } from '../utils/currencyFormatter';
import { MdEdit, MdSave, MdWarning } from 'react-icons/md';

const budgetSchema = yup.object({
  monthlyBudget: yup
    .number()
    .typeError('Must be a number')
    .required('Budget is required')
    .positive('Budget must be greater than 0')
    .max(100000000, 'Budget too large'),
});

export default function Budget() {
  const budget = useBudget();
  const [editing, setEditing] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(budgetSchema),
    defaultValues: { monthlyBudget: budget.rawBudget.monthlyBudget },
  });

  function onSave(data) {
    budget.setBudget({ monthlyBudget: Number(data.monthlyBudget) });
    setEditing(false);
  }

  // Category breakdown sorted by spend
  const catEntries = Object.entries(budget.categoryBreakdown).sort((a, b) => b[1] - a[1]);
  const maxSpend = catEntries[0]?.[1] || 1;

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '32px',
            fontWeight: 600,
          }}
        >
          Allocations
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>
          {budget.currentMonth} — Track your spending limits
        </p>
      </div>

      {/* Over-budget alert */}
      {budget.isOverBudget && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '14px 18px',
            background: 'var(--expense-bg)',
            border: '1px solid rgba(255,61,113,0.35)',
            borderRadius: 'var(--radius-lg)',
            marginBottom: '20px',
            color: 'var(--expense)',
            fontSize: '14px',
            fontWeight: 500,
          }}
        >
          <MdWarning size={20} />
          <span>
            You've exceeded your monthly budget by{' '}
            <strong>{formatINR(budget.totalExpenses - budget.monthlyBudget)}</strong>
          </span>
        </motion.div>
      )}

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

        {/* Set Budget */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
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
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '20px',
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '16px',
                fontWeight: 700,
              }}
            >
              Set Monthly Budget
            </h3>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '7px 14px',
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border)',
                  borderRadius: '8px',
                  color: 'var(--text-secondary)',
                  fontSize: '13px',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-body)',
                }}
              >
                <MdEdit size={14} /> Edit
              </button>
            )}
          </div>

          {editing ? (
            <form onSubmit={handleSubmit(onSave)} noValidate>
              <label
                style={{
                  display: 'block',
                  fontSize: '12px',
                  fontWeight: 600,
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.8px',
                  marginBottom: '8px',
                }}
              >
                Monthly Budget (₹)
              </label>
              <input
                {...register('monthlyBudget')}
                type="number"
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  background: 'var(--bg-surface)',
                  border: `1px solid ${errors.monthlyBudget ? 'var(--expense)' : 'var(--gold)'}`,
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--text-primary)',
                  fontSize: '22px',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  outline: 'none',
                  marginBottom: '8px',
                }}
              />
              {errors.monthlyBudget && (
                <p
                  style={{
                    fontSize: '11px',
                    color: 'var(--expense)',
                    marginBottom: '12px',
                  }}
                >
                  ⚠ {errors.monthlyBudget.message}
                </p>
              )}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="submit"
                  style={{
                    flex: 1,
                    padding: '10px',
                    background: 'var(--gold)',
                    border: 'none',
                    borderRadius: 'var(--radius-md)',
                    color: '#000',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    fontFamily: 'var(--font-display)',
                  }}
                >
                  <MdSave size={16} /> Save Budget
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  style={{
                    padding: '10px 16px',
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text-muted)',
                    fontSize: '13px',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-body)',
                  }}
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px' }}>
                Current budget
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 800,
                  fontSize: '36px',
                  color: 'var(--gold)',
                  letterSpacing: '-1px',
                }}
              >
                {formatINR(budget.monthlyBudget)}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '8px' }}>
                Per month · {budget.currentMonth}
              </div>

              {/* Quick Budget Recommendations */}
              <div style={{ marginTop: '20px' }}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    marginBottom: '8px',
                  }}
                >
                  Quick Set
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {[30000, 50000, 75000, 100000].map((v) => (
                    <button
                      key={v}
                      onClick={() => {
                        budget.setBudget({ monthlyBudget: v });
                      }}
                      style={{
                        padding: '5px 12px',
                        background:
                          budget.monthlyBudget === v ? 'var(--gold-glow)' : 'var(--bg-surface)',
                        border: `1px solid ${budget.monthlyBudget === v ? 'rgba(234,170,0,0.4)' : 'var(--border)'}`,
                        borderRadius: '20px',
                        color: budget.monthlyBudget === v ? 'var(--gold)' : 'var(--text-muted)',
                        fontSize: '12px',
                        fontFamily: 'var(--font-mono)',
                        cursor: 'pointer',
                        transition: 'all 0.15s',
                      }}
                    >
                      {formatINR(v)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Category Breakdown */}
      {catEntries.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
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
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '15px',
              fontWeight: 700,
              marginBottom: '20px',
            }}
          >
            Spending by Category — {budget.currentMonth}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {catEntries.map(([cat, amount]) => {
              const pct = (amount / maxSpend) * 100;
              const color = CATEGORY_COLORS[cat] || 'var(--gold)';
              const icon = CATEGORY_ICONS[cat] || '💳';

              return (
                <div key={cat}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '6px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '16px' }}>{icon}</span>
                      <span style={{ fontSize: '13px', fontWeight: 500 }}>{cat}</span>
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '13px',
                        fontWeight: 600,
                        color,
                      }}
                    >
                      {formatINR(amount)}
                    </span>
                  </div>
                  <div
                    style={{
                      height: '6px',
                      background: 'var(--bg-surface)',
                      borderRadius: '99px',
                      overflow: 'hidden',
                    }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
                      style={{
                        height: '100%',
                        background: color,
                        borderRadius: '99px',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}
