// components/TransactionCard.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MdEdit, MdDelete, MdRepeat, MdExpandMore, MdExpandLess } from 'react-icons/md';
import { format, parseISO } from 'date-fns';
import { CATEGORY_ICONS, CATEGORY_COLORS, formatINR } from '../utils/currencyFormatter';

export default function TransactionCard({ transaction, onEdit, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const { title, amount, category, type, date, notes, recurring } = transaction;
  const isIncome = type === 'income';
  const color = isIncome ? 'var(--income)' : 'var(--expense)';
  const bg = isIncome ? 'var(--income-bg)' : 'var(--expense-bg)';
  const catColor = CATEGORY_COLORS[category] || '#888';
  const icon = CATEGORY_ICONS[category] || '💳';

  let formattedDate = date;
  try {
    formattedDate = format(parseISO(date), 'dd MMM yyyy');
  } catch {}

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      style={{
        background: 'var(--bg-card)',
        backdropFilter: 'blur(24px)',
        WebkitBackdropFilter: 'blur(24px)',
        border: '1px solid var(--border)',
        boxShadow: 'var(--shadow-card)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)';
        e.currentTarget.style.transform = 'translateY(-2px) scale(1.01)';
        e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.5)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border)';
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = 'var(--shadow-card)';
      }}
    >
      {/* Main Row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          padding: '14px 16px',
          cursor: notes ? 'pointer' : 'default',
        }}
        onClick={() => notes && setExpanded((p) => !p)}
      >
        {/* Category Icon */}
        <div
          style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: catColor + '20',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            flexShrink: 0,
          }}
        >
          {icon}
        </div>

        {/* Info */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 600,
                fontSize: '14px',
                color: 'var(--text-primary)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                maxWidth: '200px',
              }}
            >
              {title}
            </span>
            {recurring && (
              <span
                title="Recurring"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '2px',
                  fontSize: '10px',
                  color: 'var(--gold)',
                  background: 'var(--gold-glow)',
                  padding: '1px 6px',
                  borderRadius: '20px',
                  fontWeight: 600,
                }}
              >
                <MdRepeat size={10} /> Recurring
              </span>
            )}
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginTop: '3px',
            }}
          >
            <span
              style={{
                fontSize: '11px',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-mono)',
              }}
            >
              {formattedDate}
            </span>
            <span style={{ color: 'var(--border)', fontSize: '10px' }}>·</span>
            <span
              style={{
                fontSize: '11px',
                color: catColor,
                fontWeight: 500,
              }}
            >
              {category}
            </span>
          </div>
        </div>

        {/* Amount */}
        <div
          style={{
            textAlign: 'right',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontWeight: 600,
              fontSize: '15px',
              color: color,
            }}
          >
            {isIncome ? '+' : '-'}{formatINR(amount)}
          </div>
          <div
            style={{
              fontSize: '10px',
              color: isIncome ? 'var(--income)' : 'var(--expense)',
              background: bg,
              padding: '1px 6px',
              borderRadius: '20px',
              display: 'inline-block',
              marginTop: '3px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
            }}
          >
            {type}
          </div>
        </div>

        {/* Actions */}
        <div
          style={{ display: 'flex', gap: '4px', flexShrink: 0 }}
          onClick={(e) => e.stopPropagation()}
        >
          <ActionBtn icon={<MdEdit />} color="#4d7cfe" title="Edit" onClick={() => onEdit(transaction)} />
          <ActionBtn
            icon={<MdDelete />}
            color="var(--expense)"
            title="Delete"
            onClick={() => setConfirmDelete(true)}
          />
          {notes && (
            <ActionBtn
              icon={expanded ? <MdExpandLess /> : <MdExpandMore />}
              color="var(--text-muted)"
              title="Notes"
              onClick={() => setExpanded((p) => !p)}
            />
          )}
        </div>
      </div>

      {/* Expanded Notes */}
      <AnimatePresence>
        {expanded && notes && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                padding: '10px 16px 14px 72px',
                borderTop: '1px solid var(--border-subtle)',
                fontSize: '13px',
                color: 'var(--text-secondary)',
                fontStyle: 'italic',
              }}
            >
              📝 {notes}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {confirmDelete && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              padding: '12px 16px',
              borderTop: '1px solid var(--expense)',
              background: 'rgba(255,61,113,0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontSize: '13px', color: 'var(--expense)' }}>
              Delete this transaction?
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                onClick={() => setConfirmDelete(false)}
                style={{
                  padding: '5px 12px',
                  borderRadius: '6px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-secondary)',
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                onClick={() => { onDelete(transaction.id); setConfirmDelete(false); }}
                style={{
                  padding: '5px 12px',
                  borderRadius: '6px',
                  background: 'var(--expense)',
                  border: 'none',
                  color: '#fff',
                  fontSize: '12px',
                  cursor: 'pointer',
                  fontWeight: 600,
                }}
              >
                Delete
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function ActionBtn({ icon, color, title, onClick }) {
  return (
    <button
      title={title}
      onClick={onClick}
      style={{
        width: '30px',
        height: '30px',
        borderRadius: '7px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'transparent',
        border: '1px solid var(--border)',
        color: color,
        fontSize: '15px',
        cursor: 'pointer',
        transition: 'all 0.15s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = color + '20';
        e.currentTarget.style.borderColor = color + '60';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = 'transparent';
        e.currentTarget.style.borderColor = 'var(--border)';
      }}
    >
      {icon}
    </button>
  );
}
