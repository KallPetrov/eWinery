import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  MapPin, 
  Layers, 
  Satellite, 
  Navigation, 
  ZoomIn, 
  ZoomOut,
  RotateCcw,
  Settings,
  Eye,
  Thermometer,
  Droplets
} from 'lucide-react';

interface MapModuleProps {
  maximized?: boolean;
}

const MapModule = ({ maximized = false }: MapModuleProps) => {
  const [mapView, setMapView] = useState<'satellite' | 'terrain' | 'hybrid'>('satellite');
  const [showWeatherLayer, setShowWeatherLayer] = useState(true);
  const [selectedParcel, setSelectedParcel] = useState<number | null>(1);

  const parcels = [
    { id: 1, name: 'Парцел Север', area: '2.3 ха', variety: 'Мерло', status: 'ready', temp: 26, humidity: 58 },
    { id: 2, name: 'Парцел Изток', area: '1.8 ха', variety: 'Каберне', status: 'growing', temp: 24, humidity: 62 },
    { id: 3, name: 'Парцел Юг', area: '3.1 ха', variety: 'Шардоне', status: 'harvested', temp: 28, humidity: 55 },
    { id: 4, name: 'Парцел Запад', area: '2.7 ха', variety: 'Пино Ноар', status: 'ready', temp: 25, humidity: 60 }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ready': return 'bg-green-500';
      case 'growing': return 'bg-yellow-500';
      case 'harvested': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'ready': return 'Готов за бране';
      case 'growing': return 'В развитие';
      case 'harvested': return 'Прибран';
      default: return 'Неизвестен';
    }
  };

  return (
    <div className="h-full bg-white rounded-lg relative overflow-hidden">
      {/* Map Controls */}
      <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
        <div className="flex space-x-2">
          <Button
            variant={mapView === 'satellite' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMapView('satellite')}
            className="bg-white/90 backdrop-blur-sm"
          >
            <Satellite className="w-4 h-4 mr-1" />
            Сателит
          </Button>
          <Button
            variant={mapView === 'terrain' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setMapView('terrain')}
            className="bg-white/90 backdrop-blur-sm"
          >
            <Layers className="w-4 h-4 mr-1" />
            Терен
          </Button>
        </div>
        
        <Button
          variant={showWeatherLayer ? 'default' : 'outline'}
          size="sm"
          onClick={() => setShowWeatherLayer(!showWeatherLayer)}
          className="bg-white/90 backdrop-blur-sm"
        >
          <Eye className="w-4 h-4 mr-1" />
          Метео слой
        </Button>
      </div>

      {/* Zoom Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col space-y-1">
        <Button variant="outline" size="sm" className="bg-white/90 backdrop-blur-sm p-2">
          <ZoomIn className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="sm" className="bg-white/90 backdrop-blur-sm p-2">
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="sm" className="bg-white/90 backdrop-blur-sm p-2">
          <Navigation className="w-4 h-4" />
        </Button>
        <Button variant="outline" size="sm" className="bg-white/90 backdrop-blur-sm p-2">
          <RotateCcw className="w-4 h-4" />
        </Button>
      </div>

      {/* Map Background */}
      <div 
        className="w-full h-full bg-gradient-to-br from-green-100 via-green-50 to-blue-50 relative"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(34, 197, 94, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 60% 20%, rgba(168, 85, 247, 0.05) 0%, transparent 50%)
          `
        }}
      >
        {/* Parcels */}
        {parcels.map((parcel, index) => (
          <div
            key={parcel.id}
            className={`absolute cursor-pointer transition-all duration-200 hover:scale-110 ${
              selectedParcel === parcel.id ? 'ring-4 ring-blue-400 ring-opacity-50' : ''
            }`}
            style={{
              left: `${20 + (index % 2) * 40}%`,
              top: `${25 + Math.floor(index / 2) * 35}%`,
              width: '120px',
              height: '80px'
            }}
            onClick={() => setSelectedParcel(parcel.id)}
          >
            {/* Parcel Shape */}
            <div className={`w-full h-full ${getStatusColor(parcel.status)} opacity-60 rounded-lg border-2 border-white shadow-lg`}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-lg"></div>
            </div>
            
            {/* Parcel Label */}
            <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-md shadow-md border">
              <p className="text-xs font-medium text-gray-800 whitespace-nowrap">{parcel.name}</p>
              <p className="text-xs text-gray-600">{parcel.area}</p>
            </div>

            {/* Weather overlay if enabled */}
            {showWeatherLayer && (
              <div className="absolute top-1 right-1 flex space-x-1">
                <div className="bg-white/90 backdrop-blur-sm rounded px-1 py-0.5 text-xs flex items-center">
                  <Thermometer className="w-3 h-3 mr-1 text-orange-500" />
                  {parcel.temp}°
                </div>
                <div className="bg-white/90 backdrop-blur-sm rounded px-1 py-0.5 text-xs flex items-center">
                  <Droplets className="w-3 h-3 mr-1 text-blue-500" />
                  {parcel.humidity}%
                </div>
              </div>
            )}
          </div>
        ))}

        {/* Legend */}
        <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border">
          <h4 className="text-sm font-medium text-gray-800 mb-2">Легенда</h4>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded"></div>
              <span className="text-xs text-gray-600">Готов за бране</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-yellow-500 rounded"></div>
              <span className="text-xs text-gray-600">В развитие</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded"></div>
              <span className="text-xs text-gray-600">Прибран</span>
            </div>
          </div>
        </div>

        {/* Selected Parcel Info */}
        {selectedParcel && (
          <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border min-w-48">
            {(() => {
              const parcel = parcels.find(p => p.id === selectedParcel);
              if (!parcel) return null;
              
              return (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-800">{parcel.name}</h4>
                    <Badge className={`${getStatusColor(parcel.status)} text-white border-0`}>
                      {getStatusText(parcel.status)}
                    </Badge>
                  </div>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p><span className="font-medium">Площ:</span> {parcel.area}</p>
                    <p><span className="font-medium">Сорт:</span> {parcel.variety}</p>
                    <p><span className="font-medium">Температура:</span> {parcel.temp}°C</p>
                    <p><span className="font-medium">Влажност:</span> {parcel.humidity}%</p>
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>
    </div>
  );
};

export default MapModule;