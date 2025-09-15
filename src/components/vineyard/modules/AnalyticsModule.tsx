import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart as PieChartIcon, 
  Calendar,
  Filter,
  Download,
  Grape,
  Target,
  Activity
} from 'lucide-react';

interface AnalyticsModuleProps {
  maximized?: boolean;
}

const AnalyticsModule = ({ maximized = false }: AnalyticsModuleProps) => {
  const [activeChart, setActiveChart] = useState<'yield' | 'varieties' | 'quality'>('yield');
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  const yieldData = [
    { month: 'Май', yield: 2.1, target: 2.5, efficiency: 84 },
    { month: 'Юни', yield: 3.2, target: 3.0, efficiency: 107 },
    { month: 'Юли', yield: 4.8, target: 4.5, efficiency: 107 },
    { month: 'Авг', yield: 6.2, target: 6.0, efficiency: 103 },
    { month: 'Сеп', yield: 8.1, target: 7.8, efficiency: 104 },
    { month: 'Окт', yield: 5.4, target: 5.2, efficiency: 104 }
  ];

  const varietyData = [
    { name: 'Мерло', value: 35, color: '#8B5CF6', area: '8.5 ха' },
    { name: 'Каберне Совиньон', value: 28, color: '#06B6D4', area: '6.8 ха' },
    { name: 'Шардоне', value: 22, color: '#10B981', area: '5.3 ха' },
    { name: 'Пино Ноар', value: 15, color: '#F59E0B', area: '3.6 ха' }
  ];

  const qualityTrends = [
    { parameter: 'Захар', current: 23.5, optimal: 24, trend: 'up', change: '+0.8' },
    { parameter: 'Киселинност', current: 6.2, optimal: 6.5, trend: 'up', change: '+0.3' },
    { parameter: 'pH', current: 3.4, optimal: 3.5, trend: 'stable', change: '0.0' },
    { parameter: 'Танини', current: 2.8, optimal: 3.0, trend: 'up', change: '+0.2' }
  ];

  const chartTypes = [
    { id: 'yield', label: 'Добив', icon: BarChart3 },
    { id: 'varieties', label: 'Сортове', icon: PieChartIcon },
    { id: 'quality', label: 'Качество', icon: Target }
  ];

  return (
    <div className="h-full bg-white rounded-lg p-4 overflow-hidden">
      {/* Controls */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex space-x-2">
          {chartTypes.map((chart) => {
            const Icon = chart.icon;
            return (
              <Button
                key={chart.id}
                variant={activeChart === chart.id ? 'default' : 'outline'}
                size="sm"
                onClick={() => setActiveChart(chart.id as any)}
                className="flex items-center space-x-1"
              >
                <Icon className="w-4 h-4" />
                <span>{chart.label}</span>
              </Button>
            );
          })}
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-1" />
            Филтри
          </Button>
          {maximized && (
            <Button variant="outline" size="sm">
              <Download className="w-4 h-4 mr-1" />
              Експорт
            </Button>
          )}
        </div>
      </div>

      {/* Chart Content */}
      <div className="flex-1">
        {activeChart === 'yield' && (
          <div className="h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800 flex items-center">
                <BarChart3 className="w-5 h-5 mr-2 text-green-500" />
                Анализ на добива
              </h3>
              <div className="flex space-x-1">
                {['week', 'month', 'year'].map((range) => (
                  <Button
                    key={range}
                    variant={timeRange === range ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setTimeRange(range as any)}
                    className="text-xs px-2 py-1"
                  >
                    {range === 'week' ? 'Седмица' : range === 'month' ? 'Месец' : 'Година'}
                  </Button>
                ))}
              </div>
            </div>

            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yieldData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" stroke="#666" fontSize={12} />
                  <YAxis stroke="#666" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }} 
                  />
                  <Bar dataKey="yield" fill="#10b981" name="Реален добив (т)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="target" fill="#e5e7eb" name="Планиран добив (т)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {maximized && (
              <div className="mt-4 grid grid-cols-3 gap-4">
                {yieldData.slice(-3).map((data, index) => (
                  <div key={index} className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">{data.month}</span>
                      <Badge 
                        variant={data.efficiency >= 100 ? 'default' : 'secondary'}
                        className={data.efficiency >= 100 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}
                      >
                        {data.efficiency}%
                      </Badge>
                    </div>
                    <div className="text-xs text-gray-600">
                      <p>Реален: {data.yield}т</p>
                      <p>Планиран: {data.target}т</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeChart === 'varieties' && (
          <div className="h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800 flex items-center">
                <PieChartIcon className="w-5 h-5 mr-2 text-purple-500" />
                Разпределение на сортове
              </h3>
            </div>

            <div className="flex items-center h-64">
              <div className="w-1/2">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={varietyData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {varietyData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, 'Дял']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="w-1/2 space-y-3">
                {varietyData.map((variety, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: variety.color }}
                      ></div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{variety.name}</p>
                        <p className="text-xs text-gray-600">{variety.area}</p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{variety.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeChart === 'quality' && (
          <div className="h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800 flex items-center">
                <Target className="w-5 h-5 mr-2 text-red-500" />
                Качествени показатели
              </h3>
            </div>

            <div className="space-y-4">
              {qualityTrends.map((param, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <span className="font-medium text-gray-800">{param.parameter}</span>
                      <Badge 
                        variant={param.trend === 'up' ? 'default' : 'secondary'}
                        className={`text-xs ${
                          param.trend === 'up' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {param.trend === 'up' ? (
                          <TrendingUp className="w-3 h-3 mr-1" />
                        ) : (
                          <Activity className="w-3 h-3 mr-1" />
                        )}
                        {param.change}
                      </Badge>
                    </div>
                    <span className="text-sm text-gray-600">
                      {param.current} / {param.optimal}
                    </span>
                  </div>
                  
                  <Progress 
                    value={(param.current / param.optimal) * 100} 
                    className="h-2 mb-2"
                  />
                  
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Текуща стойност</span>
                    <span className={
                      param.current >= param.optimal * 0.9 
                        ? "text-green-600" 
                        : "text-orange-600"
                    }>
                      {param.current >= param.optimal * 0.9 ? "В норма" : "Под нормата"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnalyticsModule;