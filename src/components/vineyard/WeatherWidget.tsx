import React, { useState, useEffect } from 'react'
import { Cloud, Sun, CloudRain, Wind, Droplets, Thermometer, Eye, AlertTriangle, TrendingUp, Calendar } from 'lucide-react'

// Mock weather data
const currentWeather = {
  temperature: 22,
  humidity: 65,
  windSpeed: 12,
  windDirection: 'СЗ',
  pressure: 1013,
  visibility: 10,
  uvIndex: 6,
  condition: 'partly-cloudy',
  description: 'Частично облачно'
}

const forecast = [
  { day: 'Днес', temp: { min: 18, max: 25 }, condition: 'partly-cloudy', precipitation: 10 },
  { day: 'Утре', temp: { min: 16, max: 23 }, condition: 'rainy', precipitation: 80 },
  { day: 'Вт', temp: { min: 19, max: 26 }, condition: 'sunny', precipitation: 5 },
  { day: 'Ср', temp: { min: 21, max: 28 }, condition: 'sunny', precipitation: 0 },
  { day: 'Чт', temp: { min: 20, max: 27 }, condition: 'partly-cloudy', precipitation: 15 }
]

const alerts = [
  {
    id: 1,
    type: 'warning',
    title: 'Предупреждение за дъжд',
    message: 'Очакват се валежи утре - препоръчва се защита на лозята',
    severity: 'medium',
    time: '2 часа'
  },
  {
    id: 2,
    type: 'info',
    title: 'Оптимални условия',
    message: 'Идеални условия за пръскане днес следобед',
    severity: 'low',
    time: '30 мин'
  }
]

const historicalData = [
  { month: 'Ян', temp: 2, rainfall: 45 },
  { month: 'Фев', temp: 5, rainfall: 38 },
  { month: 'Мар', temp: 11, rainfall: 42 },
  { month: 'Апр', temp: 16, rainfall: 55 },
  { month: 'Май', temp: 21, rainfall: 68 },
  { month: 'Юни', temp: 25, rainfall: 45 },
  { month: 'Юли', temp: 28, rainfall: 32 },
  { month: 'Авг', temp: 27, rainfall: 38 },
  { month: 'Сеп', temp: 23, rainfall: 52 },
  { month: 'Окт', temp: 17, rainfall: 48 },
  { month: 'Ное', temp: 10, rainfall: 55 },
  { month: 'Дек', temp: 4, rainfall: 48 }
]

interface WeatherWidgetProps {
  className?: string
}

export default function WeatherWidget({ className = '' }: WeatherWidgetProps) {
  // Use dark theme as default fallback
  const theme = 'dark'
  
  const [activeTab, setActiveTab] = useState<'current' | 'forecast' | 'alerts' | 'history'>('current')
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  }, [])

  const getWeatherIcon = (condition: string, size = 'w-8 h-8') => {
    switch (condition) {
      case 'sunny': return <Sun className={`${size} text-yellow-500`} />
      case 'partly-cloudy': return <Cloud className={`${size} text-gray-400`} />
      case 'rainy': return <CloudRain className={`${size} text-blue-500`} />
      default: return <Cloud className={`${size} text-gray-400`} />
    }
  }

  const getAlertIcon = (severity: string) => {
    return <AlertTriangle className={`w-5 h-5 ${
      severity === 'high' ? 'text-red-500' : 
      severity === 'medium' ? 'text-yellow-500' : 'text-blue-500'
    }`} />
  }

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Cloud className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`} />
            <h3 className="text-lg font-semibold">Метеорологичен виджет</h3>
          </div>
          <div className="text-sm text-gray-500">
            {currentTime.toLocaleTimeString('bg-BG', { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex space-x-2">
          {[
            { id: 'current', label: 'Сега', icon: Thermometer },
            { id: 'forecast', label: 'Прогноза', icon: Calendar },
            { id: 'alerts', label: 'Известия', icon: AlertTriangle },
            { id: 'history', label: 'История', icon: TrendingUp }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-3 py-2 rounded-lg flex items-center space-x-2 text-sm transition-colors ${
                  activeTab === tab.id
                    ? theme === 'dark' ? 'bg-yellow-600 text-white' : 'bg-yellow-500 text-white'
                    : theme === 'dark' ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.id === 'alerts' && alerts.length > 0 && (
                  <span className="bg-red-500 text-white text-xs rounded-full px-2 py-0.5 ml-1">
                    {alerts.length}
                  </span>
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === 'current' && (
          <div className="space-y-4">
            {/* Current Weather */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                {getWeatherIcon(currentWeather.condition, 'w-16 h-16')}
                <div>
                  <div className="text-3xl font-bold">{currentWeather.temperature}°C</div>
                  <div className="text-sm text-gray-500">{currentWeather.description}</div>
                </div>
              </div>
            </div>

            {/* Weather Details Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2">
                  <Droplets className="w-4 h-4 text-blue-500" />
                  <span className="text-sm">Влажност</span>
                </div>
                <div className="text-lg font-semibold">{currentWeather.humidity}%</div>
              </div>

              <div className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2">
                  <Wind className="w-4 h-4 text-green-500" />
                  <span className="text-sm">Вятър</span>
                </div>
                <div className="text-lg font-semibold">{currentWeather.windSpeed} км/ч {currentWeather.windDirection}</div>
              </div>

              <div className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2">
                  <Eye className="w-4 h-4 text-purple-500" />
                  <span className="text-sm">Видимост</span>
                </div>
                <div className="text-lg font-semibold">{currentWeather.visibility} км</div>
              </div>

              <div className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2">
                  <Sun className="w-4 h-4 text-orange-500" />
                  <span className="text-sm">UV индекс</span>
                </div>
                <div className="text-lg font-semibold">{currentWeather.uvIndex}</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'forecast' && (
          <div className="space-y-3">
            {forecast.map((day, index) => (
              <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-3">
                  {getWeatherIcon(day.condition, 'w-6 h-6')}
                  <span className="font-medium">{day.day}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-sm">
                    <span className="font-semibold">{day.temp.max}°</span>
                    <span className="text-gray-500 ml-1">{day.temp.min}°</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Droplets className="w-4 h-4 text-blue-500" />
                    <span className="text-sm">{day.precipitation}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'alerts' && (
          <div className="space-y-3">
            {alerts.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                Няма активни предупреждения
              </div>
            ) : (
              alerts.map((alert) => (
                <div key={alert.id} className={`p-4 rounded-lg border-l-4 ${
                  alert.severity === 'high' ? 'border-red-500 bg-red-50 dark:bg-red-900/20' :
                  alert.severity === 'medium' ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' :
                  'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                }`}>
                  <div className="flex items-start space-x-3">
                    {getAlertIcon(alert.severity)}
                    <div className="flex-1">
                      <h4 className="font-semibold">{alert.title}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{alert.message}</p>
                      <p className="text-xs text-gray-500 mt-2">Преди {alert.time}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-4">
            <div className="text-sm text-gray-500 mb-4">Средни стойности за последните 12 месеца</div>
            <div className="space-y-2">
              {historicalData.map((month, index) => (
                <div key={index} className={`flex items-center justify-between p-2 rounded ${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-50'}`}>
                  <span className="text-sm font-medium">{month.month}</span>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Thermometer className="w-4 h-4 text-red-500" />
                      <span className="text-sm">{month.temp}°C</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Droplets className="w-4 h-4 text-blue-500" />
                      <span className="text-sm">{month.rainfall}мм</span>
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