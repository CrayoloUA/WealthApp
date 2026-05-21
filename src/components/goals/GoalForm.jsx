import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { Button } from '../common/Button'
import { formatCurrency } from '../../utils/formatters'

/**
 * Componente GoalForm - Formulario para crear/editar metas
 */
export const GoalForm = ({ isOpen, onClose, onSubmit, initialData }) => {
  const [formData, setFormData] = useState({
    name: '',
    targetAmount: '',
    savedAmount: '',
    deadline: '',
  })

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name || '',
        targetAmount: initialData.targetAmount || '',
        savedAmount: initialData.savedAmount || 0,
        deadline: initialData.deadline ? initialData.deadline.split('T')[0] : '',
      })
    } else {
      setFormData({
        name: '',
        targetAmount: '',
        savedAmount: '',
        deadline: '',
      })
    }
  }, [initialData, isOpen])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name || !formData.targetAmount || !formData.deadline) return

    onSubmit({
      ...formData,
      targetAmount: parseFloat(formData.targetAmount),
      savedAmount: parseFloat(formData.savedAmount) || 0,
    })
    
    setFormData({
      name: '',
      targetAmount: '',
      savedAmount: '',
      deadline: '',
    })
    onClose()
  }

  const progress = formData.targetAmount > 0 
    ? ((parseFloat(formData.savedAmount || 0) / parseFloat(formData.targetAmount)) * 100).toFixed(1)
    : 0

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      
      {/* Formulario */}
      <div className="relative bg-white w-full md:w-full md:max-w-md rounded-t-2xl md:rounded-2xl animate-slideUp max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100 sticky top-0 bg-white">
          <h2 className="text-lg font-semibold">
            {initialData ? 'Editar meta' : 'Nueva meta'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Nombre */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nombre de la meta
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wealth-green focus:border-transparent"
              placeholder="Ej: Viaje a Europa"
              required
            />
          </div>

          {/* Monto objetivo */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monto objetivo
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                $
              </span>
              <input
                type="number"
                min="0"
                step="1000"
                value={formData.targetAmount}
                onChange={(e) => setFormData((prev) => ({ ...prev, targetAmount: e.target.value }))}
                className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wealth-green focus:border-transparent"
                placeholder="5000000"
                required
              />
            </div>
          </div>

          {/* Monto ahorrado */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Monto ahorrado actualmente
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                $
              </span>
              <input
                type="number"
                min="0"
                step="1000"
                value={formData.savedAmount}
                onChange={(e) => setFormData((prev) => ({ ...prev, savedAmount: e.target.value }))}
                className="w-full pl-8 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wealth-green focus:border-transparent"
                placeholder="0"
              />
            </div>
          </div>

          {/* Fecha límite */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fecha límite
            </label>
            <input
              type="date"
              value={formData.deadline}
              onChange={(e) => setFormData((prev) => ({ ...prev, deadline: e.target.value }))}
              min={new Date().toISOString().split('T')[0]}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wealth-green focus:border-transparent"
              required
            />
          </div>

          {/* Preview del progreso */}
          {formData.targetAmount > 0 && (
            <div className="p-3 bg-gray-50 rounded-xl">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-500">Progreso estimado</span>
                <span className="font-medium text-wealth-green">{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-wealth-green h-2 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-2 text-center">
                {formatCurrency(parseFloat(formData.savedAmount || 0))} de {formatCurrency(parseFloat(formData.targetAmount))}
              </p>
            </div>
          )}

          {/* Botón de enviar */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            disabled={!formData.name || !formData.targetAmount || !formData.deadline}
          >
            {initialData ? 'Guardar cambios' : 'Crear meta'}
          </Button>
        </form>
      </div>
    </div>
  )
}