import React, { useState } from 'react'
import { Users, Clock, Calendar, MapPin, Phone, Mail, Award, AlertCircle, CheckCircle, Plus, Filter, Search } from 'lucide-react'

// Mock data for staff
const staffMembers = [
  {
    id: 'S001',
    name: 'Иван Петров',
    position: 'Главен винопроизводител',
    department: 'Производство',
    phone: '+359 888 123 456',
    email: 'ivan.petrov@winery.bg',
    status: 'active',
    shift: 'Дневна смяна',
    experience: '15 години',
    certifications: ['Енолог', 'Сомелиер'],
    currentTask: 'Контрол на ферментация - Партида B2024-001',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ivan'
  },
  {
    id: 'S002',
    name: 'Мария Георгиева',
    position: 'Лаборант',
    department: 'Качество',
    phone: '+359 888 234 567',
    email: 'maria.georgieva@winery.bg',
    status: 'active',
    shift: 'Дневна смяна',
    experience: '8 години',
    certifications: ['Химик-аналитик'],
    currentTask: 'Анализ на pH стойности',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria'
  },
  {
    id: 'S003',
    name: 'Георги Стоянов',
    position: 'Оператор лозя',
    department: 'Лозарство',
    phone: '+359 888 345 678',
    email: 'georgi.stoyanov@winery.bg',
    status: 'on-leave',
    shift: 'Дневна смяна',
    experience: '12 години',
    certifications: ['Лозар'],
    currentTask: 'Почивка до 25.01.2024',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=georgi'
  },
  {
    id: 'S004',
    name: 'Елена Димитрова',
    position: 'Складов работник',
    department: 'Логистика',
    phone: '+359 888 456 789',
    email: 'elena.dimitrova@winery.bg',
    status: 'active',
    shift: 'Нощна смяна',
    experience: '5 години',
    certifications: ['Мотокаристка'],
    currentTask: 'Подготовка за бутилиране',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=elena'
  }
]

const workSchedule = [
  {
    date: '2024-01-15',
    shifts: [
      {
        type: 'Дневна смяна',
        time: '08:00 - 16:00',
        staff: ['Иван Петров', 'Мария Георгиева', 'Петър Николов'],
        tasks: ['Контрол на ферментация', 'Лабораторни анализи', 'Почистване на резервоари']
      },
      {
        type: 'Нощна смяна',
        time: '20:00 - 04:00',
        staff: ['Елена Димитрова', 'Стефан Василев'],
        tasks: ['Мониторинг на температури', 'Подготовка за бутилиране']
      }
    ]
  }
]

const performanceData = [
  {
    id: 'S001',
    name: 'Иван Петров',
    tasksCompleted: 45,
    tasksAssigned: 48,
    efficiency: 93.8,
    rating: 4.8,
    lastEvaluation: '2024-01-01'
  },
  {
    id: 'S002',
    name: 'Мария Георгиева',
    tasksCompleted: 38,
    tasksAssigned: 40,
    efficiency: 95.0,
    rating: 4.9,
    lastEvaluation: '2024-01-01'
  },
  {
    id: 'S004',
    name: 'Елена Димитрова',
    tasksCompleted: 52,
    tasksAssigned: 55,
    efficiency: 94.5,
    rating: 4.7,
    lastEvaluation: '2024-01-01'
  }
]

interface StaffModuleProps {
  className?: string
}

