import React, { useState } from 'react'
import React, { useEffect, useMemo, useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { useToast } from '../../contexts/ToastContext'
import { CheckSquare, Plus, Calendar, Clock, User, MapPin, Filter, Search, MoreVertical } from 'lucide-react'
import { useLocation } from 'react-router-dom'

// Тип за активност
type Activity = {
  id: number
  title: string
  description: string
  status: 'completed' | 'in-progress' | 'pending' | 'scheduled' | 'overdue'
  priority: 'high' | 'medium' | 'low'
  assignee: string
  parcel: string
  dueDate: string
  completedDate: string | null
  category: 'maintenance' | 'treatment' | 'analysis' | 'fertilization' | 'harvest' | string
  estimatedHours: number
  actualHours: number
  notes?: string
}

// Mock data за активности (начални стойности)
const initialActivities: Activity[] = [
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
    title: 'Подготовка за бране',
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
  { id: 'harvest', label: 'Бране', color: 'orange' }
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
  // Use dark theme as default fallback
  const theme = 'dark'
  
  const { theme } = useTheme()
  const { show } = useToast()
  const [activeTab, setActiveTab] = useState<'tasks' | 'calendar' | 'team' | 'reports'>('tasks')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const location = useLocation()
  const [showAddTask, setShowAddTask] = useState(false)
  const [activityList, setActivityList] = useState<Activity[]>(initialActivities)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState<Omit<Activity, 'id'>>({
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
    assignee: '',
    parcel: '',
    dueDate: new Date().toISOString().slice(0,10),
    completedDate: null,
    category: 'maintenance',
    estimatedHours: 1,
    actualHours: 0,
    notes: ''
  })

  const resetForm = () => {
    setEditingId(null)
    setFormData({
      title: '', description: '', status: 'pending', priority: 'medium', assignee: '', parcel: '',
      dueDate: new Date().toISOString().slice(0,10), completedDate: null, category: 'maintenance',
      estimatedHours: 1, actualHours: 0, notes: ''
    })
  }

  const openAddModal = () => {
    resetForm()
    setShowAddTask(true)
  }

  const openEditModal = (a: Activity) => {
    setEditingId(a.id)
    const { id, ...rest } = a
    setFormData(rest)
    setShowAddTask(true)
  }

  const handleDelete = (id: number) => {
    setActivityList(prev => prev.filter(a => a.id !== id))
    show({ type: 'success', message: 'Задачата е изтрита успешно.' })
  }

  const handleToggleComplete = (id: number) => {
    setActivityList(prev => prev.map(a => a.id === id
      ? {
          ...a,
          status: a.status === 'completed' ? 'pending' : 'completed',
          completedDate: a.status === 'completed' ? null : new Date().toISOString().slice(0,10)
        }
      : a
    ))
    const task = activityList.find(a => a.id === id)
    if (task) {
      const completed = task.status !== 'completed'
      show({ type: 'success', message: completed ? 'Задачата е маркирана като завършена.' : 'Задачата е върната в чакащи.' })
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim()) {
      show({ type: 'error', message: 'Заглавието е задължително.' })
      return
    }
    if (formData.estimatedHours < 0 || formData.actualHours < 0) {
      show({ type: 'error', message: 'Часовете не могат да са отрицателни.' })
      return
    }
    if (editingId === null) {
      const newId = Math.max(0, ...activityList.map(a => a.id)) + 1
      setActivityList(prev => [{ id: newId, ...formData }, ...prev])
      show({ type: 'success', message: 'Задачата е добавена успешно.' })
    } else {
      setActivityList(prev => prev.map(a => a.id === editingId ? { id: editingId, ...formData } as Activity : a))
      show({ type: 'success', message: 'Задачата е обновена успешно.' })
    }
    setShowAddTask(false)
    resetForm()
  }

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

  const getStatusChipClass = (status: Activity['status']) => {
    // background + text by status for calendar chips
    switch (status) {
      case 'completed':
        return theme === 'dark' ? 'bg-green-700 text-white' : 'bg-green-100 text-green-800'
      case 'in-progress':
        return theme === 'dark' ? 'bg-yellow-700 text-white' : 'bg-yellow-100 text-yellow-800'
      case 'pending':
        return theme === 'dark' ? 'bg-blue-700 text-white' : 'bg-blue-100 text-blue-800'
      case 'scheduled':
        return theme === 'dark' ? 'bg-purple-700 text-white' : 'bg-purple-100 text-purple-800'
      case 'overdue':
        return theme === 'dark' ? 'bg-red-700 text-white' : 'bg-red-100 text-red-800'
      default:
        return theme === 'dark' ? 'bg-slate-700 text-slate-100' : 'bg-gray-100 text-gray-800'
    }
  }

  const filteredActivities = activityList.filter(activity => {
    const matchesCategory = selectedCategory === 'all' || activity.category === selectedCategory
    const matchesStatus = selectedStatus === 'all' || activity.status === selectedStatus
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.description.toLowerCase().includes(searchTerm.toLowerCase())
    const urlParams = new URLSearchParams(location.search)
    const parcelQ = urlParams.get('parcel')?.toLowerCase()
    const matchesParcel = !parcelQ || activity.parcel.toLowerCase().includes(parcelQ)
    return matchesCategory && matchesStatus && matchesSearch && matchesParcel
  })

  const getActivityStats = () => {
    const completed = activityList.filter(a => a.status === 'completed').length
    const inProgress = activityList.filter(a => a.status === 'in-progress').length
    const pending = activityList.filter(a => a.status === 'pending').length
    const scheduled = activityList.filter(a => a.status === 'scheduled').length
    
    return { completed, inProgress, pending, scheduled, total: activityList.length }
  }

  const stats = getActivityStats()

  // Calendar state/helpers
  const [calendarDate, setCalendarDate] = useState<Date>(new Date())
  const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1)
  const endOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth() + 1, 0)
  const startOfWeek = (d: Date) => {
    const n = new Date(d)
    const day = (n.getDay() + 6) % 7 // Monday=0
    n.setDate(n.getDate() - day)
    n.setHours(0,0,0,0)
    return n
  }
  const addDays = (d: Date, days: number) => {
    const n = new Date(d)
    n.setDate(n.getDate() + days)
    return n
  }
  const monthStart = startOfMonth(calendarDate)
  const monthEnd = endOfMonth(calendarDate)
  const gridStart = startOfWeek(monthStart)
  const days: Date[] = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i))

  // Day modal state
  const [dayModalOpen, setDayModalOpen] = useState(false)
  const [dayModalDate, setDayModalDate] = useState<string>('')
  const dayActivities = useMemo(() => activityList.filter(a => a.dueDate === dayModalDate), [activityList, dayModalDate])
  const [quickTitle, setQuickTitle] = useState('')
  const [quickAssignee, setQuickAssignee] = useState('')
  const [quickCategory, setQuickCategory] = useState<Activity['category']>('maintenance')

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const parcelQ = params.get('parcel')
    if (parcelQ) {
      setActiveTab('tasks')
      // Приложили сме филтъра чрез filteredActivities (по-горе)
      show({ type: 'info', message: `Филтър по парцел: ${parcelQ}` })
    }
  }, [location.search])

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
            onClick={openAddModal}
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
                  <div className="ml-4 flex flex-col gap-2">
                    <button
                      onClick={() => openEditModal(activity)}
                      className={`${theme === 'dark' ? 'bg-slate-600 hover:bg-slate-500' : 'bg-white hover:bg-gray-100'} border ${theme === 'dark' ? 'border-slate-500' : 'border-gray-300'} text-xs px-2 py-1 rounded`}
                    >Редакция</button>
                    <button
                      onClick={() => handleToggleComplete(activity.id)}
                      className={`${theme === 'dark' ? 'bg-green-700 hover:bg-green-600' : 'bg-green-500 hover:bg-green-600'} text-white text-xs px-2 py-1 rounded`}
                    >{activity.status === 'completed' ? 'Отмени' : 'Завърши'}</button>
                    <button
                      onClick={() => handleDelete(activity.id)}
                      className={`${theme === 'dark' ? 'bg-red-700 hover:bg-red-600' : 'bg-red-500 hover:bg-red-600'} text-white text-xs px-2 py-1 rounded`}
                    >Изтрий</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'calendar' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <button
                onClick={() => setCalendarDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))}
                className={`${theme==='dark'?'bg-slate-700 hover:bg-slate-600':'bg-gray-100 hover:bg-gray-200'} px-3 py-2 rounded text-sm`}
              >Назад</button>
              <div className="text-lg font-semibold">
                {calendarDate.toLocaleDateString('bg-BG', { month: 'long', year: 'numeric' })}
              </div>
              <button
                onClick={() => setCalendarDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))}
                className={`${theme==='dark'?'bg-slate-700 hover:bg-slate-600':'bg-gray-100 hover:bg-gray-200'} px-3 py-2 rounded text-sm`}
              >Напред</button>
            </div>
            <div className={`grid grid-cols-7 text-xs font-medium ${theme==='dark'?'text-slate-300':'text-gray-600'}`}>
              {['Пн','Вт','Ср','Чт','Пт','Сб','Нд'].map(d => (
                <div key={d} className="p-2">{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {days.map((d) => {
                const isCurrentMonth = d.getMonth() === calendarDate.getMonth()
                const dateKey = d.toISOString().slice(0,10)
                const dayActivities = activityList.filter(a => a.dueDate === dateKey)
                return (
                  <div key={dateKey} className={`${theme==='dark'?'border-slate-700':'border-gray-200'} ${isCurrentMonth? '':'opacity-50'} border rounded p-2 min-h-[90px]`}>
                    <div className="flex items-center justify-between mb-1 text-xs">
                      <span className={`${theme==='dark'?'text-slate-300':'text-gray-700'}`}>{d.getDate()}</span>
                      {dayActivities.length>0 && (
                        <span className={`${theme==='dark'?'bg-orange-600 text-white':'bg-orange-500 text-white'} text-[10px] px-1.5 py-0.5 rounded`}>{dayActivities.length}</span>
                      )}
                    </div>
                    <div className="space-y-1 cursor-pointer" onClick={() => { setDayModalDate(dateKey); setDayModalOpen(true) }}>
                      {dayActivities.slice(0,3).map(a => (
                        <div
                          key={a.id}
                          title={`${a.title}${a.description ? ' — ' + a.description : ''}`}
                          className={`${getStatusChipClass(a.status)} rounded px-1 py-0.5 text-[11px] truncate`}
                        >
                          {a.title}
                        </div>
                      ))}
                      {dayActivities.length>3 && (
                        <div className={`${theme==='dark'?'text-slate-400':'text-gray-500'} text-[11px]`}>+{dayActivities.length-3} още</div>
                      )}
                    </div>
                  </div>
                )
              })}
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
                      {activityList.filter(a => a.assignee === member.name && a.status !== 'completed').length}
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

      {/* Modal: Add / Edit Task */}
      {showAddTask && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => { setShowAddTask(false); resetForm() }} />
          <div className={`${theme === 'dark' ? 'bg-slate-800 text-white' : 'bg-white text-gray-900'} relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'} p-6`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-semibold">{editingId === null ? 'Нова задача' : 'Редакция на задача'}</h4>
              <button onClick={() => { setShowAddTask(false); resetForm() }} className={`${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-100'} p-2 rounded`}>✕</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="text-sm block mb-1">Заглавие</label>
                <input value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} required />
              </div>
              <div>
                <label className="text-sm block mb-1">Описание</label>
                <textarea value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} rows={3} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm block mb-1">Категория</label>
                  <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value as Activity['category'] })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}>
                    {categories.map(c => (<option key={c.id} value={c.id}>{c.label}</option>))}
                  </select>
                </div>
                <div>
                  <label className="text-sm block mb-1">Статус</label>
                  <select value={formData.status} onChange={e => setFormData({ ...formData, status: e.target.value as Activity['status'] })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}>
                    <option value="pending">Чакащо</option>
                    <option value="in-progress">В процес</option>
                    <option value="scheduled">Планирано</option>
                    <option value="completed">Завършено</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm block mb-1">Приоритет</label>
                  <select value={formData.priority} onChange={e => setFormData({ ...formData, priority: e.target.value as Activity['priority'] })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`}>
                    <option value="high">Висок</option>
                    <option value="medium">Среден</option>
                    <option value="low">Нисък</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm block mb-1">Срок</label>
                  <input type="date" value={formData.dueDate} onChange={e => setFormData({ ...formData, dueDate: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm block mb-1">Отговорник</label>
                  <input value={formData.assignee} onChange={e => setFormData({ ...formData, assignee: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
                <div>
                  <label className="text-sm block mb-1">Парцел</label>
                  <input value={formData.parcel} onChange={e => setFormData({ ...formData, parcel: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-sm block mb-1">Планирани часове</label>
                  <input type="number" min={0} step={0.5} value={formData.estimatedHours} onChange={e => setFormData({ ...formData, estimatedHours: Number(e.target.value) })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
                <div>
                  <label className="text-sm block mb-1">Реални часове</label>
                  <input type="number" min={0} step={0.5} value={formData.actualHours} onChange={e => setFormData({ ...formData, actualHours: Number(e.target.value) })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} />
                </div>
              </div>
              <div>
                <label className="text-sm block mb-1">Бележки</label>
                <textarea value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })} className={`w-full px-3 py-2 rounded border ${theme === 'dark' ? 'bg-slate-700 border-slate-600' : 'bg-white border-gray-300'}`} rows={2} />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => { setShowAddTask(false); resetForm() }} className={`${theme === 'dark' ? 'bg-slate-700 hover:bg-slate-600' : 'bg-gray-100 hover:bg-gray-200'} px-4 py-2 rounded`}>
                  Отказ
                </button>
                <button type="submit" className={`${theme === 'dark' ? 'bg-orange-600 hover:bg-orange-700 text-white' : 'bg-orange-500 hover:bg-orange-600 text-white'} px-4 py-2 rounded`}>
                  {editingId === null ? 'Добави' : 'Запази'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Tasks for selected day */}
      {dayModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50" onClick={() => setDayModalOpen(false)} />
          <div className={`${theme==='dark'?'bg-slate-800 text-white':'bg-white text-gray-900'} relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg border ${theme==='dark'?'border-slate-700':'border-gray-200'} p-6`}>
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-lg font-semibold">Задачи за {new Date(dayModalDate).toLocaleDateString('bg-BG')}</h4>
              <button onClick={() => setDayModalOpen(false)} className={`${theme==='dark'?'hover:bg-slate-700':'hover:bg-gray-100'} p-2 rounded`}>✕</button>
            </div>
            <div className="space-y-2 mb-3">
              {dayActivities.length === 0 && <div className={`${theme==='dark'?'text-slate-300':'text-gray-600'} text-sm`}>Няма задачи за тази дата.</div>}
              {dayActivities.map(a => (
                <div key={a.id} className={`${theme==='dark'?'bg-slate-700':'bg-gray-100'} rounded p-2 text-sm flex items-center justify-between`}>
                  <div>{a.title}</div>
                  <div className="flex gap-2">
                    <button onClick={() => { openEditModal(a); setDayModalOpen(false) }} className={`${theme==='dark'?'bg-slate-600 hover:bg-slate-500':'bg-white hover:bg-gray-200'} border ${theme==='dark'?'border-slate-500':'border-gray-300'} text-xs px-2 py-1 rounded`}>Редакция</button>
                    <button onClick={() => { handleToggleComplete(a.id); setDayModalOpen(false) }} className={`${theme==='dark'?'bg-green-700 hover:bg-green-600':'bg-green-500 hover:bg-green-600'} text-white text-xs px-2 py-1 rounded`}>{a.status==='completed'?'Отмени':'Завърши'}</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t pt-3">
              <div className="text-sm font-medium mb-2">Бързо добавяне</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
                <input value={quickTitle} onChange={e=>setQuickTitle(e.target.value)} placeholder="Заглавие" className={`${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'} px-2 py-2 rounded border text-sm`} />
                <input value={quickAssignee} onChange={e=>setQuickAssignee(e.target.value)} placeholder="Отговорник" className={`${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'} px-2 py-2 rounded border text-sm`} />
                <select value={quickCategory} onChange={e=>setQuickCategory(e.target.value as Activity['category'])} className={`${theme==='dark'?'bg-slate-700 border-slate-600':'bg-white border-gray-300'} px-2 py-2 rounded border text-sm`}>
                  {categories.filter(c=>c.id!=='all').map(c=> (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end gap-2">
                <button onClick={() => { setQuickTitle(''); setQuickAssignee(''); setQuickCategory('maintenance') }} className={`${theme==='dark'?'bg-slate-700 hover:bg-slate-600':'bg-gray-100 hover:bg-gray-200'} px-3 py-2 rounded text-sm`}>Изчисти</button>
                <button onClick={() => {
                  if (!quickTitle.trim()) { show({ type: 'error', message: 'Моля, въведете заглавие.' }); return }
                  const newId = Math.max(0, ...activityList.map(a => a.id)) + 1
                  const newTask: Activity = {
                    id: newId,
                    title: quickTitle,
                    description: '',
                    status: 'pending',
                    priority: 'medium',
                    assignee: quickAssignee,
                    parcel: '',
                    dueDate: dayModalDate,
                    completedDate: null,
                    category: quickCategory,
                    estimatedHours: 1,
                    actualHours: 0,
                    notes: ''
                  }
                  setActivityList(prev => [newTask, ...prev])
                  show({ type: 'success', message: 'Задачата е добавена успешно.' })
                  setQuickTitle(''); setQuickAssignee(''); setQuickCategory('maintenance')
                }} className={`${theme==='dark'?'bg-orange-600 hover:bg-orange-700 text-white':'bg-orange-500 hover:bg-orange-600 text-white'} px-3 py-2 rounded text-sm`}>Добави</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}