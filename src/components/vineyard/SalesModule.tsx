import React, { useState } from 'react'
import { ShoppingCart, TrendingUp, DollarSign, Users, Package, Calendar, Filter, Download, MapPin, Star, Award } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Mock sales data
const salesOverview = {
  totalRevenue: 1250000,
  totalOrders: 342,
  averageOrderValue: 3655,
  topCustomers: 28,
  growthRate: 18.5
}

const monthlySales = [
  { month: 'Яну', revenue: 95000, orders: 45, target: 100000 },
  { month: 'Фев', revenue: 110000, orders: 52, target: 100000 },
  { month: 'Мар', revenue: 125000, orders: 58, target: 120000 },
  { month: 'Апр', revenue: 140000, orders: 62, target: 120000 },
  { month: 'Май', revenue: 155000, orders: 68, target: 140000 },
  { month: 'Юни', revenue: 180000, orders: 75, target: 160000 }
]

const salesByProduct = [
  { name: 'Каберне Совиньон', value: 380000, percentage: 30.4, color: '#8B5CF6' },
  { name: 'Мерло', value: 312500, percentage: 25, color: '#3B82F6' },
  { name: 'Шардоне', value: 250000, percentage: 20, color: '#10B981' },
  { name: 'Совиньон Блан', value: 187500, percentage: 15, color: '#F59E0B' },
  { name: 'Други', value: 120000, percentage: 9.6, color: '#EF4444' }
]

const topCustomers = [
  { id: 1, name: 'Ресторант "Винарна"', location: 'София', orders: 45, revenue: 165000, rating: 5, status: 'vip' },
  { id: 2, name: 'Хотел "Гранд"', location: 'Пловдив', orders: 38, revenue: 142000, rating: 5, status: 'vip' },
  { id: 3, name: 'Верига "Вино & Храна"', location: 'Варна', orders: 32, revenue: 118000, rating: 4.8, status: 'premium' },
  { id: 4, name: 'Бутик "Избрано вино"', location: 'Бургас', orders: 28, revenue: 95000, rating: 4.7, status: 'premium' },
  { id: 5, name: 'Ресторант "Традиция"', location: 'Русе', orders: 24, revenue: 82000, rating: 4.5, status: 'regular' }
]

const recentOrders = [
  { id: 'ORD-2024-156', customer: 'Ресторант "Винарна"', product: 'Каберне Совиньон 2022', quantity: 120, amount: 18000, status: 'delivered', date: '2024-01-25' },
  { id: 'ORD-2024-155', customer: 'Хотел "Гранд"', product: 'Мерло 2023', quantity: 96, amount: 14400, status: 'processing', date: '2024-01-24' },
  { id: 'ORD-2024-154', customer: 'Верига "Вино & Храна"', product: 'Шардоне 2023', quantity: 144, amount: 21600, status: 'delivered', date: '2024-01-24' },
  { id: 'ORD-2024-153', customer: 'Бутик "Избрано вино"', product: 'Совиньон Блан 2023', quantity: 72, amount: 10800, status: 'pending', date: '2024-01-23' }
]

const salesByRegion = [
  { region: 'София', sales: 450000, growth: 22 },
  { region: 'Пловдив', sales: 320000, growth: 18 },
  { region: 'Варна', sales: 280000, growth: 15 },
  { region: 'Бургас', sales: 200000, growth: 12 }
]

