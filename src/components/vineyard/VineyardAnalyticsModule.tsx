import React, { useState } from 'react'
import { Grape, TrendingUp, MapPin, Calendar, BarChart3, PieChart as PieChartIcon, Activity, Award } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Mock vineyard data
const vineyardParcels = [
  {
    id: 1,
    name: 'Парцел Север',
    area: 12.5,
    variety: 'Каберне Совиньон',
    age: 8,
    plantingYear: 2016,
    expectedYield: 8500,
    actualYield: 8200,
    quality: 'excellent',
    soilType: 'Глинесто-варовит',
    exposure: 'Южна',
    irrigation: 'Капково'
  },
  {
    id: 2,
    name: 'Парцел Изток',
    area: 15.3,
    variety: 'Мерло',
    age: 12,
    plantingYear: 2012,
    expectedYield: 11000,
    actualYield: 10500,
    quality: 'good',
    soilType: 'Пясъчно-глинест',
    exposure: 'Югоизточна',
    irrigation: 'Капково'
  },
  {
    id: 3,
    name: 'Парцел Запад',
    area: 10.8,
    variety: 'Шардоне',
    age: 6,
    plantingYear: 2018,
    expectedYield: 7200,
    actualYield: 7500,
    quality: 'excellent',
    soilType: 'Варовит',
    exposure: 'Западна',
    irrigation: 'Капково'
  },
  {
    id: 4,
    name: 'Парцел Юг',
    area: 18.2,
    variety: 'Совиньон Блан',
    age: 10,
    plantingYear: 2014,
    expectedYield: 13500,
    actualYield: 13200,
    quality: 'good',
    soilType: 'Глинесто-пясъчен',
    exposure: 'Южна',
    irrigation: 'Капково'
  }
]

const varietyDistribution = [
  { name: 'Каберне Совиньон', value: 22, color: '#DC2626' },
  { name: 'Мерло', value: 27, color: '#7C3AED' },
  { name: 'Шардоне', value: 19, color: '#F59E0B' },
  { name: 'Совиньон Блан', value: 32, color: '#10B981' }
]

const yieldHistory = [
  { year: '2019', expected: 35000, actual: 34200 },
  { year: '2020', expected: 37000, actual: 35800 },
  { year: '2021', expected: 38500, actual: 38900 },
  { year: '2022', expected: 39000, actual: 38200 },
  { year: '2023', expected: 40000, actual: 39400 },
  { year: '2024', expected: 42000, actual: 41000 }
]

const monthlyGrowth = [
  { month: 'Мар', growth: 15, temperature: 12 },
  { month: 'Апр', growth: 35, temperature: 16 },
  { month: 'Май', growth: 55, temperature: 21 },
  { month: 'Юни', growth: 75, temperature: 26 },
  { month: 'Юли', growth: 85, temperature: 29 },
  { month: 'Авг', growth: 95, temperature: 28 },
  { month: 'Сеп', growth: 100, temperature: 24 }
]

const qualityMetrics = [
  { metric: 'Захарност', value: 22.5, unit: '°Brix', status: 'excellent', target: 22 },
  { metric: 'Киселинност', value: 6.2, unit: 'g/L', status: 'good', target: 6.5 },
  { metric: 'pH', value: 3.4, unit: '', status: 'excellent', target: 3.4 },
  { metric: 'Фенолна зрялост', value: 85, unit: '%', status: 'good', target: 90 }
]

interface VineyardAnalyticsModuleProps {
  className?: string
}

