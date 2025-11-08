import React, { useState } from 'react'
import { Warehouse, Package, TrendingUp, TrendingDown, MapPin, Thermometer, Droplets, AlertTriangle, CheckCircle, Clock, BarChart3, Calendar } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Mock warehouse data
const warehouses = [
  {
    id: 1,
    name: 'Склад А - Главен',
    location: 'София, ул. Винарска 15',
    capacity: 50000,
    occupied: 38500,
    temperature: 14,
    humidity: 65,
    status: 'optimal',
    zones: 8
  },
  {
    id: 2,
    name: 'Склад Б - Бутилиране',
    location: 'София, ул. Винарска 17',
    capacity: 30000,
    occupied: 27800,
    temperature: 16,
    humidity: 60,
    status: 'warning',
    zones: 5
  },
  {
    id: 3,
    name: 'Склад В - Суровини',
    location: 'София, ул. Винарска 19',
    capacity: 20000,
    occupied: 12000,
    temperature: 18,
    humidity: 55,
    status: 'optimal',
    zones: 4
  }
]

const stockByCategory = [
  { category: 'Вино в бутилки', quantity: 25000, value: 750000, color: '#8B5CF6' },
  { category: 'Вино в бъчви', quantity: 15000, value: 300000, color: '#3B82F6' },
  { category: 'Суровини', quantity: 8000, value: 120000, color: '#10B981' },
  { category: 'Опаковки', quantity: 12000, value: 60000, color: '#F59E0B' }
]

const movementHistory = [
  { date: '01.01', incoming: 2500, outgoing: 1800 },
  { date: '05.01', incoming: 3200, outgoing: 2100 },
  { date: '10.01', incoming: 2800, outgoing: 2400 },
  { date: '15.01', incoming: 3500, outgoing: 1900 },
  { date: '20.01', incoming: 2900, outgoing: 2600 },
  { date: '25.01', incoming: 3100, outgoing: 2200 }
]

const recentMovements = [
  { id: 1, type: 'incoming', product: 'Каберне Совиньон 2023', quantity: 500, warehouse: 'Склад А', date: '2024-01-25', time: '14:30' },
  { id: 2, type: 'outgoing', product: 'Мерло 2022 - бутилки', quantity: 300, warehouse: 'Склад Б', date: '2024-01-25', time: '12:15' },
  { id: 3, type: 'incoming', product: 'Стъклени бутилки 750ml', quantity: 2000, warehouse: 'Склад В', date: '2024-01-24', time: '16:45' },
  { id: 4, type: 'outgoing', product: 'Шардоне 2023', quantity: 200, warehouse: 'Склад А', date: '2024-01-24', time: '10:20' }
]

