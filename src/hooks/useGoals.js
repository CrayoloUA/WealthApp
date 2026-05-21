import { useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { seedGoals } from '../utils/seedData'
import { getDaysDifference } from '../utils/formatters'

/**
 * Hook personalizado para gestionar metas financieras
 */
export const useGoals = () => {
  const [goals, setGoals] = useLocalStorage('wealthapp_goals', seedGoals)

  // Generar ID único
  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  // Agregar nueva meta
  const addGoal = (goal) => {
    const newGoal = {
      ...goal,
      id: generateId(),
      createdAt: new Date().toISOString(),
      savedAmount: goal.savedAmount || 0,
    }
    setGoals((prev) => [...prev, newGoal])
    return newGoal
  }

  // Eliminar meta
  const deleteGoal = (id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id))
  }

  // Actualizar meta
  const updateGoal = (id, updates) => {
    setGoals((prev) =>
      prev.map((g) => (g.id === id ? { ...g, ...updates } : g))
    )
  }

  // Calcular progreso de una meta
  const calculateProgress = (goal) => {
    return Math.min((goal.savedAmount / goal.targetAmount) * 100, 100)
  }

  // Obtener estado del semáforo
  const getTrafficLightStatus = (goal) => {
    const progress = calculateProgress(goal)
    const daysUntilDeadline = getDaysDifference(new Date(), goal.deadline)
    const totalDays = getDaysDifference(goal.createdAt, goal.deadline)
    const expectedProgress = ((totalDays - daysUntilDeadline) / totalDays) * 100

    // Verde: progreso >= 80% o progreso > esperado
    if (progress >= 80 || progress >= expectedProgress * 1.2) {
      return 'green'
    }
    // Rojo: progreso < 50% o progreso muy por debajo de lo esperado
    if (progress < 50 || progress < expectedProgress * 0.5) {
      return 'red'
    }
    // Ámbar: resto de casos
    return 'amber'
  }

  // Obtener etiqueta del semáforo
  const getTrafficLightLabel = (status) => {
    const labels = {
      green: '¡Vas excelente!',
      amber: 'Puedes mejorar',
      red: '¡En riesgo!',
    }
    return labels[status] || ''
  }

  // Calcular estadísticas de metas
  const goalsStats = useMemo(() => {
    const totalSaved = goals.reduce((sum, g) => sum + g.savedAmount, 0)
    const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0)
    const completedGoals = goals.filter((g) => g.savedAmount >= g.targetAmount).length
    const onTrackGoals = goals.filter((g) => getTrafficLightStatus(g) === 'green').length

    return {
      totalSaved,
      totalTarget,
      overallProgress: totalTarget > 0 ? (totalSaved / totalTarget) * 100 : 0,
      completedGoals,
      onTrackGoals,
      totalGoals: goals.length,
    }
  }, [goals])

  return {
    goals,
    goalsStats,
    addGoal,
    deleteGoal,
    updateGoal,
    calculateProgress,
    getTrafficLightStatus,
    getTrafficLightLabel,
  }
}