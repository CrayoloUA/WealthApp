import { Target, Trash2, Edit3 } from 'lucide-react'
import { formatCurrency } from '../../utils/formatters'
import { ProgressBar } from '../common/ProgressBar'
import { TrafficLight } from '../common/TrafficLight'

/**
 * Componente GoalCard - Tarjeta de meta financiera con semáforo
 */
export const GoalCard = ({ goal, progress, status, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 md:p-6 hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-wealth-green-light rounded-xl flex items-center justify-center">
            <Target className="w-5 h-5 text-wealth-green" />
          </div>
          <div>
            <h3 className="font-semibold text-wealth-graphite">{goal.name}</h3>
            <p className="text-xs text-gray-500">
              Meta: {formatCurrency(goal.targetAmount)}
            </p>
          </div>
        </div>
        <TrafficLight status={status} size="sm" showLabel={false} />
      </div>

      {/* Progreso */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <span className="text-wealth-green font-semibold">
            {formatCurrency(goal.savedAmount)}
          </span>
          <span className="font-medium text-wealth-graphite">
            {Math.round(progress)}%
          </span>
        </div>
        <ProgressBar 
          progress={progress}
          color={status === 'green' ? 'wealth-green' : status === 'amber' ? 'wealth-amber' : 'wealth-red'}
          size="md"
          animated={false}
        />
      </div>

      {/* Información adicional */}
      <div className="flex items-center justify-between text-xs text-gray-500">
        <span>
          Faltan {formatCurrency(goal.targetAmount - goal.savedAmount)}
        </span>
        <span>
          {new Date(goal.deadline).toLocaleDateString('es-CO', { 
            month: 'short', 
            year: 'numeric' 
          })}
        </span>
      </div>

      {/* Acciones */}
      <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
        {onEdit && (
          <button
            onClick={() => onEdit(goal)}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm text-wealth-green bg-wealth-green-light rounded-lg hover:bg-wealth-green/20 transition-colors"
          >
            <Edit3 className="w-3.5 h-3.5" />
            Editar
          </button>
        )}
        {onDelete && (
          <button
            onClick={() => onDelete(goal.id)}
            className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-sm text-wealth-red bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Eliminar
          </button>
        )}
      </div>
    </div>
  )
}