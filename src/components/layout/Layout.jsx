import { Header } from './Header'
import { Navigation } from './Navigation'

/**
 * Componente Layout - Wrapper principal con header y navegación
 */
export const Layout = ({ children, title = 'WealthApp' }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header title={title} />
      <Navigation />
      <main className="md:ml-64 pb-20 md:pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </div>
      </main>
    </div>
  )
}