export default function SalesModule() {
  const [selectedPeriod, setSelectedPeriod] = useState('month')

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white flex items-center gap-3">
              <ShoppingCart className="w-8 h-8 text-purple-400" />
              Модул Продажби
            </h1>
            <p className="text-purple-200 mt-1">Управление на продажби и клиентски отношения</p>
          </div>
          <div className="flex gap-3">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="px-4 py-2 bg-white/10 border border-white/20 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <option value="week">Седмица</option>
              <option value="month">Месец</option>
              <option value="quarter">Тримесечие</option>
              <option value="year">Година</option>
            </select>
            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Експорт
            </button>
          </div>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-8 h-8 text-green-400" />
              <span className="text-green-400 text-sm flex items-center gap-1">
                <TrendingUp className="w-4 h-4" />
                +{salesOverview.growthRate}%
              </span>
            </div>
            <div className="text-2xl font-bold text-white">
              {salesOverview.totalRevenue.toLocaleString()} лв
            </div>
            <div className="text-purple-200 text-sm">Общи приходи</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-2">
              <ShoppingCart className="w-8 h-8 text-blue-400" />
              <span className="text-blue-400 text-sm">+12%</span>
            </div>
            <div className="text-2xl font-bold text-white">{salesOverview.totalOrders}</div>
            <div className="text-purple-200 text-sm">Общо поръчки</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-2">
              <Package className="w-8 h-8 text-purple-400" />
              <span className="text-purple-400 text-sm">+8%</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {salesOverview.averageOrderValue.toLocaleString()} лв
            </div>
            <div className="text-purple-200 text-sm">Средна стойност</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-orange-400" />
              <span className="text-orange-400 text-sm">+15%</span>
            </div>
            <div className="text-2xl font-bold text-white">{salesOverview.topCustomers}</div>
            <div className="text-purple-200 text-sm">VIP клиенти</div>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <div className="flex items-center justify-between mb-2">
              <Award className="w-8 h-8 text-yellow-400" />
              <span className="text-green-400 text-sm">Отлично</span>
            </div>
            <div className="text-2xl font-bold text-white">4.8</div>
            <div className="text-purple-200 text-sm">Средна оценка</div>
          </div>
        </div>

        {/* Sales Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Sales Trend */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-400" />
              Месечни продажби
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlySales}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="month" stroke="#E9D5FF" tick={{ fill: '#E9D5FF' }} />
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
                  <Line type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={3} name="Приходи" />
                  <Line type="monotone" dataKey="target" stroke="#F59E0B" strokeWidth={2} strokeDasharray="5 5" name="Цел" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sales by Product */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-purple-400" />
              Продажби по продукт
            </h3>
            <div className="h-80 flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={salesByProduct}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percentage }) => `${name} ${percentage}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {salesByProduct.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(17, 24, 39, 0.9)',
                      border: '1px solid rgba(139, 92, 246, 0.3)',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Top Customers */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-orange-400" />
            Топ клиенти
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left py-3 px-4 text-purple-200 font-semibold">Клиент</th>
                  <th className="text-left py-3 px-4 text-purple-200 font-semibold">Локация</th>
                  <th className="text-left py-3 px-4 text-purple-200 font-semibold">Поръчки</th>
                  <th className="text-left py-3 px-4 text-purple-200 font-semibold">Приходи</th>
                  <th className="text-left py-3 px-4 text-purple-200 font-semibold">Оценка</th>
                  <th className="text-left py-3 px-4 text-purple-200 font-semibold">Статус</th>
                </tr>
              </thead>
              <tbody>
                {topCustomers.map((customer) => (
                  <tr key={customer.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-3 px-4 text-white font-semibold">{customer.name}</td>
                    <td className="py-3 px-4 text-purple-200 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {customer.location}
                    </td>
                    <td className="py-3 px-4 text-white">{customer.orders}</td>
                    <td className="py-3 px-4 text-green-400 font-semibold">
                      {customer.revenue.toLocaleString()} лв
                    </td>
                    <td className="py-3 px-4">
                      <span className="flex items-center gap-1 text-yellow-400">
                        <Star className="w-4 h-4 fill-current" />
                        {customer.rating}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          customer.status === 'vip'
                            ? 'bg-purple-500/20 text-purple-300'
                            : customer.status === 'premium'
                            ? 'bg-blue-500/20 text-blue-300'
                            : 'bg-gray-500/20 text-gray-300'
                        }`}
                      >
                        {customer.status === 'vip' ? 'VIP' : customer.status === 'premium' ? 'Premium' : 'Regular'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Recent Orders & Sales by Region */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Orders */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-blue-400" />
              Последни поръчки
            </h3>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="text-white font-semibold">{order.id}</div>
                      <div className="text-purple-200 text-sm">{order.customer}</div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        order.status === 'delivered'
                          ? 'bg-green-500/20 text-green-300'
                          : order.status === 'processing'
                          ? 'bg-blue-500/20 text-blue-300'
                          : 'bg-orange-500/20 text-orange-300'
                      }`}
                    >
                      {order.status === 'delivered' ? 'Доставена' : order.status === 'processing' ? 'В процес' : 'Чакаща'}
                    </span>
                  </div>
                  <div className="text-purple-200 text-sm mb-2">{order.product}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-white">Количество: {order.quantity}</span>
                    <span className="text-green-400 font-semibold">{order.amount.toLocaleString()} лв</span>
                  </div>
                  <div className="text-purple-300 text-xs mt-2">{order.date}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Sales by Region */}
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 border border-white/20">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-cyan-400" />
              Продажби по региони
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesByRegion} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis type="number" stroke="#E9D5FF" tick={{ fill: '#E9D5FF' }} />
                  <YAxis dataKey="region" type="category" stroke="#E9D5FF" tick={{ fill: '#E9D5FF' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(17, 24, 39, 0.9)',
                      border: '1px solid rgba(139, 92, 246, 0.3)',
                      borderRadius: '8px',
                      color: '#fff'
                    }}
                  />
                  <Bar dataKey="sales" fill="#8B5CF6" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
