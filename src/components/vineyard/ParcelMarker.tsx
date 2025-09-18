import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useMap, Marker, Popup, Polygon, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { Button } from '@/components/ui/button';
import { X, Save, Trash2, Edit2, Move } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

interface ParcelMarkerProps {
  onSave?: (coordinates: L.LatLngExpression[]) => void;
  onEdit?: (coordinates: L.LatLngExpression[]) => void;
  onDelete?: () => void;
  initialCoordinates?: L.LatLngExpression[];
  readOnly?: boolean;
}

const ParcelMarker: React.FC<ParcelMarkerProps> = ({
  onSave,
  onEdit,
  onDelete,
  initialCoordinates = [],
  readOnly = false,
}) => {
  const [coordinates, setCoordinates] = useState<L.LatLngExpression[]>(initialCoordinates);
  const [isEditing, setIsEditing] = useState(initialCoordinates.length === 0 && !readOnly);
  const [isDragging, setIsDragging] = useState(false);
  const map = useMap();
  const polygonRef = useRef<L.Polygon | null>(null);

  // Update coordinates when initialCoordinates change
  useEffect(() => {
    if (initialCoordinates.length > 0) {
      setCoordinates(initialCoordinates);
    }
  }, [initialCoordinates]);

  // Handle map click when in editing mode
  useMapEvents({
    click: (e) => {
      if (!isEditing || readOnly) return;
      
      const { lat, lng } = e.latlng;
      setCoordinates(prev => [...prev, [lat, lng]]);
    },
  });

  // Fit bounds when coordinates change
  useEffect(() => {
    if (coordinates.length > 0) {
      const bounds = L.latLngBounds(
        coordinates.map(coord => L.latLng(
          Array.isArray(coord) ? coord[0] : (coord as L.LatLng).lat,
          Array.isArray(coord) ? coord[1] : (coord as L.LatLng).lng
        ))
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [coordinates, map]);

  const handleSave = useCallback(() => {
    if (coordinates.length < 3) {
      toast({
        title: 'Грешка',
        description: 'Необходими са поне 3 точки, за да се създаде парцел.',
        variant: 'destructive',
      });
      return;
    }
    
    if (onSave) {
      onSave(coordinates);
    }
    setIsEditing(false);
    
    toast({
      title: 'Успешно запазване',
      description: 'Координатите на парцела бяха запазени успешно.',
    });
  }, [coordinates, onSave]);

  const handleEdit = useCallback(() => {
    if (onEdit) {
      onEdit(coordinates);
    }
    setIsEditing(false);
    
    toast({
      title: 'Успешно обновяване',
      description: 'Координатите на парцела бяха обновени успешно.',
    });
  }, [coordinates, onEdit]);

  const handleDelete = useCallback(() => {
    if (onDelete) {
      onDelete();
    }
    setCoordinates([]);
    setIsEditing(true);
  }, [onDelete]);

  const handleDragEnd = useCallback((e: L.LeafletEvent) => {
    if (!isEditing || readOnly) return;
    
    const marker = e.target as L.Marker;
    const position = marker.getLatLng();
    const index = marker.options.markerIndex as number;
    
    setCoordinates(prev => {
      const newCoords = [...prev];
      newCoords[index] = [position.lat, position.lng];
      return newCoords;
    });
  }, [isEditing, readOnly]);

  const handlePolygonEdit = useCallback((e: L.LeafletEvent) => {
    if (!isEditing || readOnly) return;
    
    const poly = e.target as L.Polygon;
    const latlngs = poly.getLatLngs();
    
    if (Array.isArray(latlngs[0])) {
      const coords = (latlngs[0] as L.LatLng[]).map(ll => [ll.lat, ll.lng] as [number, number]);
      setCoordinates(coords);
    }
  }, [isEditing, readOnly]);

  // Add event listeners for polygon editing
  useEffect(() => {
    const poly = polygonRef.current;
    if (!poly) return;

    poly.on('editable:vertex:dragend', handlePolygonEdit);
    poly.on('editable:vertex:deleted', handlePolygonEdit);
    
    return () => {
      poly.off('editable:vertex:dragend', handlePolygonEdit);
      poly.off('editable:vertex:deleted', handlePolygonEdit);
    };
  }, [handlePolygonEdit]);

  // Calculate area in hectares
  const calculateArea = useCallback((coords: [number, number][]) => {
    if (coords.length < 3) return 0;
    
    let area = 0;
    const n = coords.length;
    
    // Gauss's area formula
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n;
      const [xi, yi] = coords[i];
      const [xj, yj] = coords[j];
      area += xi * yj - xj * yi;
    }
    
    // Convert from square degrees to hectares (approximate)
    const areaInSqMeters = Math.abs(area) * 111319.9 * 111319.9 * Math.cos(42.7 * Math.PI / 180) / 2;
    return (areaInSqMeters / 10000).toFixed(2);
  }, []);

  const area = React.useMemo(() => {
    if (coordinates.length < 3) return 0;
    const coords = coordinates.map(coord => 
      Array.isArray(coord) ? [coord[0], coord[1]] as [number, number] : [coord.lat, coord.lng] as [number, number]
    );
    return calculateArea(coords);
  }, [coordinates, calculateArea]);

  return (
    <>
      {/* Draw polygon for the parcel */}
      {coordinates.length > 1 && (
        <Polygon
          ref={polygonRef}
          positions={coordinates}
          pathOptions={{
            color: isEditing ? '#3b82f6' : '#10b981',
            weight: 2,
            opacity: 1,
            fillColor: isEditing ? 'rgba(59, 130, 246, 0.2)' : 'rgba(16, 185, 129, 0.2)',
            fillOpacity: 0.5,
            dashArray: isEditing ? '5, 5' : undefined,
          }}
          eventHandlers={{
            click: () => {
              if (!isEditing || readOnly) return;
              const bounds = L.latLngBounds(
                coordinates.map(coord => L.latLng(
                  Array.isArray(coord) ? coord[0] : (coord as L.LatLng).lat,
                  Array.isArray(coord) ? coord[1] : (coord as L.LatLng).lng
                ))
              );
              map.fitBounds(bounds, { padding: [50, 50] });
            },
          }}
        >
          <Popup>
            <div className="space-y-2">
              <h4 className="font-semibold">Данни за парцела</h4>
              <p>Брой точки: {coordinates.length}</p>
              <p>Площ: {area} ха</p>
              
              {!readOnly && (
                <div className="flex space-x-2 mt-2">
                  {isEditing ? (
                    <>
                      <Button
                        size="sm"
                        variant="default"
                        onClick={initialCoordinates.length > 0 ? handleEdit : handleSave}
                        className="flex-1"
                      >
                        <Save className="h-4 w-4 mr-1" />
                        {initialCoordinates.length > 0 ? 'Запази' : 'Създай'}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          if (coordinates.length > 0 && window.confirm('Сигурни ли сте, че искате да изтриете всички точки?')) {
                            setCoordinates([]);
                          }
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </>
                  ) : (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setIsEditing(true)}
                      className="w-full"
                    >
                      <Edit2 className="h-4 w-4 mr-1" />
                      Редактирай
                    </Button>
                  )}
                </div>
              )}
            </div>
          </Popup>
        </Polygon>
      )}

      {/* Draw markers for each coordinate */}
      {coordinates.map((coord, index) => (
        <Marker
          key={index}
          position={coord}
          draggable={isEditing && !readOnly}
          eventHandlers={{
            dragend: handleDragEnd,
          }}
          // @ts-ignore - Custom property to identify the marker
          markerIndex={index}
          icon={L.divIcon({
            className: `custom-marker ${isEditing ? 'editing' : ''}`,
            html: `<div style="background-color: ${isEditing ? '#3b82f6' : '#10b981'}; width: 12px; height: 12px; border-radius: 50%; border: 2px solid white; box-shadow: 0 0 5px rgba(0,0,0,0.3);"></div>`,
            iconSize: [12, 12],
            iconAnchor: [6, 6],
            popupAnchor: [0, -6],
          })}
        >
          <Popup>
            <div className="space-y-2">
              <p>Точка {index + 1}</p>
              <p className="text-sm text-gray-500">
                {Array.isArray(coord) 
                  ? `${coord[0].toFixed(6)}, ${coord[1].toFixed(6)}` 
                  : `${coord.lat.toFixed(6)}, ${coord.lng.toFixed(6)}`}
              </p>
              {isEditing && !readOnly && (
                <Button
                  size="xs"
                  variant="destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCoordinates(prev => prev.filter((_, i) => i !== index));
                  }}
                  className="w-full mt-1"
                >
                  <X className="h-3 w-3 mr-1" />
                  Премахни
                </Button>
              )}
            </div>
          </Popup>
        </Marker>
      ))}

      {/* Instructions when in editing mode */}
      {isEditing && !readOnly && (
        <div className="leaflet-top leaflet-right">
          <div className="leaflet-control leaflet-bar bg-white p-2 rounded shadow-md">
            <div className="flex items-center space-x-2">
              <div className="text-sm text-gray-700">
                <p className="font-medium">Режим на редактиране</p>
                <p className="text-xs">Кликнете върху картата, за да добавите точки</p>
                <p className="text-xs">Дръпнете точките, за да ги преместите</p>
              </div>
              <Button
                size="sm"
                variant={coordinates.length >= 3 ? 'default' : 'outline'}
                disabled={coordinates.length < 3}
                onClick={initialCoordinates.length > 0 ? handleEdit : handleSave}
                className="mt-1"
              >
                <Save className="h-4 w-4 mr-1" />
                {initialCoordinates.length > 0 ? 'Запази промените' : 'Запази парцела'}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  if (coordinates.length > 0 && window.confirm('Сигурни ли сте, че искате да изтриете всички точки?')) {
                    setCoordinates([]);
                  } else if (coordinates.length === 0) {
                    setIsEditing(false);
                  }
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ParcelMarker;
