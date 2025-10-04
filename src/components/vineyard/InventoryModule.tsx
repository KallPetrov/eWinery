import React, { useState } from 'react'
import { Package, TrendingDown, AlertTriangle, CheckCircle, Search, Filter, Plus, Minus, BarChart3, Calendar } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Mock inventory data
const inventoryItems = [
  {
    id: 1,
    name: 'Бутилки 750ml',
    category: 'Опаковки',
    quantity: 15000,
    minStock: 10000,
    unit: 'бр.',
    status: 'good',
    location: 'Склад А',
    lastRestocked: '2024-01-15',
    supplier: 'ГласПак ООД'
  },
  {
    id: 2,
    name: 'Корки натурални',
    category: 'Опаковки',
    quantity: 8500,
    minStock: 12000,
    unit: 'бр.',
    status: 'low',
    location: 'Склад А',
    lastRestocked: '2023-12-20',
    supplier: 'КоркИмпорт'
  },
  {
    id: 3,
    name: 'Етикети Каберне',
    category: 'Етикети',
    quantity: 5000,
    minStock: 8000,
    unit: 'бр.',
    status: 'critical',
    location: 'Склад Б',
    lastRestocked: '2023-11-10',
    supplier: 'ПринтЛейбъл'
  },
  {
    id: 4,
    name: 'Сяра за дезинфекция',
    category: 'Химикали',
    quantity: 250,
    minStock: 100,
    unit: 'кг',
    status: 'good',
    location: 'Склад В',
    lastRestocked: '2024-01-20',
    supplier: 'АгроХим'
  },
  {
    id: 5,
    name: 'Дъбови бъчви 225L',
    category: 'Оборудване',
    quantity: 45,
    minStock: 40,
    unit: 'бр.',
    status: 'good',
    location: 'Изба',
    lastRestocked: '2023-09-01',
    supplier: 'БарелМастър'
  },
  {
    id: 6,
    name: 'Дрожди Saccharomyces',
    category: 'Ферментация',
    quantity: 15,
    minStock: 25,
    unit: 'кг',
    status: 'low',
    location: 'Хладилник',
    lastRestocked: '2024-01-05',
    supplier: 'БиоФерм'
  }
]

const categoryData = [
  { name: 'Опаковки', value: 35, color: '#3B82F6' },
  { name: 'Етикети', value: 15, color: '#10B981' },
  { name: 'Химикали', value: 20, color: '#F59E0B' },
  { name: 'Оборудване', value: 20, color: '#8B5CF6' },
  { name: 'Ферментация', value: 10, color: '#EF4444' }
]

const usageHistory = [
  { month: 'Авг', bottles: 12000, corks: 11500, labels: 11800 },
  { month: 'Сеп', bottles: 15000, corks: 14800, labels: 15200 },
  { month: 'Окт', bottles: 18000, corks: 17500, labels: 18500 },
  { month: 'Ное', bottles: 22000, corks: 21800, labels: 22500 },
  { month: 'Дек', bottles: 25000, corks: 24500, labels: 25200 },
  { month: 'Ян', bottles: 20000, corks: 19800, labels: 20500 }
]

const recentTransactions = [
  {
    id: 1,
    type: 'in',
    item: 'Бутилки 750ml',
    quantity: 5000,
    date: '2024-01-15',
    user: 'Иван Петров'
  },
  {
    id: 2,
    type: 'out',
    item: 'Корки натурални',
    quantity: 3500,
    date: '2024-01-14',
    user: 'Мария Георгиева'
  },
  {
    id: 3,
    type: 'in',
    item: 'Сяра за дезинфекция',
    quantity: 100,
    date: '2024-01-20',
    user: 'Георги Димитров'
  },
  {
    id: 4,
    type: 'out',
    item: 'Етикети Каберне',
    quantity: 3000,
    date: '2024-01-12',
    user: 'Мария Георгиева'
  }
]

