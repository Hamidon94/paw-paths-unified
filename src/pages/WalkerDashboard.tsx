import React, { useState, useEffect } from 'react';
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from 'react-router-dom';
import { supabase } from "@/integrations/supabase/client";
import { User } from '@supabase/supabase-js';
import { Calendar, Clock, DollarSign, Award, CheckCircle, XCircle } from 'lucide-react';

const WalkerDashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    averageRating: 0,
    totalReviews: 0,
    completedBookings: 0
  });
  const navigate = useNavigate();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/auth');
      } else {
        setUser(user);
        fetchData(user.id);
      }
    };
    checkUser();
  }, [navigate]);

  const fetchData = async (userId: string) => {
    const { data: bookingsData } = await supabase
      .from('bookings')
      .select(`
        *,
        owner:profiles!bookings_owner_id_fkey(first_name, last_name),
        pet:pets(name, species, breed)
      `)
      .eq('walker_id', userId)
      .order('scheduled_date', { ascending: false });

    if (bookingsData) {
      setBookings(bookingsData);
      const completed = bookingsData.filter(b => b.status === 'completed');
      const totalRevenue = completed.reduce((sum, b) => sum + parseFloat(b.price || 0), 0);
      setStats({
        totalRevenue,
        averageRating: 4.8,
        totalReviews: 25,
        completedBookings: completed.length
      });
    }
  };

  const handleAcceptBooking = async (bookingId: number) => {
    const { error } = await supabase
      .from('bookings')
      .update({ status: 'confirmed' })
      .eq('id', bookingId);

    if (!error) {
      fetchData(user!.id);
      alert('Réservation acceptée!');
    }
  };

  const handleRejectBooking = async (bookingId: number) => {
    const { error } = await supabase
      .from('bookings')
      .update({ status: 'cancelled' })
      .eq('id', bookingId);

    if (!error) {
      fetchData(user!.id);
      alert('Réservation refusée');
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: any = {
      pending: { label: 'En attente', variant: 'secondary' },
      confirmed: { label: 'Confirmé', variant: 'default' },
      in_progress: { label: 'En cours', variant: 'default' },
      completed: { label: 'Terminé', variant: 'default' },
      cancelled: { label: 'Annulé', variant: 'destructive' }
    };
    const config = statusConfig[status] || statusConfig.pending;
    return <Badge variant={config.variant as any}>{config.label}</Badge>;
  };

  const getServiceName = (serviceType: string) => {
    const services: any = {
      walk: 'Promenade',
      visit: 'Visite simple',
      sanitary_visit: 'Visite sanitaire',
      home_sitting: 'Garde à domicile',
      boarding: 'Pension canine',
      vet_transport: 'Accompagnement vétérinaire'
    };
    return services[serviceType] || serviceType;
  };

  const pendingBookings = bookings.filter(b => b.status === 'pending');
  const confirmedBookings = bookings.filter(b => b.status === 'confirmed');
  const completedBookings = bookings.filter(b => b.status === 'completed');

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-24">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent">
            Tableau de Bord Promeneur
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Revenus totaux</p>
                    <p className="text-2xl font-bold">{stats.totalRevenue}€</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Note moyenne</p>
                    <p className="text-2xl font-bold">{stats.averageRating}/5</p>
                  </div>
                  <Award className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avis reçus</p>
                    <p className="text-2xl font-bold">{stats.totalReviews}</p>
                  </div>
                  <Award className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Services terminés</p>
                    <p className="text-2xl font-bold">{stats.completedBookings}</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="pending" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="pending">
                En attente ({pendingBookings.length})
              </TabsTrigger>
              <TabsTrigger value="confirmed">
                Confirmées ({confirmedBookings.length})
              </TabsTrigger>
              <TabsTrigger value="history">
                Historique ({completedBookings.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Demandes en attente</CardTitle>
                </CardHeader>
                <CardContent>
                  {pendingBookings.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Aucune demande en attente
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {pendingBookings.map((booking) => (
                        <Card key={booking.id}>
                          <CardContent className="pt-6">
                            <div className="flex items-start justify-between">
                              <div className="space-y-2 flex-1">
                                <h3 className="font-semibold text-lg">
                                  {getServiceName(booking.service_type)}
                                </h3>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    {new Date(booking.scheduled_date).toLocaleDateString('fr-FR')}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    {booking.scheduled_time}
                                  </div>
                                </div>
                              </div>
                              <div className="text-right space-y-2">
                                <p className="text-2xl font-bold text-primary">{booking.price}€</p>
                                <div className="flex gap-2">
                                  <Button 
                                    size="sm" 
                                    variant="outline"
                                    onClick={() => handleRejectBooking(booking.id)}
                                  >
                                    <XCircle className="h-4 w-4 mr-1" />
                                    Refuser
                                  </Button>
                                  <Button 
                                    size="sm"
                                    onClick={() => handleAcceptBooking(booking.id)}
                                  >
                                    <CheckCircle className="h-4 w-4 mr-1" />
                                    Accepter
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="confirmed" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Réservations confirmées</CardTitle>
                </CardHeader>
                <CardContent>
                  {confirmedBookings.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Aucune réservation confirmée
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {confirmedBookings.map((booking) => (
                        <Card key={booking.id}>
                          <CardContent className="pt-6">
                            <div className="flex items-start justify-between">
                              <div className="space-y-2">
                                <h3 className="font-semibold text-lg">
                                  {getServiceName(booking.service_type)}
                                </h3>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    {new Date(booking.scheduled_date).toLocaleDateString('fr-FR')}
                                  </div>
                                </div>
                              </div>
                              <p className="text-2xl font-bold text-primary">{booking.price}€</p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="history" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Historique des missions</CardTitle>
                </CardHeader>
                <CardContent>
                  {completedBookings.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Aucune mission terminée
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {completedBookings.map((booking) => (
                        <Card key={booking.id}>
                          <CardContent className="pt-6">
                            <div className="flex items-start justify-between">
                              <div className="space-y-2">
                                <h3 className="font-semibold text-lg">
                                  {getServiceName(booking.service_type)}
                                </h3>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    {new Date(booking.scheduled_date).toLocaleDateString('fr-FR')}
                                  </div>
                                </div>
                              </div>
                              <p className="text-xl font-bold text-primary">{booking.price}€</p>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
      <FloatingActionButton />
    </div>
  );
};

export default WalkerDashboard;
