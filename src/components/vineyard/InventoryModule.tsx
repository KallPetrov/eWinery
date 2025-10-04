import React, { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { Package, AlertTriangle, TrendingDown, TrendingUp, Plus, Search, Filter, ShoppingCart, Truck, Calendar, BarChart3 } from 'lucide-react'

// Mock data за инвентар
const inventoryItems = [
  {
    id: 'INV-001',
    name: 'Сяра за пръскане',
    category: 'chemicals',
    quantity: 45,
    unit: 'кг',
    minStock: 50,
    maxStock: 200,
    price: 12.50,
    supplier: 'АгроХим ЕООД',
    lastRestocked: '2024-01-10',
    expiryDate: '2025-06-30',
    location: 'Склад А - Рафт 3',
    status: 'low'
  },
  {
    id: 'INV-002',
    name: 'Органичен компост',
    category: 'fertilizers',
    quantity: 2500,
    unit: 'кг',
    minStock: 1000,
    maxStock: 5000,
    price: 0.80,
    supplier: 'БиоТор АД',
    lastRestocked: '2024-01-05',
    expiryDate: null,
    location: 'Външен склад',
    status: 'optimal'
  },
  {
    id: 'INV-003',
    name: 'Медни препарати',
    category: 'chemicals',
    quantity: 15,
    unit: 'л',
    minStock: 20,
    maxStock: 100,
    price: 25.00,
    supplier: 'АгроХим ЕООД',
    lastRestocked: '2023-12-20',
    expiryDate: '2024-12-31',
    location: 'Склад А - Рафт 1',
    status: 'critical'
  },
  {
    id: 'INV-004',
    name: 'Азотен тор',
    category: 'fertilizers',
    quantity: 800,
    unit: 'кг',
    minStock: 500,
    maxStock: 2000,
    price: 1.20,
    supplier: 'АгроТор ООД',
    lastRestocked: '2024-01-12',
    expiryDate: null,
    location: 'Склад Б',
    status: 'optimal'
  },
  {
    id: 'INV-005',
    name: 'Пръскачка 200л',
    category: 'equipment',
    quantity: 2,
    unit: 'бр',
    minStock: 1,
    maxStock: 3,
    price: 1500.00,
    supplier: 'АгроМашини ЕООД',
    lastRestocked: '2023-03-15',
    expiryDate: null,
    location: 'Гараж',
    status: 'optimal'
  },
  {
    id: 'INV-006',
    name: 'Защитни ръкавици',
    category: 'supplies',
    quantity: 8,
    unit: 'чифта',
    minStock: 20,
    maxStock: 100,
    price: 5.50,
    supplier: 'Работно Облекло ООД',
    lastRestocked: '2023-11-20',
    expiryDate: null,
    location: 'Склад А - Рафт 5',
    status: 'low'
  },
  {
    id: 'INV-007',
    name: 'Дъбови бъчви 225л',
    category: 'equipment',
    quantity: 12,
    unit: 'бр',
    minStock: 10,
    maxStock: 30,
    price: 850.00,
    supplier: 'Бъчварство Петров',
    lastRestocked: '2023-08-10',
    expiryDate: null,
    location: 'Винарска изба',
    status: 'optimal'
  },
  {
    id: 'INV-008',
    name: 'Стъклени бутилки 750мл',
    category: 'supplies',
    quantity: 5000,
    unit: 'бр',
    minStock: 3000,
    maxStock: 10000,
    price: 0.45,
    supplier: 'Стъкларски Завод',
    lastRestocked: '2024-01-08',
    expiryDate: null,
    location: 'Склад В',
    status: 'optimal'
  }
]

const categories = [
  { id: 'all', label: 'Всички', icon: Package, color: 'gray' },
  { id: 'chemicals', label: 'Препарати', icon: AlertTriangle, color: 'red' },
  { id: 'fertilizers', label: 'Торове', icon: TrendingUp, color: 'green' },
  { id: 'equipment', label: 'Оборудване', icon: Package, color: 'blue' },
  { id: 'supplies', label: 'Консумативи', icon: ShoppingCart, color: 'purple' }
]

const recentOrders = [
  {
    id: 'ORD-001',
    item: 'Сяра за пръскане',
    quantity: 100,
    unit: 'кг',
    supplier: 'АгроХим ЕООД',
    orderDate: '2024-01-15',
    expectedDelivery: '2024-01-20',
    status: 'pending',
    total: 1250.00
  },
  {
    id: 'ORD-002',
    item: 'Защитни ръкавици',
    quantity: 50,
    unit: 'чифта',
    supplier: 'Работно Облекло ООД',
    orderDate: '2024-01-14',
    expectedDelivery: '2024-01-18',
    status: 'shipped',
    total: 275.00
  },
  {
    id: 'ORD-003',
    item: 'Медни препарати',
    quantity: 30,
    unit: 'л',
    supplier: 'АгроХим ЕООД',
    orderDate: '2024-01-12',
    expectedDelivery: '2024-01-16',
    status: 'delivered',
    total: 750.00
  }
]

interface InventoryModuleProps {
  className?: string
}

export default function InventoryModule({ className = '' }: InventoryModuleProps) {
  const { theme } = useTheme()
  const [activeTab, setActiveTab] = useState<'inventory' | 'orders' | 'suppliers' | 'analytics'>('inventory')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddItem, setShowAddItem] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-500'
      case 'low': return 'text-yellow-500'
      case 'optimal': return 'text-green-500'
      case 'overstocked': return 'text-blue-500'
      default: return 'text-gray-500'
    }
  }

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-100 dark:bg-red-900/20'
      case 'low': return 'bg-yellow-100 dark:bg-yellow-900/20'
      case 'optimal': return 'bg-green-100 dark:bg-green-900/20'
      case 'overstocked': return 'bg-blue-100 dark:bg-blue-900/20'
      default: return 'bg-gray-100 dark:bg-gray-900/20'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'critical': return 'Критично ниво'
      case 'low': return 'Ниско ниво'
      case 'optimal': return 'Оптимално'
      case 'overstocked': return 'Надвишен запас'
      default: return status
    }
  }

  const getOrderStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-500'
      case 'shipped': return 'text-blue-500'
      case 'delivered': return 'text-green-500'
      case 'cancelled': return 'text-red-500'
      default: return 'text-gray-500'
    }
  }

  const getOrderStatusLabel = (status: string) => {
    switch (status) {
      case 'pending': return 'Чакаща'
      case 'shipped': return 'Изпратена'
      case 'delivered': return 'Доставена'
      case 'cancelled': return 'Отказана'
      default: return status
    }
  }

  const filteredItems = inventoryItems.filter(item => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.id.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const getInventoryStats = () => {
    const critical = inventoryItems.filter(i => i.status === 'critical').length
    const low = inventoryItems.filter(i => i.status === 'low').length
    const optimal = inventoryItems.filter(i => i.status === 'optimal').length
    const totalValue = inventoryItems.reduce((sum, item) => sum + (item.quantity * item.price), 0)
    
    return { critical, low, optimal, total: inventoryItems.length, totalValue }
  }

  const stats = getInventoryStats()

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Package className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
            <h3 className="text-lg font-semibold">Модул за инвентар</h3>
          </div>
          <button
            onClick={() => setShowAddItem(true)}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 text-sm transition-colors ${
              theme === 'dark' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Добави артикул</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-red-400' : 'text-red-600'}`}>
              {stats.critical}
            </div>
            <div className="text-sm text-gray-500">Критични</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`}>
              {stats.low}
            </div>
            <div className="text-sm text-gray-500">Ниски</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
              {stats.optimal}
            </div>
            <div className="text-sm text-gray-500">Оптимални</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {stats.total}
            </div>
            <div className="text-sm text-gray-500">Общо артикули</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
              {stats.totalValue.toFixed(0)}лв
            </div>
            <div className="text-sm text-gray-500">Обща стойност</div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex space-x-2">
          {[
            { id: 'inventory', label: 'Инвентар', icon: Package },
            { id: 'orders', label: 'Поръчки', icon: ShoppingCart },
            { id: 'suppliers', label: 'Доставчици', icon: Truck },
            { id: 'analytics', label: 'Анализи', icon: BarChart3 }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 text-sm transition-colors ${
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

      {/* Category Filters */}
      {activeTab === 'inventory' && (
        <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center space-x-2">
              <Search className="w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Търсене на артикули..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`px-3 py-1 rounded border text-sm ${
                  theme === 'dark' 
                    ? 'bg-slate-700 border-slate-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>
            
            <div className="flex space-x-2">
              {categories.map(cat => {
                const Icon = cat.icon
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1 rounded-lg flex items-center space-x-1 text-sm transition-colors ${
                      selectedCategory === cat.id
                        ? theme === 'dark' ? 'bg-blue-600 text-white' : 'bg-blue-500 text-white'
                        : theme === 'dark' ? 'bg-slate-700 text-slate-300 hover:bg-slate-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{cat.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        {activeTab === 'inventory' && (
          <div className="space-y-3">
            {filteredItems.map((item) => (
              <div 
                key={item.id} 
                className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-semibold">{item.name}</h4>
                      <span className="text-xs text-gray-500">{item.id}</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusBg(item.status)}`}>
                        <span className={getStatusColor(item.status)}>
                          {getStatusLabel(item.status)}
                        </span>
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                      <div>
                        <span className="text-gray-500">Количество: </span>
                        <span className="font-medium">{item.quantity} {item.unit}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Мин/Макс: </span>
                        <span className="font-medium">{item.minStock}/{item.maxStock} {item.unit}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Цена: </span>
                        <span className="font-medium">{item.price.toFixed(2)}лв/{item.unit}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Стойност: </span>
                        <span className="font-medium">{(item.quantity * item.price).toFixed(2)}лв</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Доставчик: </span>
                        <span>{item.supplier}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Локация: </span>
                        <span>{item.location}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Последно зареждане: </span>
                        <span>{new Date(item.lastRestocked).toLocaleDateString('bg-BG')}</span>
                      </div>
                    </div>

                    {item.expiryDate && (
                      <div className={`mt-2 text-sm ${
                        new Date(item.expiryDate) < new Date(Date.now() + 90 * 24 * 60 * 60 * 1000)
                          ? 'text-red-500'
                          : 'text-gray-500'
                      }`}>
                        <AlertTriangle className="w-3 h-3 inline mr-1" />
                        Годен до: {new Date(item.expiryDate).toLocaleDateString('bg-BG')}
                      </div>
                    )}

                    {/* Stock Level Bar */}
                    <div className="mt-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span>Ниво на запаса</span>
                        <span>{Math.round((item.quantity / item.maxStock) * 100)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all ${
                            item.status === 'critical' ? 'bg-red-500' :
                            item.status === 'low' ? 'bg-yellow-500' :
                            'bg-green-500'
                          }`}
                          style={{ width: `${Math.min((item.quantity / item.maxStock) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-semibold">Последни поръчки</h4>
              <button className={`px-4 py-2 rounded-lg text-sm ${
                theme === 'dark' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}>
                Нова поръчка
              </button>
            </div>

            {recentOrders.map((order) => (
              <div key={order.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-semibold">{order.item}</h4>
                      <span className="text-xs text-gray-500">{order.id}</span>
                      <span className={`text-sm font-medium ${getOrderStatusColor(order.status)}`}>
                        {getOrderStatusLabel(order.status)}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Количество: </span>
                        <span className="font-medium">{order.quantity} {order.unit}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Доставчик: </span>
                        <span>{order.supplier}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Дата на поръчка: </span>
                        <span>{new Date(order.orderDate).toLocaleDateString('bg-BG')}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Очаквана доставка: </span>
                        <span>{new Date(order.expectedDelivery).toLocaleDateString('bg-BG')}</span>
                      </div>
                    </div>

                    <div className="mt-2 text-sm">
                      <span className="text-gray-500">Обща стойност: </span>
                      <span className="font-semibold text-lg">{order.total.toFixed(2)}лв</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'suppliers' && (
          <div className="space-y-4">
            <div className="text-center py-8">
              <Truck className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Управление на доставчици</h3>
              <p className="text-gray-500">Тук ще се показват всички доставчици и техните контакти</p>
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-4">
            <div className="text-center py-8">
              <BarChart3 className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Анализи и отчети</h3>
              <p className="text-gray-500">Тук ще се показват графики за разход, тенденции и прогнози</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
