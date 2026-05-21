import { Bell, User } from 'lucide-react'
import { useLocalStorage } from '../../hooks/useLocalStorage'

/**
 * Componente Header - Barra superior con logo y usuario
 */
export const Header = ({ title = 'WealthApp' }) => {
  const [user] = useLocalStorage('wealthapp_user', { name: 'Usuario' })
  
  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-wealth-green rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">W</span>
            </div>
            <h1 className="text-xl font-bold text-wealth-graphite hidden sm:block">
              {title}
            </h1>
          </div>
          
          {/* Right side */}
          <div className="flex items-center gap-3">
            {/* Notificaciones */}
            <button className="relative p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-wealth-red rounded-full" />
            </button>
            
            {/* Perfil */}
            <div className="flex items-center gap-2 pl-3 border-l border-gray-100">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-medium text-wealth-graphite">
                  {user?.name || 'Usuario'}
                </p>
                <p className="text-xs text-gray-500">
                  {user?.email || 'usuario@wealthapp.co'}
                </p>
              </div>
              <div className="w-8 h-8 bg-wealth-green-light rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-wealth-green" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}