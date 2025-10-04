import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, useMap, GeoJSON, LayersControl } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { format } from 'date-fns';
import { bg } from 'date-fns/locale';
import { CalendarIcon, Download, Info, Layers, Maximize2, Minimize2, X } from 'lucide-react';
import { cn } from '@/lib/utils';

// NDVI color scale
const NDVI_COLORS = [
  { value: -1.0, color: '#000000' },   // Black - No data
  { value: -0.2, color: '#8B4513' },   // Brown - Bare soil
  { value: 0.0, color: '#F5F5DC' },    // Beige - Very low vegetation
  { value: 0.1, color: '#F5DEB3' },    // Wheat - Low vegetation
  { value: 0.2, color: '#90EE90' },    // Light green - Moderate vegetation
  { value: 0.3, color: '#32CD32' },    // Lime green - Healthy vegetation
  { value: 0.4, color: '#228B22' },    // Forest green - Very healthy vegetation
  { value: 0.5, color: '#006400' },    // Dark green - Dense vegetation
  { value: 0.6, color: '#004d00' },    // Very dark green - Very dense vegetation
  { value: 1.0, color: '#003300' },    // Darkest green - Extremely dense vegetation
];

interface NDVIResult {
  date: string;
  ndvi: number;
  area: number;
  healthyArea: number;
  unhealthyArea: number;
  imageUrl: string;
  geoJson: any;
}

interface NDVIAnalysisProps {
  parcel: {
    id: string;
    name: string;
    coordinates: [number, number][];
    area: number;
  };
  onClose: () => void;
  className?: string;
}

