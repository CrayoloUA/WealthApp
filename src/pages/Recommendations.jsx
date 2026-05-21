import { useState } from 'react'
import { Lightbulb, CheckCircle, ArrowRight } from 'lucide-react'
import { Layout } from '../components/layout/Layout'
import { Card, CardHeader } from '../components/common/Card'
import { Button } from '../components/common/Button'
import { ProgressBar } from '../components/common/ProgressBar'
import { RecommendationCard } from '../components/recommendations/RecommendationCard'
import { useRecommendations } from '../hooks/useRecommendations'
import { useTransactions } from '../hooks/useTransactions'
import { useGoals } from '../hooks/useGoals'
import { formatCurrency } from '../utils/formatters'

/**
 * Página Recommendations - Panel de recomendaciones
 */
export const Recommendations = () => {
  const { recommendations } = useRecommendations()
  const { totals } = useTransactions()
  const { goalsStats } = useGoals()
  const [dismissed, setDismissed] = useState([])

  const handleDismiss = (id) => {
    setDismissed((prev) => [...prev, id])
  }

  const visibleRecommendations = recommendations.filter(
    (rec) => !dismissed.includes(rec.id)
  )

  return (
    <Layout title="Recomendaciones">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-wealth-graphite">Recomendaciones</h1>
        <p className="text-sm text-gray-500 mt-1">
          Sugerencias personalizadas basadas en tus hábitos de gasto
        </p>
      </div>

      {/* Resumen del perfil financiero */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <div className="flex items-center gap-3 mb-3">
            <Lightbulb className="w-5 h-5 text-wealth-amber" />
            <span className="font-medium text-wealth-graphite">Recomendaciones activas</span>
          </div>
          <p className="text-3xl font-bold text-wealth-graphite">
            {visibleRecommendations.length}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            {recommendations.length} totales
          </p>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="w-5 h-5 text-wealth-green" />
            <span className="font-medium text-wealth-graphite">Gastos del mes</span>
          </div>
          <p className="text-3xl font-bold text-wealth-graphite">
            {formatCurrency(totals.expenses)}
          </p>
          <p className="text-sm text-gray-500 mt-1">
            {totals.cash > 0 ? `${Math.round((totals.cash / totals.expenses) * 100)}% en efectivo` : 'Sin gastos'}
          </p>
        </Card>

        <Card>
          <div className="flex items-center gap-3 mb-3">
            <span className="w-5 h-5 text-wealth-blue">🎯</span>
            <span className="font-medium text-wealth-graphite">Progreso de metas</span>
          </div>
          <p className="text-3xl font-bold text-wealth-graphite">
            {Math.round(goalsStats.overallProgress)}%
          </p>
          <ProgressBar 
            progress={goalsStats.overallProgress} 
            size="sm" 
            color="gradient"
            animated={false}
          />
        </Card>
      </div>

      {/* Recomendaciones */}
      {visibleRecommendations.length === 0 ? (
        <Card className="text-center py-12">
          <Lightbulb className="w-12 h-12 text-wealth-amber mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-wealth-graphite mb-2">
            ¡Todo se ve bien!
          </h3>
          <p className="text-sm text-gray-500">
            No hay recomendaciones pendientes. Sigue así para alcanzar tus metas.
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {visibleRecommendations.map((rec) => (
            <RecommendationCard
              key={rec.id}
              recommendation={rec}
              onDismiss={() => handleDismiss(rec.id)}
            />
          ))}
        </div>
      )}

      {/* Tips adicionales */}
      <Card className="mt-6 bg-gradient-to-br from-wealth-green/5 to-blue-50/50">
        <CardHeader 
          title="Consejos generales" 
          subtitle="Buenas prácticas para tu salud financiera"
        />
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
            <span className="w-6 h-6 bg-wealth-green-light rounded-full flex items-center justify-center flex-shrink-0 text-wealth-green text-sm font-bold">
              1
            </span>
            <div>
              <p className="font-medium text-wealth-graphite text-sm">Registra todos tus gastos</p>
              <p className="text-xs text-gray-500">Incluso los más pequeños. El efectivo suele ser el que más se pierde de vista.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
            <span className="w-6 h-6 bg-wealth-green-light rounded-full flex items-center justify-center flex-shrink-0 text-wealth-green text-sm font-bold">
              2
            </span>
            <div>
              <p className="font-medium text-wealth-graphite text-sm">Revisa tus metas semanalmente</p>
              <p className="text-xs text-gray-500">Mantenerlas presentes te ayuda a tomar mejores decisiones de gasto.</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-3 bg-white rounded-lg">
            <span className="w-6 h-6 bg-wealth-green-light rounded-full flex items-center justify-center flex-shrink-0 text-wealth-green text-sm font-bold">
              3
            </span>
            <div>
              <p className="font-medium text-wealth-graphite text-sm">Establece un fondo de emergencias</p>
              <p className="text-xs text-gray-500">Intenta ahorrar al menos 3 meses de gastos fijos para imprevistos.</p>
            </div>
          </div>
        </div>
      </Card>
    </Layout>
  )
}