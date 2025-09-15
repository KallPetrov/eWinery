import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  TrendingUp, 
  TrendingDown, 
  Grape, 
  MapPin, 
  Thermometer, 
  Target,
  Activity,
  Users,
  Calendar,
  Zap
} from 'lucide-react';

interface KPIModuleProps {
  maximized?: boolean;
}

const KPIModule = ({ maximized = false }: KPIModuleProps) => {
  const kpiData = [
    {
      title: 'Общ добив',
      value: '2,847 кг',
      change: '+12.5%',
      trend: 'up',
      icon: Grape,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      title: 'Активни парцели',
      value: '24',
      change: '+3 нови',
      trend: 'up',
      icon: MapPin,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      title: 'Средна температура',
      value: '26°C',
      change: '+2°C',
      trend: 'up',
      icon: Thermometer,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    },
    {
      title: 'Качествен индекс',
      value: '94%',
      change: '+5%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    {
      title: 'Активност днес',
      value: '18',
      change: '+6',
      trend: 'up',
      icon: Activity,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200'
    },
    {
      title: 'Работници',
      value: '12',
      change: 'стабилно',
      trend: 'stable',
      icon: Users,
      color: 'text-gray-600',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200'
    }
  ];

  const displayData = maximized ? kpiData : kpiData.slice(0, 4);

  return (
    <div className="h-full bg-white rounded-lg">
      <div className={`grid ${maximized ? 'grid-cols-3 gap-6' : 'grid-cols-2 gap-4'} h-full`}>
        {displayData.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <Card 
              key={index} 
              className={`${kpi.bgColor} ${kpi.borderColor} border-2 hover:shadow-lg transition-all duration-200 hover:scale-105`}
            >
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 rounded-lg bg-white shadow-sm`}>
                    <Icon className={`w-5 h-5 ${kpi.color}`} />
                  </div>
                  <Badge 
                    variant={kpi.trend === 'up' ? 'default' : 'secondary'}
                    className={`${
                      kpi.trend === 'up' 
                        ? 'bg-green-100 text-green-700 border-green-200' 
                        : 'bg-gray-100 text-gray-600 border-gray-200'
                    }`}
                  >
                    {kpi.trend === 'up' ? (
                      <TrendingUp className="w-3 h-3 mr-1" />
                    ) : kpi.trend === 'down' ? (
                      <TrendingDown className="w-3 h-3 mr-1" />
                    ) : (
                      <Activity className="w-3 h-3 mr-1" />
                    )}
                    {kpi.change}
                  </Badge>
                </div>
                
                <div>
                  <h3 className="text-sm font-medium text-gray-600 mb-1">{kpi.title}</h3>
                  <p className={`text-2xl font-bold ${kpi.color}`}>{kpi.value}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default KPIModule;