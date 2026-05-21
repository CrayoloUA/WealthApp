import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Banknote, Wallet, Target } from 'lucide-react'
import { OnboardingSlide } from '../components/onboarding/OnboardingSlide'
import { Button } from '../components/common/Button'
import { useLocalStorage } from '../hooks/useLocalStorage'

/**
 * Página Onboarding - 3 pantallas deslizables de introducción
 */
export const Onboarding = () => {
  const navigate = useNavigate()
  const [, setUser] = useLocalStorage('wealthapp_user', { name: 'Usuario', email: '', isLoggedIn: false, onboardingComplete: false })
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      icon: Banknote,
      title: 'Registra tu efectivo en 5 segundos',
      description: 'Sin formularios, sin fricción. Solo ingresa el monto y la categoría. Así de simple.',
    },
    {
      icon: Wallet,
      title: 'Todo tu dinero, efectivo y digital, en un solo lugar',
      description: 'Unifica el control de tus finanzas. Visualiza claramente en qué se va tu plata.',
    },
    {
      icon: Target,
      title: 'Define tus metas. WealthApp te dice cómo llegar',
      description: 'Establece objetivos financieros y recibe recomendaciones personalizadas para alcanzarlos.',
    },
  ]

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      // Completar onboarding
      setUser((prev) => ({ ...prev, onboardingComplete: true }))
      navigate('/login')
    }
  }

  const handleSkip = () => {
    setUser((prev) => ({ ...prev, onboardingComplete: true }))
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-wealth-green flex flex-col">
      {/* Header con logo */}
      <div className="p-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
            <span className="text-wealth-green font-bold text-xl">W</span>
          </div>
          <span className="text-white font-semibold text-xl">WealthApp</span>
        </div>
        <button
          onClick={handleSkip}
          className="text-white/80 hover:text-white text-sm font-medium transition-colors"
        >
          Saltar
        </button>
      </div>

      {/* Slides */}
      <div className="flex-1 flex flex-col items-center justify-center relative">
        {slides.map((slide, index) => (
          <OnboardingSlide
            key={index}
            icon={slide.icon}
            title={slide.title}
            description={slide.description}
            isActive={index === currentSlide}
          />
        ))}
      </div>

      {/* Indicadores de progreso */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {slides.map((_, index) => (
          <div
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? 'w-8 bg-white'
                : 'w-2 bg-white/40'
            }`}
          />
        ))}
      </div>

      {/* Botón de acción */}
      <div className="p-6 pb-12">
        <Button
          variant="secondary"
          size="lg"
          fullWidth
          onClick={handleNext}
          className="bg-white text-wealth-green hover:bg-wealth-green-light font-semibold"
        >
          {currentSlide === slides.length - 1 ? 'Comenzar ahora' : 'Continuar'}
        </Button>
      </div>
    </div>
  )
}