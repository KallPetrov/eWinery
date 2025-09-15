import React, { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { CheckSquare, Plus, Calendar, Clock, User, MapPin, Filter, Search, MoreVertical } from 'lucide-react'

// Mock data за активности
const activities = [
  {
    id: 1,
    title: 'Подрязване на лозята',
    description: 'Зимно подрязване на Парцел А1 - Каберне Совиньон',
    status: 'completed',
    priority: 'high',
    assignee: 'Иван Петров',
    parcel: 'Парцел А1',
    dueDate: '2024-02-15',
    completedDate: '2024-02-14',
    category: 'maintenance',
    estimatedHours: 8,
    actualHours: 7.5,
    notes: 'Завършено успешно. Отстранени болни клони.'
  },
  {
    id: 2,
    title: 'Пръскане срещу болести',
    description: 'Превантивно пръскане на Парцел В3 - Шардоне',
    status: 'in-progress',
    priority: 'medium',
    assignee: 'Мария Георгиева',
    parcel: 'Парцел В3',
    dueDate: '2024-07-20',
    completedDate: null,
    category: 'treatment',
    estimatedHours: 4,
    actualHours: 2,
    notes: 'Започнато днес сутринта. 50% завършено.'
  },
  {
    id: 3,
    title: 'Лабораторен анализ',
    description: 'Тестване на зрелостта на гроздето',
    status: 'pending',
    priority: 'high',
    assignee: 'Д-р Стоян Николов',
    parcel: 'Всички парцели',
    dueDate: '2024-08-01',
    completedDate: null,
    category: 'analysis',
    estimatedHours: 6,
    actualHours: 0,
    notes: 'Планирано за следващата седмица'
  },
  {
    id: 4,
    title: 'Торене с органични торове',
    description: 'Есенно торене на всички парцели',
    status: 'completed',
    priority: 'medium',
    assignee: 'Георги Димитров',
    parcel: 'Парцел Б2',
    dueDate: '2024-03-10',
    completedDate: '2024-03-08',
    category: 'fertilization',
    estimatedHours: 12,
    actualHours: 11,
    notes: 'Използван компост от собствено производство'
  },
  {
    id: 5,
    title: 'Подготовка за берене',
    description: 'Подготовка на оборудване и планиране на екипи',
    status: 'scheduled',
    priority: 'high',
    assignee: 'Иван Петров',
    parcel: 'Всички парцели',
    dueDate: '2024-09-01',
    completedDate: null,
    category: 'harvest',
    estimatedHours: 16,
    actualHours: 0,
    notes: 'Необходимо координиране с метеорологичната прогноза'
  }
]

const categories = [
  { id: 'all', label: 'Всички', color: 'gray' },
  { id: 'maintenance', label: 'Поддръжка', color: 'blue' },
  { id: 'treatment', label: 'Третиране', color: 'green' },
  { id: 'analysis', label: 'Анализи', color: 'purple' },
  { id: 'fertilization', label: 'Торене', color: 'yellow' },
  { id: 'harvest', label: 'Берене', color: 'orange' }
]

const team = [
  { id: 1, name: 'Иван Петров', role: 'Главен агроном', avatar: '👨‍🌾' },
  { id: 2, name: 'Мария Георгиева', role: 'Специалист растителна защита', avatar: '👩‍🔬' },
  { id: 3, name: 'Д-р Стоян Николов', role: 'Енолог', avatar: '👨‍🔬' },
  { id: 4, name: 'Георги Димитров', role: 'Работник', avatar: '👨‍🌾' }
]

interface ActivityModuleProps {
  className?: string
}

export default function ActivityModule({ className = '' }: ActivityModuleProps) {
  // Safely use theme with fallback
  let theme = 'dark'
  try {
    const themeContext = useTheme()
    theme = themeContext.theme
  } catch (error) {
    // Fallback to dark theme if no ThemeProvider
    theme = 'dark'
  }

  const { theme } = useTheme()
  const [activeTab, setActiveTab] = useState<'tasks' | 'calendar' | 'team' | 'reports'>('tasks')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [showAddTask, setShowAddTask] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'text-green-500'
      case 'in-progress': return 'text-yellow-500'
      case 'pending': return 'text-blue-500'
      case 'scheduled': return 'text-purple-500'
      case 'overdue': return 'text-red-500'
      default: return 'text-gray-500'
    }
  }

  const getStatusBg = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 dark:bg-green-900/20'
      case 'in-progress': return 'bg-yellow-100 dark:bg-yellow-900/20'
      case 'pending': return 'bg-blue-100 dark:bg-blue-900/20'
      case 'scheduled': return 'bg-purple-100 dark:bg-purple-900/20'
      case 'overdue': return 'bg-red-100 dark:bg-red-900/20'
      default: return 'bg-gray-100 dark:bg-gray-900/20'
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed': return 'Завършено'
      case 'in-progress': return 'В процес'
      case 'pending': return 'Чакащо'
      case 'scheduled': return 'Планирано'
      case 'overdue': return 'Просрочено'
      default: return status
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500'
      case 'medium': return 'border-l-yellow-500'
      case 'low': return 'border-l-green-500'
      default: return 'border-l-gray-500'
    }
  }

  const filteredActivities = activities.filter(activity => {
    const matchesCategory = selectedCategory === 'all' || activity.category === selectedCategory
    const matchesStatus = selectedStatus === 'all' || activity.status === selectedStatus
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesStatus && matchesSearch
  })

  const getActivityStats = () => {
    const completed = activities.filter(a => a.status === 'completed').length
    const inProgress = activities.filter(a => a.status === 'in-progress').length
    const pending = activities.filter(a => a.status === 'pending').length
    const scheduled = activities.filter(a => a.status === 'scheduled').length
    
    return { completed, inProgress, pending, scheduled, total: activities.length }
  }

  const stats = getActivityStats()

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <CheckSquare className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-orange-400' : 'text-orange-600'}`} />
            <h3 className="text-lg font-semibold">Активности и задачи</h3>
          </div>
          <button
            onClick={() => setShowAddTask(true)}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 text-sm transition-colors ${
              theme === 'dark' ? 'bg-orange-600 hover:bg-orange-700 text-white' : 'bg-orange-500 hover:bg-orange-600 text-white'
            }`}
          >
            <Plus className="w-4 h-4" />
            <span>Нова задача</span>
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`}>
              {stats.completed}
            </div>
            <div className="text-sm text-gray-500">Завършени</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-yellow-400' : 'text-yellow-600'}`}>
              {stats.inProgress}
            </div>
            <div className="text-sm text-gray-500">В процес</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`}>
              {stats.pending}
            </div>
            <div className="text-sm text-gray-500">Чакащи</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-purple-400' : 'text-purple-600'}`}>
              {stats.scheduled}
            </div>
            <div className="text-sm text-gray-500">Планирани</div>
          </div>
          <div className="text-center">
            <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              {stats.total}
            </div>
            <div className="text-sm text-gray-500">Общо</div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex space-x-2">
          {[
            { id: 'tasks', label: 'Задачи', icon: CheckSquare },
            { id: 'calendar', label: 'Календар', icon: Calendar },
            { id: 'team', label: 'Екип', icon: User },
            { id: 'reports', label: 'Отчети', icon: MoreVertical }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 text-sm transition-colors ${
                  activeTab === tab.id
                    ? theme === 'dark' ? 'bg-orange-600 text-white' : 'bg-orange-500 text-white'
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

      {/* Filters */}
      {activeTab === 'tasks' && (
        <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center space-x-2">
              <Search className="w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Търсене на задачи..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`px-3 py-1 rounded border text-sm ${
                  theme === 'dark' 
                    ? 'bg-slate-700 border-slate-600 text-white' 
                    : 'bg-white border-gray-300 text-gray-900'
                }`}
              />
            </div>
            
            <select 
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className={`px-3 py-1 rounded text-sm border ${
                theme === 'dark' 
                  ? 'bg-slate-700 border-slate-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.label}</option>
              ))}
            </select>

            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className={`px-3 py-1 rounded text-sm border ${
                theme === 'dark' 
                  ? 'bg-slate-700 border-slate-600 text-white' 
                  : 'bg-white border-gray-300 text-gray-900'
              }`}
            >
              <option value="all">Всички статуси</option>
              <option value="completed">Завършени</option>
              <option value="in-progress">В процес</option>
              <option value="pending">Чакащи</option>
              <option value="scheduled">Планирани</option>
            </select>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        {activeTab === 'tasks' && (
          <div className="space-y-4">
            {filteredActivities.map((activity) => (
              <div 
                key={activity.id} 
                className={`p-4 rounded-lg border-l-4 ${getPriorityColor(activity.priority)} ${
                  theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="font-semibold">{activity.title}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusBg(activity.status)}`}>
                        <span className={getStatusColor(activity.status)}>
                          {getStatusLabel(activity.status)}
                        </span>
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                      {activity.description}
                    </p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4 text-gray-500" />
                        <span>{activity.assignee}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4 text-gray-500" />
                        <span>{activity.parcel}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4 text-gray-500" />
                        <span>{new Date(activity.dueDate).toLocaleDateString('bg-BG')}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <span>{activity.actualHours}h / {activity.estimatedHours}h</span>
                      </div>
                    </div>

                    {activity.notes && (
                      <div className={`mt-3 p-2 rounded text-sm ${theme === 'dark' ? 'bg-slate-600' : 'bg-white'}`}>
                        <strong>Бележки:</strong> {activity.notes}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'calendar' && (
          <div className="space-y-4">
            <div className="text-center py-8">
              <Calendar className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Календарен изглед</h3>
              <p className="text-gray-500">Тук ще се показва календар с всички планирани активности</p>
            </div>
          </div>
        )}

        {activeTab === 'team' && (
          <div className="space-y-4">
            {team.map((member) => (
              <div key={member.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">{member.avatar}</div>
                  <div className="flex-1">
                    <h4 className="font-semibold">{member.name}</h4>
                    <p className="text-sm text-gray-500">{member.role}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">Активни задачи</div>
                    <div className="text-lg font-semibold">
                      {activities.filter(a => a.assignee === member.name && a.status !== 'completed').length}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reports' && (
          <div className="space-y-4">
            <div className="text-center py-8">
              <MoreVertical className="w-16 h-16 mx-auto text-gray-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Отчети и анализи</h3>
              <p className="text-gray-500">Тук ще се показват детайлни отчети за изпълнените активности</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}