export default function WarehouseModule() {
  const [selectedWarehouse, setSelectedWarehouse] = useState(warehouses[0])

  const totalCapacity = warehouses.reduce((sum, w) => sum + w.capacity, 0)
  const totalOccupied = warehouses.reduce((sum, w) => sum + w.occupied, 0)
  const occupancyRate = ((totalOccupied / totalCapacity) * 100).toFixed(1)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <Warehouse className="w-8 h-8 text-purple-400" />
              Складово Управление
            </h1>
            <p className="text-purple-200 mt-1">Мониторинг и контрол на складови наличности</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Планиране
            </button>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors flex items-center gap-2">
              <BarChart3 className="w-4 h-4" />
              Отчети
            </button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-2">
              <Package className="w-8 h-8 text-purple-400" />
              <span className="text-green-400 text-sm flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +12%
              </span>
            </div>
            <div className="text-2xl font-bold text-white">{totalOccupied.toLocaleString()}</div>
            <div className="text-purple-200 text-sm">Общо единици</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-2">
              <Warehouse className="w-8 h-8 text-blue-400" />
              <span className="text-purple-300 text-sm">{occupancyRate}%</span>
            </div>
            <div className="text-2xl font-bold text-white">{warehouses.length}</div>
            <div className="text-purple-200 text-sm">Активни складове</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-2">
              <TrendingUp className="w-8 h-8 text-green-400" />
              <span className="text-green-400 text-sm">+8%</span>
            </div>
            <div className="text-2xl font-bold text-white">9,200</div>
            <div className="text-purple-200 text-sm">Постъпления (месец)</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-2">
              <TrendingDown className="w-8 h-8 text-orange-400" />
              <span className="text-orange-400 text-sm">-5%</span>
            </div>
            <div className="text-2xl font-bold text-white">6,800</div>
            <div className="text-purple-200 text-sm">Изходи (месец)</div>
          </div>
        </div>

        {/* Warehouses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {warehouses.map((warehouse) => (
            <div
              key={warehouse.id}
              onClick={() => setSelectedWarehouse(warehouse)}
              className={`bg-white/10 backdrop-blur-md rounded-xl p-6 border cursor-pointer transition-all ${
                selectedWarehouse.id === warehouse.id
                  ? 'border-purple-400 bg-white/20'
                  : 'border-white/20 hover:border-white/40'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-white">{warehouse.name}</h3>
                  <p className="text-purple-200 text-sm flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3" />
                    {warehouse.location}
                  </p>
                </div>
                {warehouse.status === 'optimal' ? (
                  <CheckCircle className="w-5 h-5 text-green-400" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-orange-400" />
                )}
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-purple-200">Запълненост</span>
                    <span className="text-white font-semibold">
                      {((warehouse.occupied / warehouse.capacity) * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${(warehouse.occupied / warehouse.capacity) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-purple-300 mt-1">
                    <span>{warehouse.occupied.toLocaleString()} л</span>
                    <span>{warehouse.capacity.toLocaleString()} л</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-blue-400" />
                    <div>
                      <div className="text-white font-semibold">{warehouse.temperature}°C</div>
                      <div className="text-purple-300 text-xs">Температура</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-cyan-400" />
                    <div>
                      <div className="text-white font-semibold">{warehouse.humidity}%</div>
                      <div className="text-purple-300 text-xs">Влажност</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stock by Category & Movement History */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Stock by Category */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-purple-400" />
              Наличности по категории
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stockByCategory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="category" stroke="#E9D5FF" tick={{ fill: '#E9D5FF' }} />
                  <YAxis stroke="#E9D5FF" tick={{ fill: '#E9D5FF' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(17, 24, 39, 0.9)',
                      border: '1px solid rgba(139, 92, 246, 0.3)',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                  <Bar dataKey="quantity" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Movement History */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              История на движенията
            </h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={movementHistory}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="#E9D5FF" tick={{ fill: '#E9D5FF' }} />
                  <YAxis stroke="#E9D5FF" tick={{ fill: '#E9D5FF' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(17, 24, 39, 0.9)',
                      border: '1px solid rgba(139, 92, 246, 0.3)',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="incoming" stroke="#10B981" strokeWidth={2} name="Постъпления" />
                  <Line type="monotone" dataKey="outgoing" stroke="#F59E0B" strokeWidth={2} name="Изходи" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Recent Movements */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-400" />
            Последни движения
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-purple-200 font-semibold">Тип</th>
                  <th className="text-left py-3 px-4 text-purple-200 font-semibold">Продукт</th>
                  <th className="text-left py-3 px-4 text-purple-200 font-semibold">Количество</th>
                  <th className="text-left py-3 px-4 text-purple-200 font-semibold">Склад</th>
                  <th className="text-left py-3 px-4 text-purple-200 font-semibold">Дата и час</th>
                </tr>
              </thead>
              <tbody>
                {recentMovements.map((movement) => (
                  <tr key={movement.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4">
                      {movement.type === 'incoming' ? (
                        <span className="flex items-center gap-2 text-green-400">
                          <TrendingUp className="w-4 h-4" />
                          Постъпване
                        </span>
                      ) : (
                        <span className="flex items-center gap-2 text-orange-400">
                          <TrendingDown className="w-4 h-4" />
                          Изход
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-white">{movement.product}</td>
                    <td className="py-3 px-4 text-white font-semibold">{movement.quantity}</td>
                    <td className="py-3 px-4 text-purple-200">{movement.warehouse}</td>
                    <td className="py-3 px-4 text-purple-200">
                      {movement.date} {movement.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
