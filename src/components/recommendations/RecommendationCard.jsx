import { AlertTriangle, Info, Lightbulb, CheckCircle, X } from 'lucide-react'

/**
 * Componente RecommendationCard - Tarjeta de recomendación
 */
export const RecommendationCard = ({ recommendation, onDismiss }) => {
  const configs = {
    warning: {
      icon: AlertTriangle,
      bgColor: 'bg-amber-50',
      borderColor: 'border-amber-200',
      iconColor: 'text-amber-600',
      label: 'Advertencia',
    },
    info: {
      icon: Info,
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      iconColor: 'text-wealth-blue',
      label: 'Información',
    },
    alert: {
      icon: AlertTriangle,
      bgColor: 'bg-red-50',
      borderColor: 'border-red-200',
      iconColor: 'text-wealth-red',
      label: 'Alerta',
    },
    tip: {
      icon: Lightbulb,
      bgColor: 'bg-wealth-green-light',
      borderColor: 'border-wealth-green/30',
      iconColor: 'text-wealth-green',
      label: 'Consejo',
    },
    success: {
      icon: CheckCircle,
      bgColor: 'bg-wealth-green-light',
      borderColor: 'border-wealth-green/30',
      iconColor: 'text-wealth-green',
      label: '¡Bien hecho!',
    },
  }

  const config = configs[recommendation?.type] || configs.info
  const Icon = config.icon

  return (
    <div className={`rounded-xl border p-4 ${config.bgColor} ${config.borderColor}`}>
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-white shadow-sm`}>
          <Icon className={`w-5 h-5 ${config.iconColor}`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${config.bgColor} ${config.iconColor}`}>
              {config.label}
            </span>
          </div>
          
          <h4 className="font-semibold text-wealth-graphite mb-1">
            {recommendation?.title}
          </h4>
          
          <p className="text-sm text-gray-600 leading-relaxed">
            {recommendation?.description}
          </p>
          
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="mt-3 text-xs text-gray-400 hover:text-gray-600 flex items-center gap-1"
            >
              <X className="w-3 h-3" />
              Descartar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}