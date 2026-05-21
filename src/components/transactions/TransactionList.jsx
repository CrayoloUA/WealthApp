import { useState } from 'react'
import { Filter, Search } from 'lucide-react'
import { TransactionItem } from './TransactionItem'
import { Card, CardHeader } from '../common/Card'
import { Button } from '../common/Button'

/**
 * Componente TransactionList - Lista de transacciones con filtros
 */
export const TransactionList = ({ transactions, onDelete, showHeader = true, limit }) => {
  const [filter, setFilter] = useState('all') // all, cash, digital
  const [search, setSearch] = useState('')
  const [visibleCount, setVisibleCount] = useState(limit || 10)

  // Filtrar transacciones
  const filteredTransactions = transactions
    .filter((t) => {
      if (filter === 'all') return true
      return t.method === filter
    })
    .filter((t) => {
      if (!search) return true
      const searchLower = search.toLowerCase()
      return (
        t.category?.toLowerCase().includes(searchLower) ||
        t.note?.toLowerCase().includes(searchLower)
      )
    })

  // Ordenar por fecha (más reciente primero)
  const sortedTransactions = [...filteredTransactions].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )

  // Transacciones visibles
  const visibleTransactions = sortedTransactions.slice(0, visibleCount)

  const loadMore = () => {
    setVisibleCount((prev) => prev + 10)
  }

  return (
    <Card className={showHeader ? '' : ''}>
      {showHeader && (
        <CardHeader
          title="Historial de gastos"
          subtitle={`${filteredTransactions.length} transacciones`}
        />
      )}

      {/* Filtros */}
      <div className="flex items-center gap-2 mb-4">
        {/* Buscador */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por categoría o nota..."
            className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-wealth-green focus:border-transparent"
          />
        </div>

        {/* Filtro de método */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          {['all', 'cash', 'digital'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                filter === f
                  ? f === 'cash'
                    ? 'bg-wealth-green text-white'
                    : f === 'digital'
                    ? 'bg-wealth-blue text-white'
                    : 'bg-white text-gray-700 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {f === 'all' ? 'Todos' : f === 'cash' ? 'Efectivo' : 'Digital'}
            </button>
          ))}
        </div>
      </div>

      {/* Lista */}
      <div className="space-y-1">
        {visibleTransactions.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 text-sm">No se encontraron transacciones</p>
          </div>
        ) : (
          <>
            {visibleTransactions.map((transaction) => (
              <TransactionItem
                key={transaction.id}
                transaction={transaction}
                onDelete={onDelete}
              />
            ))}
            
            {visibleCount < sortedTransactions.length && (
              <div className="pt-2">
                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth
                  onClick={loadMore}
                >
                  Cargar más ({sortedTransactions.length - visibleCount} restantes)
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </Card>
  )
}