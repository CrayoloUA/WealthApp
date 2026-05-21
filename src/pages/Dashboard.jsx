import { useState } from 'react'
import { Plus, TrendingDown, Wallet, CreditCard } from 'lucide-react'
import { Layout } from '../components/layout/Layout'
import { Card, CardHeader } from '../components/common/Card'
import { Button } from '../components/common/Button'
import { ProgressBar } from '../components/common/ProgressBar'
import { TrafficLightBadge } from '../components/common/TrafficLight'
import { TransactionForm } from '../components/transactions/TransactionForm'
import { TransactionList } from '../components/transactions/TransactionList'
import { CategoryPieChart } from '../components/charts/CategoryPieChart'
import { TimelineBarChart } from '../components/charts/TimelineBarChart'
import { useTransactions } from '../hooks/useTransactions'
import { useGoals } from '../hooks/useGoals'
import { useRecommendations } from '../hooks/useRecommendations'
import { formatCurrency } from '../utils/formatters'

/**
 * Página Dashboard - Panel principal con resumen del mes
 */
export const Dashboard = () => {
  const { currentMonthTransactions, totals, expensesByCategory, addTransaction, transactions } = useTransactions()
  const { goals, calculateProgress, getTrafficLightStatus } = useGoals()
  const { mainRecommendation } = useRecommendations()
  const [isFormOpen, setIsFormOpen] = useState(false)

  return (
    <Layout title="WealthApp">
      {/* Resumen del mes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Total Gastos */}
        <Card className="relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Gastos del mes</p>
              <h3 className="text-2xl font-bold text-wealth-graphite">
                {formatCurrency(totals.expenses)}
              </h3>
              <p className="text-xs text-gray-400 mt-2">
                {currentMonthTransactions.length} transacciones
              </p>
            </div>
            <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-wealth-red" />
            </div>
          </div>
        </Card>

        {/* Efectivo */}
        <Card className="relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Gastos en efectivo</p>
              <h3 className="text-2xl font-bold text-wealth-graphite">
                {formatCurrency(totals.cash)}
              </h3>
              <p className="text-xs text-wealth-green mt-2">
                {totals.expenses > 0 ? Math.round((totals.cash / totals.expenses) * 100) : 0}% del total
              </p>
            </div>
            <div className="w-12 h-12 bg-wealth-green-light rounded-xl flex items-center justify-center">
              <Wallet className="w-6 h-6 text-wealth-green" />
            </div>
          </div>
        </Card>

        {/* Digital */}
        <Card className="relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Gastos digitales</p>
              <h3 className="text-2xl font-bold text-wealth-graphite">
                {formatCurrency(totals.digital)}
              </h3>
              <p className="text-xs text-wealth-blue mt-2">
                {totals.expenses > 0 ? Math.round((totals.digital / totals.expenses) * 100) : 0}% del total
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center">
              <CreditCard className="w-6 h-6 text-wealth-blue" />
            </div>
          </div>
        </Card>

        {/* Balance */}
        <Card className="relative overflow-hidden">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">Balance del mes</p>
              <h3 className={`text-2xl font-bold ${totals.balance >= 0 ? 'text-wealth-green' : 'text-wealth-red'}`}>
                {formatCurrency(totals.balance)}
              </h3>
              <p className="text-xs text-gray-400 mt-2">
                {totals.balance >= 0 ? '¡Vas por buen camino!' : 'Revisa tus gastos'}
              </p>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${totals.balance >= 0 ? 'bg-wealth-green-light' : 'bg-red-50'}`}>
              <span className={`text-xl font-bold ${totals.balance >= 0 ? 'text-wealth-green' : 'text-wealth-red'}`}>
                {totals.balance >= 0 ? '✓' : '!'}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Gráficos y metas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Gráfico circular */}
        <CategoryPieChart expensesByCategory={expensesByCategory} />

        {/* Metas */}
        <Card>
          <CardHeader 
            title="Metas financieras" 
            subtitle={`${goals.length} metas activas`}
            action={
              <Button variant="ghost" size="sm">
                Ver todas
              </Button>
            }
          />
          <div className="space-y-4">
            {goals.slice(0, 3).map((goal) => {
              const progress = calculateProgress(goal)
              const status = getTrafficLightStatus(goal)
              return (
                <div key={goal.id} className="p-3 bg-gray-50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-wealth-graphite">{goal.name}</span>
                    <TrafficLightBadge status={status} />
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                    <span>{formatCurrency(goal.savedAmount)}</span>
                    <span className="font-medium">{Math.round(progress)}%</span>
                    <span>{formatCurrency(goal.targetAmount)}</span>
                  </div>
                  <ProgressBar 
                    progress={progress} 
                    color={status === 'green' ? 'wealth-green' : status === 'amber' ? 'wealth-amber' : 'wealth-red'}
                    size="sm"
                    animated={false}
                  />
                </div>
              )
            })}
          </div>
        </Card>
      </div>

      {/* Recomendación principal */}
      {mainRecommendation && (
        <Card className="mb-6 bg-gradient-to-r from-wealth-green-light to-blue-50 border-wealth-green/20">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm">
              <span className="text-xl">💡</span>
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-wealth-graphite mb-1">
                {mainRecommendation.title}
              </h4>
              <p className="text-sm text-gray-600">
                {mainRecommendation.description}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Gráfico de barras */}
      <div className="mb-6">
        <TimelineBarChart transactions={transactions} days={15} />
      </div>

      {/* Últimas transacciones */}
      <TransactionList 
        transactions={currentMonthTransactions} 
        limit={5}
      />

      {/* Formulario modal */}
      <TransactionForm
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSubmit={addTransaction}
      />

      {/* FAB para mobile */}
      <button
        onClick={() => setIsFormOpen(true)}
        className="md:hidden fixed bottom-20 right-4 w-14 h-14 bg-wealth-green text-white rounded-full shadow-lg flex items-center justify-center z-40 active:scale-95 transition-transform"
      >
        <Plus className="w-6 h-6" />
      </button>
    </Layout>
  )
}