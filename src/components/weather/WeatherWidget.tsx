import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Thermometer, Droplets, Wind, Sun, Cloud, CloudRain, CloudSnow, Zap, Cloudy } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

interface WeatherData {
  temp: number;
  feels_like: number;
  humidity: number;
  wind_speed: number;
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  dt: number;
  sunrise: number;
  sunset: number;
}

interface WeatherWidgetProps {
  latitude: number;
  longitude: number;
  className?: string;
}

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'demo'; // Use env variable
const UNITS = 'metric';
const LANG = 'bg';

const WeatherWidget: React.FC<WeatherWidgetProps> = ({ latitude, longitude, className = '' }) => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { theme } = useTheme();

  const fetchWeatherData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=${UNITS}&lang=${LANG}`
      );
      
      if (!response.ok) {
        throw new Error('Неуспешно зареждане на метеорологични данни');
      }
      
      const data = await response.json();
      setWeatherData(data);
    } catch (err) {
      console.error('Грешка при зареждане на метеорологични данни:', err);
      setError('Неуспешно зареждане на метеорологични данни. Опитайте отново по-късно.');
    } finally {
      setLoading(false);
    }
  }, [latitude, longitude]);

  useEffect(() => {
    if (latitude && longitude) {
      fetchWeatherData();
    }
  }, [latitude, longitude, fetchWeatherData]);

  const getWeatherIcon = (iconCode: string) => {
    const iconMap: { [key: string]: JSX.Element } = {
      '01d': <Sun className="w-6 h-6 text-yellow-500" />,
      '01n': <Sun className="w-6 h-6 text-yellow-300" />,
      '02d': <Cloud className="w-6 h-6 text-gray-400" />,
      '02n': <Cloud className="w-6 h-6 text-gray-400" />,
      '03d': <Cloud className="w-6 h-6 text-gray-500" />,
      '03n': <Cloud className="w-6 h-6 text-gray-500" />,
      '04d': <Cloudy className="w-6 h-6 text-gray-600" />,
      '04n': <Cloudy className="w-6 h-6 text-gray-600" />,
      '09d': <CloudRain className="w-6 h-6 text-blue-500" />,
      '09n': <CloudRain className="w-6 h-6 text-blue-500" />,
      '10d': <CloudRain className="w-6 h-6 text-blue-600" />,
      '10n': <CloudRain className="w-6 h-6 text-blue-600" />,
      '11d': <Zap className="w-6 h-6 text-yellow-400" />,
      '11n': <Zap className="w-6 h-6 text-yellow-400" />,
      '13d': <CloudSnow className="w-6 h-6 text-blue-200" />,
      '13n': <CloudSnow className="w-6 h-6 text-blue-200" />,
      '50d': <Cloud className="w-6 h-6 text-gray-300" />,
      '50n': <Cloud className="w-6 h-6 text-gray-300" />,
    };

    return iconMap[iconCode] || <Cloud className="w-6 h-6" />;
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString('bg-BG', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>Метеорологични данни</CardTitle>
          <CardDescription>Зареждане на информацията...</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin" />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>Метеорологични данни</CardTitle>
          <CardDescription>Грешка при зареждане</CardDescription>
        </CardHeader>
        <CardContent className="text-center py-4">
          <p className="text-red-500 mb-4">{error}</p>
          <Button variant="outline" onClick={fetchWeatherData}>
            Опитай отново
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!weatherData) {
    return (
      <Card className={className}>
        <CardHeader>
          <CardTitle>Метеорологични данни</CardTitle>
          <CardDescription>Няма налични данни</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const { temp, feels_like, humidity, wind_speed, weather, sunrise, sunset } = weatherData;
  const weatherCondition = weather[0];
  const isDay = Date.now() / 1000 > sunrise && Date.now() / 1000 < sunset;

  return (
    <Card className={className}>
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">Метеорологични данни</CardTitle>
            <CardDescription>
              {new Date(weatherData.dt * 1000).toLocaleDateString('bg-BG', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </CardDescription>
          </div>
          <Button variant="ghost" size="icon" onClick={fetchWeatherData} title="Обнови">
            <Loader2 className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <div className="text-4xl font-bold mr-2">{Math.round(temp)}°C</div>
            <div className="text-sm text-muted-foreground">
              Усеща се като {Math.round(feels_like)}°C
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center justify-end">
              {getWeatherIcon(weatherCondition.icon)}
              <span className="ml-2 capitalize">{weatherCondition.description}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="flex items-center">
            <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/30 mr-3">
              <Droplets className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Влажност</p>
              <p className="font-medium">{humidity}%</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="p-2 rounded-full bg-blue-100 dark:bg-blue-900/30 mr-3">
              <Wind className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Вятър</p>
              <p className="font-medium">{Math.round(wind_speed * 3.6)} km/h</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="p-2 rounded-full bg-orange-100 dark:bg-orange-900/30 mr-3">
              <Sun className="h-5 w-5 text-orange-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Изгрев</p>
              <p className="font-medium">{formatTime(sunrise)}</p>
            </div>
          </div>
          
          <div className="flex items-center">
            <div className="p-2 rounded-full bg-purple-100 dark:bg-purple-900/30 mr-3">
              <Sun className="h-5 w-5 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Залез</p>
              <p className="font-medium">{formatTime(sunset)}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t">
          <h4 className="text-sm font-medium mb-2">Съвет за лозаря</h4>
          <p className="text-sm text-muted-foreground">
            {getVineyardAdvice(weatherCondition.main, temp, humidity, isDay)}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

// Helper function to provide vineyard-specific advice based on weather conditions
function getVineyardAdvice(condition: string, temp: number, humidity: number, isDay: boolean): string {
  if (condition === 'Rain') {
    return 'Дъждовно време. Проверете дренажните системи и избягвайте пръскане с пестициди.';
  } 
  
  if (temp > 30) {
    return 'Високи температури. Уверете се, че лозето е добре напоявано, особено ако е младо насаждение.';
  }
  
  if (temp < 5) {
    return 'Ниски температури. Проверете за потенциално увреждане от студ, особено при младите пъпки.';
  }
  
  if (humidity > 80) {
    return 'Висока влажност. Внимавайте с гъбични заболявания като мана и оидиум. Препоръчително е да проверите лозята за първи признаци.';
  }
  
  if (condition === 'Clear' && isDay) {
    return 'Слънчево време. Добър ден за провеждане на полеви работи и наблюдение на лозята.';
  }
  
  return 'Проверете лозята за признаци на болести и вредители. Редовният мониторинг е от съществено значение за здравословното състояние на лозето.';
}

export default WeatherWidget;