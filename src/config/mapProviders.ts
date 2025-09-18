import { TileLayer } from 'react-leaflet';

interface MapProvider {
  id: string;
  name: string;
  attribution: string;
  url: string;
  maxZoom?: number;
  subdomains?: string[];
  variant?: string;
  accessToken?: string;
}

export const mapProviders: MapProvider[] = [
  {
    id: 'openstreetmap',
    name: 'OpenStreetMap',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  },
  {
    id: 'google_roadmap',
    name: 'Google Пътна карта',
    url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
    attribution: '&copy; Google',
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
    maxZoom: 20,
  },
  {
    id: 'google_satellite',
    name: 'Google Сателит',
    url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',
    attribution: '&copy; Google',
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
    maxZoom: 20,
  },
  {
    id: 'google_hybrid',
    name: 'Google Хибрид',
    url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}',
    attribution: '&copy; Google',
    subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
    maxZoom: 20,
  },
  {
    id: 'esri_world_imagery',
    name: 'ESRI World Imagery',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community',
    maxZoom: 19,
  },
  {
    id: 'opentopomap',
    name: 'OpenTopoMap',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)',
    maxZoom: 17,
  },
];

// Default map provider
export const defaultMapProvider = mapProviders[0];

// Helper function to get a map provider by ID
export const getMapProvider = (id: string): MapProvider => {
  return mapProviders.find(provider => provider.id === id) || defaultMapProvider;
};

// Helper component to render a map layer based on provider
export const MapLayer: React.FC<{ provider: MapProvider }> = ({ provider }) => {
  return (
    <TileLayer
      url={provider.url}
      attribution={provider.attribution}
      maxZoom={provider.maxZoom}
      subdomains={provider.subdomains}
    />
  );
};