interface InventoryModuleProps {
  className?: string
}

export default function InventoryModule({ className = '' }: InventoryModuleProps) {
  const theme = 'dark'
  const [activeTab, setActiveTab] = useState<'overview' | 'items' | 'analytics' | 'transactions'>('overview')
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCategory, setFilterCategory] = useState<string>('all')

  const lowStockItems = inventoryItems.filter(item => item.status === 'low' || item.status === 'critical').length
  const totalItems = inventoryItems.length
  const criticalItems = inventoryItems.filter(item => item.status === 'critical').length

  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Package className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
            <h3 className="text-lg font-semibold">Инвентар и складово стопанство</h3>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm">
              <span className="text-gray-500">Общо артикули: </span>
              <span className="font-bold text-blue-500">{totalItems}</span>
            </div>
            {criticalItems > 0 && (
              <div className="flex items-center space-x-2 text-red-500">
                <AlertTriangle className="w-4 h-4" />
                <span className="text-sm">{criticalItems} критични</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'Преглед', icon: BarChart3 },
            { id: 'items', label: 'Артикули', icon: Package },
            { id: 'analytics', label: 'Аналитика', icon: TrendingDown },
            { id: 'transactions', label: 'Движения', icon: Calendar }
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
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gradient-to-br from-blue-600 to-blue-700' : 'bg-gradient-to-br from-blue-500 to-blue-600'} text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm opacity-90">Общо артикули</span>
                  <Package className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-1">{totalItems}</div>
                <div className="text-sm opacity-90">В 4 категории</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gradient-to-br from-green-600 to-green-700' : 'bg-gradient-to-br from-green-500 to-green-600'} text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm opacity-90">В норма</span>
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-1">{totalItems - lowStockItems}</div>
                <div className="text-sm opacity-90">Достатъчни запаси</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gradient-to-br from-yellow-600 to-yellow-700' : 'bg-gradient-to-br from-yellow-500 to-yellow-600'} text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm opacity-90">Ниски запаси</span>
                  <TrendingDown className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-1">{lowStockItems - criticalItems}</div>
                <div className="text-sm opacity-90">Нужда от поръчка</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gradient-to-br from-red-600 to-red-700' : 'bg-gradient-to-br from-red-500 to-red-600'} text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm opacity-90">Критични</span>
                  <AlertTriangle className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-1">{criticalItems}</div>
                <div className="text-sm opacity-90">Спешна поръчка</div>
              </div>
            </div>

            {/* Category Distribution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold mb-4">Разпределение по категории</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold mb-4">Критични артикули</h4>
                <div className="space-y-3">
                  {inventoryItems
                    .filter(item => item.status === 'critical' || item.status === 'low')
                    .map((item) => (
                      <div 
                        key={item.id}
                        className={`p-3 rounded-lg border ${theme === 'dark' ? 'border-slate-600 bg-slate-600' : 'border-gray-200 bg-white'}`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold">{item.name}</span>
                          <span className={`px-2 py-1 rounded text-xs font-semibold ${
                            item.status === 'critical' ? 'bg-red-500/20 text-red-500' : 'bg-yellow-500/20 text-yellow-500'
                          }`}>
                            {item.status === 'critical' ? 'Критично' : 'Ниско'}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Наличност: {item.quantity} {item.unit}</span>
                          <span className="text-gray-500">Мин: {item.minStock} {item.unit}</span>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'items' && (
          <div className="space-y-4">
            {/* Search and Filter */}
            <div className="flex items-center space-x-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Търси артикул..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`w-full pl-10 pr-4 py-2 rounded-lg border ${
                    theme === 'dark' 
                      ? 'bg-slate-700 border-slate-600 text-white' 
                      : 'bg-white border-gray-300 text-gray-900'
                  }`}
                />
              </div>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className={`px-4 py-2 rounded-lg border ${
                  theme === 'dark' 
                    ? 'bg-slate-700 border-slate-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              >
                <option value="all">Всички категории</option>
                <option value="Опаковки">Опаковки</option>
                <option value="Етикети">Етикети</option>
                <option value="Химикали">Химикали</option>
                <option value="Оборудване">Оборудване</option>
                <option value="Ферментация">Ферментация</option>
              </select>
            </div>

            {/* Items List */}
            <div className="space-y-3">
              {filteredItems.map((item) => (
                <div 
                  key={item.id}
                  className={`p-4 rounded-lg border ${theme === 'dark' ? 'border-slate-600 bg-slate-700' : 'border-gray-200 bg-white'}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h5 className="font-semibold text-lg">{item.name}</h5>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          item.status === 'good' ? 'bg-green-500/20 text-green-500' :
                          item.status === 'low' ? 'bg-yellow-500/20 text-yellow-500' :
                          'bg-red-500/20 text-red-500'
                        }`}>
                          {item.status === 'good' ? 'В норма' : item.status === 'low' ? 'Ниско' : 'Критично'}
                        </span>
                        <span className="text-sm text-gray-500">{item.category}</span>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Наличност:</span>
                          <span className="ml-2 font-semibold">{item.quantity} {item.unit}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Минимум:</span>
                          <span className="ml-2 font-semibold">{item.minStock} {item.unit}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Локация:</span>
                          <span className="ml-2 font-semibold">{item.location}</span>
                        </div>
                        <div>
                          <span className="text-gray-500">Доставчик:</span>
                          <span className="ml-2 font-semibold">{item.supplier}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className={`p-2 rounded ${theme === 'dark' ? 'bg-green-600 hover:bg-green-700' : 'bg-green-500 hover:bg-green-600'} text-white`}>
                        <Plus className="w-4 h-4" />
                      </button>
                      <button className={`p-2 rounded ${theme === 'dark' ? 'bg-red-600 hover:bg-red-700' : 'bg-red-500 hover:bg-red-600'} text-white`}>
                        <Minus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="mt-3">
                    <div className={`h-2 rounded-full ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-200'}`}>
                      <div 
                        className={`h-full rounded-full ${
                          item.status === 'good' ? 'bg-green-500' :
                          item.status === 'low' ? 'bg-yellow-500' :
                          'bg-red-500'
                        }`}
                        style={{ width: `${(item.quantity / item.minStock) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h4 className="font-semibold mb-4">История на потреблението</h4>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={usageHistory}>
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
                    <Legend />
                    <Line type="monotone" dataKey="bottles" stroke="#3B82F6" strokeWidth={2} name="Бутилки" />
                    <Line type="monotone" dataKey="corks" stroke="#10B981" strokeWidth={2} name="Корки" />
                    <Line type="monotone" dataKey="labels" stroke="#F59E0B" strokeWidth={2} name="Етикети" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="space-y-4">
            <h4 className="font-semibold">Последни движения</h4>
            <div className="space-y-3">
              {recentTransactions.map((transaction) => (
                <div 
                  key={transaction.id}
                  className={`p-4 rounded-lg border ${theme === 'dark' ? 'border-slate-600 bg-slate-700' : 'border-gray-200 bg-white'}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-lg ${
                        transaction.type === 'in' 
                          ? 'bg-green-500/20 text-green-500' 
                          : 'bg-red-500/20 text-red-500'
                      }`}>
                        {transaction.type === 'in' ? <Plus className="w-5 h-5" /> : <Minus className="w-5 h-5" />}
                      </div>
                      <div>
                        <h5 className="font-semibold">{transaction.item}</h5>
                        <p className="text-sm text-gray-500">
                          {transaction.type === 'in' ? 'Постъпване' : 'Изписване'} • {transaction.user}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-lg">
                        {transaction.type === 'in' ? '+' : '-'}{transaction.quantity}
                      </div>
                      <div className="text-sm text-gray-500">{transaction.date}</div>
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
