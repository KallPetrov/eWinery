import React, { useState, useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  GeoJSON,
  Marker,
  Popup,
  LayersControl,
  FeatureGroup,
} from "react-leaflet";
import { Icon } from "leaflet";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Layers, Thermometer, Droplets, Wind, Eye, Map } from "lucide-react";
import { ThemeProvider } from '@/contexts/ThemeContext';
import { ToastProvider } from '@/contexts/ToastContext';

// Mock data for vineyard parcels
const mockVineyardParcels = {
  type: "FeatureCollection",
  features: [
    {
      type: "Feature",
      properties: {
        id: 1,
        name: "Парцел Мерло",
        area: "5.2 хектара",
        variety: "Мерло",
        plantingYear: 2015,
        soilType: "Глинесто-песъчлива",
        elevation: "320м",
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [23.3213, 42.6954],
            [23.3253, 42.6964],
            [23.3263, 42.6934],
            [23.3223, 42.6924],
            [23.3213, 42.6954],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        id: 2,
        name: "Парцел Каберне",
        area: "3.8 хектара",
        variety: "Каберне Совиньон",
        plantingYear: 2017,
        soilType: "Варовикова",
        elevation: "340м",
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [23.3313, 42.6914],
            [23.3353, 42.6924],
            [23.3363, 42.6894],
            [23.3323, 42.6884],
            [23.3313, 42.6914],
          ],
        ],
      },
    },
    {
      type: "Feature",
      properties: {
        id: 3,
        name: "Парцел Шардоне",
        area: "4.5 хектара",
        variety: "Шардоне",
        plantingYear: 2016,
        soilType: "Песъчлива",
        elevation: "290м",
      },
      geometry: {
        type: "Polygon",
        coordinates: [
          [
            [23.3413, 42.6874],
            [23.3453, 42.6884],
            [23.3463, 42.6854],
            [23.3423, 42.6844],
            [23.3413, 42.6874],
          ],
        ],
      },
    },
  ],
};

// Mock weather station data
const weatherStations = [
  {
    id: 1,
    name: "Станция 1",
    position: [42.6954, 23.3253],
    temperature: 22.5,
    humidity: 65,
    rainfall: 0,
    windSpeed: 8,
  },
  {
    id: 2,
    name: "Станция 2",
    position: [42.6914, 23.3353],
    temperature: 23.1,
    humidity: 62,
    rainfall: 0,
    windSpeed: 6,
  },
  {
    id: 3,
    name: "Станция 3",
    position: [42.6874, 23.3453],
    temperature: 21.8,
    humidity: 68,
    rainfall: 0.2,
    windSpeed: 10,
  },
];

interface VineyardMapProps {
  center?: [number, number];
  zoom?: number;
  height?: string;
  onParcelSelect?: (parcel: any) => void;
}

