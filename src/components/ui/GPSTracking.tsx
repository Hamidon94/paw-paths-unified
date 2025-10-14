import React, { useState, useEffect } from 'react';
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from "@/integrations/supabase/client";
import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Clock, MapPin, Activity, Camera } from 'lucide-react';

// Fix for default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});

const GPSTracking = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<any>(null);
  const [currentPosition, setCurrentPosition] = useState<[number, number]>([48.8566, 2.3522]);
  const [path, setPath] = useState<[number, number][]>([]);
  const [isTracking, setIsTracking] = useState(false);

  useEffect(() => {
    if (bookingId) {
      fetchBooking();
      startTracking();
    }

    return () => {
      setIsTracking(false);
    };
  }, [bookingId]);

  const fetchBooking = async () => {
    const { data } = await supabase
      .from('bookings')
      .select(`
        *,
        walker:walker_profiles(profile:profiles(first_name, last_name)),
        pet:pets(name, species)
      `)
      .eq('id', bookingId)
      .single();

    if (data) {
      setBooking(data);
      if (data.gps_tracking_data) {
        const trackingData = data.gps_tracking_data as any;
        if (trackingData.path) {
          setPath(trackingData.path);
          if (trackingData.path.length > 0) {
            setCurrentPosition(trackingData.path[trackingData.path.length - 1]);
          }
        }
      }
    }
  };

  const startTracking = () => {
    setIsTracking(true);
    // Simulate GPS tracking (in real app, this would use real GPS data)
    const interval = setInterval(() => {
      setCurrentPosition(prev => {
        const newLat = prev[0] + (Math.random() - 0.5) * 0.001;
        const newLng = prev[1] + (Math.random() - 0.5) * 0.001;
        const newPos: [number, number] = [newLat, newLng];
        setPath(prevPath => [...prevPath, newPos]);
        return newPos;
      });
    }, 5000);

    return () => clearInterval(interval);
  };

  const handleEndService = async () => {
    if (!bookingId) return;

    const { error } = await supabase
      .from('bookings')
      .update({
        status: 'completed',
        gps_tracking_active: false,
        gps_tracking_data: { path }
      })
      .eq('id', bookingId);

    if (!error) {
      alert('Service terminé avec succès!');
      navigate('/dashboard/walker');
    }
  };

  if (!booking) {
    return <div>Chargement...</div>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Suivi GPS en temps réel
            </h1>
            <Badge variant="default" className="text-lg px-4 py-2">
              <Activity className="h-4 w-4 mr-2 animate-pulse" />
              En cours
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Carte */}
            <div className="lg:col-span-2">
              <Card>
                <CardContent className="p-0">
                  <div className="h-[600px] w-full rounded-lg overflow-hidden">
                    <MapContainer
                      center={currentPosition}
                      zoom={15}
                      scrollWheelZoom={true}
                      className="h-full w-full"
                    >
                      <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      />
                      <Marker position={currentPosition} />
                      {path.length > 1 && (
                        <Polyline positions={path} color="blue" weight={3} />
                      )}
                    </MapContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Informations */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Informations de la promenade</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Animal</p>
                      <p className="font-semibold">{booking.pet?.name}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Durée prévue</p>
                      <p className="font-semibold">{booking.duration_minutes} minutes</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Distance parcourue</p>
                      <p className="font-semibold">{(path.length * 0.05).toFixed(2)} km</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Photos de la promenade</CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full">
                    <Camera className="h-4 w-4 mr-2" />
                    Ajouter une photo
                  </Button>
                  <p className="text-sm text-muted-foreground mt-2">
                    Partagez des photos avec le propriétaire
                  </p>
                </CardContent>
              </Card>

              <Button 
                onClick={handleEndService} 
                className="w-full" 
                size="lg"
                variant="destructive"
              >
                Terminer le service
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default GPSTracking;
