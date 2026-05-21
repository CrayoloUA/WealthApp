import { Circle } from 'lucide-react'

/**
 * Componente TrafficLight - Indicador de semáforo para metas
 * Verde = bien (≥80%), Ámbar = intermedio (50-79%), Rojo = en riesgo (<50%)
 */
export const TrafficLight = ({ status = 'green', size = 'md', showLabel = true, className = '' }) => {
  const configs = {
    green: {
      color: 'text-wealth-green',
      bgColor: 'bg-wealth-green-light',
      borderColor: 'border-wealth-green',
      label: '¡Vas excelente!',
      description: 'Meta en camino',
    },
    amber: {
      color: 'text-amber-600',
      bgColor: 'bg-amber-100',
      borderColor: 'border-amber-500',
      label: 'Puedes mejorar',
      description: 'Requiere atención',
    },
    red: {
      color: 'text-wealth-red',
      bgColor: 'bg-red-100',
      borderColor: 'border-wealth-red',
      label: '¡En riesgo!',
      description: 'Acción necesaria',
    },
  }
  
  const config = configs[status] || configs.green
  
  const sizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
    xl: 'w-6 h-6',
  }
  
  const dotSize = sizes[size]
  
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`relative ${dotSize}`}>
        <Circle 
          className={`${dotSize} ${config.color} fill-current`}
          strokeWidth={1.5}
        />
        <div className={`absolute inset-0 ${dotSize} ${config.bgColor} rounded-full animate-ping opacity-30`} />
      </div>
      {showLabel && (
        <div className="flex flex-col">
          <span className={`text-sm font-medium ${config.color}`}>
            {config.label}
          </span>
          {status !== 'green' && (
            <span className="text-xs text-gray-500">
              {config.description}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

/**
 * Componente TrafficLightBadge - Versión compacta tipo badge
 */
export const TrafficLightBadge = ({ status = 'green', size = 'sm' }) => {
  const configs = {
    green: 'bg-wealth-green-light text-wealth-green border-wealth-green',
    amber: 'bg-amber-100 text-amber-700 border-amber-500',
    red: 'bg-red-100 text-wealth-red border-wealth-red',
  }
  
  const config = configs[status] || configs.green
  
  const sizes = {
    xs: 'px-1.5 py-0.5 text-xs',
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  }
  
  const labels = {
    green: 'Excelente',
    amber: 'Atención',
    red: 'Riesgo',
  }
  
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border ${config} ${sizes[size]} font-medium`}>
      <Circle className="w-2 h-2 fill-current" strokeWidth={1.5} />
      {labels[status]}
    </span>
  )
}