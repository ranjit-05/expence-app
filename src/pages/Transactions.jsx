// pages/Transactions.jsx
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MdAdd, MdInbox } from 'react-icons/md';
import { useTransactions } from '../hooks/useTransactions';
import { useDebounce } from '../hooks/useDebounce';
import TransactionCard from '../components/TransactionCard';
import { SearchBar } from '../components/SearchBar';
import { Filters } from '../components/Filters';
import { EditModal } from '../components/EditModal';

export default function Transactions() {
  const {
    filtered,
    transactions,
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
    deleteTransaction,
    updateTransaction,
  } = useTransactions();

  const [editTarget, setEditTarget] = useState(null);
  const [rawSearch, setRawSearch] = useState('');

  // Debounce the search — updates `search` state only after 300ms of no typing
  const debouncedSearch = useDebounce(rawSearch, 300);
  // Sync debounced value to the filter hook
  if (debouncedSearch !== search) setSearch(debouncedSearch);

  const handleSearch = (val) => setRawSearch(val);

  return (
    <div>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '24px',
          flexWrap: 'wrap',
          gap: '12px',
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '32px',
              fontWeight: 600,
            }}
          >
            Activity
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginTop: '4px' }}>
            {filtered.length} of {transactions.length} transactions
          </p>
        </div>
        <Link
          to="/transactions/new"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: '10px 18px',
            background: 'var(--gold)',
            borderRadius: 'var(--radius-md)',
            color: '#000',
            fontWeight: 700,
            fontSize: '13px',
            fontFamily: 'var(--font-display)',
            letterSpacing: '0.3px',
            flexShrink: 0,
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.85')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          <MdAdd size={18} /> New Entry
        </Link>
      </div>

      {/* Search */}
      <div style={{ marginBottom: '14px' }}>
        <SearchBar
          value={rawSearch}
          onChange={handleSearch}
          placeholder="Search by title or notes..."
        />
      </div>

      {/* Filters */}
      <div
        style={{
          background: 'var(--bg-card)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-card)',
          padding: '14px 16px',
          marginBottom: '20px',
        }}
      >
        <Filters
          filterCategory={filterCategory}
          setFilterCategory={setFilterCategory}
          filterType={filterType}
          setFilterType={setFilterType}
          sortBy={sortBy}
          setSortBy={setSortBy}
          dateFrom={dateFrom}
          setDateFrom={setDateFrom}
          dateTo={dateTo}
          setDateTo={setDateTo}
        />
      </div>

      {/* Transaction List */}
      {filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{
            textAlign: 'center',
            padding: '64px 32px',
            background: 'var(--bg-card)',
            backdropFilter: 'blur(24px)',
            WebkitBackdropFilter: 'blur(24px)',
            borderRadius: 'var(--radius-xl)',
            border: '1px solid var(--border)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <MdInbox
            size={48}
            style={{ color: 'var(--text-muted)', marginBottom: '12px', opacity: 0.4 }}
          />
          <h3
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '18px',
              color: 'var(--text-secondary)',
              marginBottom: '6px',
            }}
          >
            No transactions found
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px' }}>
            {rawSearch
              ? `No results for "${rawSearch}"`
              : 'Try adjusting your filters or add a new transaction.'}
          </p>
          <Link
            to="/transactions/new"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 18px',
              background: 'var(--gold)',
              borderRadius: 'var(--radius-md)',
              color: '#000',
              fontWeight: 700,
              fontSize: '13px',
              fontFamily: 'var(--font-display)',
            }}
          >
            <MdAdd size={16} /> New Entry
          </Link>
        </motion.div>
      ) : (
        <motion.div
          style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((t) => (
              <TransactionCard
                key={t.id}
                transaction={t}
                onEdit={setEditTarget}
                onDelete={deleteTransaction}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Edit Modal */}
      <EditModal
        transaction={editTarget}
        onSave={updateTransaction}
        onClose={() => setEditTarget(null)}
      />
    </div>
  );
}
