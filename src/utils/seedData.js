/**
 * Datos semilla para el prototipo de WealthApp
 * Estos datos se usarán cuando no haya datos en localStorage
 */

// Generar fechas de los últimos 30 días
const getDaysAgo = (days) => {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return date.toISOString()
}

export const seedTransactions = [
  // Transacciones de comida
  { id: '1', amount: 25000, category: 'comida', method: 'cash', note: 'Almuerzo ejecutivo', date: getDaysAgo(1) },
  { id: '2', amount: 18000, category: 'comida', method: 'digital', note: 'Mercado', date: getDaysAgo(2) },
  { id: '3', amount: 45000, category: 'comida', method: 'cash', note: 'Cena familiar', date: getDaysAgo(3) },
  { id: '4', amount: 12000, category: 'comida', method: 'cash', note: 'Desayuno', date: getDaysAgo(5) },
  { id: '5', amount: 35000, category: 'comida', method: 'digital', note: 'Domicilio', date: getDaysAgo(7) },
  
  // Transacciones de transporte
  { id: '6', amount: 8000, category: 'transporte', method: 'cash', note: 'Taxi', date: getDaysAgo(1) },
  { id: '7', amount: 2500, category: 'transporte', method: 'cash', note: 'Bus', date: getDaysAgo(2) },
  { id: '8', amount: 15000, category: 'transporte', method: 'digital', note: 'Uber', date: getDaysAgo(4) },
  { id: '9', amount: 50000, category: 'transporte', method: 'digital', note: 'Gasolina', date: getDaysAgo(6) },
  
  // Transacciones de salidas
  { id: '10', amount: 80000, category: 'salidas', method: 'digital', note: 'Rumba fin de semana', date: getDaysAgo(2) },
  { id: '11', amount: 35000, category: 'salidas', method: 'cash', note: 'Cine', date: getDaysAgo(8) },
  { id: '12', amount: 45000, category: 'salidas', method: 'digital', note: 'Restaurante', date: getDaysAgo(10) },
  
  // Transacciones de servicios
  { id: '13', amount: 120000, category: 'servicios', method: 'digital', note: 'Internet', date: getDaysAgo(5) },
  { id: '14', amount: 85000, category: 'servicios', method: 'digital', note: 'Energía', date: getDaysAgo(10) },
  { id: '15', amount: 45000, category: 'servicios', method: 'digital', note: 'Agua', date: getDaysAgo(12) },
  
  // Transacciones de salud
  { id: '16', amount: 65000, category: 'salud', method: 'digital', note: 'Farmacia', date: getDaysAgo(3) },
  { id: '17', amount: 120000, category: 'salud', method: 'digital', note: 'Consulta médica', date: getDaysAgo(15) },
  
  // Transacciones de entretenimiento
  { id: '18', amount: 29900, category: 'entretenimiento', method: 'digital', note: 'Netflix', date: getDaysAgo(1) },
  { id: '19', amount: 15000, category: 'entretenimiento', method: 'cash', note: 'Parque', date: getDaysAgo(6) },
  
  // Transacciones de educación
  { id: '20', amount: 150000, category: 'educacion', method: 'digital', note: 'Curso online', date: getDaysAgo(8) },
  { id: '21', amount: 45000, category: 'educacion', method: 'cash', note: 'Libros', date: getDaysAgo(14) },
  
  // Transacciones de hogar
  { id: '22', amount: 250000, category: 'hogar', method: 'digital', note: 'Arriendo', date: getDaysAgo(1) },
  { id: '23', amount: 85000, category: 'hogar', method: 'cash', note: 'Mantenimiento', date: getDaysAgo(9) },
  
  // Transacciones de mercado
  { id: '24', amount: 180000, category: 'mercado', method: 'digital', note: 'Supermercado', date: getDaysAgo(4) },
  { id: '25', amount: 95000, category: 'mercado', method: 'cash', note: 'Frutas y verduras', date: getDaysAgo(7) },
  
  // Transacciones de ropa
  { id: '26', amount: 120000, category: 'ropa', method: 'digital', note: 'Zapatos', date: getDaysAgo(11) },
  { id: '27', amount: 85000, category: 'ropa', method: 'digital', note: 'Camisa', date: getDaysAgo(18) },
  
  // Transacciones varios
  { id: '28', amount: 50000, category: 'otros', method: 'cash', note: 'Regalo', date: getDaysAgo(6) },
  { id: '29', amount: 30000, category: 'otros', method: 'cash', note: 'Varios', date: getDaysAgo(13) },
]

export const seedGoals = [
  {
    id: '1',
    name: 'Viaje a Europa',
    targetAmount: 5000000,
    savedAmount: 1500000,
    deadline: '2027-12-31T00:00:00.000Z',
    createdAt: '2026-01-15T00:00:00.000Z',
  },
  {
    id: '2',
    name: 'Fondo de Emergencias',
    targetAmount: 3000000,
    savedAmount: 2250000,
    deadline: '2026-08-31T00:00:00.000Z',
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: '3',
    name: 'Nuevo Laptop',
    targetAmount: 2500000,
    savedAmount: 500000,
    deadline: '2026-07-31T00:00:00.000Z',
    createdAt: '2026-02-01T00:00:00.000Z',
  },
]

export const seedUser = {
  name: 'Usuario Demo',
  email: 'demo@wealthapp.co',
  isLoggedIn: false,
  onboardingComplete: false,
}

/**
 * Inicializa los datos semilla si no existen en localStorage
 */
export const initializeSeedData = () => {
  // Verificar y establecer usuario
  if (!localStorage.getItem('wealthapp_user')) {
    localStorage.setItem('wealthapp_user', JSON.stringify(seedUser))
  }
  
  // Verificar y establecer transacciones
  if (!localStorage.getItem('wealthapp_transactions')) {
    localStorage.setItem('wealthapp_transactions', JSON.stringify(seedTransactions))
  }
  
  // Verificar y establecer metas
  if (!localStorage.getItem('wealthapp_goals')) {
    localStorage.setItem('wealthapp_goals', JSON.stringify(seedGoals))
  }
}