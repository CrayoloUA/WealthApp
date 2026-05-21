/**
 * Componente ProgressBar - Barra de progreso con colores dinámicos
 */
export const ProgressBar = ({ 
  progress = 0, 
  color = 'wealth-green', 
  size = 'md',
  showLabel = false,
  animated = true,
  className = '' 
}) => {
  // Asegurar que el progreso esté entre 0 y 100
  const clampedProgress = Math.min(Math.max(progress, 0), 100)
  
  const sizes = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  }
  
  const colors = {
    'wealth-green': 'bg-wealth-green',
    'wealth-blue': 'bg-wealth-blue',
    'wealth-amber': 'bg-wealth-amber',
    'wealth-red': 'bg-wealth-red',
    'gradient': 'bg-gradient-to-r from-wealth-green to-wealth-blue',
  }
  
  const barColor = colors[color] || colors['wealth-green']
  
  return (
    <div className={`w-full ${className}`}>
      <div className={`w-full bg-gray-200 rounded-full ${sizes[size]} overflow-hidden`}>
        <div
          className={`${barColor} ${sizes[size]} rounded-full transition-all duration-500 ease-out ${animated ? 'animate-pulse' : ''}`}
          style={{ width: `${clampedProgress}%` }}
        />
      </div>
      {showLabel && (
        <div className="flex justify-between mt-1 text-xs text-gray-500">
          <span>0%</span>
          <span className="font-medium">{Math.round(clampedProgress)}%</span>
          <span>100%</span>
        </div>
      )}
    </div>
  )
}