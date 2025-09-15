import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Cloud, 
  Sun, 
  CloudRain, 
  Wind, 
  Thermometer, 
  Droplets, 
  Eye,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Calendar,
  MapPin
} from 'lucide-react';

interface WeatherModuleProps {
  maximized?: boolean;
}

const WeatherModule = ({ maximized = false }: WeatherModuleProps) => {
  const [selectedDay, setSelectedDay] = useState(0);
  const [showAlerts, setShowAlerts] = useState(true);

  const currentWeather = {
    temperature: 26,
    humidity: 58,
    windSpeed: 12,
    condition: 'sunny',
    pressure: 1013,
    uvIndex: 7
  };

  const forecast = [
    { day: 'Днес', temp: 26, humidity: 58, condition: 'sunny', wind: 12, rain: 0 },
    { day: 'Утре', temp: 24, humidity: 65, condition: 'cloudy', wind: 8, rain: 10 },
    { day: 'Вт', temp: 28, humidity: 52, condition: 'sunny', wind: 15, rain: 0 },
    { day: 'Ср', temp: 22, humidity: 72, condition: 'rainy', wind: 18, rain: 85 },
    { day: 'Чет', temp: 25, humidity: 60, condition: 'cloudy', wind: 10, rain: 20 },
    { day: 'Пет', temp: 29, humidity: 48, condition: 'sunny', wind: 14, rain: 0 },
    { day: 'Съб', temp: 27, humidity: 55, condition: 'sunny', wind: 11, rain: 0 }
  ];

  const alerts = [
    { 
      type: 'warning', 
      title: 'Очакван дъжд', 
      message: 'Силни валежи в сряда - препоръчва се покритие на лозята',
      time: '2 часа'
    },
    { 
      type: 'info', 
      title: 'Оптимални условия', 
      message: 'Идеални условия за зреене през следващите 3 дни',
      time: '1 ден'
    }
  ];

  const getWeatherIcon = (condition: string) => {
    switch (condition) {
      case 'sunny': return <Sun className="w-6 h-6 text-yellow-500" />;
      case 'cloudy': return <Cloud className="w-6 h-6 text-gray-500" />;
      case 'rainy': return <CloudRain className="w-6 h-6 text-blue-500" />;
      default: return <Sun className="w-6 h-6 text-yellow-500" />;
    }
  };

  const getConditionText = (condition: string) => {
    switch (condition) {
      case 'sunny': return 'Слънчево';
      case 'cloudy': return 'Облачно';
      case 'rainy': return 'Дъждовно';
      default: return 'Слънчево';
    }
  };

  return (
    <div className="h-full bg-gradient-to-br from-blue-50 to-orange-50 rounded-lg p-4 overflow-hidden">
      {/* Current Weather */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 mb-4 shadow-lg border border-white/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            {getWeatherIcon(currentWeather.condition)}
            <div>
              <h3 className="font-semibold text-gray-800">Текущо време</h3>
              <p className="text-sm text-gray-600 flex items-center">
                <MapPin className="w-3 h-3 mr-1" />
                Винарска зона
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-3xl font-bold text-gray-800">{currentWeather.temperature}°C</p>
            <p className="text-sm text-gray-600">{getConditionText(currentWeather.condition)}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 text-sm">
          <div className="flex items-center space-x-2">
            <Droplets className="w-4 h-4 text-blue-500" />
            <span className="text-gray-600">{currentWeather.humidity}%</span>
          </div>
          <div className="flex items-center space-x-2">
            <Wind className="w-4 h-4 text-gray-500" />
            <span className="text-gray-600">{currentWeather.windSpeed} км/ч</span>
          </div>
          <div className="flex items-center space-x-2">
            <Eye className="w-4 h-4 text-purple-500" />
            <span className="text-gray-600">UV {currentWeather.uvIndex}</span>
          </div>
        </div>
      </div>

      {/* Weather Alerts */}
      {showAlerts && alerts.length > 0 && (
        <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 mb-4 shadow-lg border border-white/20">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold text-gray-800 flex items-center">
              <AlertTriangle className="w-4 h-4 mr-2 text-orange-500" />
              Предупреждения
            </h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAlerts(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ×
            </Button>
          </div>
          
          <div className="space-y-2">
            {alerts.slice(0, maximized ? alerts.length : 1).map((alert, index) => (
              <div 
                key={index}
                className={`p-3 rounded-lg border-l-4 ${
                  alert.type === 'warning' 
                    ? 'bg-orange-50 border-l-orange-400' 
                    : 'bg-blue-50 border-l-blue-400'
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-800 text-sm">{alert.title}</p>
                    <p className="text-xs text-gray-600 mt-1">{alert.message}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {alert.time}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7-Day Forecast */}
      <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/20">
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-semibold text-gray-800 flex items-center">
            <Calendar className="w-4 h-4 mr-2" />
            7-дневна прогноза
          </h4>
        </div>

        <div className="space-y-2">
          {forecast.slice(0, maximized ? 7 : 4).map((day, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-all ${
                selectedDay === index 
                  ? 'bg-blue-100 border border-blue-200' 
                  : 'hover:bg-gray-50'
              }`}
              onClick={() => setSelectedDay(index)}
            >
              <div className="flex items-center space-x-3">
                {getWeatherIcon(day.condition)}
                <div>
                  <p className="font-medium text-gray-800 text-sm">{day.day}</p>
                  <p className="text-xs text-gray-600">{getConditionText(day.condition)}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Thermometer className="w-3 h-3 text-orange-500" />
                  <span className="text-gray-700">{day.temp}°</span>
                </div>
                
                <div className="flex items-center space-x-1">
                  <Droplets className="w-3 h-3 text-blue-500" />
                  <span className="text-gray-700">{day.humidity}%</span>
                </div>

                {day.rain > 0 && (
                  <div className="flex items-center space-x-1">
                    <CloudRain className="w-3 h-3 text-blue-600" />
                    <span className="text-blue-600 text-xs">{day.rain}%</span>
                  </div>
                )}

                <div className="flex items-center space-x-1">
                  <Wind className="w-3 h-3 text-gray-500" />
                  <span className="text-gray-700 text-xs">{day.wind}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherModule;