import React, { useState } from 'react'
import { DollarSign, TrendingUp, TrendingDown, PieChart, BarChart3, Calendar, FileText, CreditCard, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, PieChart as RePieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Mock financial data
const monthlyRevenue = [
  { month: 'Юли', revenue: 45000, expenses: 32000, profit: 13000 },
  { month: 'Авг', revenue: 52000, expenses: 35000, profit: 17000 },
  { month: 'Сеп', revenue: 48000, expenses: 33000, profit: 15000 },
  { month: 'Окт', revenue: 65000, expenses: 38000, profit: 27000 },
  { month: 'Ное', revenue: 58000, expenses: 36000, profit: 22000 },
  { month: 'Дек', revenue: 72000, expenses: 42000, profit: 30000 }
]

const expenseBreakdown = [
  { name: 'Заплати', value: 45000, color: '#3B82F6' },
  { name: 'Материали', value: 28000, color: '#10B981' },
  { name: 'Оборудване', value: 15000, color: '#F59E0B' },
  { name: 'Енергия', value: 12000, color: '#EF4444' },
  { name: 'Транспорт', value: 8000, color: '#8B5CF6' },
  { name: 'Други', value: 6000, color: '#6B7280' }
]

const recentTransactions = [
  {
    id: 'T001',
    date: '2024-01-15',
    description: 'Продажба на вино - Партида B2024-001',
    type: 'income',
    amount: 12500,
    category: 'Продажби',
    status: 'completed'
  },
  {
    id: 'T002',
    date: '2024-01-14',
    description: 'Закупуване на бутилки',
    type: 'expense',
    amount: 3200,
    category: 'Материали',
    status: 'completed'
  },
  {
    id: 'T003',
    date: '2024-01-14',
    description: 'Заплати - Януари 2024',
    type: 'expense',
    amount: 15000,
    category: 'Заплати',
    status: 'pending'
  },
  {
    id: 'T004',
    date: '2024-01-13',
    description: 'Продажба на вино - Експорт',
    type: 'income',
    amount: 28000,
    category: 'Продажби',
    status: 'completed'
  },
  {
    id: 'T005',
    date: '2024-01-12',
    description: 'Ремонт на оборудване',
    type: 'expense',
    amount: 4500,
    category: 'Оборудване',
    status: 'completed'
  }
]

const budgetCategories = [
  {
    category: 'Заплати',
    budgeted: 50000,
    spent: 45000,
    remaining: 5000,
    percentage: 90
  },
  {
    category: 'Материали',
    budgeted: 35000,
    spent: 28000,
    remaining: 7000,
    percentage: 80
  },
  {
    category: 'Оборудване',
    budgeted: 20000,
    spent: 15000,
    remaining: 5000,
    percentage: 75
  },
  {
    category: 'Енергия',
    budgeted: 15000,
    spent: 12000,
    remaining: 3000,
    percentage: 80
  }
]

interface FinanceModuleProps {
  className?: string
}

export default function FinanceModule({ className = '' }: FinanceModuleProps) {
  const theme = 'dark'
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'budget' | 'reports'>('overview')
  const [selectedPeriod, setSelectedPeriod] = useState('month')

  const totalRevenue = monthlyRevenue.reduce((sum, item) => sum + item.revenue, 0)
  const totalExpenses = monthlyRevenue.reduce((sum, item) => sum + item.expenses, 0)
  const totalProfit = totalRevenue - totalExpenses

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <DollarSign className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
            <h3 className="text-lg font-semibold">Финанси и бюджет</h3>
          </div>
          <div className="flex items-center space-x-2">
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className={`px-3 py-1 rounded border text-sm ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300'}`}
            >
              <option value="week">Седмица</option>
              <option value="month">Месец</option>
              <option value="quarter">Тримесечие</option>
              <option value="year">Година</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'Преглед', icon: PieChart },
            { id: 'transactions', label: 'Транзакции', icon: CreditCard },
            { id: 'budget', label: 'Бюджет', icon: Wallet },
            { id: 'reports', label: 'Отчети', icon: FileText }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 text-sm transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? theme === 'dark' ? 'bg-green-600 text-white' : 'bg-green-500 text-white'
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
            {/* Financial Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gradient-to-br from-green-600 to-green-700' : 'bg-gradient-to-br from-green-500 to-green-600'} text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm opacity-90">Общи приходи</span>
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-1">{totalRevenue.toLocaleString()} лв</div>
                <div className="text-sm opacity-90 flex items-center">
                  <ArrowUpRight className="w-4 h-4 mr-1" />
                  +12.5% от миналия месец
                </div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gradient-to-br from-red-600 to-red-700' : 'bg-gradient-to-br from-red-500 to-red-600'} text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm opacity-90">Общи разходи</span>
                  <TrendingDown className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-1">{totalExpenses.toLocaleString()} лв</div>
                <div className="text-sm opacity-90 flex items-center">
                  <ArrowDownRight className="w-4 h-4 mr-1" />
                  +8.3% от миналия месец
                </div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-gradient-to-br from-blue-600 to-blue-700' : 'bg-gradient-to-br from-blue-500 to-blue-600'} text-white`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm opacity-90">Нетна печалба</span>
                  <DollarSign className="w-5 h-5" />
                </div>
                <div className="text-3xl font-bold mb-1">{totalProfit.toLocaleString()} лв</div>
                <div className="text-sm opacity-90 flex items-center">
                  <ArrowUpRight className="w-4 h-4 mr-1" />
                  +18.2% от миналия месец
                </div>
              </div>
            </div>

            {/* Revenue vs Expenses Chart */}
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h4 className="font-semibold mb-4">Приходи vs Разходи</h4>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyRevenue}>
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
                    <Bar dataKey="revenue" fill="#10B981" name="Приходи" />
                    <Bar dataKey="expenses" fill="#EF4444" name="Разходи" />
                    <Bar dataKey="profit" fill="#3B82F6" name="Печалба" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Expense Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold mb-4">Разпределение на разходите</h4>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <RePieChart>
                      <Pie
                        data={expenseBreakdown}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {expenseBreakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </RePieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold mb-4">Детайли по категории</h4>
                <div className="space-y-3">
                  {expenseBreakdown.map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <span className="font-semibold">{item.value.toLocaleString()} лв</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">Последни транзакции</h4>
              <button className={`px-3 py-1 rounded text-sm ${theme === 'dark' ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-green-500 text-white hover:bg-green-600'}`}>
                + Нова транзакция
              </button>
            </div>

            <div className="space-y-2">
              {recentTransactions.map((transaction) => (
                <div 
                  key={transaction.id} 
                  className={`p-4 rounded-lg border ${theme === 'dark' ? 'border-slate-600 bg-slate-700' : 'border-gray-200 bg-white'}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <div className={`w-2 h-2 rounded-full ${transaction.type === 'income' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                        <h5 className="font-semibold">{transaction.description}</h5>
                      </div>
                      <div className="text-sm text-gray-500 space-x-4">
                        <span>{transaction.date}</span>
                        <span>•</span>
                        <span>{transaction.category}</span>
                        <span>•</span>
                        <span className={`${transaction.status === 'completed' ? 'text-green-500' : 'text-yellow-500'}`}>
                          {transaction.status === 'completed' ? 'Завършена' : 'В процес'}
                        </span>
                      </div>
                    </div>
                    <div className={`text-lg font-bold ${transaction.type === 'income' ? 'text-green-500' : 'text-red-500'}`}>
                      {transaction.type === 'income' ? '+' : '-'}{transaction.amount.toLocaleString()} лв
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'budget' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">Бюджет по категории</h4>
              <button className={`px-3 py-1 rounded text-sm ${theme === 'dark' ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-green-500 text-white hover:bg-green-600'}`}>
                Редактирай бюджет
              </button>
            </div>

            <div className="space-y-4">
              {budgetCategories.map((budget) => (
                <div key={budget.category} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="font-semibold">{budget.category}</h5>
                    <span className="text-sm text-gray-500">
                      {budget.spent.toLocaleString()} / {budget.budgeted.toLocaleString()} лв
                    </span>
                  </div>
                  
                  <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3 mb-2">
                    <div 
                      className={`h-3 rounded-full ${
                        budget.percentage >= 90 ? 'bg-red-500' : 
                        budget.percentage >= 75 ? 'bg-yellow-500' : 
                        'bg-green-500'
                      }`}
                      style={{ width: `${budget.percentage}%` }}
                    ></div>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className={`${
                      budget.percentage >= 90 ? 'text-red-500' : 
                      budget.percentage >= 75 ? 'text-yellow-500' : 
                      'text-green-500'
                    }`}>
                      {budget.percentage}% използвани
                    </span>
                    <span className="text-gray-500">
                      Остават: {budget.remaining.toLocaleString()} лв
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Budget Summary */}
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h5 className="font-semibold mb-3">Обобщение на бюджета</h5>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-500">
                    {budgetCategories.reduce((sum, b) => sum + b.budgeted, 0).toLocaleString()} лв
                  </div>
                  <div className="text-sm text-gray-500">Общ бюджет</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-red-500">
                    {budgetCategories.reduce((sum, b) => sum + b.spent, 0).toLocaleString()} лв
                  </div>
                  <div className="text-sm text-gray-500">Изразходвани</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-500">
                    {budgetCategories.reduce((sum, b) => sum + b.remaining, 0).toLocaleString()} лв
                  </div>
                  <div className="text-sm text-gray-500">Остават</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="space-y-6">
            <h4 className="font-semibold">Финансови отчети</h4>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <button className={`p-4 rounded-lg border text-left ${theme === 'dark' ? 'border-slate-600 bg-slate-700 hover:bg-slate-600' : 'border-gray-200 bg-white hover:bg-gray-50'}`}>
                <FileText className="w-5 h-5 mb-2 text-blue-500" />
                <h5 className="font-semibold mb-1">Месечен отчет</h5>
                <p className="text-sm text-gray-500">Генерирай месечен финансов отчет</p>
              </button>

              <button className={`p-4 rounded-lg border text-left ${theme === 'dark' ? 'border-slate-600 bg-slate-700 hover:bg-slate-600' : 'border-gray-200 bg-white hover:bg-gray-50'}`}>
                <BarChart3 className="w-5 h-5 mb-2 text-green-500" />
                <h5 className="font-semibold mb-1">Тримесечен анализ</h5>
                <p className="text-sm text-gray-500">Преглед на тримесечните резултати</p>
              </button>

              <button className={`p-4 rounded-lg border text-left ${theme === 'dark' ? 'border-slate-600 bg-slate-700 hover:bg-slate-600' : 'border-gray-200 bg-white hover:bg-gray-50'}`}>
                <PieChart className="w-5 h-5 mb-2 text-purple-500" />
                <h5 className="font-semibold mb-1">Годишен баланс</h5>
                <p className="text-sm text-gray-500">Пълен годишен финансов баланс</p>
              </button>

              <button className={`p-4 rounded-lg border text-left ${theme === 'dark' ? 'border-slate-600 bg-slate-700 hover:bg-slate-600' : 'border-gray-200 bg-white hover:bg-gray-50'}`}>
                <TrendingUp className="w-5 h-5 mb-2 text-yellow-500" />
                <h5 className="font-semibold mb-1">Прогнози</h5>
                <p className="text-sm text-gray-500">Финансови прогнози и планиране</p>
              </button>
            </div>

            {/* Recent Reports */}
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h5 className="font-semibold mb-3">Последни отчети</h5>
              <div className="space-y-2">
                {[
                  { name: 'Месечен отчет - Декември 2023', date: '2024-01-05', size: '2.4 MB' },
                  { name: 'Тримесечен анализ - Q4 2023', date: '2024-01-02', size: '5.1 MB' },
                  { name: 'Годишен баланс - 2023', date: '2023-12-31', size: '8.7 MB' }
                ].map((report, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded bg-white dark:bg-slate-600">
                    <div className="flex items-center space-x-3">
                      <FileText className="w-5 h-5 text-blue-500" />
                      <div>
                        <div className="font-medium text-sm">{report.name}</div>
                        <div className="text-xs text-gray-500">{report.date} • {report.size}</div>
                      </div>
                    </div>
                    <button className="text-sm text-blue-500 hover:text-blue-600">
                      Изтегли
                    </button>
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
