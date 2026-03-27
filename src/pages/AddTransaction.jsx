// pages/AddTransaction.jsx
import { useNavigate } from 'react-router-dom';
import { useFinance } from '../context/FinanceContext';
import TransactionForm from '../components/TransactionForm';
import { MdArrowBack } from 'react-icons/md';

export default function AddTransaction() {
  const { addTransaction } = useFinance();
  const navigate = useNavigate();

  function handleSubmit(data) {
    addTransaction(data);
    navigate('/transactions');
  }

  return (
    <div style={{ maxWidth: '580px', margin: '0 auto' }}>
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          color: 'var(--text-muted)',
          fontSize: '13px',
          marginBottom: '20px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: 0,
          fontFamily: 'var(--font-body)',
          transition: 'color 0.15s',
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
        onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--text-muted)')}
      >
        <MdArrowBack size={16} /> Back
      </button>

      <TransactionForm onSubmit={handleSubmit} />
    </div>
  );
}
