import React, { useState } from 'react'
import { BarChart3, TrendingUp, PieChart, Activity, Grape, Calendar, MapPin, Target } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'

// Mock data for analytics
const vineyardStats = {
  totalArea: 45.2,
  activeVines: 12500,
  varieties: 6,
  avgAge: 8.5,
  expectedYield: 85.3,
  currentSeason: '2024'
}

const varietyData = [
  { name: 'Каберне Совиньон', area: 15.8, percentage: 35, yield: 92, color: '#8B5CF6' },
  { name: 'Мерло', area: 12.3, percentage: 27, yield: 88, color: '#06B6D4' },
  { name: 'Шардоне', area: 8.7, percentage: 19, yield: 85, color: '#10B981' },
  { name: 'Пино Ноар', area: 5.2, percentage: 12, yield: 78, color: '#F59E0B' },
  { name: 'Рислинг', area: 3.2, percentage: 7, yield: 82, color: '#EF4444' }
]

const monthlyData = [
  { month: 'Ян', temperature: 2, rainfall: 45, growth: 0 },
  { month: 'Фев', temperature: 5, rainfall: 38, growth: 5 },
  { month: 'Мар', temperature: 11, rainfall: 42, growth: 15 },
  { month: 'Апр', temperature: 16, rainfall: 55, growth: 35 },
  { month: 'Май', temperature: 21, rainfall: 68, growth: 60 },
  { month: 'Юни', temperature: 25, rainfall: 45, growth: 80 },
  { month: 'Юли', temperature: 28, rainfall: 32, growth: 95 },
  { month: 'Авг', temperature: 27, rainfall: 38, growth: 100 }
]

const yieldPredictions = [
  { year: '2020', actual: 78.5, predicted: 82.0 },
  { year: '2021', actual: 85.2, predicted: 83.5 },
  { year: '2022', actual: 91.8, predicted: 89.2 },
  { year: '2023', actual: 88.4, predicted: 90.1 },
  { year: '2024', actual: null, predicted: 85.3 }
]

interface AnalyticsPanelNewProps {
  className?: string
}

export default function AnalyticsPanelNew({ className = '' }: AnalyticsPanelNewProps) {
  const { theme } = useTheme()
  
  const [activeView, setActiveView] = useState<'overview' | 'varieties' | 'trends' | 'predictions'>('overview')
  const [selectedPeriod, setSelectedPeriod] = useState('year')

  const getVarietyColor = (index: number) => {
    const colors = ['#8B5CF6', '#06B6D4', '#10B981', '#F59E0B', '#EF4444']
    return colors[index % colors.length]
  }

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <BarChart3 className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
            <h3 className="text-lg font-semibold">Аналитичен панел</h3>
          </div>
          <div className={`inline-flex items-center rounded-md border ${
            theme === 'dark' ? 'border-slate-600' : 'border-gray-300'
          }`}>
            {['month', 'quarter', 'year'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-2 py-1 text-xs ${
                  selectedPeriod === period
                    ? theme === 'dark' 
                      ? 'bg-purple-600 text-white' 
                      : 'bg-purple-500 text-white'
                    : theme === 'dark'
                      ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' 
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                } ${
                  period === 'month' ? 'rounded-l' : 
                  period === 'year' ? 'rounded-r' : ''
                }`}
              >
                {period === 'month' ? 'М' : period === 'quarter' ? '3М' : 'Г'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className={`p-2 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex flex-wrap gap-1">
          {[
            { id: 'overview', label: 'Преглед', icon: Activity },
            { id: 'varieties', label: 'Сортове', icon: Grape },
            { id: 'trends', label: 'Тенденции', icon: TrendingUp },
            { id: 'predictions', label: 'Прогнози', icon: Target }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id as any)}
                className={`px-2 py-1 rounded-md flex items-center space-x-1 text-xs transition-colors ${
                  activeView === tab.id
                    ? theme === 'dark' ? 'bg-purple-600 text-white' : 'bg-purple-500 text-white'
                    : theme === 'dark' ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeView === 'overview' && (
          <div className="space-y-6">
            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-3">
              {/* Row 1 */}
              <div className={`p-2.5 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <MapPin className="w-3 h-3 text-green-500 flex-shrink-0" />
                    <span className="text-[11px] text-gray-500 whitespace-nowrap">Обща площ</span>
                  </div>
                  <div className="text-sm font-bold">{vineyardStats.totalArea} ха</div>
                </div>
              </div>

              <div className={`p-2.5 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <Grape className="w-3 h-3 text-purple-500 flex-shrink-0" />
                    <span className="text-[11px] text-gray-500 whitespace-nowrap">Лозови чокове</span>
                  </div>
                  <div className="text-sm font-bold">{vineyardStats.activeVines.toLocaleString('bg-BG')}</div>
                </div>
              </div>

              {/* Row 2 */}
              <div className={`p-2.5 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <Calendar className="w-3 h-3 text-blue-500 flex-shrink-0" />
                    <span className="text-[11px] text-gray-500 whitespace-nowrap">Ср. възраст</span>
                  </div>
                  <div className="text-sm font-bold">{vineyardStats.avgAge} г.</div>
                </div>
              </div>

              <div className={`p-2.5 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1.5">
                    <Target className="w-3 h-3 text-orange-500 flex-shrink-0" />
                    <span className="text-[11px] text-gray-500 whitespace-nowrap">Очакван добив</span>
                  </div>
                  <div className="text-sm font-bold">{vineyardStats.expectedYield} т</div>
                </div>
              </div>
            </div>

            {/* Monthly Growth Chart */}
            <div className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h4 className="font-semibold text-sm mb-3">Растеж по месеци</h4>
              <div className="space-y-2">
                {monthlyData.map((month, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-6 text-xs font-medium">{month.month}</div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-1.5">
                        <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                          <div 
                            className="bg-green-500 h-1.5 rounded-full transition-all duration-300"
                            style={{ width: `${month.growth}%` }}
                          ></div>
                        </div>
                        <span className="text-xs w-8">{month.growth}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeView === 'varieties' && (
          <div className="space-y-4">
            {varietyData.map((variety, index) => (
              <div key={index} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: variety.color }}
                    ></div>
                    <h4 className="font-semibold">{variety.name}</h4>
                  </div>
                  <div className="text-sm text-gray-500">{variety.area} ха</div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <div className="text-gray-500">Дял</div>
                    <div className="font-semibold">{variety.percentage}%</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Добив</div>
                    <div className="font-semibold">{variety.yield}%</div>
                  </div>
                  <div>
                    <div className="text-gray-500">Площ</div>
                    <div className="font-semibold">{variety.area} ха</div>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${variety.percentage}%`,
                        backgroundColor: variety.color 
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeView === 'trends' && (
          <div className="space-y-4">
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h4 className="font-semibold mb-4">Климатични тенденции</h4>
              <div className="space-y-3">
                {monthlyData.slice(0, 6).map((month, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm font-medium">{month.month}</span>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                        <span className="text-sm">{month.temperature}°C</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">{month.rainfall}мм</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeView === 'predictions' && (
          <div className="space-y-4">
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h4 className="font-semibold mb-4">Прогнози за добив</h4>
              <div className="space-y-3">
                {yieldPredictions.map((year, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded border-l-4 border-purple-500">
                    <div>
                      <div className="font-semibold">{year.year}</div>
                      <div className="text-sm text-gray-500">
                        {year.actual ? `Реален: ${year.actual}т` : 'Прогноза'}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">{year.predicted}т</div>
                      <div className="text-sm text-gray-500">Очакван</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}