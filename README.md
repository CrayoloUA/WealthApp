# WealthApp 💚

**WealthApp** es una aplicación web de finanzas personales moderna y funcional, construida con **React + Tailwind CSS**. Diseñada como un MVP presentable para gestionar gastos, metas financieras y recibir recomendaciones personalizadas.

## 🎯 Características

### 1. **Onboarding** (3 pantallas)
- Presentación visual de la propuesta de valor
- Navegación fluida entre slides
- Experiencia de bienvenida profesional

### 2. **Autenticación Mock**
- Login simple sin autenticación real
- Credenciales demo: `demo@wealthapp.co` / `demo123`
- Perfecta para demostraciones

### 3. **Dashboard**
- Resumen mensual de gastos, ingresos y balance
- Diferenciación visual entre gastos en efectivo (verde) y digital (azul)
- Metas financieras destacadas con barra de progreso
- Recomendaciones inteligentes basadas en patrones de gasto
- Gráficos de gastos por categoría y por período

### 4. **Registro de Transacciones**
- Formulario rápido: monto, categoría, método de pago, nota
- 11 categorías predefinidas (comida, transporte, salidas, etc.)
- Historial completo con posibilidad de eliminar
- FAB (botón flotante) en mobile

### 5. **Análisis de Gastos**
- **Gráfico circular**: distribución por categorías
- **Gráfico de barras**: evolución diaria de gastos
- Filtros por período

### 6. **Gestión de Metas**
- Crear, editar y eliminar metas financieras
- Barra de progreso visual
- **Semáforo inteligente** (rojo/amarillo/verde)
  - 🟢 Verde: bien encaminado (>75% completado)
  - 🟡 Amarillo: intermedio (50-75%)
  - 🔴 Rojo: en riesgo (<50%)

### 7. **Recomendaciones Inteligentes**
- 6 reglas basadas en patrones de gasto:
  - Gastos excesivos por categoría
  - Alto uso de efectivo vs digital
  - Metas en riesgo
  - Fondo de emergencias insuficiente
  - Gastos hormiga detectados
  - Progreso de metas (felicitaciones)

### 8. **Persistencia con localStorage**
- Todos los datos se guardan automáticamente
- Sincronización entre pestañas
- 29 transacciones de ejemplo precargadas
- 3 metas de ejemplo

## 🛠️ Stack Técnico

```json
{
  "framework": "React 18.2.0",
  "routing": "React Router v6.28.0",
  "styling": "Tailwind CSS 3.4.15",
  "charts": "Recharts 2.13.0",
  "icons": "Lucide React 0.460.0",
  "bundler": "Vite 5.0.8",
  "persistence": "localStorage"
}
```

## 🚀 Instalación y Uso

### Instalación
```bash
npm install
```

### Desarrollo
```bash
npm run dev
```
El servidor estará disponible en `http://localhost:5173`

### Build Producción
```bash
npm run build
```

### Preview
```bash
npm run preview
```

## 📱 Responsive Design

- ✅ Desktop (1920px+)
- ✅ Tablet (768px - 1919px)
- ✅ Mobile (320px - 767px)
- ✅ Navegación adaptable
- ✅ Touch-friendly en mobile

## 🎨 Paleta de Colores

| Nombre | Código | Uso |
|--------|--------|-----|
| Verde Primario | `#10B981` | Efectivo, acciones positivas |
| Verde Oscuro | `#059669` | Hover, énfasis |
| Verde Claro | `#D1FAE5` | Fondos, backgrounds |
| Azul Digital | `#3B82F6` | Pagos digitales |
| Ámbar | `#FCD34D` | Advertencias, tips |
| Rojo Suave | `#F87171` | Gastos, metas en riesgo |
| Grafito | `#1C1C1E` | Texto principal |

## 📊 Datos de Ejemplo

La app viene precargada con:
- **29 transacciones** variadas (últimos 30 días)
- **3 metas financieras**: Viaje a Europa, Fondo de Emergencias, Nuevo Laptop
- **Usuario demo** preconfigurado

## 🏗️ Estructura de Carpetas

```
src/
├── pages/              # Páginas principales
│   ├── Onboarding.jsx
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── Transactions.jsx
│   ├── Goals.jsx
│   └── Recommendations.jsx
├── components/         # Componentes reutilizables
│   ├── layout/        # Header, Navigation, Layout
│   ├── common/        # Button, Card, Modal, etc.
│   ├── charts/        # Gráficos (Pie, Bar)
│   ├── transactions/  # Formulario y lista
│   ├── goals/         # Tarjeta y formulario
│   ├── onboarding/    # Slides
│   └── recommendations/ # Tarjeta
├── hooks/             # Custom hooks
│   ├── useLocalStorage.js
│   ├── useTransactions.js
│   ├── useGoals.js
│   └── useRecommendations.js
├── utils/             # Utilidades
│   ├── seedData.js    # Datos de ejemplo
│   ├── formatters.js  # Formatos (moneda, fecha)
│   └── categories.js  # Lista de categorías
├── App.jsx            # Router principal
└── main.jsx           # Entry point
```

## 🎓 Casos de Uso

### Flujo de Usuario Típico

1. **Primera vez**: Onboarding (3 slides) → Login
2. **Dashboard**: Ver resumen del mes, últimas transacciones, metas
3. **Agregar Gasto**: Click en botón flotante (mobile) o "Nuevo" (desktop)
4. **Ver Historial**: Página "Gastos" con todas las transacciones
5. **Gestionar Metas**: Crear/editar metas con semáforo
6. **Recomendaciones**: Ver sugerencias personalizadas

## 💡 Características Destacadas

### Recomendaciones Inteligentes
El sistema analiza automáticamente:
- % de gastos por categoría
- Proporción efectivo/digital
- Progreso de metas
- Gastos pequeños pero frecuentes (hormiga)
- Fondo de emergencias

### Semáforo Visual
Cada meta muestra un estado instantáneo:
- 🟢 >75% completado
- 🟡 50-75% completado
- 🔴 <50% completado

### Datos Reales Desde el Inicio
- No es necesario cargar datos manualmente
- 29 transacciones precargadas
- Gráficos y métricas visibles inmediatamente
- Datos persisten en localStorage

## 📝 Notas de Desarrollo

- **Sin backend**: Toda la data está en localStorage
- **Sin autenticación real**: Login es mock para demostración
- **Sin APIs externas**: No requiere conexión a internet
- **100% Frontend**: Cero dependencias de servidor
- **Código modular**: Fácil de entender y explicar

## 🎯 Perfecto Para

- ✅ Presentación académica
- ✅ Demo de prototipo
- ✅ Portfolio profesional
- ✅ Base para aplicación completa
- ✅ Educación en React/Tailwind

## 📄 Licencia

MIT

## 👨‍💻 Desarrollado por

**WealthApp Team** - 2026

---

**¡Visita el repo en GitHub!** https://github.com/CrayoloUA/WealthApp
