import React, { useMemo, useState } from 'react'
import { useTheme } from '../contexts/ThemeContext'
import { TrendingUp, LineChart as LineIcon, BarChart3, PieChart, Download } from 'lucide-react'
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, Legend, BarChart, Bar, PieChart as RPieChart, Pie, Cell } from 'recharts'

const salesTrend = [
  { date: '2025-01', total: 12000 },
  { date: '2025-02', total: 13500 },
  { date: '2025-03', total: 14800 },
  { date: '2025-04', total: 16000 },
  { date: '2025-05', total: 17100 },
  { date: '2025-06', total: 16800 },
  { date: '2025-07', total: 18200 },
]

const yieldByParcel = [
  { name: 'Парцел А1', yield: 8.2 },
  { name: 'Парцел Б2', yield: 7.5 },
  { name: 'Парцел В3', yield: 6.4 },
  { name: 'Парцел Г4', yield: 9.1 },
]

const productMix = [
  { name: 'Червени', value: 58 },
  { name: 'Бели', value: 32 },
  { name: 'Розета', value: 10 },
]

const COLORS = ['#ef4444', '#10b981', '#f59e0b']

export default function Reports() {
  const { theme } = useTheme()
  const [activeTab, setActiveTab] = useState<'sales' | 'yield' | 'mix'>('sales')
  const [period, setPeriod] = useState<'ytd' | 'last3' | 'last6' | 'all'>('last6')

  const filteredSales = useMemo(() => {
    if (period === 'all') return salesTrend
    if (period === 'ytd') return salesTrend
    if (period === 'last3') return salesTrend.slice(-3)
    return salesTrend.slice(-6)
  }, [period])

  const salesKPIs = useMemo(() => {
    const total = filteredSales.reduce((s, x) => s + x.total, 0)
    const avg = filteredSales.length ? total / filteredSales.length : 0
    const last = filteredSales.at(-1)?.total ?? 0
    const prev = filteredSales.at(-2)?.total ?? 0
    const mom = prev ? ((last - prev) / prev) * 100 : 0
    return { total, avg, last, mom }
  }, [filteredSales])

  const exportCSV = () => {
    let rows: Array<Record<string, any>> = []
    if (activeTab === 'sales') rows = filteredSales
    if (activeTab === 'yield') rows = yieldByParcel
    if (activeTab === 'mix') rows = productMix
    const headers = rows.length ? Object.keys(rows[0]) : []
    const csv = [headers.join(','), ...rows.map(r => headers.map(h => JSON.stringify(r[h] ?? '')).join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `report_${activeTab}_${new Date().toISOString().slice(0,10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className={`p-4 rounded-lg border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className={theme === 'dark' ? 'text-emerald-400' : 'text-emerald-600'} />
            <h1 className="text-lg font-semibold">Отчети</h1>
          </div>
          <div className="flex items-center gap-2">
            <select value={period} onChange={e=>setPeriod(e.target.value as any)} className={`px-3 py-2 rounded border text-sm ${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'}`}>
              <option value="last3">Последни 3 месеца</option>
              <option value="last6">Последни 6 месеца</option>
              <option value="ytd">От началото на годината</option>
              <option value="all">Всички</option>
            </select>
            <button onClick={exportCSV} className={`${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-100'} p-2 rounded`} title="Експорт CSV">
              <Download className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          {[{id:'sales',label:'Продажби',icon:LineIcon},{id:'yield',label:'Добив',icon:BarChart3},{id:'mix',label:'Продуктов микс',icon:PieChart}].map((t:any)=>{
            const Icon = t.icon
            return (
              <button key={t.id} onClick={()=>setActiveTab(t.id)} className={`px-3 py-2 rounded text-sm flex items-center gap-2 ${activeTab===t.id
                ? theme==='dark'?'bg-emerald-600 text-white':'bg-emerald-500 text-white'
                : theme==='dark'?'bg-slate-700 text-slate-300 hover:bg-slate-600':'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                <Icon className="w-4 h-4"/>
                {t.label}
              </button>
            )
          })}
        </div>
      </div>

      {activeTab === 'sales' && (
        <div className={`p-4 rounded-lg border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div className={`${theme==='dark'?'bg-slate-700':'bg-gray-50'} p-3 rounded`}>
              <div className="text-xs text-gray-500">Общо (избрания период)</div>
              <div className="text-xl font-semibold">{salesKPIs.total.toLocaleString('bg-BG')} лв.</div>
            </div>
            <div className={`${theme==='dark'?'bg-slate-700':'bg-gray-50'} p-3 rounded`}>
              <div className="text-xs text-gray-500">Средно/месец</div>
              <div className="text-xl font-semibold">{Math.round(salesKPIs.avg).toLocaleString('bg-BG')} лв.</div>
            </div>
            <div className={`${theme==='dark'?'bg-slate-700':'bg-gray-50'} p-3 rounded`}>
              <div className="text-xs text-gray-500">Последен месец</div>
              <div className="text-xl font-semibold">{Math.round(salesKPIs.last).toLocaleString('bg-BG')} лв.</div>
            </div>
            <div className={`${theme==='dark'?'bg-slate-700':'bg-gray-50'} p-3 rounded`}>
              <div className="text-xs text-gray-500">Месец/месец</div>
              <div className={`text-xl font-semibold ${salesKPIs.mom>=0?'text-emerald-500':'text-red-500'}`}>{salesKPIs.mom.toFixed(1)}%</div>
            </div>
          </div>
          <h2 className="font-medium mb-3">Тренд на продажбите</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={filteredSales}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                <XAxis dataKey="date" stroke={theme === 'dark' ? '#9ca3af' : '#6b7280'} />
                <YAxis stroke={theme === 'dark' ? '#9ca3af' : '#6b7280'} />
                <Tooltip contentStyle={{ backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff', border: `1px solid ${theme === 'dark' ? '#374151' : '#e5e7eb'}`, borderRadius: '8px', color: theme === 'dark' ? '#ffffff' : '#000000' }} />
                <Legend />
                <Line type="monotone" dataKey="total" name="Общо (лв.)" stroke="#10b981" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'yield' && (
        <div className={`p-4 rounded-lg border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <h2 className="font-medium mb-3">Добив по парцел</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={yieldByParcel}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                <XAxis dataKey="name" stroke={theme === 'dark' ? '#9ca3af' : '#6b7280'} />
                <YAxis stroke={theme === 'dark' ? '#9ca3af' : '#6b7280'} />
                <Tooltip contentStyle={{ backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff', border: `1px solid ${theme === 'dark' ? '#374151' : '#e5e7eb'}`, borderRadius: '8px', color: theme === 'dark' ? '#ffffff' : '#000000' }} />
                <Legend />
                <Bar dataKey="yield" name="Добив (т/ха)" fill="#6366f1" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}

      {activeTab === 'mix' && (
        <div className={`p-4 rounded-lg border ${theme === 'dark' ? 'bg-slate-800 border-slate-700' : 'bg-white border-gray-200'}`}>
          <h2 className="font-medium mb-3">Продуктов микс</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RPieChart>
                <Pie data={productMix} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                  {productMix.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff', border: `1px solid ${theme === 'dark' ? '#374151' : '#e5e7eb'}`, borderRadius: '8px', color: theme === 'dark' ? '#ffffff' : '#000000' }} />
                <Legend />
              </RPieChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  )
}
