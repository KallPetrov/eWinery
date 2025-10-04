import React, { useState } from 'react'
import { Wifi, Thermometer, Droplets, Wind, Sun, Battery, AlertTriangle, CheckCircle, Activity, Settings, MapPin, Clock } from 'lucide-react'
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Mock sensor data
const sensorData = [
  { time: '00:00', temp: 18, humidity: 65, soil: 45, light: 0 },
  { time: '04:00', temp: 16, humidity: 70, soil: 48, light: 0 },
  { time: '08:00', temp: 22, humidity: 60, soil: 42, light: 450 },
  { time: '12:00', temp: 28, humidity: 45, soil: 38, light: 850 },
  { time: '16:00', temp: 26, humidity: 50, soil: 40, light: 600 },
  { time: '20:00', temp: 20, humidity: 58, soil: 43, light: 100 }
]

const sensors = [
  {
    id: 'S001',
    name: 'Сензор Парцел A1',
    type: 'multi',
    location: 'Парцел A1 - Север',
    status: 'active',
    battery: 85,
    lastUpdate: '2 мин',
    readings: {
      temperature: 24.5,
      humidity: 52,
      soilMoisture: 41,
      light: 720
    },
    alerts: []
  },
  {
    id: 'S002',
    name: 'Сензор Парцел A2',
    type: 'multi',
    location: 'Парцел A2 - Изток',
    status: 'active',
    battery: 92,
    lastUpdate: '1 мин',
    readings: {
      temperature: 25.2,
      humidity: 48,
      soilMoisture: 38,
      light: 780
    },
    alerts: ['Ниска влажност на почвата']
  },
  {
    id: 'S003',
    name: 'Сензор Парцел B1',
    type: 'weather',
    location: 'Парцел B1 - Запад',
    status: 'active',
    battery: 78,
    lastUpdate: '3 мин',
    readings: {
      temperature: 23.8,
      humidity: 55,
      windSpeed: 12,
      pressure: 1013
    },
    alerts: []
  },
  {
    id: 'S004',
    name: 'Сензор Парцел C1',
    type: 'multi',
    location: 'Парцел C1 - Юг',
    status: 'warning',
    battery: 15,
    lastUpdate: '15 мин',
    readings: {
      temperature: 24.1,
      humidity: 50,
      soilMoisture: 35,
      light: 750
    },
    alerts: ['Ниска батерия', 'Ниска влажност']
  }
]

const automationRules = [
  {
    id: 'R001',
    name: 'Автоматично напояване',
    condition: 'Влажност на почвата < 35%',
    action: 'Включи напояване за 30 мин',
    status: 'active',
    lastTriggered: '2024-01-14 14:30'
  },
  {
    id: 'R002',
    name: 'Предупреждение за температура',
    condition: 'Температура > 32°C',
    action: 'Изпрати известие',
    status: 'active',
    lastTriggered: '2024-01-13 15:45'
  },
  {
    id: 'R003',
    name: 'Нощно осветление',
    condition: 'Светлина < 50 lux',
    action: 'Включи осветление',
    status: 'inactive',
    lastTriggered: 'Никога'
  }
]

interface IoTModuleProps {
  className?: string
}

