import { forwardRef } from 'react'

/**
 * Componente Button - Botón estilizado con variantes
 */
export const Button = forwardRef(({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false, 
  disabled = false,
  loading = false,
  icon,
  className = '',
  ...props 
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed'
  
  const variants = {
    primary: 'bg-wealth-green text-white hover:bg-wealth-green-dark focus:ring-wealth-green',
    secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-500',
    outline: 'border-2 border-wealth-green text-wealth-green hover:bg-wealth-green hover:text-white focus:ring-wealth-green',
    danger: 'bg-wealth-red text-white hover:bg-red-600 focus:ring-wealth-red',
    ghost: 'text-gray-600 hover:bg-gray-100 focus:ring-gray-500',
    fab: 'bg-wealth-green text-white hover:bg-wealth-green-dark focus:ring-wealth-green shadow-lg',
  }
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
    xl: 'px-8 py-4 text-lg',
  }
  
  const classes = [
    baseStyles,
    variants[variant],
    sizes[size],
    fullWidth ? 'w-full' : '',
    variant === 'fab' ? 'rounded-full w-14 h-14 md:w-16 md:h-16' : '',
    className,
  ].filter(Boolean).join(' ')

  return (
    <button
      ref={ref}
      className={classes}
      disabled={disabled || loading}
      {...props}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {icon && !loading && <span className={children ? 'mr-2' : ''}>{icon}</span>}
      {children}
    </button>
  )
})

Button.displayName = 'Button'