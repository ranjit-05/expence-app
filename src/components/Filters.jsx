// components/Filters.jsx
import { CATEGORIES_EXPENSE } from '../utils/currencyFormatter';
import { MdFilterList, MdSort } from 'react-icons/md';

const SELECT_STYLE = {
  padding: '9px 12px',
  background: 'var(--bg-card)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  color: 'var(--text-primary)',
  fontSize: '13px',
  cursor: 'pointer',
  outline: 'none',
  minWidth: '130px',
};

export function Filters({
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
}) {
  const categories = ['All', 'Income', ...CATEGORIES_EXPENSE];

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        alignItems: 'center',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '13px' }}>
        <MdFilterList size={16} /> Filters:
      </div>

      {/* Category filter */}
      <select
        value={filterCategory}
        onChange={(e) => setFilterCategory(e.target.value)}
        style={SELECT_STYLE}
      >
        {categories.map((c) => (
          <option key={c} value={c} style={{ background: 'var(--bg-surface)' }}>
            {c}
          </option>
        ))}
      </select>

      {/* Type filter */}
      <select
        value={filterType}
        onChange={(e) => setFilterType(e.target.value)}
        style={SELECT_STYLE}
      >
        <option value="All" style={{ background: 'var(--bg-surface)' }}>All Types</option>
        <option value="income" style={{ background: 'var(--bg-surface)' }}>Income</option>
        <option value="expense" style={{ background: 'var(--bg-surface)' }}>Expense</option>
      </select>

      {/* Date range */}
      <input
        type="date"
        value={dateFrom}
        onChange={(e) => setDateFrom(e.target.value)}
        style={{ ...SELECT_STYLE, colorScheme: 'dark', minWidth: '130px' }}
        title="From date"
      />
      <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>to</span>
      <input
        type="date"
        value={dateTo}
        onChange={(e) => setDateTo(e.target.value)}
        style={{ ...SELECT_STYLE, colorScheme: 'dark', minWidth: '130px' }}
        title="To date"
      />

      {/* Sort */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '13px', marginLeft: '4px' }}>
        <MdSort size={16} /> Sort:
      </div>
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        style={SELECT_STYLE}
      >
        <option value="date-desc" style={{ background: 'var(--bg-surface)' }}>Date (Newest)</option>
        <option value="date-asc" style={{ background: 'var(--bg-surface)' }}>Date (Oldest)</option>
        <option value="amount-desc" style={{ background: 'var(--bg-surface)' }}>Amount (High)</option>
        <option value="amount-asc" style={{ background: 'var(--bg-surface)' }}>Amount (Low)</option>
        <option value="category" style={{ background: 'var(--bg-surface)' }}>Category</option>
      </select>
    </div>
  );
}