const NDVIAnalysis: React.FC<NDVIAnalysisProps> = ({ parcel, onClose, className = '' }) => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [ndviResults, setNdviResults] = useState<NDVIResult[]>([]);
  const [selectedResult, setSelectedResult] = useState<NDVIResult | null>(null);
  const [opacity, setOpacity] = useState<number[]>([70]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const mapRef = useRef<L.Map>(null);

  // Mock data - in a real app, this would come from an API
  useEffect(() => {
    // Simulate API call
    const fetchNDVIData = async () => {
      setIsLoading(true);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock NDVI data
      const mockResults: NDVIResult[] = [
        {
          date: '2023-06-15',
          ndvi: 0.68,
          area: parcel.area * 10000, // Convert to m²
          healthyArea: Math.round(parcel.area * 0.85 * 10000),
          unhealthyArea: Math.round(parcel.area * 0.15 * 10000),
          imageUrl: 'https://storage.googleapis.com/gee-sandbox-ndvi/ndvi_example_1.jpg',
          geoJson: {
            type: 'FeatureCollection',
            features: [
              {
                type: 'Feature',
                properties: { ndvi: 0.68 },
                geometry: {
                  type: 'Polygon',
                  coordinates: [parcel.coordinates.map(coord => [coord[1], coord[0]])]
                }
              }
            ]
          }
        },
        // Add more mock data points for different dates
        {
          date: '2023-05-20',
          ndvi: 0.72,
          area: parcel.area * 10000,
          healthyArea: Math.round(parcel.area * 0.88 * 10000),
          unhealthyArea: Math.round(parcel.area * 0.12 * 10000),
          imageUrl: 'https://storage.googleapis.com/gee-sandbox-ndvi/ndvi_example_2.jpg',
          geoJson: {
            type: 'FeatureCollection',
            features: [
              {
                type: 'Feature',
                properties: { ndvi: 0.72 },
                geometry: {
                  type: 'Polygon',
                  coordinates: [parcel.coordinates.map(coord => [coord[1], coord[0]])]
                }
              }
            ]
          }
        },
        {
          date: '2023-04-10',
          ndvi: 0.58,
          area: parcel.area * 10000,
          healthyArea: Math.round(parcel.area * 0.75 * 10000),
          unhealthyArea: Math.round(parcel.area * 0.25 * 10000),
          imageUrl: 'https://storage.googleapis.com/gee-sandbox-ndvi/ndvi_example_3.jpg',
          geoJson: {
            type: 'FeatureCollection',
            features: [
              {
                type: 'Feature',
                properties: { ndvi: 0.58 },
                geometry: {
                  type: 'Polygon',
                  coordinates: [parcel.coordinates.map(coord => [coord[1], coord[0]])]
                }
              }
            ]
          }
        },
      ];
      
      setNdviResults(mockResults);
      if (mockResults.length > 0) {
        setSelectedResult(mockResults[0]);
      }
      setIsLoading(false);
    };

    fetchNDVIData();
  }, [parcel]);

  // Fit map bounds to parcel
  useEffect(() => {
    if (mapRef.current && parcel.coordinates.length > 0) {
      const bounds = L.polygon(parcel.coordinates).getBounds();
      mapRef.current.fitBounds(bounds, { padding: [20, 20] });
    }
  }, [parcel.coordinates]);

  // Calculate color for NDVI value
  const getColorForNDVI = (ndvi: number) => {
    if (ndvi < -1) return NDVI_COLORS[0].color;
    if (ndvi > 1) return NDVI_COLORS[NDVI_COLORS.length - 1].color;
    
    for (let i = 1; i < NDVI_COLORS.length; i++) {
      if (ndvi < NDVI_COLORS[i].value) {
        const lower = NDVI_COLORS[i - 1];
        const upper = NDVI_COLORS[i];
        const ratio = (ndvi - lower.value) / (upper.value - lower.value);
        return interpolateColor(lower.color, upper.color, ratio);
      }
    }
    
    return NDVI_COLORS[NDVI_COLORS.length - 1].color;
  };

  // Helper function to interpolate between two colors
  const interpolateColor = (color1: string, color2: string, ratio: number) => {
    const r1 = parseInt(color1.substring(1, 3), 16);
    const g1 = parseInt(color1.substring(3, 5), 16);
    const b1 = parseInt(color1.substring(5, 7), 16);
    
    const r2 = parseInt(color2.substring(1, 3), 16);
    const g2 = parseInt(color2.substring(3, 5), 16);
    const b2 = parseInt(color2.substring(5, 7), 16);
    
    const r = Math.round(r1 + (r2 - r1) * ratio);
    const g = Math.round(g1 + (g2 - g1) * ratio);
    const b = Math.round(b1 + (b2 - b1) * ratio);
    
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  };

  // Style for GeoJSON layer
  const geoJsonStyle = () => {
    return {
      fillColor: getColorForNDVI(selectedResult?.ndvi || 0),
      weight: 2,
      opacity: 1,
      color: 'white',
      dashArray: '3',
      fillOpacity: opacity[0] / 100,
    };
  };

  // Handle date change
  const handleDateChange = (newDate: Date | undefined) => {
    setDate(newDate);
    // In a real app, we would fetch NDVI data for the selected date
    // For now, we'll just use the mock data
  };

  // Toggle fullscreen
  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  // Format area in m² or ha
  const formatArea = (area: number) => {
    if (area >= 10000) {
      return `${(area / 10000).toFixed(2)} ха`;
    }
    return `${Math.round(area)} м²`;
  };

  // Format date for display
  const formatDisplayDate = (dateString: string) => {
    return format(new Date(dateString), 'dd MMM yyyy', { locale: bg });
  };

  return (
    <Card className={cn("w-full h-full flex flex-col", className, {
      'fixed inset-0 z-50 m-0': isFullscreen,
      'h-[80vh]': !isFullscreen,
    })}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <div className="flex items-center space-x-2">
          <Layers className="h-5 w-5 text-primary" />
          <CardTitle className="text-lg font-semibold">
            NDVI Анализ: {parcel.name}
          </CardTitle>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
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
          <Button variant="ghost" size="icon" onClick={onClose} title="Затвори">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 flex flex-col md:flex-row gap-4 overflow-hidden">
        {/* Left panel - Map and controls */}
        <div className="flex-1 flex flex-col h-full min-h-[400px] md:min-h-0">
          <div className="flex-1 rounded-md overflow-hidden border">
            <MapContainer
              center={[parcel.coordinates[0][0], parcel.coordinates[0][1]]}
              zoom={15}
              style={{ height: '100%', width: '100%' }}
              zoomControl={false}
              ref={mapRef}
            >
              <TileLayer
                url="https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}"
                attribution='&copy; <a href="https://www.google.com/maps">Google Maps</a>'
              />
              
              {selectedResult && (
                <GeoJSON
                  key={`ndvi-${selectedResult.date}`}
                  data={selectedResult.geoJson}
                  style={geoJsonStyle}
                />
              )}
            </MapContainer>
          </div>
          
          <div className="mt-2 flex items-center justify-between">
            <div className="text-sm text-muted-foreground">
              Прозрачност: {opacity}%
            </div>
            <Slider
              value={opacity}
              onValueChange={setOpacity}
              max={100}
              step={1}
              className="w-40"
            />
          </div>
          
          <div className="mt-2">
            <div className="flex items-center justify-between text-sm">
              <span>Легенда:</span>
              <div className="flex items-center space-x-1">
                <span className="text-xs">Ниска</span>
                <div className="h-4 w-6 bg-gradient-to-r from-[#8B4513] via-[#32CD32] to-[#003300]"></div>
                <span className="text-xs">Висока</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right panel - Data and controls */}
        <div className="w-full md:w-80 flex flex-col space-y-4">
          <Tabs defaultValue="analysis" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="analysis">Анализ</TabsTrigger>
              <TabsTrigger value="history">История</TabsTrigger>
            </TabsList>
            
            <TabsContent value="analysis" className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-medium">Дата на изследване</h3>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-[240px] justify-start text-left font-normal",
                          !date && "text-muted-foreground"
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP", { locale: bg }) : <span>Избери дата</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={handleDateChange}
                        initialFocus
                        locale={bg}
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                
                {selectedResult && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">NDVI индекс:</span>
                      <span className="font-medium">{selectedResult.ndvi.toFixed(2)}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Площ:</span>
                      <span className="font-medium">{formatArea(selectedResult.area)}</span>
                    </div>
                    <div className="flex items-center justify-between text-green-600">
                      <span className="text-sm">Здравословна площ:</span>
                      <span className="font-medium">{formatArea(selectedResult.healthyArea)}</span>
                    </div>
                    <div className="flex items-center justify-between text-amber-600">
                      <span className="text-sm">Недостатъчно здрава площ:</span>
                      <span className="font-medium">{formatArea(selectedResult.unhealthyArea)}</span>
                    </div>
                    <div className="pt-2">
                      <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-amber-500 via-green-400 to-green-600"
                          style={{ 
                            width: `${(selectedResult.ndvi + 1) * 50}%`,
                            backgroundImage: 'linear-gradient(to right, #f59e0b, #84cc16, #16a34a)'
                          }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-xs text-muted-foreground mt-1">
                        <span>-1.0</span>
                        <span>0.0</span>
                        <span>1.0</span>
                      </div>
                    </div>
                  </div>
                )}
                
                <div className="pt-2">
                  <Button variant="outline" size="sm" className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Изтечи отчет
                  </Button>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="history" className="space-y-2">
              {isLoading ? (
                <div className="flex items-center justify-center h-32">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                  {ndviResults.map((result, index) => (
                    <div 
                      key={result.date}
                      className={`p-3 rounded-md border cursor-pointer hover:bg-accent ${selectedResult?.date === result.date ? 'bg-accent' : ''}`}
                      onClick={() => setSelectedResult(result)}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{formatDisplayDate(result.date)}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          result.ndvi > 0.6 ? 'bg-green-100 text-green-800' : 
                          result.ndvi > 0.3 ? 'bg-amber-100 text-amber-800' : 
                          'bg-red-100 text-red-800'
                        }`}>
                          NDVI: {result.ndvi.toFixed(2)}
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-xs text-muted-foreground">
                        <span>{formatArea(result.healthyArea)} здрави</span>
                        <span>{formatArea(result.unhealthyArea)} проблемни</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
          
          <div className="mt-auto pt-4 border-t">
            <div className="flex items-center text-sm text-muted-foreground">
              <Info className="h-4 w-4 mr-2" />
              <span>NDVI индексът показва здравословното състояние на растителността.</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NDVIAnalysis;
