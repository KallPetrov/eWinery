import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Target, 
  Beaker, 
  TrendingUp, 
  TrendingDown, 
  AlertCircle,
  CheckCircle,
  Clock,
  Calendar,
  Filter,
  Plus
} from 'lucide-react';

interface QualityModuleProps {
  maximized?: boolean;
}

const QualityModule = ({ maximized = false }: QualityModuleProps) => {
  const [selectedTest, setSelectedTest] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'current' | 'history'>('current');

  const qualityTests = [
    {
      id: 1,
      parameter: 'Захар (°Brix)',
      current: 23.5,
      optimal: 24.0,
      status: 'good',
      trend: 'up',
      change: '+0.8',
      lastTest: '2 часа',
      parcel: 'Парцел Север'
    },
    {
      id: 2,
      parameter: 'Киселинност (g/L)',
      current: 6.2,
      optimal: 6.5,
      status: 'warning',
      trend: 'down',
      change: '-0.2',
      lastTest: '4 часа',
      parcel: 'Парцел Изток'
    },
    {
      id: 3,
      parameter: 'pH',
      current: 3.4,
      optimal: 3.5,
      status: 'good',
      trend: 'stable',
      change: '0.0',
      lastTest: '1 ден',
      parcel: 'Парцел Юг'
    },
    {
      id: 4,
      parameter: 'Танини (g/L)',
      current: 2.8,
      optimal: 3.0,
      status: 'warning',
      trend: 'up',
      change: '+0.1',
      lastTest: '6 часа',
      parcel: 'Парцел Запад'
    },
    {
      id: 5,
      parameter: 'Алкохол (%)',
      current: 12.5,
      optimal: 13.0,
      status: 'good',
      trend: 'up',
      change: '+0.3',
      lastTest: '12 часа',
      parcel: 'Парцел Север'
    }
  ];

  const recentAnalyses = [
    { date: '15.09.2024', parcel: 'Парцел Север', tests: 5, status: 'completed', quality: 94 },
    { date: '14.09.2024', parcel: 'Парцел Изток', tests: 4, status: 'completed', quality: 87 },
    { date: '13.09.2024', parcel: 'Парцел Юг', tests: 5, status: 'pending', quality: null },
    { date: '12.09.2024', parcel: 'Парцел Запад', tests: 3, status: 'completed', quality: 91 }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'good': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning': return <AlertCircle className="w-4 h-4 text-orange-500" />;
      case 'critical': return <AlertCircle className="w-4 h-4 text-red-500" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'bg-green-50 border-green-200 text-green-800';
      case 'warning': return 'bg-orange-50 border-orange-200 text-orange-800';
      case 'critical': return 'bg-red-50 border-red-200 text-red-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-3 h-3 text-green-500" />;
      case 'down': return <TrendingDown className="w-3 h-3 text-red-500" />;
      default: return <div className="w-3 h-3 bg-gray-400 rounded-full"></div>;
    }
  };

  const displayTests = maximized ? qualityTests : qualityTests.slice(0, 3);

  return (
    <div className="h-full bg-gradient-to-br from-red-50 to-pink-50 rounded-lg p-4 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <Button
              variant={viewMode === 'current' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('current')}
              className="text-xs"
            >
              Текущи
            </Button>
            <Button
              variant={viewMode === 'history' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('history')}
              className="text-xs"
            >
              История
            </Button>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4 mr-1" />
            Филтри
          </Button>
          <Button variant="outline" size="sm" className="bg-red-500 text-white border-red-500 hover:bg-red-600">
            <Plus className="w-4 h-4 mr-1" />
            Нов тест
          </Button>
        </div>
      </div>

      {viewMode === 'current' ? (
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-800 flex items-center mb-3">
            <Target className="w-5 h-5 mr-2 text-red-500" />
            Качествени показатели
          </h3>

          {displayTests.map((test) => (
            <div
              key={test.id}
              className={`bg-white/80 backdrop-blur-sm rounded-lg p-4 border-2 cursor-pointer transition-all hover:shadow-lg ${
                selectedTest === test.id ? 'ring-2 ring-red-400 ring-opacity-50' : ''
              } ${getStatusColor(test.status)}`}
              onClick={() => setSelectedTest(selectedTest === test.id ? null : test.id)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(test.status)}
                  <div>
                    <h4 className="font-medium text-gray-800 text-sm">{test.parameter}</h4>
                    <p className="text-xs text-gray-600">{test.parcel}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Badge 
                    variant="outline" 
                    className="text-xs flex items-center space-x-1"
                  >
                    {getTrendIcon(test.trend)}
                    <span>{test.change}</span>
                  </Badge>
                  <span className="text-sm font-semibold text-gray-700">
                    {test.current} / {test.optimal}
                  </span>
                </div>
              </div>

              <div className="mb-2">
                <Progress 
                  value={(test.current / test.optimal) * 100} 
                  className="h-2"
                />
              </div>

              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>Последен тест: {test.lastTest}</span>
                <span className={
                  test.current >= test.optimal * 0.9 
                    ? "text-green-600 font-medium" 
                    : test.current >= test.optimal * 0.8
                    ? "text-orange-600 font-medium"
                    : "text-red-600 font-medium"
                }>
                  {test.current >= test.optimal * 0.9 
                    ? "Отлично" 
                    : test.current >= test.optimal * 0.8
                    ? "Добро"
                    : "Внимание"}
                </span>
              </div>

              {selectedTest === test.id && maximized && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div>
                      <p className="font-medium text-gray-700">Детайли:</p>
                      <p className="text-gray-600">Метод: Спектрометрия</p>
                      <p className="text-gray-600">Точност: ±0.1</p>
                    </div>
                    <div>
                      <p className="font-medium text-gray-700">Препоръки:</p>
                      <p className="text-gray-600">
                        {test.status === 'warning' 
                          ? 'Проследяване на развитието' 
                          : 'Продължаване на текущия режим'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          <h3 className="font-semibold text-gray-800 flex items-center mb-3">
            <Calendar className="w-5 h-5 mr-2 text-red-500" />
            История на анализите
          </h3>

          {recentAnalyses.map((analysis, index) => (
            <div
              key={index}
              className="bg-white/80 backdrop-blur-sm rounded-lg p-4 border border-white/20 hover:shadow-lg transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <Beaker className="w-4 h-4 text-red-500" />
                  <div>
                    <h4 className="font-medium text-gray-800 text-sm">{analysis.parcel}</h4>
                    <p className="text-xs text-gray-600">{analysis.date}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Badge 
                    variant={analysis.status === 'completed' ? 'default' : 'secondary'}
                    className={`text-xs ${
                      analysis.status === 'completed' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-orange-100 text-orange-700'
                    }`}
                  >
                    {analysis.status === 'completed' ? 'Завършен' : 'В процес'}
                  </Badge>
                  
                  {analysis.quality && (
                    <span className="text-sm font-semibold text-gray-700">
                      {analysis.quality}%
                    </span>
                  )}
                </div>
              </div>

              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>{analysis.tests} теста</span>
                {analysis.quality && (
                  <span className={
                    analysis.quality >= 90 
                      ? "text-green-600 font-medium" 
                      : analysis.quality >= 80
                      ? "text-orange-600 font-medium"
                      : "text-red-600 font-medium"
                  }>
                    {analysis.quality >= 90 
                      ? "Отлично качество" 
                      : analysis.quality >= 80
                      ? "Добро качество"
                      : "Нужно внимание"}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QualityModule;