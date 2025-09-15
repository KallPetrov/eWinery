import React from 'react'
import { ThemeProvider, useTheme } from './contexts/ThemeContext'
import { Sun, Moon, MapPin, BarChart3, Cloud, FlaskConical, CheckSquare } from 'lucide-react'
import InteractiveMap from './components/vineyard/InteractiveMap'
import AnalyticsPanelNew from './components/vineyard/AnalyticsPanelNew'
import WeatherWidget from './components/vineyard/WeatherWidget'
import QualityControlPanel from './components/vineyard/QualityControlPanel'
import ActivityModule from './components/vineyard/ActivityModule'

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  
  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors z-50"
    >
      {theme === 'dark' ? (
        <Sun className="w-5 h-5 text-yellow-400" />
      ) : (
        <Moon className="w-5 h-5 text-slate-600" />
      )}
    </button>
  )
}

function DashboardContent() {
  const { theme } = useTheme()
  
  return (
    <div className={`min-h-screen p-8 transition-colors ${
      theme === 'dark' 
        ? 'bg-slate-900 text-white' 
        : 'bg-gray-50 text-gray-900'
    }`}>
      <ThemeToggle />
      
      <div className="max-w-7xl mx-auto">
        <h1 className={`text-4xl font-bold text-center mb-8 ${
          theme === 'dark' ? 'text-green-400' : 'text-green-600'
        }`}>
          🍇 Винарска Управленска Платформа
        </h1>
        
        {/* Main Modules Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <InteractiveMap className="lg:col-span-2" />
          <WeatherWidget className="lg:col-span-1" />
        </div>
        
        {/* Secondary Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <AnalyticsPanelNew className="lg:col-span-1" />
          <QualityControlPanel className="lg:col-span-1" />
        </div>
        
        {/* Activities Module - Full Width */}
        <ActivityModule className="mb-8" />
      </div>
    </div>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <DashboardContent />
    </ThemeProvider>
  )
}