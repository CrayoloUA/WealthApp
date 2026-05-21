import { useMemo } from 'react'
import { useTransactions } from './useTransactions'
import { useGoals } from './useGoals'
import { formatCurrency } from '../utils/formatters'

/**
 * Hook personalizado para generar recomendaciones basadas en reglas
 */
export const useRecommendations = () => {
  const { currentMonthTransactions, expensesByCategory, totals } = useTransactions()
  const { goals, goalsStats } = useGoals()

  // Generar recomendaciones basadas en reglas
  const recommendations = useMemo(() => {
    const recs = []
    const totalExpenses = totals.expenses

    if (totalExpenses === 0) return recs

    // 1. Analizar gastos por categoría
    const categories = Object.entries(expensesByCategory)
    const topCategory = categories.reduce((a, b) => (a[1] > b[1] ? a : b), ['', 0])
    const topCategoryPercentage = (topCategory[1] / totalExpenses) * 100

    // Si una categoría representa más del 30% de los gastos
    if (topCategoryPercentage > 30) {
      const categoryNames = {
        comida: 'comida',
        salidas: 'salidas',
        transporte: 'transporte',
        servicios: 'servicios',
        entretenimiento: 'entretenimiento',
      }
      const categoryName = categoryNames[topCategory[0]] || topCategory[0]
      const potentialSavings = Math.round(topCategory[1] * 0.1)
      recs.push({
        id: 'top-category',
        type: 'warning',
        title: `Gastos en ${categoryName}`,
        description: `Estás gastando el ${Math.round(topCategoryPercentage)}% de tus ingresos en ${categoryName}. Si reduces este rubro un 10%, podrías ahorrar ${formatCurrency(potentialSavings)} mensuales.`,
        priority: 1,
      })
    }

    // 2. Analizar proporción efectivo vs digital
    const cashPercentage = totals.cash > 0 ? (totals.cash / totalExpenses) * 100 : 0
    if (cashPercentage > 60) {
      recs.push({
        id: 'cash-heavy',
        type: 'info',
        title: 'Alto uso de efectivo',
        description: `El ${Math.round(cashPercentage)}% de tus gastos son en efectivo. Considera usar más medios digitales para tener mejor control y posibles recompensas.`,
        priority: 2,
      })
    }

    // 3. Revisar metas en riesgo
    if (goals.length > 0) {
      const atRiskGoals = goals.filter((g) => {
        const progress = (g.savedAmount / g.targetAmount) * 100
        return progress < 50
      })
      if (atRiskGoals.length > 0) {
        recs.push({
          id: 'goals-at-risk',
          type: 'alert',
          title: 'Metas en riesgo',
          description: `Tienes ${atRiskGoals.length} meta(s) con menos del 50% de avance. Considera aumentar tus ahorros mensuales para alcanzarlas.`,
          priority: 1,
        })
      }
    }

    // 4. Sugerencia de fondo de emergencias
    const emergencyFund = goals.find((g) => g.name.toLowerCase().includes('emergencia'))
    if (!emergencyFund || (emergencyFund && emergencyFund.savedAmount < emergencyFund.targetAmount * 0.5)) {
      recs.push({
        id: 'emergency-fund',
        type: 'tip',
        title: 'Fondo de emergencias',
        description: 'Se recomienda tener ahorrado al menos 3 meses de gastos fijos. ¿Has considerado crear una meta específica para emergencias?',
        priority: 3,
      })
    }

    // 5. Gastos hormiga
    const smallExpenses = currentMonthTransactions.filter((t) => t.amount < 20000)
    const smallExpensesTotal = smallExpenses.reduce((sum, t) => sum + t.amount, 0)
    if (smallExpensesTotal > totalExpenses * 0.15) {
      recs.push({
        id: 'small-expenses',
        type: 'warning',
        title: 'Gastos hormiga',
        description: `Los gastos menores a ${formatCurrency(20000)} representan ${formatCurrency(smallExpensesTotal)} este mes (${Math.round((smallExpensesTotal / totalExpenses) * 100)}% del total). ¡Reducirlos puede generar un ahorro significativo!`,
        priority: 2,
      })
    }

    // 6. Si hay metas con buen progreso, felicitaciones
    const onTrackGoals = goals.filter((g) => {
      const progress = (g.savedAmount / g.targetAmount) * 100
      return progress >= 75
    })
    if (onTrackGoals.length > 0) {
      recs.push({
        id: 'good-progress',
        type: 'success',
        title: '¡Excelente progreso!',
        description: `Tienes ${onTrackGoals.length} meta(s) con más del 75% de avance. ¡Sigue así! Estás muy cerca de alcanzar tus objetivos.`,
        priority: 4,
      })
    }

    // Ordenar por prioridad
    recs.sort((a, b) => a.priority - b.priority)

    return recs
  }, [currentMonthTransactions, expensesByCategory, totals, goals])

  // Obtener recomendación principal (la de mayor prioridad)
  const mainRecommendation = recommendations.length > 0 ? recommendations[0] : null

  return {
    recommendations,
    mainRecommendation,
  }
}