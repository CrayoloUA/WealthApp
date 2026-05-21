import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { formatDateShort } from '../../utils/formatters'
import { Card, CardHeader } from '../common/Card'

/**
 * Componente TimelineBarChart - Gráfico de barras de gastos por período
 */
export const TimelineBarChart = ({ transactions, title = 'Gastos en el tiempo', days = 15 }) => {
  // Agrupar transacciones por día
  const groupByDay = () => {
    const grouped = {}
    const cutoffDate = new Date()
    cutoffDate.setDate(cutoffDate.getDate() - days)

    transactions.forEach((t) => {
      const date = new Date(t.date)
      if (date >= cutoffDate) {
        const dayKey = date.toISOString().split('T')[0]
        if (!grouped[dayKey]) {
          grouped[dayKey] = { date: dayKey, efectivo: 0, digital: 0 }
        }
        if (t.method === 'cash') {
          grouped[dayKey].efectivo += t.amount
        } else {
          grouped[dayKey].digital += t.amount
        }
      }
    })

    // Convertir a array y ordenar
    return Object.values(grouped)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .map((item) => ({
        ...item,
        dateShort: formatDateShort(item.date),
        efectivo: Math.round(item.efectivo / 1000), // En miles para mejor visualización
        digital: Math.round(item.digital / 1000),
      }))
  }

  const data = groupByDay()

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100">
          <p className="font-medium text-wealth-graphite mb-2">{label}</p>
          {payload.map((entry, index) => (
            <div key={index} className="flex items-center gap-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: entry.color }}
              />
              <span className="text-sm text-gray-600">
                {entry.name}: ${(entry.value * 1000).toLocaleString()}
              </span>
            </div>
          ))}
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
          <p className="text-sm">No hay gastos registrados en los últimos {days} días</p>
        </div>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader 
        title={title} 
        subtitle={`Últimos ${days} días (en miles de COP)`}
      />
      
      <div style={{ height: 250 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis 
              dataKey="dateShort" 
              tick={{ fontSize: 11, fill: '#9CA3AF' }}
              tickLine={false}
              axisLine={{ stroke: '#E5E7EB' }}
            />
            <YAxis 
              tick={{ fontSize: 11, fill: '#9CA3AF' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `$${value}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              wrapperStyle={{ paddingTop: '16px' }}
            />
            <Bar 
              dataKey="efectivo" 
              name="Efectivo" 
              fill="#10B981" 
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="digital" 
              name="Digital" 
              fill="#3B82F6" 
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}