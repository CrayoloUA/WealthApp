/**
 * Componente OnboardingSlide - Slide individual del onboarding
 */
export const OnboardingSlide = ({ icon: Icon, title, description, isActive }) => {
  return (
    <div
      className={`flex flex-col items-center justify-center px-8 text-center transition-all duration-500 ${
        isActive ? 'opacity-100 translate-x-0' : 'opacity-0 absolute translate-x-full'
      }`}
    >
      {/* Icono */}
      <div className="w-32 h-32 md:w-40 md:h-40 bg-wealth-green-light rounded-full flex items-center justify-center mb-8 animate-bounce">
        <Icon className="w-16 h-16 md:w-20 md:h-20 text-wealth-green" strokeWidth={1.5} />
      </div>
      
      {/* Título */}
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
        {title}
      </h2>
      
      {/* Descripción */}
      <p className="text-white/90 text-base md:text-lg max-w-md leading-relaxed">
        {description}
      </p>
    </div>
  )
}