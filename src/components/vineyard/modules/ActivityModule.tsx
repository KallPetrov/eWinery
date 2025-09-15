import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { 
  Activity, 
  Clock, 
  User, 
  MapPin, 
  Beaker, 
  Droplets, 
  AlertTriangle,
  CheckCircle,
  Eye,
  Filter,
  Calendar
} from 'lucide-react';

interface ActivityModuleProps {
  maximized?: boolean;
}

const ActivityModule = ({ maximized = false }: ActivityModuleProps) => {
  const [filter, setFilter] = useState<'all' | 'alerts' | 'tests' | 'work'>('all');

  const activities = [
    {
      id: 1,
      type: 'test',
      title: 'Нов лабораторен анализ',
      description: 'Завършен анализ на захарно съдържание',
      location: 'Парцел Север',
      time: 'преди 2 часа',
      status: 'completed',
      user: 'Д-р Петров',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=petrov',
      priority: 'normal'
    },
    {
      id: 2,
      type: 'alert',
      title: 'Метеорологично предупреждение',
      description: 'Очакват се силни валежи в следващите 24 часа',
      location: 'Всички парцели',
      time: 'преди 4 часа',
      status: 'active',
      user: 'Система',
      avatar: null,
      priority: 'high'
    },
    {
      id: 3,
      type: 'work',
      title: 'Завършен гроздобер',
      description: 'Прибрани 850 кг грозде от източния парцел',
      location: 'Парцел Изток',
      time: 'преди 1 ден',
      status: 'completed',
      user: 'Екип 1',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=team1',
      priority: 'normal'
    },
    {
      id: 4,
      type: 'irrigation',
      title: 'Планирано напояване',
      description: 'Автоматично напояване активирано за 45 минути',
      location: 'Парцел Юг',
      time: 'преди 2 дни',
      status: 'completed',
      user: 'Автоматика',
      avatar: null,
      priority: 'low'
    },
    {
      id: 5,
      type: 'test',
      title: 'pH анализ',
      description: 'Измерване на киселинност в различни зони',
      location: 'Парцел Запад',
      time: 'преди 3 дни',
      status: 'pending',
      user: 'Лаборатория',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lab',
      priority: 'normal'
    },
    {
      id: 6,
      type: 'alert',
      title: 'Ниска влажност',
      description: 'Влажността в северния парцел е под оптималната',
      location: 'Парцел Север',
      time: 'преди 4 дни',
      status: 'resolved',
      user: 'Сензори',
      avatar: null,
      priority: 'medium'
    }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'test': return <Beaker className="w-4 h-4 text-purple-500" />;
      case 'alert': return <AlertTriangle className="w-4 h-4 text-orange-500" />;
      case 'work': return <User className="w-4 h-4 text-green-500" />;
      case 'irrigation': return <Droplets className="w-4 h-4 text-blue-500" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700 border-green-200';
      case 'active': return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'resolved': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Завършено';
      case 'active': return 'Активно';
      case 'pending': return 'В процес';
      case 'resolved': return 'Решено';
      default: return 'Неизвестно';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-orange-500';
      case 'normal': return 'border-l-blue-500';
      case 'low': return 'border-l-gray-500';
      default: return 'border-l-gray-300';
    }
  };

  const filteredActivities = activities.filter(activity => {
    if (filter === 'all') return true;
    if (filter === 'alerts') return activity.type === 'alert';
    if (filter === 'tests') return activity.type === 'test';
    if (filter === 'work') return activity.type === 'work' || activity.type === 'irrigation';
    return true;
  });

  const displayActivities = maximized ? filteredActivities : filteredActivities.slice(0, 4);

  return (
    <div className="h-full bg-gradient-to-br from-indigo-50 to-purple-50 rounded-lg p-4 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800 flex items-center">
          <Activity className="w-5 h-5 mr-2 text-indigo-500" />
          Последна активност
        </h3>

        <div className="flex items-center space-x-2">
          {maximized && (
            <div className="flex space-x-1">
              {[
                { id: 'all', label: 'Всички' },
                { id: 'alerts', label: 'Аларми' },
                { id: 'tests', label: 'Тестове' },
                { id: 'work', label: 'Работа' }
              ].map((filterOption) => (
                <Button
                  key={filterOption.id}
                  variant={filter === filterOption.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setFilter(filterOption.id as any)}
                  className="text-xs px-2 py-1"
                >
                  {filterOption.label}
                </Button>
              ))}
            </div>
          )}
          
          <Button variant="outline" size="sm">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Activity List */}
      <div className="space-y-3 overflow-y-auto" style={{ maxHeight: maximized ? '500px' : '300px' }}>
        {displayActivities.map((activity) => (
          <div
            key={activity.id}
            className={`bg-white/80 backdrop-blur-sm rounded-lg p-4 border-l-4 hover:shadow-lg transition-all cursor-pointer ${getPriorityColor(activity.priority)}`}
          >
            <div className="flex items-start space-x-3">
              {/* Activity Icon */}
              <div className="flex-shrink-0 mt-1">
                {getActivityIcon(activity.type)}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="text-sm font-medium text-gray-800 truncate">
                    {activity.title}
                  </h4>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${getStatusColor(activity.status)}`}
                  >
                    {getStatusText(activity.status)}
                  </Badge>
                </div>

                <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                  {activity.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <MapPin className="w-3 h-3" />
                    <span>{activity.location}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-1 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{activity.time}</span>
                    </div>
                    
                    {activity.avatar ? (
                      <Avatar className="w-5 h-5">
                        <AvatarImage src={activity.avatar} />
                        <AvatarFallback className="text-xs">
                          {activity.user.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                    ) : (
                      <div className="w-5 h-5 bg-gray-200 rounded-full flex items-center justify-center">
                        <Activity className="w-3 h-3 text-gray-500" />
                      </div>
                    )}
                  </div>
                </div>

                {maximized && (
                  <div className="mt-2 pt-2 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">
                        Изпълнител: {activity.user}
                      </span>
                      <Button variant="ghost" size="sm" className="h-6 px-2">
                        <Eye className="w-3 h-3 mr-1" />
                        <span className="text-xs">Детайли</span>
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      {!maximized && filteredActivities.length > 4 && (
        <div className="mt-3 pt-3 border-t border-white/20">
          <Button variant="outline" size="sm" className="w-full text-xs">
            Виж всички ({filteredActivities.length - 4} още)
          </Button>
        </div>
      )}
    </div>
  );
};

export default ActivityModule;