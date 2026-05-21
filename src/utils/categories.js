export const categories = [
  { id: 'comida', name: 'Comida', icon: 'Utensils' },
  { id: 'transporte', name: 'Transporte', icon: 'Car' },
  { id: 'salidas', name: 'Salidas', icon: 'GlassSword' },
  { id: 'ropa', name: 'Ropa', icon: 'Shirt' },
  { id: 'salud', name: 'Salud', icon: 'Heart' },
  { id: 'servicios', name: 'Servicios', icon: 'Zap' },
  { id: 'entretenimiento', name: 'Entretenimiento', icon: 'Gamepad2' },
  { id: 'educacion', name: 'Educación', icon: 'Book' },
  { id: 'hogar', name: 'Hogar', icon: 'Home' },
  { id: 'mercado', name: 'Mercado', icon: 'ShoppingCart' },
  { id: 'otros', name: 'Otros', icon: 'MoreHorizontal' },
]

export const getCategoryById = (id) => {
  return categories.find(cat => cat.id === id) || categories[categories.length - 1]
}

export const getCategoryColor = (id) => {
  const colors = {
    comida: '#10B981',
    transporte: '#3B82F6',
    salidas: '#F59E0B',
    ropa: '#EC4899',
    salud: '#EF4444',
    servicios: '#8B5CF6',
    entretenimiento: '#06B6D4',
    educacion: '#84CC16',
    hogar: '#F97316',
    mercado: '#14B8A6',
    otros: '#6B7280',
  }
  return colors[id] || colors.otros
}