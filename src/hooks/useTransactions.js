import { useMemo } from 'react'
import { useLocalStorage } from './useLocalStorage'
import { seedTransactions } from '../utils/seedData'

/**
 * Hook personalizado para gestionar transacciones
 */
export const useTransactions = () => {
  const [transactions, setTransactions] = useLocalStorage('wealthapp_transactions', seedTransactions)

  // Generar ID único
  const generateId = () => {
    return Date.now().toString(36) + Math.random().toString(36).substr(2)
  }

  // Agregar nueva transacción
  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      id: generateId(),
      date: new Date().toISOString(),
    }
    setTransactions((prev) => [newTransaction, ...prev])
    return newTransaction
  }

  // Eliminar transacción
  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }

  // Actualizar transacción
  const updateTransaction = (id, updates) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
    )
  }

  // Obtener transacciones del mes actual
  const currentMonthTransactions = useMemo(() => {
    const now = new Date()
    return transactions.filter((t) => {
      const date = new Date(t.date)
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
    })
  }, [transactions])

  // Calcular totales del mes
  const totals = useMemo(() => {
    const now = new Date()
    const monthTransactions = transactions.filter((t) => {
      const date = new Date(t.date)
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
    })

    const totalIncome = 0 // En esta versión solo tenemos gastos
    const totalExpenses = monthTransactions.reduce((sum, t) => sum + t.amount, 0)
    const cashExpenses = monthTransactions
      .filter((t) => t.method === 'cash')
      .reduce((sum, t) => sum + t.amount, 0)
    const digitalExpenses = monthTransactions
      .filter((t) => t.method === 'digital')
      .reduce((sum, t) => sum + t.amount, 0)

    return {
      income: totalIncome,
      expenses: totalExpenses,
      balance: totalIncome - totalExpenses,
      cash: cashExpenses,
      digital: digitalExpenses,
    }
  }, [transactions])

  // Agrupar gastos por categoría
  const expensesByCategory = useMemo(() => {
    const grouped = {}
    currentMonthTransactions.forEach((t) => {
      if (!grouped[t.category]) {
        grouped[t.category] = 0
      }
      grouped[t.category] += t.amount
    })
    return grouped
  }, [currentMonthTransactions])

  // Obtener transacciones por período (para gráficos)
  const getTransactionsByPeriod = (days = 30) => {
    const cutoff = new Date()
    cutoff.setDate(cutoff.getDate() - days)

    return transactions.filter((t) => new Date(t.date) >= cutoff)
  }

  // Obtener transacciones por categoría
  const getTransactionsByCategory = (category) => {
    return transactions.filter((t) => t.category === category)
  }

  return {
    transactions,
    currentMonthTransactions,
    totals,
    expensesByCategory,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    getTransactionsByPeriod,
    getTransactionsByCategory,
  }
}