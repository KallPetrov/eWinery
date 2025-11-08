import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  TrendingUp, 
  Brain, 
  Calendar, 
  Target, 
  AlertCircle, 
  CheckCircle, 
  BarChart3, 
  LineChart as LineChartIcon, 
  Zap, 
  Cloud, 
  Droplets, 
  Sun,
  Download,
  RefreshCw
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

// AI Forecast data
const yieldForecast = [
  { month: 'Фев', actual: null, predicted: 0, confidence: 95 },
  { month: 'Мар', actual: null, predicted: 0, confidence: 95 },
  { month: 'Апр', actual: null, predicted: 120, confidence: 92 },
  { month: 'Май', actual: null, predicted: 450, confidence: 90 },
  { month: 'Юни', actual: null, predicted: 850, confidence: 88 },
  { month: 'Юли', actual: null, predicted: 1200, confidence: 85 },
  { month: 'Авг', actual: null, predicted: 2800, confidence: 82 },
  { month: 'Сеп', actual: 3200, predicted: 3200, confidence: 95 },
  { month: 'Окт', actual: 2800, predicted: 2900, confidence: 93 }
];

const salesForecast = [
  { month: 'Яну', actual: 95000, predicted: 98000, confidence: 94 },
  { month: 'Фев', actual: 110000, predicted: 108000, confidence: 93 },
  { month: 'Мар', actual: 125000, predicted: 122000, confidence: 92 },
  { month: 'Апр', actual: null, predicted: 145000, confidence: 88 },
  { month: 'Май', actual: null, predicted: 165000, confidence: 85 },
  { month: 'Юни', actual: null, predicted: 190000, confidence: 82 }
];

const weatherImpact = [
  { factor: 'Температура', impact: 85, trend: 'positive', prediction: '+2°C средно' },
  { factor: 'Валежи', impact: 72, trend: 'neutral', prediction: '450mm очаквани' },
  { factor: 'Слънчеви дни', impact: 90, trend: 'positive', prediction: '220 дни' },
  { factor: 'Влажност', impact: 68, trend: 'negative', prediction: '65% средна' }
];

const aiInsights = [
  {
    id: 1,
    type: 'opportunity',
    title: 'Оптимален момент за беритба',
    description: 'AI моделът препоръчва беритба между 15-20 септември за максимално качество',
    confidence: 92,
    impact: 'high'
  },
  {
    id: 2,
    type: 'warning',
    title: 'Риск от суша',
    description: 'Прогнозира се намалени валежи през юли. Препоръчва се допълнително напояване',
    confidence: 85,
    impact: 'medium'
  },
  {
    id: 3,
    type: 'info',
    title: 'Пазарна тенденция',
    description: 'Очаква се 15% ръст в търсенето на червени вина през Q4',
    confidence: 78,
    impact: 'medium'
  }
];

const scenarios = [
  { name: 'Оптимистичен', yield: 3500, revenue: 245000, probability: 25, color: '#10b981' },
  { name: 'Базов', yield: 3200, revenue: 210000, probability: 50, color: '#3b82f6' },
  { name: 'Песимистичен', yield: 2800, revenue: 175000, probability: 25, color: '#ef4444' }
];

export default function ForecastModule() {
  const [activeTab, setActiveTab] = useState('yield');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 2000);
  };

  return (
    <div className="space-y-6 bg-slate-900 p-6 rounded-lg">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">AI Прогнози</h2>
            <p className="text-slate-400">Интелигентни прогнози за добив и продажби</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={handleRefresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Обнови
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Експорт
          </Button>
        </div>
      </div>

      {/* AI Insights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {aiInsights.map((insight) => (
          <Card key={insight.id} className="bg-slate-800 border-slate-700">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${
                  insight.type === 'opportunity' ? 'bg-green-500/20' :
                  insight.type === 'warning' ? 'bg-yellow-500/20' :
                  'bg-blue-500/20'
                }`}>
                  {insight.type === 'opportunity' ? <CheckCircle className="w-5 h-5 text-green-400" /> :
                   insight.type === 'warning' ? <AlertCircle className="w-5 h-5 text-yellow-400" /> :
                   <Zap className="w-5 h-5 text-blue-400" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-white">{insight.title}</h3>
                    <Badge variant="outline" className="text-xs">
                      {insight.confidence}%
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-400">{insight.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Forecast Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-3 bg-slate-800">
          <TabsTrigger value="yield">
            <Target className="w-4 h-4 mr-2" />
            Добив
          </TabsTrigger>
          <TabsTrigger value="sales">
            <TrendingUp className="w-4 h-4 mr-2" />
            Продажби
          </TabsTrigger>
          <TabsTrigger value="weather">
            <Cloud className="w-4 h-4 mr-2" />
            Климат
          </TabsTrigger>
        </TabsList>

        {/* Yield Forecast */}
        <TabsContent value="yield" className="space-y-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Прогноза за добив 2024
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={yieldForecast}>
                  <defs>
                    <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                    labelStyle={{ color: '#f1f5f9' }}
                  />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="#8b5cf6" 
                    fillOpacity={1} 
                    fill="url(#colorPredicted)"
                    name="Прогноза (кг)"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="Реален (кг)"
                    dot={{ fill: '#10b981', r: 4 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Scenarios */}
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white">Сценарии за добив</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {scenarios.map((scenario) => (
                  <div key={scenario.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-white font-medium">{scenario.name}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-slate-400">{scenario.yield} кг</span>
                        <span className="text-slate-400">{scenario.revenue.toLocaleString()} лв</span>
                        <Badge variant="outline">{scenario.probability}%</Badge>
                      </div>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full transition-all"
                        style={{ 
                          width: `${scenario.probability * 2}%`,
                          backgroundColor: scenario.color
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Sales Forecast */}
        <TabsContent value="sales" className="space-y-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <LineChartIcon className="w-5 h-5" />
                Прогноза за продажби
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={salesForecast}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                    labelStyle={{ color: '#f1f5f9' }}
                  />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="actual" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="Реални (лв)"
                    dot={{ fill: '#10b981', r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="predicted" 
                    stroke="#8b5cf6" 
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    name="Прогноза (лв)"
                    dot={{ fill: '#8b5cf6', r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Weather Impact */}
        <TabsContent value="weather" className="space-y-6">
          <Card className="bg-slate-800 border-slate-700">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Cloud className="w-5 h-5" />
                Климатично влияние
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {weatherImpact.map((item) => (
                  <div key={item.factor} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {item.factor === 'Температура' && <Sun className="w-4 h-4 text-orange-400" />}
                        {item.factor === 'Валежи' && <Droplets className="w-4 h-4 text-blue-400" />}
                        {item.factor === 'Слънчеви дни' && <Sun className="w-4 h-4 text-yellow-400" />}
                        {item.factor === 'Влажност' && <Cloud className="w-4 h-4 text-slate-400" />}
                        <span className="text-white font-medium">{item.factor}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-slate-400 text-sm">{item.prediction}</span>
                        <Badge 
                          variant="outline"
                          className={
                            item.trend === 'positive' ? 'border-green-500 text-green-400' :
                            item.trend === 'negative' ? 'border-red-500 text-red-400' :
                            'border-slate-500 text-slate-400'
                          }
                        >
                          {item.impact}%
                        </Badge>
                      </div>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all ${
                          item.trend === 'positive' ? 'bg-green-500' :
                          item.trend === 'negative' ? 'bg-red-500' :
                          'bg-slate-500'
                        }`}
                        style={{ width: `${item.impact}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}