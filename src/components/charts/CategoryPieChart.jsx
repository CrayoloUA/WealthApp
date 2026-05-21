import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts'
import { getCategoryColor, getCategoryById } from '../../utils/categories'
import { formatCurrency } from '../../utils/formatters'
import { Card, CardHeader } from '../common/Card'

/**
 * Componente CategoryPieChart - Gráfico circular de gastos por categoría
 */
export const CategoryPieChart = ({ expensesByCategory, title = 'Gastos por categoría' }) => {
  // Convertir objeto a array para Recharts
  const data = Object.entries(expensesByCategory)
    .map(([categoryId, amount]) => ({
      name: getCategoryById(categoryId)?.name || categoryId,
      value: amount,
      color: getCategoryColor(categoryId),
    }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8) // Mostrar solo top 8 categorías

  const total = data.reduce((sum, item) => sum + item.value, 0)

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      const percentage = ((data.value / total) * 100).toFixed(1)
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100">
          <p className="font-medium text-wealth-graphite">{data.name}</p>
          <p className="text-sm text-gray-500">
            {formatCurrency(data.value)} ({percentage}%)
          </p>
        </div>
      )
    }
    return null
  }

  if (data.length === 0) {
    return (
      <Card>
        <CardHeader title={title} subtitle="No hay datos disponibles" />
        <div className="flex items-center justify-center py-12 text-gray-400">
          <p className="text-sm">No hay gastos registrados este mes</p>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader 
        title={title} 
        subtitle={`Total: ${formatCurrency(total)}`}
      />
      
      <div className="flex items-center justify-center" style={{ height: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              label={({ name, percentage }) => `${name}`}
              labelLine={{ stroke: '#9CA3AF', strokeWidth: 1 }}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Leyenda */}
      <div className="flex flex-wrap gap-2 justify-center mt-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-1.5">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: item.color }}
            />
            <span className="text-xs text-gray-600">{item.name}</span>
          </div>
        ))}
      </div>
    </Card>
  )
}