export default function VineyardAnalyticsModule({ className = '' }: VineyardAnalyticsModuleProps) {
  const theme = 'dark'
  const [activeTab, setActiveTab] = useState<'overview' | 'parcels' | 'yield' | 'quality'>('overview')
  const [selectedParcel, setSelectedParcel] = useState<number | null>(null)

  const totalArea = vineyardParcels.reduce((sum, p) => sum + p.area, 0)
  const totalExpectedYield = vineyardParcels.reduce((sum, p) => sum + p.expectedYield, 0)
  const totalActualYield = vineyardParcels.reduce((sum, p) => sum + p.actualYield, 0)
  const avgAge = Math.round(vineyardParcels.reduce((sum, p) => sum + p.age, 0) / vineyardParcels.length)

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Grape className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
            <h3 className="text-lg font-semibold">Анализ на лозята</h3>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm">
              <span className="text-gray-500">Обща площ: </span>
              <span className="font-bold text-purple-500">{totalArea.toFixed(1)} ха</span>
            </div>
            <div className="flex items-center space-x-2 text-green-500">
              <Award className="w-4 h-4" />
              <span className="text-sm">{vineyardParcels.filter(p => p.quality === 'excellent').length} отлични</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'Преглед', icon: BarChart3 },
            { id: 'parcels', label: 'Парцели', icon: MapPin },
            { id: 'yield', label: 'Добив', icon: TrendingUp },
            { id: 'quality', label: 'Качество', icon: Award }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 text-sm transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? theme === 'dark' ? 'bg-purple-600 text-white' : 'bg-purple-500 text-white'
                    : theme === 'dark' ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gradient-to-br from-purple-600 to-purple-700' : 'bg-gradient-to-br from-purple-500 to-purple-600'} text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm opacity-90">Обща площ</span>
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-1">{totalArea.toFixed(1)}</div>
                <div className="text-sm opacity-90">хектара</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gradient-to-br from-green-600 to-green-700' : 'bg-gradient-to-br from-green-500 to-green-600'} text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm opacity-90">Очакван добив</span>
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-1">{(totalExpectedYield / 1000).toFixed(1)}</div>
                <div className="text-sm opacity-90">тона грозде</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gradient-to-br from-blue-600 to-blue-700' : 'bg-gradient-to-br from-blue-500 to-blue-600'} text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm opacity-90">Реален добив</span>
                  <Activity className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-1">{(totalActualYield / 1000).toFixed(1)}</div>
                <div className="text-sm opacity-90">тона грозде</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gradient-to-br from-orange-600 to-orange-700' : 'bg-gradient-to-br from-orange-500 to-orange-600'} text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm opacity-90">Средна възраст</span>
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-1">{avgAge}</div>
                <div className="text-sm opacity-90">години</div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold mb-4">Разпределение по сортове</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={varietyDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {varietyDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold mb-4">Растеж през сезона</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={monthlyGrowth}>
                      <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                      <XAxis dataKey="month" stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                      <YAxis stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: theme === 'dark' ? '#374151' : '#ffffff',
                          border: theme === 'dark' ? '1px solid #4B5563' : '1px solid #e5e7eb',
                          borderRadius: '8px'
                        }}
                      />
                      <Area type="monotone" dataKey="growth" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.6} name="Растеж %" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'parcels' && (
          <div className="space-y-4">
            {vineyardParcels.map((parcel) => (
              <div 
                key={parcel.id}
                className={`p-4 rounded-lg border ${theme === 'dark' ? 'border-slate-600 bg-slate-700' : 'border-gray-200 bg-white'} cursor-pointer hover:border-purple-500 transition-colors`}
                onClick={() => setSelectedParcel(parcel.id === selectedParcel ? null : parcel.id)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h5 className="font-semibold text-lg">{parcel.name}</h5>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        parcel.quality === 'excellent' ? 'bg-green-500/20 text-green-500' : 'bg-blue-500/20 text-blue-500'
                      }`}>
                        {parcel.quality === 'excellent' ? 'Отлично' : 'Добро'}
                      </span>
                      <span className="text-sm text-gray-500">{parcel.variety}</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Площ:</span>
                        <span className="ml-2 font-semibold">{parcel.area} ха</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Възраст:</span>
                        <span className="ml-2 font-semibold">{parcel.age} год.</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Добив:</span>
                        <span className="ml-2 font-semibold">{parcel.actualYield} кг</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Експозиция:</span>
                        <span className="ml-2 font-semibold">{parcel.exposure}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {selectedParcel === parcel.id && (
                  <div className={`mt-4 pt-4 border-t ${theme === 'dark' ? 'border-slate-600' : 'border-gray-200'}`}>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Тип почва:</span>
                        <span className="ml-2 font-semibold">{parcel.soilType}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Напояване:</span>
                        <span className="ml-2 font-semibold">{parcel.irrigation}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Засаждане:</span>
                        <span className="ml-2 font-semibold">{parcel.plantingYear} г.</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Очакван добив:</span>
                        <span className="ml-2 font-semibold">{parcel.expectedYield} кг</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Реализация:</span>
                        <span className="ml-2 font-semibold text-green-500">
                          {((parcel.actualYield / parcel.expectedYield) * 100).toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'yield' && (
          <div className="space-y-6">
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h4 className="font-semibold mb-4">История на добива</h4>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={yieldHistory}>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                    <XAxis dataKey="year" stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                    <YAxis stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: theme === 'dark' ? '#374151' : '#ffffff',
                        border: theme === 'dark' ? '1px solid #4B5563' : '1px solid #e5e7eb',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Bar dataKey="expected" fill="#8B5CF6" name="Очакван" />
                    <Bar dataKey="actual" fill="#10B981" name="Реален" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'quality' && (
          <div className="space-y-4">
            <h4 className="font-semibold">Показатели за качество</h4>
            {qualityMetrics.map((metric, index) => (
              <div 
                key={index}
                className={`p-4 rounded-lg border ${theme === 'dark' ? 'border-slate-600 bg-slate-700' : 'border-gray-200 bg-white'}`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h5 className="font-semibold">{metric.metric}</h5>
                    <p className="text-sm text-gray-500">Цел: {metric.target} {metric.unit}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{metric.value} {metric.unit}</div>
                    <span className={`text-xs px-2 py-1 rounded ${
                      metric.status === 'excellent' ? 'bg-green-500/20 text-green-500' : 'bg-blue-500/20 text-blue-500'
                    }`}>
                      {metric.status === 'excellent' ? 'Отлично' : 'Добро'}
                    </span>
                  </div>
                </div>
                <div className={`h-2 rounded-full ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-200'}`}>
                  <div 
                    className={`h-full rounded-full ${
                      metric.status === 'excellent' ? 'bg-green-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${(metric.value / metric.target) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
