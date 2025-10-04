import React from 'react'
import { useTheme } from '../contexts/ThemeContext'
import InteractiveMap from '../components/vineyard/InteractiveMap'
import WeatherWidget from '../components/vineyard/WeatherWidget'
import AnalyticsPanelNew from '../components/vineyard/AnalyticsPanelNew'
import QualityControlPanel from '../components/vineyard/QualityControlPanel'
import ActivityModule from '../components/vineyard/ActivityModule'

export default function Dashboard() {
  const { theme } = useTheme()

  return (
    <div className={`min-h-screen transition-colors ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
      <div className="max-w-7xl mx-auto">
        <h1 className={`text-3xl font-bold text-center mb-8 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
          🍇 Винарска Управленска Платформа
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <InteractiveMap className="lg:col-span-2" />
          <WeatherWidget className="lg:col-span-1" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <AnalyticsPanelNew className="lg:col-span-1" />
          <QualityControlPanel className="lg:col-span-1" />
        </div>

        <ActivityModule className="mb-8" />
      </div>
    </div>
  )
}
