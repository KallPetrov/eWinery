import React, { useState } from 'react'
import { Wine, Thermometer, Droplets, Clock, Package, BarChart3, AlertTriangle, CheckCircle, Settings, Calendar, Beaker, Truck } from 'lucide-react'

// Mock data for production
const productionBatches = [
  {
    id: 'B2024-001',
    variety: 'Каберне Совиньон',
    stage: 'fermentation',
    startDate: '2024-09-15',
    volume: 2500,
    temperature: 26,
    density: 1.045,
    alcohol: 12.5,
    progress: 65,
    quality: 'excellent'
  },
  {
    id: 'B2024-002', 
    variety: 'Шардоне',
    stage: 'aging',
    startDate: '2024-08-20',
    volume: 1800,
    temperature: 14,
    density: 0.992,
    alcohol: 13.2,
    progress: 85,
    quality: 'good'
  },
  {
    id: 'B2024-003',
    variety: 'Мерло',
    stage: 'bottling',
    startDate: '2024-07-10',
    volume: 3200,
    temperature: 18,
    density: 0.990,
    alcohol: 14.1,
    progress: 95,
    quality: 'excellent'
  }
]

const storageData = [
  {
    id: 'T-001',
    type: 'Стоманен резервоар',
    capacity: 5000,
    current: 2500,
    variety: 'Каберне Совиньон',
    temperature: 26,
    status: 'active'
  },
  {
    id: 'B-001',
    type: 'Дъбова бъчва',
    capacity: 225,
    current: 220,
    variety: 'Шардоне',
    temperature: 14,
    status: 'aging'
  },
  {
    id: 'T-002',
    type: 'Стоманен резервоар',
    capacity: 3000,
    current: 0,
    variety: '-',
    temperature: 18,
    status: 'empty'
  }
]

const bottlingData = {
  todayProduction: 1250,
  targetProduction: 1500,
  efficiency: 83.3,
  defectRate: 2.1,
  completedBatches: 8,
  pendingBatches: 3
}

const qualityTests = [
  {
    id: 'Q-001',
    batch: 'B2024-001',
    test: 'Алкохолно съдържание',
    result: '12.5%',
    target: '12.0-13.0%',
    status: 'passed',
    date: '2024-01-15'
  },
  {
    id: 'Q-002',
    batch: 'B2024-001',
    test: 'pH стойност',
    result: '3.4',
    target: '3.2-3.6',
    status: 'passed',
    date: '2024-01-15'
  },
  {
    id: 'Q-003',
    batch: 'B2024-002',
    test: 'Сулфити',
    result: '145 mg/L',
    target: '<150 mg/L',
    status: 'warning',
    date: '2024-01-14'
  }
]

interface ProductionModuleProps {
  className?: string
}

