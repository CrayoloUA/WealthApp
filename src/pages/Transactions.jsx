import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Layout } from '../components/layout/Layout'
import { TransactionList } from '../components/transactions/TransactionList'
import { TransactionForm } from '../components/transactions/TransactionForm'
import { Button } from '../components/common/Button'
import { useTransactions } from '../hooks/useTransactions'

/**
 * Página Transactions - Historial completo de transacciones
 */
export const Transactions = () => {
  const { transactions, deleteTransaction, addTransaction } = useTransactions()
  const [isFormOpen, setIsFormOpen] = useState(false)

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta transacción?')) {
      deleteTransaction(id)
    }
  }

  const handleSubmit = (data) => {
    addTransaction(data)
  }

  return (
    <Layout title="Gastos">
      {/* Header con botón de agregar */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-wealth-graphite">Mis Gastos</h1>
          <p className="text-sm text-gray-500 mt-1">
            Registra y administra todos tus gastos
          </p>
        </div>
        <Button
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={() => setIsFormOpen(true)}
        >
          Nuevo
        </Button>
      </div>

      {/* Lista de transacciones */}
      <TransactionList
        transactions={transactions}
        onDelete={handleDelete}
      />

      {/* Formulario modal */}
      <TransactionForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={handleSubmit}
      />

      {/* FAB para mobile */}
      <button
        onClick={() => setIsFormOpen(true)}
        className="md:hidden fixed bottom-20 right-4 w-14 h-14 bg-wealth-green text-white rounded-full shadow-lg flex items-center justify-center z-40 active:scale-95 transition-transform"
      >
        <Plus className="w-6 h-6" />
      </button>
    </Layout>
  )
}