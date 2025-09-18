import React, { useEffect, useRef, useState, useCallback } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Map as MapLibreMap } from 'maplibre-gl';
import { MapContainer, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useTheme } from '@/contexts/ThemeContext';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Layers, Ruler, MapPin, Globe, ZoomIn, ZoomOut, Compass, Maximize2, Minimize2, X } from 'lucide-react';
import { VineyardParcel } from '@/components/vineyard/InteractiveMap';

interface Map3DProps {
  parcels: VineyardParcel[];
  selectedParcel: VineyardParcel | null;
  initialView: {
    center: [number, number];
    zoom: number;
    pitch?: number;
    bearing?: number;
  };
  onBack: () => void;
  onParcelSelect: (parcel: VineyardParcel) => void;
  className?: string;
}

const Map3D: React.FC<Map3DProps> = ({
  parcels,
  selectedParcel,
  initialView,
  onBack,
  onParcelSelect,
  className = '',
}) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<MapLibreMap | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [mapStyle, setMapStyle] = useState('satellite');
  const { theme } = useTheme();

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current) return;

    // Initialize the map
    map.current = new MapLibreMap({
      container: mapContainer.current,
      style: 'https://api.maptiler.com/maps/hybrid/style.json?key=YOUR_MAPTILER_KEY', // Replace with your MapTiler key
      center: initialView.center,
      zoom: initialView.zoom,
      pitch: initialView.pitch || 45,
      bearing: initialView.bearing || 0,
      antialias: true,
    });

    // Add terrain source
    map.current.on('load', () => {
      if (!map.current) return;

      // Add terrain source
      map.current.addSource('mapbox-dem', {
        type: 'raster-dem',
        url: 'https://demotiles.maplibre.org/terrain-tiles/tiles.json',
        tileSize: 256,
      });

      // Add terrain
      map.current.setTerrain({ source: 'mapbox-dem', exaggeration: 1.5 });

      // Add sky layer for better 3D effect
      map.current.addLayer({
        id: 'sky',
        type: 'sky',
        paint: {
          'sky-type': 'atmosphere',
          'sky-atmosphere-sun': [0.0, 0.0],
          'sky-atmosphere-sun-intensity': 15,
        },
      });

      // Add parcels as 3D extrusions
      parcels.forEach(parcel => {
        if (!map.current) return;

        const sourceId = `parcel-${parcel.id}`;
        const layerId = `parcel-layer-${parcel.id}`;

        // Create a GeoJSON feature for the parcel
        const feature = {
          type: 'Feature' as const,
          properties: { id: parcel.id, name: parcel.name },
          geometry: {
            type: 'Polygon' as const,
            coordinates: [parcel.coordinates.map(coord => 
              Array.isArray(coord) ? [coord[1], coord[0]] : [coord.lng, coord.lat]
            )],
          },
        };

        // Add source and layer for the parcel
        if (map.current.getSource(sourceId)) {
          (map.current.getSource(sourceId) as any).setData({
            type: 'FeatureCollection',
            features: [feature],
          });
        } else {
          map.current.addSource(sourceId, {
            type: 'geojson',
            data: {
              type: 'FeatureCollection',
              features: [feature],
            },
          });

          map.current.addLayer({
            id: layerId,
            type: 'fill-extrusion',
            source: sourceId,
            paint: {
              'fill-extrusion-color': '#4CAF50',
              'fill-extrusion-height': 100, // Height in meters
              'fill-extrusion-base': 0,
              'fill-extrusion-opacity': 0.6,
              'fill-extrusion-height-transition': { duration: 1000, delay: 0 },
            },
          });
        }

        // Add click handler for the parcel
        map.current.on('click', layerId, (e) => {
          if (!e.features) return;
          const clickedParcel = parcels.find(p => p.id === e.features[0].properties.id);
          if (clickedParcel) {
            onParcelSelect(clickedParcel);
          }
        });

        // Change cursor on hover
        map.current.on('mouseenter', layerId, () => {
          if (map.current) map.current.getCanvas().style.cursor = 'pointer';
        });
        map.current.on('mouseleave', layerId, () => {
          if (map.current) map.current.getCanvas().style.cursor = '';
        });
      });
    });

    // Cleanup
    return () => {
      if (map.current) {
        map.current.remove();
        map.current = null;
      }
    };
  }, []);

  // Toggle fullscreen
  const toggleFullscreen = useCallback(() => {
    if (!mapContainer.current) return;

    if (!document.fullscreenElement) {
      mapContainer.current.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  }, []);

  // Handle fullscreen change
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Zoom in/out
  const zoomIn = useCallback(() => {
    if (map.current) {
      map.current.zoomIn();
    }
  }, []);

  const zoomOut = useCallback(() => {
    if (map.current) {
      map.current.zoomOut();
    }
  }, []);

  // Reset bearing (rotation)
  const resetBearing = useCallback(() => {
    if (map.current) {
      map.current.easeTo({
        bearing: 0,
        pitch: 45,
        duration: 1000,
      });
    }
  }, []);

  // Toggle map style
  const toggleMapStyle = useCallback(() => {
    if (!map.current) return;
    
    const newStyle = mapStyle === 'satellite' ? 'streets' : 'satellite';
    setMapStyle(newStyle);
    
    map.current.setStyle(
      newStyle === 'satellite'
        ? 'https://api.maptiler.com/maps/hybrid/style.json?key=YOUR_MAPTILER_KEY'
        : 'https://api.maptiler.com/maps/streets/style.json?key=YOUR_MAPTILER_KEY'
    );
    
    // Re-add terrain after style change
    map.current.once('styledata', () => {
      if (!map.current) return;
      
      map.current.addSource('mapbox-dem', {
        type: 'raster-dem',
        url: 'https://demotiles.maplibre.org/terrain-tiles/tiles.json',
        tileSize: 256,
      });
      
      map.current.setTerrain({ source: 'mapbox-dem', exaggeration: 1.5 });
      
      // Re-add parcels
      parcels.forEach(parcel => {
        const sourceId = `parcel-${parcel.id}`;
        const layerId = `parcel-layer-${parcel.id}`;
        
        if (map.current?.getLayer(layerId)) return;
        
        const feature = {
          type: 'Feature' as const,
          properties: { id: parcel.id, name: parcel.name },
          geometry: {
            type: 'Polygon' as const,
            coordinates: [parcel.coordinates.map(coord => 
              Array.isArray(coord) ? [coord[1], coord[0]] : [coord.lng, coord.lat]
            )],
          },
        };
        
        if (!map.current?.getSource(sourceId)) {
          map.current?.addSource(sourceId, {
            type: 'geojson',
            data: {
              type: 'FeatureCollection',
              features: [feature],
            },
          });
        }
        
        map.current?.addLayer({
          id: layerId,
          type: 'fill-extrusion',
          source: sourceId,
          paint: {
            'fill-extrusion-color': '#4CAF50',
            'fill-extrusion-height': 100,
            'fill-extrusion-base': 0,
            'fill-extrusion-opacity': 0.6,
          },
        });
      });
    });
  }, [mapStyle, parcels]);

  // Highlight selected parcel
  useEffect(() => {
    if (!map.current || !selectedParcel) return;

    const sourceId = `parcel-${selectedParcel.id}`;
    const layerId = `parcel-layer-${selectedParcel.id}`;

    if (map.current.getLayer(layerId)) {
      map.current.setPaintProperty(layerId, 'fill-extrusion-color', '#FF5722');
      map.current.setPaintProperty(layerId, 'fill-extrusion-height', 150);
      
      // Fly to the selected parcel
      const bounds = L.polygon(selectedParcel.coordinates as [number, number][]).getBounds();
      map.current.fitBounds(
        [
          [bounds.getSouthWest().lng, bounds.getSouthWest().lat],
          [bounds.getNorthEast().lng, bounds.getNorthEast().lat],
        ],
        {
          padding: 100,
          duration: 1500,
          pitch: 60,
          bearing: 0,
        }
      );
    }

    return () => {
      if (map.current && map.current.getLayer(layerId)) {
        map.current.setPaintProperty(layerId, 'fill-extrusion-color', '#4CAF50');
        map.current.setPaintProperty(layerId, 'fill-extrusion-height', 100);
      }
    };
  }, [selectedParcel]);

  return (
    <div className={`relative w-full h-full ${className}`}>
      <div
        ref={mapContainer}
        className="w-full h-full"
        style={{ borderRadius: '0.5rem' }}
      />

      {/* Map Controls */}
      <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
        <Button
          variant="outline"
          size="icon"
          onClick={onBack}
          title="Обратно към 2D карта"
          className="bg-white dark:bg-gray-800 shadow-md"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>

        <div className="bg-white dark:bg-gray-800 rounded-md shadow-md p-1 flex flex-col space-y-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={zoomIn}
            title="Увеличи"
            className="h-8 w-8"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={zoomOut}
            title="Намали"
            className="h-8 w-8"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={resetBearing}
            title="Нулирай изгледа"
            className="h-8 w-8"
          >
            <Compass className="h-4 w-4" />
          </Button>
        </div>

        <Button
          variant="outline"
          size="icon"
          onClick={toggleMapStyle}
          title="Превключи карта"
          className="bg-white dark:bg-gray-800 shadow-md"
        >
          <Layers className="h-4 w-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          onClick={toggleFullscreen}
          title={isFullscreen ? 'Излез от пълен екран' : 'Пълен екран'}
          className="bg-white dark:bg-gray-800 shadow-md"
        >
          {isFullscreen ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Attribution */}
      <div className="absolute bottom-2 right-2 z-10 bg-white dark:bg-gray-800 bg-opacity-80 dark:bg-opacity-80 text-xs p-1 rounded text-gray-700 dark:text-gray-300">
        © <a href="https://www.maptiler.com/" target="_blank" rel="noopener noreferrer" className="underline">MapTiler</a>{' '}
        © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="underline">OpenStreetMap</a>
      </div>
    </div>
  );
};

export default Map3D;
