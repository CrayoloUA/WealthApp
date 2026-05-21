/**
 * Componente Card - Tarjeta contenedora con sombra y bordes redondeados
 */
export const Card = ({ children, className = '', padding = true, ...props }) => {
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border border-gray-100 ${padding ? 'p-4 md:p-6' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

/**
 * Componente CardHeader - Encabezado de tarjeta con título y subtítulo opcional
 */
export const CardHeader = ({ title, subtitle, action, className = '' }) => {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`}>
      <div>
        <h3 className="text-lg font-semibold text-wealth-graphite">{title}</h3>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  )
}