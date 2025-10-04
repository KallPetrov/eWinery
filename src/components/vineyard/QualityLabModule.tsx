import React, { useState } from 'react'
import { Beaker, TrendingUp, AlertCircle, CheckCircle, FileText, Calendar, Target, Award, Droplet } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

// Mock lab analysis data
const labTests = [
  {
    id: 'LAB001',
    date: '2024-01-15',
    batch: 'B2024-001',
    variety: 'Каберне Совиньон',
    type: 'Химичен анализ',
    status: 'completed',
    results: {
      alcohol: 13.5,
      sugar: 2.1,
      acidity: 5.8,
      pH: 3.45,
      sulfites: 85,
      tannins: 2.8
    },
    quality: 'excellent',
    notes: 'Отлични показатели, готово за бутилиране'
  },
  {
    id: 'LAB002',
    date: '2024-01-14',
    batch: 'B2024-002',
    variety: 'Мерло',
    type: 'Микробиологичен',
    status: 'completed',
    results: {
      alcohol: 12.8,
      sugar: 3.2,
      acidity: 6.1,
      pH: 3.52,
      sulfites: 92,
      tannins: 2.3
    },
    quality: 'good',
    notes: 'Добри показатели, препоръчва се допълнително отлежаване'
  },
  {
    id: 'LAB003',
    date: '2024-01-13',
    batch: 'B2024-003',
    variety: 'Шардоне',
    type: 'Химичен анализ',
    status: 'in-progress',
    results: {
      alcohol: 13.2,
      sugar: 1.8,
      acidity: 5.5,
      pH: 3.38,
      sulfites: 78,
      tannins: 1.5
    },
    quality: 'excellent',
    notes: 'Анализ в процес'
  },
  {
    id: 'LAB004',
    date: '2024-01-12',
    batch: 'B2024-004',
    variety: 'Каберне Совиньон',
    type: 'Органолептичен',
    status: 'completed',
    results: {
      alcohol: 14.1,
      sugar: 2.5,
      acidity: 6.3,
      pH: 3.48,
      sulfites: 95,
      tannins: 3.1
    },
    quality: 'good',
    notes: 'Високо съдържание на алкохол, балансирани танини'
  }
]

const qualityTrends = [
  { month: 'Авг', alcohol: 13.2, acidity: 5.9, pH: 3.42, quality: 85 },
  { month: 'Сеп', alcohol: 13.5, acidity: 6.0, pH: 3.45, quality: 88 },
  { month: 'Окт', alcohol: 13.8, acidity: 6.1, pH: 3.48, quality: 90 },
  { month: 'Ное', alcohol: 13.6, acidity: 5.8, pH: 3.44, quality: 87 },
  { month: 'Дек', alcohol: 13.9, acidity: 6.2, pH: 3.50, quality: 92 },
  { month: 'Яну', alcohol: 13.7, acidity: 6.0, pH: 3.46, quality: 89 }
]

const qualityStandards = {
  alcohol: { min: 12.0, max: 14.5, optimal: 13.5, unit: '% vol' },
  sugar: { min: 0, max: 4.0, optimal: 2.0, unit: 'g/L' },
  acidity: { min: 5.0, max: 7.0, optimal: 6.0, unit: 'g/L' },
  pH: { min: 3.2, max: 3.6, optimal: 3.45, unit: '' },
  sulfites: { min: 50, max: 150, optimal: 100, unit: 'mg/L' },
  tannins: { min: 1.5, max: 3.5, optimal: 2.5, unit: 'g/L' }
}

const tastingNotes = [
  {
    id: 'TN001',
    date: '2024-01-15',
    batch: 'B2024-001',
    variety: 'Каберне Совиньон',
    taster: 'Иван Петров',
    scores: {
      appearance: 9.2,
      aroma: 9.0,
      taste: 9.3,
      finish: 9.1,
      overall: 9.2
    },
    notes: 'Дълбок рубинен цвят, богат аромат на черни плодове, балансиран вкус с меки танини',
    rating: 'excellent'
  },
  {
    id: 'TN002',
    date: '2024-01-14',
    batch: 'B2024-002',
    variety: 'Мерло',
    taster: 'Мария Иванова',
    scores: {
      appearance: 8.8,
      aroma: 8.5,
      taste: 8.7,
      finish: 8.6,
      overall: 8.7
    },
    notes: 'Ярък червен цвят, фруктов аромат, мека структура',
    rating: 'good'
  }
]

const certifications = [
  {
    name: 'ISO 9001',
    status: 'active',
    validUntil: '2025-06-30',
    description: 'Система за управление на качеството'
  },
  {
    name: 'Био сертификат',
    status: 'active',
    validUntil: '2024-12-31',
    description: 'Биологично производство'
  },
  {
    name: 'PDO',
    status: 'pending',
    validUntil: '2024-08-15',
    description: 'Защитено наименование за произход'
  }
]

interface QualityLabModuleProps {
  className?: string
}

