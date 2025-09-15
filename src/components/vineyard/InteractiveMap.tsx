import React, { useState } from 'react'
import { useTheme } from '../../contexts/ThemeContext'
import { MapContainer, TileLayer, Polygon, Marker, Popup, useMap } from 'react-leaflet'
import { LatLngExpression } from 'leaflet'
import { Layers, Maximize2, Minimize2, MapPin } from 'lucide-react'
import 'leaflet/dist/leaflet.css'

// Mock data за лозови парцели
const vineyardParcels = [
  {
    id: 1,
    name: 'Парцел А1 - Каберне Совиньон',
    coordinates: [
      [42.1354, 24.7453],
      [42.1364, 24.7463],
      [42.1374, 24.7453],
      [42.1364, 24.7443]
    ] as LatLngExpression[],
    variety: 'Каберне Совиньон',
    age: 8,
    area: '2.3 хектара',
    status: 'Отлично състояние'
  },
  {
    id: 2,
    name: 'Парцел Б2 - Мерло',
    coordinates: [
      [42.1384, 24.7473],
      [42.1394, 24.7483],
      [42.1404, 24.7473],
      [42.1394, 24.7463]
    ] as LatLngExpression[],
    variety: 'Мерло',
    age: 12,
    area: '1.8 хектара',
    status: 'Добро състояние'
  },
  {
    id: 3,
    name: 'Парцел В3 - Шардоне',
    coordinates: [
      [42.1344, 24.7483],
      [42.1354, 24.7493],
      [42.1364, 24.7483],
      [42.1354, 24.7473]
    ] as LatLngExpression[],
    variety: 'Шардоне',
    age: 5,
    area: '3.1 хектара',
    status: 'Отлично състояние'
  }
]

interface InteractiveMapProps {
  className?: string
}

export default function InteractiveMap({ className = '' }: InteractiveMapProps) {
  // Safely use theme with fallback
  let theme = 'dark'
  try {
    const themeContext = useTheme()
    theme = themeContext.theme
  } catch (error) {
    // Fallback to dark theme if no ThemeProvider
    theme = 'dark'
  }

  const [selectedParcel, setSelectedParcel] = useState<number | null>(null)
  const [mapView, setMapView] = useState<'2d' | '3d'>('2d')
  const [isFullscreen, setIsFullscreen] = useState(false)

  const getParcelColor = (parcel: typeof vineyardParcels[0]) => {
    switch (parcel.variety) {
      case 'Каберне Совиньон': return '#dc2626'
      case 'Мерло': return '#7c3aed'
      case 'Шардоне': return '#059669'
      default: return '#3b82f6'
    }
  }

  return (
    <div className={`${className} ${theme === 'dark' ? 'bg-slate-800' : 'bg-white'} rounded-lg border ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'} overflow-hidden`}>
      {/* Header */}
      <div className={`p-4 border-b ${theme === 'dark' ? 'border-slate-700 bg-slate-800' : 'border-gray-200 bg-gray-50'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <MapPin className={`w-5 h-5 mr-2 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
            <h3 className="text-lg font-semibold">Интерактивна карта</h3>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setMapView(mapView === '2d' ? '3d' : '2d')}
              className={`px-3 py-1 rounded text-sm ${
                mapView === '3d' 
                  ? theme === 'dark' ? 'bg-green-600 text-white' : 'bg-green-500 text-white'
                  : theme === 'dark' ? 'bg-slate-700 text-slate-300' : 'bg-gray-200 text-gray-700'
              }`}
            >
              <Layers className="w-4 h-4 inline mr-1" />
              {mapView === '2d' ? '3D' : '2D'}
            </button>
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className={`p-2 rounded ${theme === 'dark' ? 'hover:bg-slate-700' : 'hover:bg-gray-200'}`}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className={`relative ${isFullscreen ? 'h-96' : 'h-64'}`}>
        <MapContainer
          center={[42.1364, 24.7463]}
          zoom={15}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          
          {vineyardParcels.map((parcel) => (
            <Polygon
              key={parcel.id}
              positions={parcel.coordinates}
              pathOptions={{
                color: getParcelColor(parcel),
                fillColor: getParcelColor(parcel),
                fillOpacity: selectedParcel === parcel.id ? 0.7 : 0.4,
                weight: selectedParcel === parcel.id ? 3 : 2
              }}
              eventHandlers={{
                click: () => setSelectedParcel(parcel.id)
              }}
            >
              <Popup>
                <div className="p-2">
                  <h4 className="font-semibold text-gray-900">{parcel.name}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    <strong>Сорт:</strong> {parcel.variety}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Възраст:</strong> {parcel.age} години
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Площ:</strong> {parcel.area}
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Състояние:</strong> {parcel.status}
                  </p>
                </div>
              </Popup>
            </Polygon>
          ))}
        </MapContainer>
      </div>

      {/* Legend */}
      <div className={`p-4 border-t ${theme === 'dark' ? 'border-slate-700' : 'border-gray-200'}`}>
        <h4 className="text-sm font-medium mb-2">Легенда:</h4>
        <div className="flex flex-wrap gap-4">
          {vineyardParcels.map((parcel) => (
            <div key={parcel.id} className="flex items-center">
              <div 
                className="w-4 h-4 rounded mr-2"
                style={{ backgroundColor: getParcelColor(parcel) }}
              />
              <span className="text-sm">{parcel.variety}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}