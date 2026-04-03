import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import TransactionTable from '../components/TransactionTable';
import TransactionModal from '../components/TransactionModal';

/**
 * Transactions Page
 * - Shows all transactions in a filterable, sortable table
 * - Admin can add / edit / delete transactions via modal
 */
const Transactions = () => {
  const { role } = useAppContext();
  const [modalOpen, setModalOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  // Open modal in "edit" mode with existing data
  const handleEdit = (transaction) => {
    setEditData(transaction);
    setModalOpen(true);
  };

  // Open modal in "add" mode
  const handleAdd = () => {
    setEditData(null);
    setModalOpen(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Transactions</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage and review your transactions
          </p>
        </div>

        {/* Add button – only visible to Admin */}
        {role === 'Admin' && (
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-sm font-medium hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300"
          >
            <Plus size={18} />
            Add Transaction
          </button>
        )}
      </div>

      {/* Table */}
      <TransactionTable onEdit={handleEdit} />

      {/* Modal */}
      <TransactionModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        editData={editData}
      />
    </motion.div>
  );
};

export default Transactions;
