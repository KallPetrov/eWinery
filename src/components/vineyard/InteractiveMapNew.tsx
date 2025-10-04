import React, { useEffect, useRef, useState, useCallback } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { 
  MapContainer, 
  TileLayer, 
  Polygon, 
  Marker, 
  Popup, 
  useMap, 
  ZoomControl, 
  ScaleControl,
  useMapEvents,
  LayerGroup,
  FeatureGroup
} from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet-measure/dist/leaflet-measure.css';
import 'leaflet-measure';
import { 
  Layers, 
  Maximize2, 
  Minimize2, 
  MapPin, 
  Ruler, 
  Layers2, 
  Download, 
  Upload, 
  Search, 
  X, 
  Plus, 
  Save,
  Edit2,
  Trash2,
  Info,
  Map as MapIcon,
  Globe,
  RotateCcw,
  Check,
  Calendar, 
  Clock, 
  Thermometer, 
  Droplets, 
  Wind, 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  Zap, 
  Cloudy, 
  Leaf
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/components/ui/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { format } from 'date-fns';
import { bg } from 'date-fns/locale';
import ParcelMarker from './ParcelMarker';
import { mapProviders, defaultMapProvider } from '@/config/mapProviders';
import WeatherWidget from '@/components/weather/WeatherWidget';
import NDVIAnalysis from '@/components/ndvi/NDVIAnalysis';

// Dynamically import the 3D map component with no SSR
const Map3D = React.lazy(() => import('@/components/map/Map3D'));

// Fix for default marker icons
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;

// Create custom marker icons
const createCustomIcon = (color = '#3388ff') => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background-color: ${color}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.3);"></div>`,
    iconSize: [12, 12],
    iconAnchor: [6, 6],
    popupAnchor: [0, -6]
  });
};

// Colors for different grape varieties
const VARIETY_COLORS: Record<string, string> = {
  'Каберне Совиньон': '#9b2c2c',
  'Мерло': '#2c5282',
  'Шардоне': '#d69e2e',
  'Сира': '#805ad5',
  'Пино Нуар': '#b83280',
  'Совиньон Блан': '#38a169',
  'Мускат': '#d53f8c',
  'Димят': '#4a5568'
};

// Styles for polygons based on status
const PARCEL_STYLES: Record<string, { color: string; fillOpacity: number }> = {
  'Отлично състояние': { color: '#10b981', fillOpacity: 0.3 },
  'Добро състояние': { color: '#3b82f6', fillOpacity: 0.3 },
  'Задоволително': { color: '#f59e0b', fillOpacity: 0.3 },
  'Лошо състояние': { color: '#ef4444', fillOpacity: 0.3 }
};

// Data types
type ParcelStatus = 'Отлично състояние' | 'Добро състояние' | 'Задоволително' | 'Лошо състояние';

