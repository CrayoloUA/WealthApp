import { Banknote, CreditCard, Trash2 } from 'lucide-react'
import { formatCurrency, formatDate } from '../../utils/formatters'
import { getCategoryById, getCategoryColor } from '../../utils/categories'

/**
 * Componente TransactionItem - Item individual de transacción
 */
export const TransactionItem = ({ transaction, onDelete }) => {
  const category = getCategoryById(transaction.category)
  const isCash = transaction.method === 'cash'

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
      {/* Icono de categoría */}
      <div 
        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: `${getCategoryColor(transaction.category)}20` }}
      >
        <span className="text-lg">{category?.name?.charAt(0)}</span>
      </div>

      {/* Información */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="font-medium text-wealth-graphite truncate">
            {category?.name}
          </span>
          <span className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded ${
            isCash 
              ? 'bg-wealth-green-light text-wealth-green-dark' 
              : 'bg-blue-50 text-wealth-blue'
          }`}>
            {isCash ? <Banknote className="w-3 h-3" /> : <CreditCard className="w-3 h-3" />}
            {isCash ? 'Efectivo' : 'Digital'}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <span>{formatDate(transaction.date)}</span>
          {transaction.note && (
            <>
              <span className="w-1 h-1 bg-gray-300 rounded-full" />
              <span className="truncate">{transaction.note}</span>
            </>
          )}
        </div>
      </div>

      {/* Monto y acciones */}
      <div className="flex items-center gap-2">
        <span className="font-semibold text-wealth-graphite">
          {formatCurrency(transaction.amount)}
        </span>
        {onDelete && (
          <button
            onClick={() => onDelete(transaction.id)}
            className="p-1.5 text-gray-400 hover:text-wealth-red hover:bg-red-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}