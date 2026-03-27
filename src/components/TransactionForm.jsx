// components/TransactionForm.jsx — react-hook-form + yup validation
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { motion } from 'framer-motion';
import { MdClose, MdSave, MdAdd } from 'react-icons/md';
import { CATEGORIES_EXPENSE, CATEGORIES_INCOME } from '../utils/currencyFormatter';
import { format } from 'date-fns';

// ── Yup Validation Schema ──────────────────────────────────────────────────
const schema = yup.object({
  title: yup
    .string()
    .required('Title is required')
    .min(2, 'Title must be at least 2 characters')
    .max(80, 'Title is too long'),
  amount: yup
    .number()
    .typeError('Amount must be a number')
    .required('Amount is required')
    .positive('Amount must be greater than 0')
    .max(10000000, 'Amount seems too large'),
  category: yup
    .string()
    .required('Category is required')
    .notOneOf([''], 'Please select a category'),
  type: yup
    .string()
    .required('Type is required')
    .oneOf(['income', 'expense'], 'Invalid type'),
  date: yup
    .string()
    .required('Date is required'),
  notes: yup.string().max(200, 'Notes too long').optional(),
  recurring: yup.boolean().optional(),
});

// ── Styles ─────────────────────────────────────────────────────────────────
const fieldStyles = {
  label: {
    display: 'block',
    fontSize: '12px',
    fontWeight: 600,
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
    marginBottom: '6px',
  },
  input: {
    width: '100%',
    padding: '10px 13px',
    background: 'var(--bg-surface)',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius-md)',
    color: 'var(--text-primary)',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.15s',
    fontFamily: 'var(--font-body)',
  },
  error: {
    fontSize: '11px',
    color: 'var(--expense)',
    marginTop: '4px',
    display: 'flex',
    alignItems: 'center',
    gap: '3px',
  },
};

function Field({ label, error, children }) {
  return (
    <div>
      <label style={fieldStyles.label}>{label}</label>
      {children}
      {error && <p style={fieldStyles.error}>⚠ {error}</p>}
    </div>
  );
}