export default function StaffModule({ className = '' }: StaffModuleProps) {
  const theme = 'dark'
  const [activeTab, setActiveTab] = useState<'overview' | 'schedule' | 'performance' | 'management'>('overview')
  const [selectedDepartment, setSelectedDepartment] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500'
      case 'on-leave': return 'bg-yellow-500'
      case 'sick': return 'bg-red-500'
      case 'vacation': return 'bg-blue-500'
      default: return 'bg-gray-500'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Активен'
      case 'on-leave': return 'В отпуск'
      case 'sick': return 'Болничен'
      case 'vacation': return 'Ваканция'
      default: return 'Неизвестен'
    }
  }

  const filteredStaff = staffMembers.filter(member => {
    const matchesDepartment = selectedDepartment === 'all' || member.department === selectedDepartment
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.position.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesDepartment && matchesSearch
  })

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Users className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-blue-400' : 'text-blue-600'}`} />
            <h3 className="text-lg font-semibold">Управление на персонал</h3>
          </div>
          <div className="flex items-center space-x-2">
            <button className={`px-3 py-1 rounded text-sm ${theme === 'dark' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
              <Plus className="w-4 h-4 inline mr-1" />
              Добави служител
            </button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'Преглед', icon: Users },
            { id: 'schedule', label: 'График', icon: Calendar },
            { id: 'performance', label: 'Ефективност', icon: Award },
            { id: 'management', label: 'Управление', icon: Clock }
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
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2 mb-2">
                  <Users className="w-4 h-4 text-blue-500" />
                  <span className="text-sm text-gray-500">Общо служители</span>
                </div>
                <div className="text-2xl font-bold">{staffMembers.length}</div>
                <div className="text-xs text-green-500">+2 този месец</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-500">Активни</span>
                </div>
                <div className="text-2xl font-bold">{staffMembers.filter(s => s.status === 'active').length}</div>
                <div className="text-xs text-blue-500">На работа</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm text-gray-500">В отпуск</span>
                </div>
                <div className="text-2xl font-bold">{staffMembers.filter(s => s.status === 'on-leave').length}</div>
                <div className="text-xs text-yellow-500">Временно отсъстващи</div>
              </div>

              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center space-x-2 mb-2">
                  <Award className="w-4 h-4 text-purple-500" />
                  <span className="text-sm text-gray-500">Средна ефективност</span>
                </div>
                <div className="text-2xl font-bold">94.1%</div>
                <div className="text-xs text-green-500">+1.2% от миналия месец</div>
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex items-center space-x-2">
                <Filter className="w-4 h-4 text-gray-400" />
                <select 
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                  className={`px-3 py-1 rounded border text-sm ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-gray-300'}`}
                >
                  <option value="all">Всички отдели</option>
                  <option value="Производство">Производство</option>
                  <option value="Качество">Качество</option>
                  <option value="Лозарство">Лозарство</option>
                  <option value="Логистика">Логистика</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <Search className="w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Търси служител..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`px-3 py-1 rounded border text-sm ${theme === 'dark' ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-400' : 'bg-white border-gray-300'}`}
                />
              </div>
            </div>

            {/* Staff List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredStaff.map((member) => (
                <div key={member.id} className={`p-4 rounded-lg border ${theme === 'dark' ? 'border-slate-600 bg-slate-700' : 'border-gray-200 bg-white'}`}>
                  <div className="flex items-start space-x-3">
                    <img 
                      src={member.avatar} 
                      alt={member.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-semibold">{member.name}</h4>
                        <div className={`w-3 h-3 rounded-full ${getStatusColor(member.status)}`}></div>
                      </div>
                      
                      <div className="text-sm text-gray-500 mb-2">{member.position}</div>
                      
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-3 h-3 text-gray-400" />
                          <span>{member.department}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-3 h-3 text-gray-400" />
                          <span>{member.shift}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Phone className="w-3 h-3 text-gray-400" />
                          <span>{member.phone}</span>
                        </div>
                      </div>

                      <div className="mt-3 p-2 rounded bg-gray-50 dark:bg-slate-600">
                        <div className="text-xs text-gray-500 mb-1">Текуща задача:</div>
                        <div className="text-sm">{member.currentTask}</div>
                      </div>

                      <div className="mt-2 flex flex-wrap gap-1">
                        {member.certifications.map((cert, index) => (
                          <span key={index} className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded">
                            {cert}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'schedule' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">Работен график - 15 Януари 2024</h4>
              <button className={`px-3 py-1 rounded text-sm ${theme === 'dark' ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-blue-500 text-white hover:bg-blue-600'}`}>
                Редактирай график
              </button>
            </div>

            {workSchedule[0].shifts.map((shift, index) => (
              <div key={index} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between mb-4">
                  <h5 className="font-semibold">{shift.type}</h5>
                  <span className="text-sm text-gray-500">{shift.time}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h6 className="text-sm font-medium mb-2">Служители ({shift.staff.length})</h6>
                    <div className="space-y-1">
                      {shift.staff.map((name, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm">{name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h6 className="text-sm font-medium mb-2">Задачи ({shift.tasks.length})</h6>
                    <div className="space-y-1">
                      {shift.tasks.map((task, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-blue-500" />
                          <span className="text-sm">{task}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'performance' && (
          <div className="space-y-4">
            {performanceData.map((member) => (
              <div key={member.id} className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold">{member.name}</h4>
                  <div className="flex items-center space-x-2">
                    <Award className="w-4 h-4 text-yellow-500" />
                    <span className="text-sm font-medium">{member.rating}/5.0</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-500">{member.tasksCompleted}</div>
                    <div className="text-sm text-gray-500">Завършени задачи</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-500">{member.tasksAssigned}</div>
                    <div className="text-sm text-gray-500">Възложени задачи</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-500">{member.efficiency}%</div>
                    <div className="text-sm text-gray-500">Ефективност</div>
                  </div>
                </div>

                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2 mb-2">
                  <div 
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${(member.tasksCompleted / member.tasksAssigned) * 100}%` }}
                  ></div>
                </div>
                <div className="text-xs text-gray-500">
                  Последна оценка: {member.lastEvaluation}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'management' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Quick Actions */}
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold mb-4">Бързи действия</h4>
                <div className="space-y-2">
                  <button className={`w-full p-2 rounded text-left text-sm ${theme === 'dark' ? 'bg-slate-600 hover:bg-slate-500' : 'bg-white hover:bg-gray-50'} border ${theme === 'dark' ? 'border-slate-500' : 'border-gray-200'}`}>
                    <Plus className="w-4 h-4 inline mr-2" />
                    Добави нов служител
                  </button>
                  <button className={`w-full p-2 rounded text-left text-sm ${theme === 'dark' ? 'bg-slate-600 hover:bg-slate-500' : 'bg-white hover:bg-gray-50'} border ${theme === 'dark' ? 'border-slate-500' : 'border-gray-200'}`}>
                    <Calendar className="w-4 h-4 inline mr-2" />
                    Планирай смени
                  </button>
                  <button className={`w-full p-2 rounded text-left text-sm ${theme === 'dark' ? 'bg-slate-600 hover:bg-slate-500' : 'bg-white hover:bg-gray-50'} border ${theme === 'dark' ? 'border-slate-500' : 'border-gray-200'}`}>
                    <Award className="w-4 h-4 inline mr-2" />
                    Направи оценка
                  </button>
                </div>
              </div>

              {/* Notifications */}
              <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
                <h4 className="font-semibold mb-4">Известия</h4>
                <div className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <AlertCircle className="w-4 h-4 text-yellow-500 mt-0.5" />
                    <div className="text-sm">
                      <div className="font-medium">Георги Стоянов</div>
                      <div className="text-gray-500">В отпуск до 25.01.2024</div>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-500 mt-0.5" />
                    <div className="text-sm">
                      <div className="font-medium">Мария Георгиева</div>
                      <div className="text-gray-500">Завърши всички задачи за днес</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}