export default function QualityLabModule({ className = '' }: QualityLabModuleProps) {
  const theme = 'dark'
  const [activeTab, setActiveTab] = useState<'tests' | 'trends' | 'tasting' | 'certifications'>('tests')
  const [selectedTest, setSelectedTest] = useState<string | null>(null)

  const completedTests = labTests.filter(t => t.status === 'completed').length
  const excellentQuality = labTests.filter(t => t.quality === 'excellent').length

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Beaker className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-cyan-400' : 'text-cyan-600'}`} />
            <h3 className="text-lg font-semibold">Лабораторни анализи и качество</h3>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-sm">
              <span className="text-gray-500">Завършени тестове: </span>
              <span className="font-bold text-cyan-500">{completedTests}/{labTests.length}</span>
            </div>
            <div className="flex items-center space-x-2 text-green-500">
              <Award className="w-4 h-4" />
              <span className="text-sm">{excellentQuality} отлични</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <div className="flex space-x-2 overflow-x-auto">
          {[
            { id: 'tests', label: 'Анализи', icon: Beaker },
            { id: 'trends', label: 'Тенденции', icon: TrendingUp },
            { id: 'tasting', label: 'Дегустации', icon: Droplet },
            { id: 'certifications', label: 'Сертификати', icon: Award }
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg flex items-center space-x-2 text-sm transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? theme === 'dark' ? 'bg-cyan-600 text-white' : 'bg-cyan-500 text-white'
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
        {activeTab === 'tests' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">Лабораторни тестове</h4>
              <button className={`px-3 py-1 rounded text-sm ${theme === 'dark' ? 'bg-cyan-600 text-white hover:bg-cyan-700' : 'bg-cyan-500 text-white hover:bg-cyan-600'}`}>
                + Нов тест
              </button>
            </div>

            <div className="space-y-3">
              {labTests.map((test) => (
                <div 
                  key={test.id}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    selectedTest === test.id
                      ? theme === 'dark' ? 'border-cyan-500 bg-slate-700' : 'border-cyan-500 bg-cyan-50'
                      : theme === 'dark' ? 'border-slate-600 bg-slate-700 hover:border-slate-500' : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedTest(test.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h5 className="font-semibold">{test.batch}</h5>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          test.status === 'completed' ? 'bg-green-500/20 text-green-500' :
                          'bg-yellow-500/20 text-yellow-500'
                        }`}>
                          {test.status === 'completed' ? 'Завършен' : 'В процес'}
                        </span>
                      </div>
                      <div className="text-sm text-gray-500 space-x-2">
                        <span>{test.variety}</span>
                        <span>•</span>
                        <span>{test.type}</span>
                        <span>•</span>
                        <span>{test.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {test.quality === 'excellent' ? (
                        <Award className="w-5 h-5 text-yellow-500" />
                      ) : (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                  </div>

                  {/* Test Results */}
                  <div className="grid grid-cols-3 gap-3 mb-3">
                    <div className={`p-2 rounded ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'}`}>
                      <div className="text-xs text-gray-500 mb-1">Алкохол</div>
                      <div className="font-semibold">{test.results.alcohol}% vol</div>
                    </div>
                    <div className={`p-2 rounded ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'}`}>
                      <div className="text-xs text-gray-500 mb-1">Киселинност</div>
                      <div className="font-semibold">{test.results.acidity} g/L</div>
                    </div>
                    <div className={`p-2 rounded ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'}`}>
                      <div className="text-xs text-gray-500 mb-1">pH</div>
                      <div className="font-semibold">{test.results.pH}</div>
                    </div>
                    <div className={`p-2 rounded ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'}`}>
                      <div className="text-xs text-gray-500 mb-1">Захар</div>
                      <div className="font-semibold">{test.results.sugar} g/L</div>
                    </div>
                    <div className={`p-2 rounded ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'}`}>
                      <div className="text-xs text-gray-500 mb-1">Сулфити</div>
                      <div className="font-semibold">{test.results.sulfites} mg/L</div>
                    </div>
                    <div className={`p-2 rounded ${theme === 'dark' ? 'bg-slate-600' : 'bg-gray-100'}`}>
                      <div className="text-xs text-gray-500 mb-1">Танини</div>
                      <div className="font-semibold">{test.results.tannins} g/L</div>
                    </div>
                  </div>

                  <div className="text-sm text-gray-500 italic">
                    {test.notes}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'trends' && (
          <div className="space-y-6">
            <h4 className="font-semibold">Тенденции в качеството</h4>

            {/* Quality Trends Chart */}
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h5 className="font-semibold mb-4">Показатели за качество (6 месеца)</h5>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={qualityTrends}>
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
                    <Line type="monotone" dataKey="alcohol" stroke="#8B5CF6" strokeWidth={2} name="Алкохол (%)" />
                    <Line type="monotone" dataKey="acidity" stroke="#10B981" strokeWidth={2} name="Киселинност (g/L)" />
                    <Line type="monotone" dataKey="quality" stroke="#F59E0B" strokeWidth={2} name="Качество (%)" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Quality Standards Comparison */}
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h5 className="font-semibold mb-4">Спрямо стандарти</h5>
              <div className="space-y-4">
                {Object.entries(qualityStandards).map(([key, standard]) => {
                  const latestTest = labTests[0]
                  const value = latestTest.results[key as keyof typeof latestTest.results]
                  const percentage = ((value - standard.min) / (standard.max - standard.min)) * 100
                  const isOptimal = Math.abs(value - standard.optimal) / standard.optimal < 0.1

                  return (
                    <div key={key}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm capitalize">{key === 'alcohol' ? 'Алкохол' : key === 'sugar' ? 'Захар' : key === 'acidity' ? 'Киселинност' : key === 'pH' ? 'pH' : key === 'sulfites' ? 'Сулфити' : 'Танини'}</span>
                        <div className="flex items-center space-x-2">
                          <span className="font-semibold">{value} {standard.unit}</span>
                          {isOptimal && <CheckCircle className="w-4 h-4 text-green-500" />}
                        </div>
                      </div>
                      <div className="relative w-full bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                        <div 
                          className={`h-3 rounded-full ${isOptimal ? 'bg-green-500' : 'bg-yellow-500'}`}
                          style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
                        ></div>
                        <div 
                          className="absolute top-0 w-1 h-3 bg-blue-500"
                          style={{ left: `${((standard.optimal - standard.min) / (standard.max - standard.min)) * 100}%` }}
                        ></div>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500 mt-1">
                        <span>Min: {standard.min}</span>
                        <span>Оптимално: {standard.optimal}</span>
                        <span>Max: {standard.max}</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'tasting' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h4 className="font-semibold">Дегустационни бележки</h4>
              <button className={`px-3 py-1 rounded text-sm ${theme === 'dark' ? 'bg-cyan-600 text-white hover:bg-cyan-700' : 'bg-cyan-500 text-white hover:bg-cyan-600'}`}>
                + Нова дегустация
              </button>
            </div>

            <div className="space-y-4">
              {tastingNotes.map((note) => (
                <div 
                  key={note.id}
                  className={`p-4 rounded-lg border ${theme === 'dark' ? 'border-slate-600 bg-slate-700' : 'border-gray-200 bg-white'}`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h5 className="font-semibold mb-1">{note.batch} - {note.variety}</h5>
                      <div className="text-sm text-gray-500">
                        <span>{note.taster}</span>
                        <span className="mx-2">•</span>
                        <span>{note.date}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-cyan-500">{note.scores.overall}</div>
                      <div className="text-xs text-gray-500">Обща оценка</div>
                    </div>
                  </div>

                  {/* Radar Chart */}
                  <div className="h-48 mb-4">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={[
                        { category: 'Вид', value: note.scores.appearance },
                        { category: 'Аромат', value: note.scores.aroma },
                        { category: 'Вкус', value: note.scores.taste },
                        { category: 'Финал', value: note.scores.finish }
                      ]}>
                        <PolarGrid stroke={theme === 'dark' ? '#374151' : '#e5e7eb'} />
                        <PolarAngleAxis dataKey="category" stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                        <PolarRadiusAxis angle={90} domain={[0, 10]} stroke={theme === 'dark' ? '#9CA3AF' : '#6B7280'} />
                        <Radar dataKey="value" stroke="#06B6D4" fill="#06B6D4" fillOpacity={0.5} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="text-sm text-gray-500 italic">
                    "{note.notes}"
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'certifications' && (
          <div className="space-y-6">
            <h4 className="font-semibold">Сертификати и стандарти</h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {certifications.map((cert) => (
                <div 
                  key={cert.name}
                  className={`p-4 rounded-lg border ${theme === 'dark' ? 'border-slate-600 bg-slate-700' : 'border-gray-200 bg-white'}`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h5 className="font-semibold mb-1">{cert.name}</h5>
                      <p className="text-sm text-gray-500">{cert.description}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      cert.status === 'active' ? 'bg-green-500/20 text-green-500' :
                      'bg-yellow-500/20 text-yellow-500'
                    }`}>
                      {cert.status === 'active' ? 'Активен' : 'В процес'}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />
                    <span>Валиден до: {cert.validUntil}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Quality Metrics Summary */}
            <div className={`p-4 rounded-lg ${theme === 'dark' ? 'bg-slate-700' : 'bg-gray-50'}`}>
              <h5 className="font-semibold mb-4">Обобщение на качеството</h5>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-500">{excellentQuality}</div>
                  <div className="text-sm text-gray-500">Отлични партиди</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-cyan-500">{completedTests}</div>
                  <div className="text-sm text-gray-500">Завършени анализи</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-500">{certifications.filter(c => c.status === 'active').length}</div>
                  <div className="text-sm text-gray-500">Активни сертификати</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}