export interface VineyardParcel {
  id: number;
  name: string;
  coordinates: L.LatLngExpression[];
  variety: string;
  age: number;
  area: string;
  status: ParcelStatus;
  soilType?: string;
  plantingDate?: string;
  lastHarvest?: string;
  notes?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Props for the InteractiveMap component
export interface InteractiveMapProps {
  className?: string;
  selectedParcelId?: number | null;
  onSelectParcel?: (id: number) => void;
  onParcelCreated?: (parcel: VineyardParcel) => void;
  onParcelUpdated?: (parcel: VineyardParcel) => void;
  onParcelDeleted?: (id: number) => void;
  initialParcels?: VineyardParcel[];
  readOnly?: boolean;
  showControls?: boolean;
  height?: string | number;
  initialCenter?: [number, number];
  initialZoom?: number;
}

const MapEvents = ({ handleMapClick, handleMapRightClick }) => {
  useMapEvents({
    click: handleMapClick,
    contextmenu: handleMapRightClick,
  });
  return null;
};

// Helper component for map controls
const MapControls: React.FC<{
  isFullscreen: boolean;
  isMeasuring: boolean;
  isCreating: boolean;
  isEditing: boolean;
  onToggleFullscreen: () => void;
  onToggleMeasure: () => void;
  onToggleCreate: () => void;
  onSaveChanges: () => void;
  onCancel: () => void;
  onResetView: () => void;
  onToggleMapView: () => void;
  mapView: '2d' | '3d';
  readOnly?: boolean;
  mapProvider: any;
  onMapProviderChange: (id: string) => void;
  toggleMapView: () => void;
  mapRef: React.RefObject<L.Map>;
  setWeatherPosition: (pos: [number, number]) => void;
  setShowWeather: (show: (prev: boolean) => boolean) => void;
  showWeather: boolean;
  toggleFullscreen: () => void;
}> = ({
  isFullscreen,
  isMeasuring,
  isCreating,
  isEditing,
  onToggleFullscreen,
  onToggleMeasure,
  onToggleCreate,
  onSaveChanges,
  onCancel,
  onResetView,
  onToggleMapView,
  mapView,
  readOnly = false,
  mapProvider,
  onMapProviderChange,
  toggleMapView,
  mapRef,
  setWeatherPosition,
  setShowWeather,
  showWeather,
  toggleFullscreen
}) => {
  const { theme } = useTheme();
  
  return (
    <div className="leaflet-control-container">
      <div className="leaflet-top leaflet-right">
        <div className="leaflet-control bg-background/80 backdrop-blur-sm rounded-md shadow-lg p-2 space-y-2">
          {!readOnly && (
            <>
              <Button
                variant={isCreating ? 'default' : 'outline'}
                size="icon"
                onClick={onToggleCreate}
                title="Създаване на нов парцел"
                className={`${isCreating ? 'bg-primary text-primary-foreground' : ''}`}
                disabled={isEditing}
              >
                <Plus className="h-4 w-4" />
              </Button>
              
              <Button
                variant={isEditing ? 'default' : 'outline'}
                size="icon"
                onClick={onSaveChanges}
                title="Запазване на промените"
                className={`${isEditing ? 'bg-green-600 text-white' : 'hidden'}`}
              >
                <Check className="h-4 w-4" />
              </Button>
              
              <Button
                variant="outline"
                size="icon"
                onClick={onCancel}
                title="Отказ"
                className={isCreating || isEditing ? '' : 'hidden'}
              >
                <X className="h-4 w-4" />
              </Button>
              
              <div className="border-t border-gray-200 dark:border-gray-700 my-1"></div>
              
              <Button
                variant={isMeasuring ? 'default' : 'outline'}
                size="icon"
                onClick={onToggleMeasure}
                title="Измервателни инструменти"
                className={`${isMeasuring ? 'bg-blue-600 text-white' : ''}`}
                disabled={isCreating || isEditing}
              >
                <Ruler className="h-4 w-4" />
              </Button>
            </>
          )}
          
          <Button
            variant="outline"
            size="icon"
            onClick={onResetView}
            title="Нулиране на изгледа"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
          
          {/* Map Provider Selector */}
          <Select
            value={mapProvider.id}
            onValueChange={onMapProviderChange}
          >
            <SelectTrigger className="w-[180px] bg-white dark:bg-gray-800">
              <SelectValue placeholder="Избери карта" />
            </SelectTrigger>
            <SelectContent>
              {mapProviders.map(provider => (
                <SelectItem key={provider.id} value={provider.id}>
                  {provider.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Map View Toggle */}
          <Button
            variant="outline"
            size="icon"
            onClick={toggleMapView}
            title="Премини към 3D изглед"
            className="bg-white dark:bg-gray-800"
          >
            <Globe className="h-4 w-4" />
          </Button>
          {/* Weather Toggle */}
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              if (mapRef.current) {
                const center = mapRef.current.getCenter();
                setWeatherPosition([center.lat, center.lng]);
                setShowWeather(prev => !prev);
              }
            }}
            title={showWeather ? 'Скрий метеорологични данни' : 'Покажи метеорологични данни'}
            className={`${showWeather ? 'bg-blue-100 dark:bg-blue-900' : ''}`}
          >
            <Cloud className="h-4 w-4" />
          </Button>

          {/* Fullscreen Toggle */}
          <Button
            variant="outline"
            size="icon"
            onClick={toggleFullscreen}
            title={isFullscreen ? 'Излез от пълен екран' : 'Пълен екран'}
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
};

// Helper component for parcel details panel
const ParcelDetailsPanel: React.FC<{
  parcel: VineyardParcel | null;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onAnalyzeNDVI: () => void;
  readOnly?: boolean;
}> = ({ parcel, onClose, onEdit, onDelete, onAnalyzeNDVI, readOnly = false }) => {
  if (!parcel) return null;
  
  const { theme } = useTheme();
  
  return (
    <Card className="absolute bottom-4 left-4 z-[1000] w-80 max-h-[80vh] overflow-y-auto">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <CardTitle className="text-lg">{parcel.name}</CardTitle>
            <CardDescription>Детайли за парцел</CardDescription>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="info" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="info">
              <Info className="h-4 w-4 mr-2" />
              Информация
            </TabsTrigger>
            <TabsTrigger value="actions">
              <Layers2 className="h-4 w-4 mr-2" />
              Действия
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="info" className="mt-4 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Сорт:</span>
                <div className="flex items-center">
                  <span 
                    className="w-3 h-3 rounded-full mr-2" 
                    style={{ backgroundColor: VARIETY_COLORS[parcel.variety] || '#666' }}
                  ></span>
                  <span>{parcel.variety}</span>
                </div>
              </div>
              
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Възраст:</span>
                <span>{parcel.age} години</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Площ:</span>
                <span>{parcel.area}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Състояние:</span>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  parcel.status === 'Отлично състояние' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                  parcel.status === 'Добро състояние' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                  parcel.status === 'Задоволително' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                  'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                }`}>
                  {parcel.status}
                </span>
              </div>
              
              {parcel.soilType && (
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Тип почва:</span>
                  <span>{parcel.soilType}</span>
                </div>
              )}
              
              {parcel.plantingDate && (
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Дата на засаждане:</span>
                  <span>{format(new Date(parcel.plantingDate), 'dd.MM.yyyy', { locale: bg })}</span>
                </div>
              )}
              
              {parcel.lastHarvest && (
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Последен гроздобер:</span>
                  <span>{format(new Date(parcel.lastHarvest), 'dd.MM.yyyy', { locale: bg })}</span>
                </div>
              )}
              
              {parcel.notes && (
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Бележки:</h4>
                  <p className="text-sm">{parcel.notes}</p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="actions" className="mt-4 space-y-3">
            {!readOnly && (
              <Button 
                variant="outline" 
                className="w-full justify-start"
                onClick={onEdit}
              >
                <Edit2 className="h-4 w-4 mr-2" />
                Редактиране на парцел
              </Button>
            )}
            
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => {
                // TODO: Implement export functionality
                toast({
                  title: 'Експорт на данни',
                  description: 'Функционалността за експорт на данни ще бъде добавена скоро.',
                });
              }}
            >
              <Download className="h-4 w-4 mr-2" />
              Експорт на данни
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => {
                // TODO: Implement reports functionality
                toast({
                  title: 'Справки и анализи',
                  description: 'Функционалността за справки и анализи ще бъде добавена скоро.',
                });
              }}
            >
              <Layers2 className="h-4 w-4 mr-2" />
              Справки и анализи
            </Button>
            
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={onAnalyzeNDVI}
            >
              <Leaf className="h-4 w-4 mr-2" />
              Анализ на NDVI
            </Button>
            
            {!readOnly && (
              <Button 
                variant="destructive" 
                className="w-full justify-start mt-4"
                onClick={onDelete}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Изтриване на парцел
              </Button>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

// Helper component for parcel form
const ParcelForm: React.FC<{
  parcel: Partial<VineyardParcel>;
  onChange: (parcel: Partial<VineyardParcel>) => void;
  onSave: () => void;
  onCancel: () => void;
  isEditing?: boolean;
}> = ({ parcel, onChange, onSave, onCancel, isEditing = false }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave();
  };
  
  return (
    <Card className="absolute top-4 right-4 z-[1000] w-80 max-h-[90vh] overflow-y-auto">
      <CardHeader>
        <CardTitle>{isEditing ? 'Редактиране на парцел' : 'Нов лозов парцел'}</CardTitle>
        <CardDescription>
          {isEditing 
            ? 'Променете детайлите на парцела и запазете промените.' 
            : 'Попълнете данните за новия лозов парцел и щракнете "Запази" за да го създадете.'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Име на парцел</Label>
            <Input
              id="name"
              value={parcel.name || ''}
              onChange={(e) => onChange({ ...parcel, name: e.target.value })}
              placeholder="Напр. Парцел А1 - Каберне Совиньон"
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="variety">Сорт грозде</Label>
            <Select
              value={parcel.variety || 'Каберне Совиньон'}
              onValueChange={(value) => onChange({ ...parcel, variety: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Изберете сорт" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Каберне Совиньон">Каберне Совиньон</SelectItem>
                <SelectItem value="Мерло">Мерло</SelectItem>
                <SelectItem value="Шардоне">Шардоне</SelectItem>
                <SelectItem value="Сира">Сира</SelectItem>
                <SelectItem value="Пино Нуар">Пино Нуар</SelectItem>
                <SelectItem value="Совиньон Блан">Совиньон Блан</SelectItem>
                <SelectItem value="Мускат">Мускат</SelectItem>
                <SelectItem value="Димят">Димят</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="age">Възраст (години)</Label>
              <Input
                id="age"
                type="number"
                min="0"
                value={parcel.age || ''}
                onChange={(e) => onChange({ ...parcel, age: parseInt(e.target.value) || 0 })}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="status">Състояние</Label>
              <Select
                value={parcel.status || 'Добро състояние'}
                onValueChange={(value: ParcelStatus) => onChange({ ...parcel, status: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Изберете състояние" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Отлично състояние">Отлично състояние</SelectItem>
                  <SelectItem value="Добро състояние">Добро състояние</SelectItem>
                  <SelectItem value="Задоволително">Задоволително</SelectItem>
                  <SelectItem value="Лошо състояние">Лошо състояние</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="soilType">Тип почва (незадължително)</Label>
            <Input
              id="soilType"
              value={parcel.soilType || ''}
              onChange={(e) => onChange({ ...parcel, soilType: e.target.value })}
              placeholder="Напр. Чернозем, Песъчлива глина"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="plantingDate">Дата на засаждане</Label>
              <Input
                id="plantingDate"
                type="date"
                value={parcel.plantingDate || new Date().toISOString().split('T')[0]}
                onChange={(e) => onChange({ ...parcel, plantingDate: e.target.value })}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="lastHarvest">Последен гроздобер (незадължително)</Label>
              <Input
                id="lastHarvest"
                type="date"
                value={parcel.lastHarvest || ''}
                onChange={(e) => onChange({ ...parcel, lastHarvest: e.target.value })}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="notes">Бележки (незадължително)</Label>
            <Textarea
              id="notes"
              value={parcel.notes || ''}
              onChange={(e) => onChange({ ...parcel, notes: e.target.value })}
              placeholder="Допълнителни бележки за парцела..."
              rows={3}
            />
          </div>
          
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Отказ
            </Button>
            <Button type="submit">
              <Save className="h-4 w-4 mr-2" />
              {isEditing ? 'Запази промените' : 'Създай парцел'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

// Helper function to calculate polygon area in hectares
const calculateArea = (coordinates: [number, number][]): string => {
  if (coordinates.length < 3) return '0';
  
  let area = 0;
  const n = coordinates.length;
  
  // Gauss's area formula for polygon area calculation
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const [xi, yi] = coordinates[i];
    const [xj, yj] = coordinates[j];
    area += xi * yj - xj * yi;
  }
  
  // Convert from square degrees to hectares (approximate for Bulgaria)
  const areaInSqMeters = Math.abs(area) * 111319.9 * 111319.9 * Math.cos(42.7 * Math.PI / 180) / 2;
  const areaInHectares = areaInSqMeters / 10000;
  
  return areaInHectares.toFixed(2);
};

// Initial data for vineyard parcels
const initialVineyardParcelsData = [
  {
    id: 1,
    name: 'Парцел А1 - Каберне Совиньон',
    coordinates: [
      [42.1354, 24.7453],
      [42.1364, 24.7463],
      [42.1374, 24.7453],
      [42.1364, 24.7443]
    ] as [number, number][],
    variety: 'Каберне Совиньон',
    age: 8,
    area: '2.30',
    status: 'Отлично състояние',
    soilType: 'Чернозем',
    plantingDate: '2015-04-15',
    lastHarvest: '2023-09-20',
    notes: 'Добро качество на гроздето миналата година',
    createdAt: '2023-01-15T10:30:00Z',
    updatedAt: '2023-09-20T14:45:00Z'
  },
  {
    id: 2,
    name: 'Парцел Б2 - Мерло',
    coordinates: [
      [42.1384, 24.7473],
      [42.1394, 24.7483],
      [42.1404, 24.7473],
      [42.1394, 24.7463]
    ] as [number, number][],
    variety: 'Мерло',
    age: 12,
    area: '1.80',
    status: 'Добро състояние',
    soilType: 'Песъчлива глина',
    plantingDate: '2011-05-10',
    lastHarvest: '2023-09-25',
    notes: 'Изисква допълнително торене',
    createdAt: '2022-11-05T09:15:00Z',
    updatedAt: '2023-09-25T11:20:00Z'
  },
  {
    id: 3,
    name: 'Парцел В3 - Шардоне',
    coordinates: [
      [42.1344, 24.7483],
      [42.1354, 24.7493],
      [42.1364, 24.7483],
      [42.1354, 24.7473]
    ] as [number, number][],
    variety: 'Шардоне',
    age: 5,
    area: '3.10',
    status: 'Отлично състояние',
    soilType: 'Глинеста почва',
    plantingDate: '2018-04-20',
    lastHarvest: '2023-09-28',
    notes: 'Много добро качество на гроздето',
    createdAt: '2023-02-10T14:20:00Z',
    updatedAt: '2023-09-28T16:30:00Z'
  },
];

const initialVineyardParcels: VineyardParcel[] = initialVineyardParcelsData.map(parcel => ({
  ...parcel,
  area: `${parcel.area} ха`
}));

// Main InteractiveMap component
export default function InteractiveMap({ 
  className = '', 
  selectedParcelId = null, 
  onSelectParcel,
  onParcelCreated,
  onParcelUpdated,
  onParcelDeleted,
  initialParcels = initialVineyardParcels,
  readOnly = false,
  showControls = true,
  height = '600px',
  initialCenter = [42.1354, 24.7453] as [number, number],
  initialZoom = 15
}: InteractiveMapProps) {
  const { theme } = useTheme();
  const mapRef = useRef<L.Map>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [parcels, setParcels] = useState<VineyardParcel[]>(initialParcels);
  const [selectedParcel, setSelectedParcel] = useState<VineyardParcel | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isMeasuring, setIsMeasuring] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mapProvider, setMapProvider] = useState(defaultMapProvider);
  const [mapView, setMapView] = useState<{
    mode: '2d' | '3d';
    center?: [number, number];
    zoom?: number;
    pitch?: number;
    bearing?: number;
  }>({ mode: '2d', center: initialCenter, zoom: initialZoom });
  const [currentCoordinates, setCurrentCoordinates] = useState<L.LatLngExpression[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('info');
  const [showWeather, setShowWeather] = useState(false);
  const [showNDVIAnalysis, setShowNDVIAnalysis] = useState(false);
  const [weatherPosition, setWeatherPosition] = useState<[number, number] | null>(null);
  const navigate = useNavigate();

  // Form state for creating/editing parcels
  const [formData, setFormData] = useState<Partial<VineyardParcel>>({
    name: '',
    variety: 'Каберне Совиньон',
    age: 0,
    area: '0',
    status: 'Добро състояние',
    soilType: '',
    plantingDate: new Date().toISOString().split('T')[0],
    notes: ''
  });

  // Update selected parcel when selectedParcelId changes
  useEffect(() => {
    if (selectedParcelId) {
      const parcel = parcels.find(p => p.id === selectedParcelId) || null;
      setSelectedParcel(parcel);
    } else {
      setSelectedParcel(null);
    }
  }, [selectedParcelId, parcels]);

  // Initialize map controls
  useEffect(() => {
    if (!mapRef.current) return;
    
    // Initialize measure control if needed
    if (isMeasuring) {
      // @ts-ignore
      const measureControl = new L.Control.Measure({
        position: 'topleft',
        primaryLengthUnit: 'meters',
        secondaryLengthUnit: 'kilometers',
        primaryAreaUnit: 'sqmeters',
        secondaryAreaUnit: 'hectares',
        activeColor: '#3b82f6',
        completedColor: '#10b981',
      });
      
      measureControl.addTo(mapRef.current);
      
      return () => {
        measureControl.remove();
      };
    }
  }, [isMeasuring]);

  // Handle fullscreen toggle
  const toggleFullscreen = useCallback(() => {
    if (!containerRef.current) return;
    
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  }, []);

  // Handle fullscreen change events
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Change map provider
  const handleMapProviderChange = useCallback((providerId: string) => {
    const newProvider = mapProviders.find(p => p.id === providerId) || defaultMapProvider;
    setMapProvider(newProvider);
  }, []);

  // Toggle between 2D and 3D view
  const toggleMapView = useCallback(() => {
    if (mapView.mode === '2d') {
      // Store current map center and zoom for when we return to 2D
      if (mapRef.current) {
        const center = mapRef.current.getCenter();
        const zoom = mapRef.current.getZoom();
        setMapView({
          mode: '3d',
          center: [center.lat, center.lng],
          zoom,
          pitch: 45,
          bearing: 0,
        });
      }
    } else {
      setMapView(prev => ({
        ...prev,
        mode: '2d',
      }));
    }
  }, [mapView]);

  // Reset map view to initial position
  const resetView = useCallback(() => {
    if (mapRef.current) {
      mapRef.current.setView(initialCenter, initialZoom);
    }
  }, [initialCenter, initialZoom]);

  // Handle parcel creation
  const handleParcelCreate = useCallback((coordinates: L.LatLngExpression[]) => {
    if (coordinates.length < 3) {
      toast({
        title: 'Грешка',
        description: 'Необходими са поне 3 точки, за да се създаде парцел.',
        variant: 'destructive',
      });
      return;
    }

    const newParcel: VineyardParcel = {
      id: Math.max(0, ...parcels.map(p => p.id)) + 1,
      name: `Парцел ${parcels.length + 1}`,
      coordinates,
      variety: 'Каберне Совиньон',
      age: 0,
      area: calculateArea(coordinates as [number, number][]) + ' ха',
      status: 'Добро състояние',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedParcels = [...parcels, newParcel];
    setParcels(updatedParcels);
    setSelectedParcel(newParcel);
    setIsCreating(false);
    
    if (onParcelCreated) {
      onParcelCreated(newParcel);
    }

    toast({
      title: 'Успешно създаване',
      description: `Парцелът "${newParcel.name}" беше успешно създаден.`,
    });
  }, [onParcelCreated, parcels]);

  // Handle parcel update
  const handleParcelUpdate = useCallback((updatedParcel: VineyardParcel) => {
    const updatedParcels = parcels.map(p => 
      p.id === updatedParcel.id ? updatedParcel : p
    );
    
    setParcels(updatedParcels);
    setSelectedParcel(updatedParcel);
    
    if (onParcelUpdated) {
      onParcelUpdated(updatedParcel);
    }

    toast({
      title: 'Успешно обновяване',
      description: `Парцелът "${updatedParcel.name}" беше успешно обновен.`,
    });
  }, [onParcelUpdated, parcels]);

  // Handle parcel deletion
  const handleParcelDelete = useCallback((id: number) => {
    const parcelToDelete = parcels.find(p => p.id === id);
    if (!parcelToDelete) return;
    
    if (window.confirm(`Сигурни ли сте, че искате да изтриете парцел "${parcelToDelete.name}"?`)) {
      const updatedParcels = parcels.filter(p => p.id !== id);
      setParcels(updatedParcels);
      
      if (selectedParcel?.id === id) {
        setSelectedParcel(null);
      }
      
      if (onParcelDeleted) {
        onParcelDeleted(id);
      }

      toast({
        title: 'Успешно изтриване',
        description: `Парцелът "${parcelToDelete.name}" беше успешно изтрит.`,
      });
    }
  }, [onParcelDeleted, parcels, selectedParcel]);

  // Handle parcel creation
  const handleCreateParcel = useCallback(() => {
    if (currentCoordinates.length < 3) {
      toast({
        title: 'Грешка',
        description: 'Моля, посочете поне 3 точки за да създадете парцел.',
        variant: 'destructive',
      });
      return;
    }

    const newParcel: VineyardParcel = {
      id: Math.max(0, ...parcels.map(p => p.id)) + 1,
      name: formData.name || `Парцел ${parcels.length + 1}`,
      coordinates: [...currentCoordinates],
      variety: formData.variety || 'Каберне Совиньон',
      age: formData.age || 0,
      area: calculateArea(currentCoordinates as [number, number][]) + ' ха',
      status: formData.status as ParcelStatus || 'Добро състояние',
      soilType: formData.soilType,
      plantingDate: formData.plantingDate,
      lastHarvest: formData.lastHarvest,
      notes: formData.notes,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const updatedParcels = [...parcels, newParcel];
    setParcels(updatedParcels);
    setSelectedParcel(newParcel);
    setCurrentCoordinates([]);
    setIsCreating(false);
    
    // Reset form
    setFormData({
      name: '',
      variety: 'Каберне Совиньон',
      age: 0,
      area: '0',
      status: 'Добро състояние',
      soilType: '',
      plantingDate: new Date().toISOString().split('T')[0],
      notes: ''
    });

    // Notify parent component
    if (onParcelCreated) {
      onParcelCreated(newParcel);
    }

    toast({
      title: 'Успешно създаване',
      description: `Парцелът "${newParcel.name}" беше успешно създаден.`,
    });
  }, [currentCoordinates, formData, onParcelCreated, parcels]);

  // Handle parcel update
  const handleUpdateParcel = useCallback(() => {
    if (!selectedParcel) return;
    
    const updatedParcel: VineyardParcel = {
      ...selectedParcel,
      ...formData,
      updatedAt: new Date().toISOString()
    };

    const updatedParcels = parcels.map(p => 
      p.id === updatedParcel.id ? updatedParcel : p
    );
    
    setParcels(updatedParcels);
    setSelectedParcel(updatedParcel);
    setIsEditing(false);
    
    // Reset form
    setFormData({
      name: '',
      variety: 'Каберне Совиньон',
      age: 0,
      area: '0',
      status: 'Добро състояние',
      soilType: '',
      plantingDate: new Date().toISOString().split('T')[0],
      notes: ''
    });

    // Notify parent component
    if (onParcelUpdated) {
      onParcelUpdated(updatedParcel);
    }

    toast({
      title: 'Успешно обновяване',
      description: `Парцелът "${updatedParcel.name}" беше успешно обновен.`,
    });
  }, [formData, onParcelUpdated, parcels, selectedParcel]);

  // Handle parcel deletion
  const handleDeleteParcel = useCallback(() => {
    if (!selectedParcel) return;
    
    if (window.confirm(`Сигурни ли сте, че искате да изтриете парцел "${selectedParcel.name}"?`)) {
      const updatedParcels = parcels.filter(p => p.id !== selectedParcel.id);
      setParcels(updatedParcels);
      setSelectedParcel(null);
      
      // Notify parent component
      if (onParcelDeleted) {
        onParcelDeleted(selectedParcel.id);
      }

      toast({
        title: 'Успешно изтриване',
        description: `Парцелът "${selectedParcel.name}" беше успешно изтрит.`,
      });
    }
  }, [onParcelDeleted, parcels, selectedParcel]);

  // Handle parcel selection
  const handleParcelClick = useCallback((parcel: VineyardParcel) => {
    setSelectedParcel(parcel);
    
    // Notify parent component
    if (onSelectParcel) {
      onSelectParcel(parcel.id);
    }
    
    // Pan to the selected parcel
    if (mapRef.current) {
      const bounds = L.latLngBounds(parcel.coordinates as [number, number][]);
      mapRef.current.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [onSelectParcel]);

  // Handle edit button click
  const handleEditClick = useCallback(() => {
    if (!selectedParcel) return;
    
    setFormData({
      name: selectedParcel.name,
      variety: selectedParcel.variety,
      age: selectedParcel.age,
      area: selectedParcel.area.replace(' ха', ''),
      status: selectedParcel.status,
      soilType: selectedParcel.soilType || '',
      plantingDate: selectedParcel.plantingDate || new Date().toISOString().split('T')[0],
      lastHarvest: selectedParcel.lastHarvest || '',
      notes: selectedParcel.notes || ''
    });
    
    setIsEditing(true);
  }, [selectedParcel]);

  // Handle form input changes
  const handleFormChange = useCallback((updates: Partial<VineyardParcel>) => {
    setFormData(prev => ({
      ...prev,
      ...updates
    }));
  }, []);

  // Handle cancel button click
  const handleCancel = useCallback(() => {
    setIsCreating(false);
    setIsEditing(false);
    setCurrentCoordinates([]);
    setFormData({
      name: '',
      variety: 'Каберне Совиньон',
      age: 0,
      area: '0',
      status: 'Добро състояние',
      soilType: '',
      plantingDate: new Date().toISOString().split('T')[0],
      notes: ''
    });
  }, []);

  // Toggle measure mode
  const toggleMeasure = useCallback(() => {
    setIsMeasuring(prev => !prev);
  }, []);

  // Toggle create mode
  const toggleCreate = useCallback(() => {
    if (isCreating) {
      handleCancel();
    } else {
      setIsCreating(true);
      setIsEditing(false);
      setSelectedParcel(null);
    }
  }, [isCreating, handleCancel]);

  // Save changes for editing or creating
  const handleSaveChanges = useCallback(() => {
    if (isEditing) {
      handleUpdateParcel();
    } else if (isCreating) {
      handleCreateParcel();
    }
  }, [isEditing, isCreating, handleUpdateParcel, handleCreateParcel]);

  // Add map styles to the document head
  useEffect(() => {
    const mapStyles = `
      .leaflet-container {
        background-color: #f8fafc;
      }
      
      .leaflet-control-zoom-in,
      .leaflet-control-zoom-out {
        color: #1e293b;
      }
      
      .leaflet-control-zoom-in:hover,
      .leaflet-control-zoom-out:hover {
        background-color: #e2e8f0;
      }
      
      .leaflet-popup-content-wrapper {
        border-radius: 0.5rem;
      }
      
      .leaflet-popup-content {
        margin: 0.5rem;
      }
      
      .leaflet-popup-tip {
        background: white;
      }
      
      .leaflet-control-measure {
        font-family: inherit;
      }
      
      .leaflet-control-measure-interaction {
        color: #1e293b;
      }
      
      .leaflet-control-measure-interaction:hover {
        background-color: #e2e8f0;
      }
      
      .leaflet-control-measure-tooltip {
        font-family: inherit;
        font-size: 0.875rem;
        background-color: rgba(255, 255, 255, 0.9);
        border-radius: 0.25rem;
        padding: 0.25rem 0.5rem;
        border: 1px solid #e2e8f0;
      }
    `;

    if (typeof document !== 'undefined' && !document.getElementById('leaflet-custom-styles')) {
      const styleElement = document.createElement('style');
      styleElement.id = 'leaflet-custom-styles';
      styleElement.textContent = mapStyles;
      document.head.appendChild(styleElement);
    }
  }, []);

  // Handle map click for creating new parcels or showing weather
  const handleMapClick = useCallback((e: L.LeafletMouseEvent) => {
    if (isCreating) {
      const { lat, lng } = e.latlng;
      setCurrentCoordinates(prev => [...prev, [lat, lng]]);
    }
  }, [isCreating]);

  // Handle right-click to show weather
  const handleMapRightClick = useCallback((e: L.LeafletMouseEvent) => {
    const { lat, lng } = e.latlng;
    setWeatherPosition([lat, lng]);
    setShowWeather(true);
  }, []);

  // Render 3D map if in 3D mode
  if (mapView.mode === '3d') {
    return (
      <React.Suspense fallback={<div>Loading...</div>}>
        <Map3D
          parcels={parcels}
          selectedParcel={selectedParcel}
          initialView={{
            center: mapView.center || initialCenter,
            zoom: mapView.zoom || initialZoom,
            pitch: mapView.pitch,
            bearing: mapView.bearing,
          }}
          onBack={() => setMapView(prev => ({ ...prev, mode: '2d' }))}
          onParcelSelect={handleParcelClick}
          className={className}
        />
      </React.Suspense>
    );
  }

  // Render 2D map
  return (
    <div 
      ref={containerRef}
      className={`relative w-full h-full ${className}`}
      style={{ height: typeof height === 'number' ? `${height}px` : height }}
    >
      {/* Main Map Container */}
      <MapContainer
        center={initialCenter}
        zoom={initialZoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        ref={mapRef}
      >
        <MapEvents
          handleMapClick={handleMapClick}
          handleMapRightClick={handleMapRightClick}
        />
        {/* Parcel Polygons */}
        <LayerGroup>
          {parcels.map(parcel => {
            const style = PARCEL_STYLES[parcel.status] || PARCEL_STYLES['Добро състояние'];
            const isSelected = selectedParcel?.id === parcel.id;
            
            return (
              <Polygon
                key={parcel.id}
                positions={parcel.coordinates}
                pathOptions={{
                  color: isSelected ? '#6366f1' : style.color,
                  weight: isSelected ? 3 : 2,
                  opacity: 1,
                  fillColor: style.color,
                  fillOpacity: isSelected ? 0.5 : style.fillOpacity,
                }}
                // @ts-ignore
                eventHandlers={{
                  click: () => handleParcelClick(parcel)
                }}
              >
                <Popup>
                  <div className="font-medium">{parcel.name}</div>
                  <div className="text-sm text-gray-600">{parcel.variety}</div>
                  <div className="text-xs text-gray-500">{parcel.area}</div>
                </Popup>
              </Polygon>
            );
          })}

          {/* Parcel Marker for creating/editing */}
          {isCreating && (
            <ParcelMarker
              onSave={handleParcelCreate}
              readOnly={readOnly}
            />
          )}
          {selectedParcel && isEditing && (
            <ParcelMarker
              initialCoordinates={selectedParcel.coordinates}
              onSave={(coordinates) => {
                if (selectedParcel) {
                  handleParcelUpdate({
                    ...selectedParcel,
                    coordinates,
                    area: calculateArea(coordinates as [number, number][]) + ' ха',
                    updatedAt: new Date().toISOString()
                  });
                }
              }}
              onDelete={handleDeleteParcel}
              readOnly={readOnly}
            />
          )}
        </LayerGroup>

        {/* Map Controls */}
        <ZoomControl position="topright" />
        <ScaleControl position="bottomright" />
      </MapContainer>

      {/* Map Controls */}
      {showControls && (
        <MapControls
          isFullscreen={isFullscreen}
          isMeasuring={isMeasuring}
          isCreating={isCreating}
          isEditing={isEditing}
          onToggleFullscreen={toggleFullscreen}
          onToggleMeasure={toggleMeasure}
          onToggleCreate={toggleCreate}
          onSaveChanges={handleSaveChanges}
          onCancel={handleCancel}
          onResetView={resetView}
          onToggleMapView={toggleMapView}
          mapView={mapView.mode}
          readOnly={readOnly}
          mapProvider={mapProvider}
          onMapProviderChange={handleMapProviderChange}
          toggleMapView={toggleMapView}
          mapRef={mapRef}
          setWeatherPosition={setWeatherPosition}
          setShowWeather={setShowWeather}
          showWeather={showWeather}
          toggleFullscreen={toggleFullscreen}
        />
      )}

      {/* Parcel Details Panel */}
      {selectedParcel && !isCreating && !isEditing && (
        <ParcelDetailsPanel
          parcel={selectedParcel}
          onEdit={handleEditClick}
          onDelete={handleDeleteParcel}
          onAnalyzeNDVI={() => setShowNDVIAnalysis(true)}
          onClose={() => setSelectedParcel(null)}
        />
      )}

      {/* NDVI Analysis Modal */}
      {showNDVIAnalysis && selectedParcel && (
        <div className="fixed inset-0 z-[1000] bg-black/50 flex items-center justify-center p-4">
          <NDVIAnalysis 
            parcel={{
              id: selectedParcel.id,
              name: selectedParcel.name,
              coordinates: selectedParcel.coordinates as [number, number][],
              area: parseFloat(selectedParcel.area) || 0,
            }}
            onClose={() => setShowNDVIAnalysis(false)}
            className="w-full max-w-5xl"
          />
        </div>
      )}

      {/* Parcel Form */}
      {(isCreating || isEditing) && (
        <ParcelForm
          parcel={formData}
          onChange={handleFormChange}
          onSave={handleSaveChanges}
          onCancel={handleCancel}
          isEditing={isEditing}
        />
      )}

      {/* Weather Widget */}
      {showWeather && weatherPosition && (
        <div className="absolute top-4 left-4 z-[1000] w-80">
          <WeatherWidget 
            latitude={weatherPosition[0]} 
            longitude={weatherPosition[1]} 
          />
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute -right-2 -top-2 bg-white dark:bg-gray-800 rounded-full shadow-md"
            onClick={() => setShowWeather(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Search Bar */}
      <div className="absolute top-4 right-4 z-[1000] w-80 bg-background/80 backdrop-blur-sm rounded-md shadow-lg p-2">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Търсене на парцели..."
            className="w-full bg-background pl-8"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        {/* Search Results */}
        {searchQuery && (
          <div className="mt-2 max-h-60 overflow-y-auto">
            {parcels
              .filter(parcel => 
                parcel.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                parcel.variety.toLowerCase().includes(searchQuery.toLowerCase())
              )
              .map(parcel => (
                <div 
                  key={String(parcel.id)}
                  className="p-2 hover:bg-accent rounded cursor-pointer text-sm"
                  onClick={() => {
                    handleParcelClick(parcel);
                    setSearchQuery('');
                  }}
                >
                  <div className="font-medium">{parcel.name}</div>
                  <div className="text-xs text-muted-foreground">{parcel.variety} • {parcel.area}</div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