export default function IoTModule({ className = '' }: IoTModuleProps) {
  const theme = 'dark'
  const [activeTab, setActiveTab] = useState<'sensors' | 'automation' | 'analytics' | 'settings'>('sensors')
  const [selectedSensor, setSelectedSensor] = useState<string | null>(null)

  const activeSensors = sensors.filter(s => s.status === 'active').length
  const totalAlerts = sensors.reduce((sum, s) => sum + s.alerts.length, 0)

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Wifi className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
            <h3 className="text-lg font-semibold">IoT Сензори и Автоматизация</h3>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-500">{activeSensors} активни</span>
            </div>
            {totalAlerts > 0 && (
              <div className="flex items-center space-x-2 text-yellow-500">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm">{totalAlerts} известия</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { id: 'sensors', label: 'Сензори', icon: Activity },
            { id: 'automation', label: 'Автоматизация', icon: Settings },
            { id: 'analytics', label: 'Аналитика', icon: Activity },
            { id: 'settings', label: 'Настройки', icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 text-sm transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? theme === 'dark' ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white'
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
        {activeTab === 'sensors' && (
          <div className="space-y-4">
            {/* Sensor Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sensors.map((sensor) => (
                <div 
                  key={sensor.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedSensor === sensor.id 
                      ? theme === 'dark' ? 'border-blue-500 bg-slate-700' : 'border-blue-500 bg-blue-50'
                      : theme === 'dark' ? 'border-slate-600 bg-slate-700 hover:border-slate-500' : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedSensor(sensor.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h5 className="font-semibold mb-1">{sensor.name}</h5>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <MapPin className="w-3 h-3" />
                        <span>{sensor.location}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className={`w-2 h-2 rounded-full ${sensor.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                      <Battery className={`w-4 h-4 ${sensor.battery < 20 ? 'text-red-500' : 'text-green-500'}`} />
                      <span className="text-sm">{sensor.battery}%</span>
                    </div>
                  </div>

                  {/* Sensor Readings */}
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    {sensor.readings.temperature !== undefined && (
                      <div className={`p-2 rounded ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'}`}>
                        <div className="flex items-center space-x-2 mb-1">
                          <Thermometer className="w-4 h-4 text-red-500" />
                          <span className="text-xs text-gray-500">Температура</span>
                        </div>
                        <div className="text-lg font-bold">{sensor.readings.temperature}°C</div>
                      </div>
                    )}
                    {sensor.readings.humidity !== undefined && (
                      <div className={`p-2 rounded ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'}`}>
                        <div className="flex items-center space-x-2 mb-1">
                          <Droplets className="w-4 h-4 text-blue-500" />
                          <span className="text-xs text-gray-500">Влажност</span>
                        </div>
                        <div className="text-lg font-bold">{sensor.readings.humidity}%</div>
                      </div>
                    )}
                    {sensor.readings.soilMoisture !== undefined && (
                      <div className={`p-2 rounded ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'}`}>
                        <div className="flex items-center space-x-2 mb-1">
                          <Droplets className="w-4 h-4 text-green-500" />
                          <span className="text-xs text-gray-500">Почва</span>
                        </div>
                        <div className="text-lg font-bold">{sensor.readings.soilMoisture}%</div>
                      </div>
                    )}
                    {sensor.readings.light !== undefined && (
                      <div className={`p-2 rounded ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'}`}>
                        <div className="flex items-center space-x-2 mb-1">
                          <Sun className="w-4 h-4 text-yellow-500" />
                          <span className="text-xs text-gray-500">Светлина</span>
                        </div>
                        <div className="text-lg font-bold">{sensor.readings.light} lux</div>
                      </div>
                    )}
                  </div>

                  {/* Alerts */}
                  {sensor.alerts.length > 0 && (
                    <div className="space-y-1">
                      {sensor.alerts.map((alert, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-sm text-yellow-500">
                          <AlertTriangle className="w-3 h-3" />
                          <span>{alert}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-600">
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>Обновено преди {sensor.lastUpdate}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'automation' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">Правила за автоматизация</h4>
              <button className={`px-3 py-1 rounded text-sm ${theme === 'dark' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
                + Ново правило
              </button>
            </div>

            <div className="space-y-3">
              {automationRules.map((rule) => (
                <div 
                  key={rule.id}
                  className={`p-4 rounded-lg border ${theme === 'dark' ? 'border-slate-600 bg-slate-700' : 'border-gray-200 bg-white'}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h5 className="font-semibold mb-1">{rule.name}</h5>
                      <div className="text-sm text-gray-500 space-y-1">
                        <div><strong>Условие:</strong> {rule.condition}</div>
                        <div><strong>Действие:</strong> {rule.action}</div>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={rule.status === 'active'} 
                        className="sr-only peer"
                        readOnly
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                  <div className="text-xs text-gray-500">
                    Последно активирано: {rule.lastTriggered}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <h4 className="font-semibold">Исторически данни от сензори</h4>
            
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h5 className="font-semibold mb-4">Температура (24ч)</h5>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sensorData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                    <XAxis dataKey="time" stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                    <YAxis stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: theme === 'dark' ? '#374151' : '#ffffff',
                        border: theme === 'dark' ? '1px solid #4B5563' : '1px solid #e5e7eb',
                        borderRadius: '8px'
                      }}
                    />
                    <Area type="monotone" dataKey="temp" stroke="#EF4444" fill="#EF4444" fillOpacity={0.3} name="Температура (°C)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <h5 className="font-semibold mb-4">Влажност (24ч)</h5>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={sensorData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                      <XAxis dataKey="time" stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                      <YAxis stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                      <Tooltip />
                      <Line type="monotone" dataKey="humidity" stroke="#3B82F6" strokeWidth={2} name="Влажност (%)" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <h5 className="font-semibold mb-4">Влажност на почвата (24ч)</h5>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={sensorData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                      <XAxis dataKey="time" stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                      <YAxis stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                      <Tooltip />
                      <Line type="monotone" dataKey="soil" stroke="#10B981" strokeWidth={2} name="Почва (%)" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <h4 className="font-semibold">Настройки на IoT система</h4>
            
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h5 className="font-semibold mb-4">Интервали на обновяване</h5>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Температура и влажност</span>
                  <select className={`px-3 py-1 rounded border ${theme === 'dark' ? 'bg-slate-600 border-slate-500' : 'bg-white border-gray-300'}`}>
                    <option>1 минута</option>
                    <option>5 минути</option>
                    <option>15 минути</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <span>Влажност на почвата</span>
                  <select className={`px-3 py-1 rounded border ${theme === 'dark' ? 'bg-slate-600 border-slate-500' : 'bg-white border-gray-300'}`}>
                    <option>5 минути</option>
                    <option>15 минути</option>
                    <option>30 минути</option>
                  </select>
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h5 className="font-semibold mb-4">Известия</h5>
              <div className="space-y-3">
                <label className="flex items-center space-x-3">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span>Email известия за критични събития</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input type="checkbox" defaultChecked className="rounded" />
                  <span>SMS известия за аварии</span>
                </label>
                <label className="flex items-center space-x-3">
                  <input type="checkbox" className="rounded" />
                  <span>Push известия в приложението</span>
                </label>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
