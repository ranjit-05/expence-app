// components/EditModal.jsx — Overlay modal for editing a transaction
import { AnimatePresence, motion } from 'framer-motion';
import TransactionForm from './TransactionForm';

export function EditModal({ transaction, onSave, onClose }) {
  return (
    <AnimatePresence>
      {transaction && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.75)',
              backdropFilter: 'blur(4px)',
              zIndex: 300,
            }}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 260 }}
            style={{
              position: 'fixed',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
              zIndex: 301,
              pointerEvents: 'none',
            }}
          >
            <div style={{ pointerEvents: 'auto', width: '100%', maxWidth: '520px' }}>
              <TransactionForm
                initialData={transaction}
                onSubmit={(data) => {
                  onSave(transaction.id, data);
                  onClose();
                }}
                onCancel={onClose}
                isModal
              />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
