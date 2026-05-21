import { NavLink } from 'react-router-dom'
import { Home, ListTodo, Target, Lightbulb } from 'lucide-react'

/**
 * Componente Navigation - Barra de navegación responsive
 * Mobile: barra inferior fija
 * Desktop: barra lateral
 */
export const Navigation = () => {
  const navItems = [
    { path: '/', icon: Home, label: 'Inicio', exact: true },
    { path: '/transactions', icon: ListTodo, label: 'Gastos' },
    { path: '/goals', icon: Target, label: 'Metas' },
    { path: '/recommendations', icon: Lightbulb, label: 'Recomendaciones' },
  ]

  return (
    <>
      {/* Navegación Desktop (sidebar) */}
      <nav className="hidden md:flex flex-col w-64 bg-white border-r border-gray-100 h-screen fixed left-0 top-16 bottom-0">
        <div className="flex-1 py-6 px-4 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-wealth-green-light text-wealth-green font-medium'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </NavLink>
          ))}
        </div>
        
        {/* Footer del sidebar */}
        <div className="p-4 border-t border-gray-100">
          <p className="text-xs text-gray-400 text-center">
            WealthApp v1.0
          </p>
        </div>
      </nav>

      {/* Navegación Mobile (bottom bar) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-40 safe-area-bottom">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              children={({ isActive }) => (
                <div className={`flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'text-wealth-green'
                    : 'text-gray-400 hover:text-gray-600'
                }`}>
                  <item.icon className={`w-5 h-5 ${isActive ? 'fill-current opacity-20' : ''}`} />
                  <span className="text-[10px] font-medium">{item.label}</span>
                </div>
              )}
            />
          ))}
        </div>
      </nav>
    </>
  )
}