// ── Component ───────────────────────────────────────────────────────────────
export default function TransactionForm({ onSubmit, onCancel, initialData, isModal = false }) {
  const isEdit = !!initialData;
  const today = format(new Date(), 'yyyy-MM-dd');

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      title: '',
      amount: '',
      category: '',
      type: 'expense',
      date: today,
      notes: '',
      recurring: false,
      ...initialData,
    },
  });

  // Reset form with initialData whenever it changes (for edit mode)
  useEffect(() => {
    if (initialData) reset({ ...initialData });
  }, [initialData, reset]);

  const watchType = watch('type');
  const categories = watchType === 'income' ? CATEGORIES_INCOME : CATEGORIES_EXPENSE;

  const handleFormSubmit = (data) => {
    onSubmit(data);
    if (!isEdit) reset({ title: '', amount: '', category: '', type: 'expense', date: today, notes: '', recurring: false });
  };

  const containerStyle = isModal
    ? {
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-xl)',
        padding: '28px',
        border: '1px solid var(--border)',
        maxWidth: '520px',
        width: '100%',
      }
    : {
        background: 'var(--bg-card)',
        borderRadius: 'var(--radius-xl)',
        padding: '28px',
        border: '1px solid var(--border)',
      };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      style={containerStyle}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
        }}
      >
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '20px',
            fontWeight: 700,
            color: 'var(--text-primary)',
          }}
        >
          {isEdit ? 'Edit Transaction' : 'Add Transaction'}
        </h2>
        {onCancel && (
          <button
            onClick={onCancel}
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              color: 'var(--text-muted)',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              fontSize: '18px',
            }}
          >
            <MdClose />
          </button>
        )}
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(handleFormSubmit)}
        noValidate
        style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
      >
        {/* Type Toggle */}
        <Field label="Transaction Type" error={errors.type?.message}>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['income', 'expense'].map((t) => (
              <label
                key={t}
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '10px',
                  borderRadius: 'var(--radius-md)',
                  border: `1px solid ${
                    watchType === t
                      ? t === 'income'
                        ? 'var(--income)'
                        : 'var(--expense)'
                      : 'var(--border)'
                  }`,
                  background:
                    watchType === t
                      ? t === 'income'
                        ? 'var(--income-bg)'
                        : 'var(--expense-bg)'
                      : 'var(--bg-surface)',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 600,
                  color:
                    watchType === t
                      ? t === 'income'
                        ? 'var(--income)'
                        : 'var(--expense)'
                      : 'var(--text-muted)',
                  textTransform: 'capitalize',
                  transition: 'all 0.15s',
                }}
              >
                <input
                  type="radio"
                  value={t}
                  {...register('type')}
                  style={{ display: 'none' }}
                />
                {t === 'income' ? '💰' : '💸'} {t}
              </label>
            ))}
          </div>
        </Field>

        {/* Title */}
        <Field label="Title" error={errors.title?.message}>
          <input
            {...register('title')}
            placeholder="e.g. Monthly Salary, Grocery Shopping..."
            style={{
              ...fieldStyles.input,
              borderColor: errors.title ? 'var(--expense)' : 'var(--border)',
            }}
            onFocus={(e) => !errors.title && (e.target.style.borderColor = 'var(--gold)')}
            onBlur={(e) => !errors.title && (e.target.style.borderColor = 'var(--border)')}
          />
        </Field>

        {/* Amount + Date */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Field label="Amount (₹)" error={errors.amount?.message}>
            <input
              {...register('amount')}
              type="number"
              step="0.01"
              min="0"
              placeholder="0.00"
              style={{
                ...fieldStyles.input,
                fontFamily: 'var(--font-mono)',
                borderColor: errors.amount ? 'var(--expense)' : 'var(--border)',
              }}
              onFocus={(e) => !errors.amount && (e.target.style.borderColor = 'var(--gold)')}
              onBlur={(e) => !errors.amount && (e.target.style.borderColor = 'var(--border)')}
            />
          </Field>

          <Field label="Date" error={errors.date?.message}>
            <input
              {...register('date')}
              type="date"
              style={{
                ...fieldStyles.input,
                colorScheme: 'dark',
                borderColor: errors.date ? 'var(--expense)' : 'var(--border)',
              }}
              onFocus={(e) => !errors.date && (e.target.style.borderColor = 'var(--gold)')}
              onBlur={(e) => !errors.date && (e.target.style.borderColor = 'var(--border)')}
            />
          </Field>
        </div>

        {/* Category */}
        <Field label="Category" error={errors.category?.message}>
          <select
            {...register('category')}
            style={{
              ...fieldStyles.input,
              borderColor: errors.category ? 'var(--expense)' : 'var(--border)',
              cursor: 'pointer',
            }}
          >
            <option value="" style={{ background: 'var(--bg-surface)' }}>
              Select a category...
            </option>
            {categories.map((c) => (
              <option key={c} value={c} style={{ background: 'var(--bg-surface)' }}>
                {c}
              </option>
            ))}
          </select>
        </Field>

        {/* Notes */}
        <Field label="Notes (optional)" error={errors.notes?.message}>
          <textarea
            {...register('notes')}
            placeholder="Any additional details..."
            rows={2}
            style={{
              ...fieldStyles.input,
              resize: 'vertical',
              minHeight: '64px',
              borderColor: errors.notes ? 'var(--expense)' : 'var(--border)',
            }}
            onFocus={(e) => !errors.notes && (e.target.style.borderColor = 'var(--gold)')}
            onBlur={(e) => !errors.notes && (e.target.style.borderColor = 'var(--border)')}
          />
        </Field>

        {/* Recurring checkbox */}
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            fontSize: '14px',
            color: 'var(--text-secondary)',
            padding: '10px 12px',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border)',
            background: 'var(--bg-surface)',
          }}
        >
          <input
            {...register('recurring')}
            type="checkbox"
            style={{ width: '16px', height: '16px', accentColor: 'var(--gold)', cursor: 'pointer' }}
          />
          <span>🔁 Mark as recurring transaction</span>
        </label>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            padding: '12px',
            borderRadius: 'var(--radius-md)',
            background: isSubmitting ? 'var(--border)' : 'var(--gold)',
            color: isSubmitting ? 'var(--text-muted)' : '#000',
            fontWeight: 700,
            fontSize: '14px',
            fontFamily: 'var(--font-display)',
            border: 'none',
            cursor: isSubmitting ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'all 0.15s',
            letterSpacing: '0.3px',
            marginTop: '4px',
          }}
        >
          {isEdit ? <MdSave size={18} /> : <MdAdd size={18} />}
          {isSubmitting ? 'Saving...' : isEdit ? 'Save Changes' : 'Add Transaction'}
        </button>
      </form>
    </motion.div>
  );
}
