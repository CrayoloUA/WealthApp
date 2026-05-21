import { useState } from 'react'
import { Plus, Target, TrendingUp } from 'lucide-react'
import { Layout } from '../components/layout/Layout'
import { Card, CardHeader } from '../components/common/Card'
import { Button } from '../components/common/Button'
import { ProgressBar } from '../components/common/ProgressBar'
import { GoalCard } from '../components/goals/GoalCard'
import { GoalForm } from '../components/goals/GoalForm'
import { useGoals } from '../hooks/useGoals'
import { formatCurrency } from '../utils/formatters'

/**
 * Página Goals - Gestión de metas financieras
 */
export const Goals = () => {
  const { 
    goals, 
    goalsStats, 
    addGoal, 
    updateGoal, 
    deleteGoal, 
    calculateProgress, 
    getTrafficLightStatus 
  } = useGoals()
  
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingGoal, setEditingGoal] = useState(null)

  const handleAdd = () => {
    setEditingGoal(null)
    setIsFormOpen(true)
  }

  const handleEdit = (goal) => {
    setEditingGoal(goal)
    setIsFormOpen(true)
  }

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta meta?')) {
      deleteGoal(id)
    }
  }

  const handleSubmit = (data) => {
    if (editingGoal) {
      updateGoal(editingGoal.id, data)
    } else {
      addGoal(data)
    }
    setIsFormOpen(false)
    setEditingGoal(null)
  }

  return (
    <Layout title="Metas">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-wealth-graphite">Metas Financieras</h1>
          <p className="text-sm text-gray-500 mt-1">
            Establece objetivos y sigue tu progreso
          </p>
        </div>
        <Button
          variant="primary"
          icon={<Plus className="w-4 h-4" />}
          onClick={handleAdd}
        >
          Nueva
        </Button>
      </div>

      {/* Estadísticas generales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-wealth-green-light rounded-xl flex items-center justify-center">
              <Target className="w-5 h-5 text-wealth-green" />
            </div>
            <div>
              <p className="text-2xl font-bold text-wealth-graphite">{goals.length}</p>
              <p className="text-sm text-gray-500">Metas activas</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-wealth-blue" />
            </div>
            <div>
              <p className="text-2xl font-bold text-wealth-graphite">
                {Math.round(goalsStats.overallProgress)}%
              </p>
              <p className="text-sm text-gray-500">Progreso total</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-wealth-green-light rounded-xl flex items-center justify-center">
              <span className="text-wealth-green font-bold">$</span>
            </div>
            <div>
              <p className="text-2xl font-bold text-wealth-graphite">
                {goalsStats.totalSaved >= 1000000 
                  ? `${(goalsStats.totalSaved / 1000000).toFixed(1)}M`
                  : goalsStats.totalSaved >= 1000 
                    ? `${(goalsStats.totalSaved / 1000).toFixed(0)}k`
                    : goalsStats.totalSaved
                }
              </p>
              <p className="text-sm text-gray-500">Total ahorrado</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Progreso general */}
      <Card className="mb-6">
        <CardHeader 
          title="Progreso general" 
          subtitle={`${formatCurrency(goalsStats.totalSaved)} de ${formatCurrency(goalsStats.totalTarget)}`}
        />
        <ProgressBar 
          progress={goalsStats.overallProgress} 
          color="gradient" 
          size="lg" 
          showLabel
        />
      </Card>

      {/* Lista de metas */}
      {goals.length === 0 ? (
        <Card className="text-center py-12">
          <Target className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-wealth-graphite mb-2">
            No tienes metas aún
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Comienza estableciendo tu primera meta financiera
          </p>
          <Button variant="primary" onClick={handleAdd}>
            Crear mi primera meta
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {goals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              progress={calculateProgress(goal)}
              status={getTrafficLightStatus(goal)}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Formulario modal */}
      <GoalForm
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false)
          setEditingGoal(null)
        }}
        onSubmit={handleSubmit}
        initialData={editingGoal}
      />

      {/* FAB para mobile */}
      <button
        onClick={handleAdd}
        className="md:hidden fixed bottom-20 right-4 w-14 h-14 bg-wealth-green text-white rounded-full shadow-lg flex items-center justify-center z-40 active:scale-95 transition-transform"
      >
        <Plus className="w-6 h-6" />
      </button>
    </Layout>
  )
}