const VineyardMapContent: React.FC<VineyardMapProps> = ({
  center = [42.6914, 23.3353], // Default center coordinates
  zoom = 14,
  height = "500px",
  onParcelSelect = () => {},
}) => {
  const [selectedParcel, setSelectedParcel] = useState<any>(null);
  const [mapView, setMapView] = useState<"2d" | "3d">("2d");
  const [showWeatherStations, setShowWeatherStations] = useState(true);
  const [showSoilData, setShowSoilData] = useState(false);
  const [showIrrigation, setShowIrrigation] = useState(false);
  const [selectedYear, setSelectedYear] = useState("2023");

  // Style function for GeoJSON parcels
  const parcelStyle = (feature: any) => {
    return {
      fillColor: getColorByVariety(feature.properties.variety),
      weight: 2,
      opacity: 1,
      color: "white",
      dashArray: "3",
      fillOpacity: 0.7,
    };
  };

  // Get color based on grape variety
  const getColorByVariety = (variety: string) => {
    switch (variety) {
      case "Мерло":
        return "#8B0000"; // Dark red
      case "Каберне Совиньон":
        return "#4B0082"; // Indigo
      case "Шардоне":
        return "#FFD700"; // Gold
      default:
        return "#3388ff"; // Default blue
    }
  };

  // Handle parcel click
  const handleParcelClick = (event: any) => {
    const parcel = event.target.feature;
    setSelectedParcel(parcel);
    onParcelSelect(parcel);
  };

  // Weather station icon
  const weatherStationIcon = new Icon({
    iconUrl:
      "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  // Toggle 3D view
  const toggle3DView = () => {
    setMapView(mapView === "2d" ? "3d" : "2d");
    // In a real implementation, this would integrate with a 3D library like Cesium or mapbox-gl-js
  };

  return (
    <Card className="w-full bg-gradient-to-br from-blue-50 to-cyan-50 border-blue-200 shadow-lg">
      <CardContent className="p-0">
        <div className="p-4 border-b border-blue-200 flex justify-between items-center bg-white/70 backdrop-blur-sm">
          <div className="flex items-center space-x-2">
            <h3 className="text-lg font-medium text-blue-900">
              Интерактивна карта на лозовите масиви
            </h3>
            <Badge variant="outline" className="ml-2 bg-blue-100 text-blue-700 border-blue-300">
              {selectedYear}
            </Badge>
          </div>
          <div className="flex items-center space-x-4">
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-[120px] bg-white/70">
                <SelectValue placeholder="Година" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2022">2022</SelectItem>
                <SelectItem value="2021">2021</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              onClick={toggle3DView}
              className="flex items-center bg-white/70"
            >
              {mapView === "2d" ? (
                <>
                  <Map className="mr-2 h-4 w-4" /> 3D изглед
                </>
              ) : (
                <>
                  <Layers className="mr-2 h-4 w-4" /> 2D изглед
                </>
              )}
            </Button>
          </div>
        </div>

        <Tabs defaultValue="map" className="w-full">
          <div className="flex justify-between items-center px-4 pt-2 bg-white/50">
            <TabsList className="bg-white/70">
              <TabsTrigger value="map" className="data-[state=active]:bg-blue-500 data-[state=active]:text-white">Карта</TabsTrigger>
              <TabsTrigger value="layers" className="data-[state=active]:bg-green-500 data-[state=active]:text-white">Слоеве</TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-500 data-[state=active]:text-white">Анализ</TabsTrigger>
            </TabsList>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Switch
                  id="weather-stations"
                  checked={showWeatherStations}
                  onCheckedChange={setShowWeatherStations}
                />
                <Label htmlFor="weather-stations" className="text-sm text-blue-800">
                  Метео станции
                </Label>
              </div>
            </div>
          </div>

          <TabsContent value="map" className="mt-0">
            <div style={{ height, width: "100%" }}>
              <MapContainer
                center={center}
                zoom={zoom}
                style={{ height: "100%", width: "100%", background: "#f0f8ff" }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <LayersControl position="topright">
                  <LayersControl.BaseLayer checked name="OpenStreetMap">
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                  </LayersControl.BaseLayer>
                  <LayersControl.BaseLayer name="Satellite">
                    <TileLayer
                      attribution="&copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community"
                      url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                    />
                  </LayersControl.BaseLayer>

                  <LayersControl.Overlay checked name="Лозови парцели">
                    <GeoJSON
                      data={mockVineyardParcels as any}
                      style={parcelStyle}
                      onEachFeature={(feature, layer) => {
                        layer.on({
                          click: handleParcelClick,
                        });
                      }}
                    />
                  </LayersControl.Overlay>

                  {showWeatherStations && (
                    <LayersControl.Overlay checked name="Метео станции">
                      <FeatureGroup>
                        {weatherStations.map((station) => (
                          <Marker
                            key={station.id}
                            position={station.position as [number, number]}
                            icon={weatherStationIcon}
                          >
                            <Popup>
                              <div className="p-2">
                                <h4 className="font-medium">{station.name}</h4>
                                <div className="grid grid-cols-2 gap-2 mt-2">
                                  <div className="flex items-center">
                                    <Thermometer className="h-4 w-4 mr-1" />
                                    <span>{station.temperature}°C</span>
                                  </div>
                                  <div className="flex items-center">
                                    <Droplets className="h-4 w-4 mr-1" />
                                    <span>{station.humidity}%</span>
                                  </div>
                                  <div className="flex items-center">
                                    <Wind className="h-4 w-4 mr-1" />
                                    <span>{station.windSpeed} км/ч</span>
                                  </div>
                                  <div className="flex items-center">
                                    <Droplets className="h-4 w-4 mr-1" />
                                    <span>{station.rainfall} мм</span>
                                  </div>
                                </div>
                              </div>
                            </Popup>
                          </Marker>
                        ))}
                      </FeatureGroup>
                    </LayersControl.Overlay>
                  )}

                  {showSoilData && (
                    <LayersControl.Overlay name="Почвени данни">
                      {/* Soil data overlay would go here */}
                      <FeatureGroup>
                        {/* Soil data visualization */}
                      </FeatureGroup>
                    </LayersControl.Overlay>
                  )}

                  {showIrrigation && (
                    <LayersControl.Overlay name="Напоителни системи">
                      {/* Irrigation systems overlay would go here */}
                      <FeatureGroup>
                        {/* Irrigation visualization */}
                      </FeatureGroup>
                    </LayersControl.Overlay>
                  )}
                </LayersControl>
              </MapContainer>
            </div>
          </TabsContent>

          <TabsContent value="layers" className="p-4 bg-white/50">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4 p-4 bg-white/70 rounded-lg">
                <h4 className="font-medium text-blue-800">Данни за визуализация</h4>
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="soil-data"
                      checked={showSoilData}
                      onCheckedChange={setShowSoilData}
                    />
                    <Label htmlFor="soil-data" className="text-blue-700">Почвени данни</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      id="irrigation"
                      checked={showIrrigation}
                      onCheckedChange={setShowIrrigation}
                    />
                    <Label htmlFor="irrigation" className="text-blue-700">Напоителни системи</Label>
                  </div>
                </div>
              </div>

              <div className="space-y-4 p-4 bg-white/70 rounded-lg">
                <h4 className="font-medium text-green-800">Легенда</h4>
                <div className="space-y-2">
                  {["Мерло", "Каберне Совиньон", "Шардоне"].map((variety) => (
                    <div key={variety} className="flex items-center space-x-2 p-2 bg-white/50 rounded">
                      <div
                        className="w-4 h-4 rounded-full shadow-sm"
                        style={{ backgroundColor: getColorByVariety(variety) }}
                      />
                      <span className="text-green-800 font-medium">{variety}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="p-4 bg-white/50">
            <div className="text-center py-8">
              <Eye className="mx-auto h-12 w-12 text-purple-400" />
              <h3 className="mt-2 font-medium text-purple-800">Анализ на данни</h3>
              <p className="text-sm text-purple-600 mt-1">
                Тук ще бъдат визуализирани аналитични данни за избраните
                парцели.
              </p>
            </div>
          </TabsContent>
        </Tabs>

        {selectedParcel && (
          <div className="border-t border-blue-200 p-4 bg-gradient-to-r from-blue-50 to-cyan-50">
            <h4 className="font-medium text-blue-900">{selectedParcel.properties.name}</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-2">
              <div className="p-2 bg-white/70 rounded">
                <p className="text-sm text-blue-600">Сорт</p>
                <p className="font-medium text-blue-900">{selectedParcel.properties.variety}</p>
              </div>
              <div className="p-2 bg-white/70 rounded">
                <p className="text-sm text-blue-600">Площ</p>
                <p className="font-medium text-blue-900">{selectedParcel.properties.area}</p>
              </div>
              <div className="p-2 bg-white/70 rounded">
                <p className="text-sm text-blue-600">
                  Година на засаждане
                </p>
                <p className="font-medium text-blue-900">{selectedParcel.properties.plantingYear}</p>
              </div>
              <div className="p-2 bg-white/70 rounded">
                <p className="text-sm text-blue-600">Тип почва</p>
                <p className="font-medium text-blue-900">{selectedParcel.properties.soilType}</p>
              </div>
            </div>
            <div className="flex justify-end mt-4 gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => setSelectedParcel(null)}
                className="bg-white/70"
              >
                Затвори
              </Button>
              <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
                Детайли
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default function VineyardMap() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <VineyardMapContent />
      </ToastProvider>
    </ThemeProvider>
  );
}