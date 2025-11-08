import React, { useEffect, useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { useToast } from '../../contexts/ToastContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { ToastProvider } from '@/contexts/ToastContext'
import { FlaskConical, TrendingUp, Calendar, Filter, Download, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts'
import { useLocation } from 'react-router-dom'

// Mock data за лабораторни анализи
const initialQualityData = [
  { date: '2024-01-15', ph: 3.2, sugar: 18.5, acidity: 7.2, alcohol: 0, status: 'early' },
  { date: '2024-02-15', ph: 3.3, sugar: 19.8, acidity: 6.9, alcohol: 0, status: 'early' },
  { date: '2024-03-15', ph: 3.4, sugar: 20.2, acidity: 6.7, alcohol: 0, status: 'developing' },
  { date: '2024-04-15', ph: 3.5, sugar: 21.1, acidity: 6.5, alcohol: 0, status: 'developing' },
  { date: '2024-05-15', ph: 3.6, sugar: 22.3, acidity: 6.2, alcohol: 0, status: 'veraison' },
  { date: '2024-06-15', ph: 3.7, sugar: 23.8, acidity: 5.9, alcohol: 0, status: 'ripening' },
  { date: '2024-07-15', ph: 3.8, sugar: 25.2, acidity: 5.6, alcohol: 0, status: 'harvest-ready' }
]

const currentReadings = {
  ph: { value: 3.4, target: 3.5, status: 'good', trend: 'up' },
  sugar: { value: 22.5, target: 24.0, status: 'developing', trend: 'up' },
  acidity: { value: 6.2, target: 6.0, status: 'good', trend: 'down' },
  alcohol: { value: 0, target: 13.5, status: 'early', trend: 'stable' },
  tannins: { value: 2.8, target: 3.2, status: 'developing', trend: 'up' },
  color: { value: 85, target: 90, status: 'good', trend: 'up' }
}

const parcelReadings = [
  { 
    id: 1, 
    name: 'Парцел А1 - Каберне Совиньон', 
    ph: 3.4, 
    sugar: 22.5, 
    acidity: 6.2, 
    maturity: 75, 
    lastTest: '2024-07-15',
    status: 'optimal'
  },
  { 
    id: 2, 
    name: 'Парцел Б2 - Мерло', 
    ph: 3.6, 
    sugar: 21.8, 
    acidity: 6.5, 
    maturity: 68, 
    lastTest: '2024-07-14',
    status: 'developing'
  },
  { 
    id: 3, 
    name: 'Парцел В3 - Шардоне', 
    ph: 3.2, 
    sugar: 23.1, 
    acidity: 5.9, 
    maturity: 82, 
    lastTest: '2024-07-16',
    status: 'ready'
  }
]

const recommendations = [
  {
    id: 1,
    type: 'warning',
    title: 'Ниска киселинност в Парцел В3',
    description: 'Препоръчва се корекция с винена киселина',
    priority: 'high',
    action: 'Добавете 2-3 g/L винена киселина'
  },
  {
    id: 2,
    type: 'info',
    title: '��птимално време за бране',
    description: 'Парцел А1 достигна идеална зрелост',
    priority: 'medium',
    action: 'Планирайте бране в следващите 5-7 дни'
  },
  {
    id: 3,
    type: 'success',
    title: 'Отлично качество',
    description: 'Всички показатели в норма за Парцел Б2',
    priority: 'low',
    action: 'Продължете с текущия режим'
  }
]

interface QualityControlPanelProps {
  className?: string
}

function QualityControlPanelContent({ className = '' }: QualityControlPanelProps) {
  const { theme } = useTheme()
  const { show } = useToast()
  const [activeTab, setActiveTab] = useState<'overview' | 'trends' | 'parcels' | 'recommendations'>('overview')
  const [selectedParcel, setSelectedParcel] = useState<number | null>(null)
  const [dateFilter, setDateFilter] = useState('last-month')
  const [qualityData, setQualityData] = useState(initialQualityData)
  const [showAddModal, setShowAddModal] = useState(false)
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0,10),
    ph: 3.5,
    sugar: 20.0,
    acidity: 6.5
  })
  const fileInputRef = React.useRef<HTMLInputElement | null>(null)

  const handleCSVImport = (file: File) => {
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const text = String(reader.result || '')
        const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean)
        if (lines.length === 0) { show({ type: 'error', message: 'Празен CSV файл.' }); return }
        const header = lines[0].toLowerCase().split(',').map(h => h.trim())
        const required = ['date','ph','sugar','acidity']
        const missing = required.filter(r => !header.includes(r))
        if (missing.length) { show({ type: 'error', message: `Липсващи колони: ${missing.join(', ')}` }); return }
        const idx = {
          date: header.indexOf('date'),
          ph: header.indexOf('ph'),
          sugar: header.indexOf('sugar'),
          acidity: header.indexOf('acidity')
        }
        const imported = lines.slice(1).map((row) => {
          const cols = row.split(',')
          const date = cols[idx.date]?.trim()
          const ph = Number(cols[idx.ph])
          const sugar = Number(cols[idx.sugar])
          const acidity = Number(cols[idx.acidity])
          if (!date || Number.isNaN(ph) || Number.isNaN(sugar) || Number.isNaN(acidity)) return null
          return { date, ph, sugar, acidity, alcohol: 0, status: 'custom' }
        }).filter(Boolean) as typeof initialQualityData
        if (!imported.length) { show({ type: 'warning', message: 'Няма валидни редове за импорт.' }); return }
        setQualityData(prev => [...prev, ...imported])
        show({ type: 'success', message: `Импортирани записи: ${imported.length}.` })
      } catch (e) {
        show({ type: 'error', message: 'Грешка при импорт на CSV.' })
      }
    }
    reader.readAsText(file)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal':
      case 'ready':
      case 'good': return 'text-green-500'
      case 'developing': return 'text-yellow-500'
      case 'early': return 'text-blue-500'
      case 'warning': return 'text-red-500'
      default: return 'text-gray-500'
    }
  }

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'optimal':
      case 'ready':
      case 'good': return 'bg-green-100 dark:bg-green-900/20'
      case 'developing': return 'bg-yellow-100 dark:bg-yellow-900/20'
      case 'early': return 'bg-blue-100 dark:bg-blue-900/20'
      case 'warning': return 'bg-red-100 dark:bg-red-900/20'
      default: return 'bg-gray-100 dark:bg-gray-900/20'
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high': return <AlertCircle className="w-5 h-5 text-red-500" />
      case 'medium': return <Clock className="w-5 h-5 text-yellow-500" />
      case 'low': return <CheckCircle className="w-5 h-5 text-green-500" />
      default: return <AlertCircle className="w-5 h-5 text-gray-500" />
    }
  }

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <FlaskConical className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
            <h3 className="text-lg font-semibold">Контролен панел за качество</h3>
          </div>
          <div className="flex items-center space-x-2">
            <select 
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className={`px-3 py-1 rounded text-sm border ${
                theme === 'dark' 
                  ? 'bg-slate-700 border-slate-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="last-week">Последна седмица</option>
              <option value="last-month">Последен месец</option>
              <option value="last-quarter">Последно тримесечие</option>
            </select>
            <button onClick={() => setShowAddModal(true)} className={`${theme === 'dark' ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'bg-purple-500 hover:bg-purple-600 text-white'} px-3 py-1 rounded text-sm`}>
              Добави измерване
            </button>
            <button className={`p-2 rounded ${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-200'}`} onClick={() => fileInputRef.current?.click()} title="Импорт CSV">
              <Download className="w-4 h-4" />
            </button>
            <input ref={fileInputRef} type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) handleCSVImport(f)
              e.currentTarget.value = ''
            }} />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex space-x-2">
          {[
            { id: 'overview', label: 'Преглед', icon: FlaskConical },
            { id: 'trends', label: 'Тенденции', icon: TrendingUp },
            { id: 'parcels', label: 'Парцели', icon: Calendar },
            { id: 'recommendations', label: 'Препоръки', icon: AlertCircle }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 text-sm transition-colors ${
                  activeTab === tab.id
                    ? theme === 'dark' ? 'bg-purple-600 text-white' : 'bg-purple-500 text-white'
                    : theme === 'dark' ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.id === 'recommendations' && recommendations.filter(r => r.priority === 'high').length > 0 && (
                  <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5 ml-1">
                    {recommendations.filter(r => r.priority === 'high').length}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Current Readings Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Object.entries(currentReadings).map(([key, data]) => (
                <div key={key} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium capitalize">
                      {key === 'ph' ? 'pH' : 
                       key === 'sugar' ? 'Захар (Brix)' :
                       key === 'acidity' ? 'Киселинност' :
                       key === 'alcohol' ? 'Алкохол (%)' :
                       key === 'tannins' ? 'Танини' : 'Цвят (%)'}
                    </span>
                    <TrendingUp className={`w-4 h-4 ${
                      data.trend === 'up' ? 'text-green-500' :
                      data.trend === 'down' ? 'text-red-500' : 'text-gray-500'
                    }`} />
                  </div>
                  <div className="text-2xl font-bold mb-1">{data.value}</div>
                  <div className="text-xs text-gray-500">
                    Цел: {data.target} • <span className={getStatusColor(data.status)}>{data.status}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div 
                      className={`h-2 rounded-full ${
                        data.status === 'good' ? 'bg-green-500' :
                        data.status === 'developing' ? 'bg-yellow-500' : 'bg-blue-500'
                      }`}
                      style={{ width: `${Math.min((data.value / data.target) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Maturity Overview */}
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h4 className="font-semibold mb-4">Общо състояние на зрелостта</h4>
              <div className="h-40">
                <ResponsiveContainer width="100%" height="100%">
                  <RadialBarChart cx="50%" cy="50%" innerRadius="60%" outerRadius="90%" data={[
                    { name: 'Зрелост', value: 75, fill: '#8b5cf6' }
                  ]}>
                    <RadialBar dataKey="value" cornerRadius={10} fill="#8b5cf6" />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-500">75%</div>
                <div className="text-sm text-gray-500">Средна зрелост</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'trends' && (
          <div className="space-y-6">
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={qualityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                  <XAxis 
                    dataKey="date" 
                    stroke={theme === 'dark' ? '#9ca3af' : '#6b7280'}
                    fontSize={12}
                    tickFormatter={(value) => new Date(value).toLocaleDateString('bg-BG', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis stroke={theme === 'dark' ? '#9ca3af' : '#6b7280'} fontSize={12} />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
                      border: `1px solid ${theme === 'dark' ? '#374151' : '#e5e7eb'}`,
                      borderRadius: '8px',
                      color: theme === 'dark' ? '#ffffff' : '#000000'
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="ph" stroke="#8b5cf6" strokeWidth={2} name="pH" />
                  <Line type="monotone" dataKey="sugar" stroke="#10b981" strokeWidth={2} name="Захар (Brix)" />
                  <Line type="monotone" dataKey="acidity" stroke="#f59e0b" strokeWidth={2} name="Киселинност" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'parcels' && (
          <div className="space-y-4">
            {parcelReadings.map((parcel) => (
              <div 
                key={parcel.id} 
                className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                  selectedParcel === parcel.id 
                    ? theme === 'dark' ? 'border-purple-500 bg-purple-900/20' : 'border-purple-500 bg-purple-50'
                    : theme === 'dark' ? 'border-slate-600 bg-slate-700 hover:bg-slate-600' : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
                }`}
                onClick={() => setSelectedParcel(selectedParcel === parcel.id ? null : parcel.id)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">{parcel.name}</h4>
                    <p className="text-sm text-gray-500">Последен тест: {new Date(parcel.lastTest).toLocaleDateString('bg-BG')}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm ${getStatusBg(parcel.status)}`}>
                    <span className={getStatusColor(parcel.status)}>
                      {parcel.status === 'optimal' ? 'Оптимално' :
                       parcel.status === 'developing' ? 'Развива се' :
                       parcel.status === 'ready' ? 'Готово' : parcel.status}
                    </span>
                  </div>
                </div>
                
                {selectedParcel === parcel.id && (
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-lg font-bold text-purple-500">{parcel.ph}</div>
                      <div className="text-xs text-gray-500">pH</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-green-500">{parcel.sugar}</div>
                      <div className="text-xs text-gray-500">Brix</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-yellow-500">{parcel.acidity}</div>
                      <div className="text-xs text-gray-500">Киселинност</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-blue-500">{parcel.maturity}%</div>
                      <div className="text-xs text-gray-500">Зрелост</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'recommendations' && (
          <div className="space-y-4">
            {recommendations.map((rec) => (
              <div key={rec.id} className={`p-4 rounded-lg border-l-4 ${
                rec.priority === 'high' ? 'border-red-500 bg-red-50 dark:bg-red-900/20' :
                rec.priority === 'medium' ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' :
                'border-green-500 bg-green-50 dark:bg-green-900/20'
              }`}>
                <div className="flex items-start space-x-3">
                  {getPriorityIcon(rec.priority)}
                  <div className="flex-1">
                    <h4 className="font-semibold">{rec.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{rec.description}</p>
                    <div className={`mt-2 p-2 rounded text-sm ${theme === 'dark' ? 'bg-slate-700' : 'bg-white'}`}>
                      <strong>Действие:</strong> {rec.action}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {/* Modal: Добави измерване */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowAddModal(false)} />
          <div className={`${theme === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'} relative z-10 w-full max-w-lg rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'} p-4`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-semibold">Добави лабораторно измерване</h4>
              <button onClick={() => setShowAddModal(false)} className={`${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-100'} p-2 rounded`}>✕</button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                const ph = Number(form.ph)
                const sugar = Number(form.sugar)
                const acidity = Number(form.acidity)
                if (!form.date) { show({ type: 'error', message: 'Моля, изберете дата.' }); return }
                if (Number.isNaN(ph) || ph < 0 || ph > 14) { show({ type: 'error', message: 'pH трябва да е между 0 и 14.' }); return }
                if (Number.isNaN(sugar) || sugar < 0) { show({ type: 'error', message: 'Захар (Brix) трябва да е >= 0.' }); return }
                if (Number.isNaN(acidity) || acidity < 0) { show({ type: 'error', message: 'Киселинност трябва да е >= 0.' }); return }
                const entry = { date: form.date, ph, sugar, acidity, alcohol: 0, status: 'custom' }
                setQualityData(prev => [...prev, entry])
                setShowAddModal(false)
                show({ type: 'success', message: 'Измерването е добавено успешно.' })
              }}
              className="space-y-3"
            >
              <div>
                <label className="text-sm block mb-1">Дата</label>
                <input type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-sm block mb-1">pH</label>
                  <input type="number" step="0.1" value={form.ph} onChange={e => setForm({ ...form, ph: Number(e.target.value) as any })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
                <div>
                  <label className="text-sm block mb-1">Захар (Brix)</label>
                  <input type="number" step="0.1" value={form.sugar} onChange={e => setForm({ ...form, sugar: Number(e.target.value) as any })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
                <div>
                  <label className="text-sm block mb-1">Киселинност</label>
                  <input type="number" step="0.1" value={form.acidity} onChange={e => setForm({ ...form, acidity: Number(e.target.value) as any })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)} className={`${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-100 hover:bg-gray-200'} px-4 py-2 rounded`}>
                  Отказ
                </button>
                <button type="submit" className={`${theme === 'dark' ? 'bg-purple-600 hover:bg-purple-700 text-white' : 'bg-purple-500 hover:bg-purple-600 text-white'} px-4 py-2 rounded`}>
                  Добави
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default function QualityControlPanel() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <QualityControlPanelContent />
      </ToastProvider>
    </ThemeProvider>
  );
}