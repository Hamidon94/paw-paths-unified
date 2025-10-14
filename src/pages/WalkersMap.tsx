import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

// Fix for default marker icon issue with Webpack
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

interface Walker {
  id: string;
  city: string;
  user: { first_name: string; last_name: string; };
  // Add other walker properties as needed
}

interface WalkersMapProps {
  walkers: Walker[];
}

// Simple geocoding approximation for French cities
const getCoordinatesForCity = (city: string) => {
  switch (city.toLowerCase()) {
    case 'paris': return [48.8566, 2.3522];
    case 'lyon': return [45.7640, 4.8357];
    case 'marseille': return [43.2965, 5.3698];
    case 'toulouse': return [43.6047, 1.4442];
    case 'nice': return [43.7102, 7.2620];
    case 'nantes': return [47.2184, -1.5536];
    case 'strasbourg': return [48.5830, 7.7521];
    case 'bordeaux': return [44.8378, -0.5792];
    case 'lille': return [50.6292, 3.0573];
    default: return [46.603354, 1.888334]; // Center of France as fallback
  }
};

export const WalkersMap: React.FC<WalkersMapProps> = ({ walkers }) => {
  const center: [number, number] = [46.603354, 1.888334]; // Center of France
  const zoom = 5;

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Carte des promeneurs</CardTitle>
        <CardDescription>
          Visualisez les promeneurs disponibles sur la carte.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[400px] w-full rounded-md overflow-hidden">
          <MapContainer center={center} zoom={zoom} scrollWheelZoom={false} className="h-full w-full">
            <TileLayer
              attribution=
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {walkers.map((walker) => {
              const coords = getCoordinatesForCity(walker.city || 'France');
              return (
                <Marker key={walker.id} position={[coords[0], coords[1]]}>
                  <Popup>
                    <b>{walker.user?.first_name} {walker.user?.last_name}</b><br />
                    {walker.city}
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        </div>
      </CardContent>
    </Card>
  );
};