export default function ProductionModule({ className = '' }: ProductionModuleProps) {
  const theme = 'dark'
  const [activeTab, setActiveTab] = useState<'overview' | 'fermentation' | 'storage' | 'bottling' | 'quality'>('overview')

  const getStageIcon = (stage: string) => {
    switch (stage) {
      case 'fermentation': return <Beaker className="w-5 h-5 text-purple-500" />
      case 'aging': return <Clock className="w-5 h-5 text-amber-500" />
      case 'bottling': return <Package className="w-5 h-5 text-green-500" />
      default: return <Wine className="w-5 h-5 text-gray-500" />
    }
  }

  const getQualityColor = (quality: string) => {
    switch (quality) {
      case 'excellent': return 'text-green-500'
      case 'good': return 'text-blue-500'
      case 'average': return 'text-yellow-500'
      case 'poor': return 'text-red-500'
      default: return 'text-gray-500'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500'
      case 'aging': return 'bg-amber-500'
      case 'empty': return 'bg-gray-500'
      case 'maintenance': return 'bg-red-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Wine className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`} />
            <h3 className="text-lg font-semibold">Производствен модул</h3>
          </div>
          <div className="flex items-center space-x-2">
            <div className="text-sm text-gray-500">Сезон 2024</div>
            <Settings className="w-4 h-4 text-gray-400 cursor-pointer hover:text-gray-300" />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'Преглед', icon: BarChart3 },
            { id: 'fermentation', label: 'Ферментация', icon: Beaker },
            { id: 'storage', label: 'Съхранение', icon: Wine },
            { id: 'bottling', label: 'Бутилиране', icon: Package },
            { id: 'quality', label: 'Качество', icon: CheckCircle }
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
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2 mb-2">
                  <Beaker className="w-4 h-4 text-purple-500" />
                  <span className="text-sm text-gray-500">Активни партиди</span>
                </div>
                <div className="text-2xl font-bold">3</div>
                <div className="text-xs text-green-500">+1 от вчера</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2 mb-2">
                  <Wine className="w-4 h-4 text-amber-500" />
                  <span className="text-sm text-gray-500">Общ обем</span>
                </div>
                <div className="text-2xl font-bold">7,500л</div>
                <div className="text-xs text-blue-500">85% капацитет</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2 mb-2">
                  <Package className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-500">Бутилирани днес</span>
                </div>
                <div className="text-2xl font-bold">{bottlingData.todayProduction}</div>
                <div className="text-xs text-yellow-500">{bottlingData.efficiency}% ефективност</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-gray-500">Качествен рейтинг</span>
                </div>
                <div className="text-2xl font-bold">92%</div>
                <div className="text-xs text-green-500">Отлично качество</div>
              </div>
            </div>

            {/* Active Batches */}
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h4 className="font-semibold mb-4">Активни производствени партиди</h4>
              <div className="space-y-3">
                {productionBatches.map((batch) => (
                  <div key={batch.id} className={`p-3 rounded border ${theme === 'dark' ? 'border-slate-600 bg-slate-800' : 'border-gray-200 bg-white'}`}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        {getStageIcon(batch.stage)}
                        <div>
                          <div className="font-medium">{batch.id} - {batch.variety}</div>
                          <div className="text-sm text-gray-500">Започнато: {batch.startDate}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{batch.volume}л</div>
                        <div className={`text-sm ${getQualityColor(batch.quality)}`}>
                          {batch.quality === 'excellent' ? 'Отлично' : 
                           batch.quality === 'good' ? 'Добро' : 'Средно'}
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-gray-500">Температура: </span>
                        <span className="font-medium">{batch.temperature}°C</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Плътност: </span>
                        <span className="font-medium">{batch.density}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Алкохол: </span>
                        <span className="font-medium">{batch.alcohol}%</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${batch.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium">{batch.progress}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'fermentation' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {productionBatches.filter(batch => batch.stage === 'fermentation').map((batch) => (
                <div key={batch.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold">{batch.id}</h4>
                    <div className="flex items-center space-x-2">
                      <Thermometer className="w-4 h-4 text-red-500" />
                      <span className="text-sm">{batch.temperature}°C</span>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Сорт:</span>
                      <span className="text-sm font-medium">{batch.variety}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Обем:</span>
                      <span className="text-sm font-medium">{batch.volume}л</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Плътност:</span>
                      <span className="text-sm font-medium">{batch.density}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Алкохол:</span>
                      <span className="text-sm font-medium">{batch.alcohol}%</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span>Прогрес на ферментацията</span>
                      <span>{batch.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                      <div 
                        className="bg-purple-500 h-2 rounded-full"
                        style={{ width: `${batch.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'storage' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {storageData.map((storage) => (
                <div key={storage.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-semibold">{storage.id}</h4>
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(storage.status)}`}></div>
                  </div>
                  
                  <div className="text-sm text-gray-500 mb-3">{storage.type}</div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="text-sm">Капацитет:</span>
                      <span className="text-sm font-medium">{storage.capacity}л</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Текущо:</span>
                      <span className="text-sm font-medium">{storage.current}л</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Сорт:</span>
                      <span className="text-sm font-medium">{storage.variety}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Температура:</span>
                      <span className="text-sm font-medium">{storage.temperature}°C</span>
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${(storage.current / storage.capacity) * 100}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {Math.round((storage.current / storage.capacity) * 100)}% запълнен
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'bottling' && (
          <div className="space-y-6">
            {/* Bottling Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2 mb-2">
                  <Package className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-500">Днешна продукция</span>
                </div>
                <div className="text-2xl font-bold">{bottlingData.todayProduction}</div>
                <div className="text-xs text-gray-500">от {bottlingData.targetProduction} цел</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2 mb-2">
                  <BarChart3 className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-gray-500">Ефективност</span>
                </div>
                <div className="text-2xl font-bold">{bottlingData.efficiency}%</div>
                <div className="text-xs text-green-500">+2.1% от вчера</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm text-gray-500">Дефектни</span>
                </div>
                <div className="text-2xl font-bold">{bottlingData.defectRate}%</div>
                <div className="text-xs text-red-500">Над нормата</div>
              </div>
            </div>

            {/* Production Progress */}
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h4 className="font-semibold mb-4">Дневен прогрес</h4>
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Прогрес ({bottlingData.todayProduction}/{bottlingData.targetProduction})</span>
                    <span>{Math.round((bottlingData.todayProduction / bottlingData.targetProduction) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                    <div 
                      className="bg-green-500 h-3 rounded-full"
                      style={{ width: `${(bottlingData.todayProduction / bottlingData.targetProduction) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Batch Status */}
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h4 className="font-semibold mb-4">Статус на партидите</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-500">{bottlingData.completedBatches}</div>
                  <div className="text-sm text-gray-500">Завършени</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-500">{bottlingData.pendingBatches}</div>
                  <div className="text-sm text-gray-500">Чакащи</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'quality' && (
          <div className="space-y-4">
            <div className="space-y-3">
              {qualityTests.map((test) => (
                <div key={test.id} className={`p-4 rounded-lg border-l-4 ${
                  test.status === 'passed' ? 'border-green-500 bg-green-50 dark:bg-green-900/20' :
                  test.status === 'warning' ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' :
                  'border-red-500 bg-red-50 dark:bg-red-900/20'
                } ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {test.status === 'passed' ? 
                        <CheckCircle className="w-5 h-5 text-green-500" /> :
                        test.status === 'warning' ?
                        <AlertTriangle className="w-5 h-5 text-yellow-500" /> :
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                      }
                      <h4 className="font-semibold">{test.test}</h4>
                    </div>
                    <div className="text-sm text-gray-500">{test.date}</div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-500">Партида: </span>
                      <span className="font-medium">{test.batch}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Резултат: </span>
                      <span className="font-medium">{test.result}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Цел: </span>
                      <span className="font-medium">{test.target}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}