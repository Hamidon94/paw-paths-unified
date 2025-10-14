import React, { useState, useEffect } from 'react';
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from 'react-router-dom';
import { supabase } from "@/integrations/supabase/client";
import { User } from '@supabase/supabase-js';
import { Calendar, Clock, MapPin, Heart, FileText, PawPrint, Download } from 'lucide-react';

const OwnerDashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const [pets, setPets] = useState<any[]>([]);
  const [favoriteWalkers, setFavoriteWalkers] = useState<any[]>([]);
  const [invoices, setInvoices] = useState<any[]>([]);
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
    // Fetch bookings
    const { data: bookingsData } = await supabase
      .from('bookings')
      .select(`
        *,
        walker:walker_profiles(
          id,
          profile:profiles(first_name, last_name)
        ),
        pet:pets(name, species)
      `)
      .eq('owner_id', userId)
      .order('scheduled_date', { ascending: false });

    if (bookingsData) setBookings(bookingsData);

    // Fetch pets
    const { data: petsData } = await supabase
      .from('pets')
      .select('*')
      .eq('owner_id', userId);

    if (petsData) setPets(petsData);

    // Fetch favorite walkers
    const { data: favoritesData } = await supabase
      .from('favorite_walkers')
      .select(`
        *,
        walker:walker_profiles(
          id,
          profile:profiles(first_name, last_name, city),
          average_rating
        )
      `)
      .eq('owner_id', userId);

    if (favoritesData) setFavoriteWalkers(favoritesData);

    // Fetch invoices (payments)
    const { data: invoicesData } = await supabase
      .from('payments')
      .select(`
        *,
        booking:bookings(
          service_type,
          scheduled_date,
          walker:walker_profiles(
            profile:profiles(first_name, last_name)
          )
        )
      `)
      .eq('payment_status', 'completed')
      .order('created_at', { ascending: false });

    if (invoicesData) setInvoices(invoicesData);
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

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Mon Tableau de Bord
            </h1>
            <Button onClick={() => navigate('/booking')}>
              Nouvelle réservation
            </Button>
          </div>

          <Tabs defaultValue="bookings" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="bookings">Réservations</TabsTrigger>
              <TabsTrigger value="pets">Mes Animaux</TabsTrigger>
              <TabsTrigger value="favorites">Favoris</TabsTrigger>
              <TabsTrigger value="invoices">Factures</TabsTrigger>
            </TabsList>

            {/* Réservations */}
            <TabsContent value="bookings" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Réservations en cours et à venir</CardTitle>
                  <CardDescription>Gérez vos réservations et suivez leur statut</CardDescription>
                </CardHeader>
                <CardContent>
                  {bookings.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Aucune réservation pour le moment
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {bookings.map((booking) => (
                        <Card key={booking.id}>
                          <CardContent className="pt-6">
                            <div className="flex items-start justify-between">
                              <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                  <h3 className="font-semibold text-lg">
                                    {getServiceName(booking.service_type)}
                                  </h3>
                                  {getStatusBadge(booking.status)}
                                </div>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                  <div className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    {new Date(booking.scheduled_date).toLocaleDateString('fr-FR')}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    {booking.scheduled_time}
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <PawPrint className="h-4 w-4" />
                                    {booking.pet?.name}
                                  </div>
                                </div>
                                <p className="text-sm">
                                  Promeneur: {booking.walker?.profile?.first_name} {booking.walker?.profile?.last_name}
                                </p>
                              </div>
                              <div className="text-right">
                                <p className="text-2xl font-bold text-primary">{booking.price}€</p>
                                {booking.status === 'confirmed' && (
                                  <Button size="sm" className="mt-2" onClick={() => navigate(`/tracking/${booking.id}`)}>
                                    Suivre
                                  </Button>
                                )}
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

            {/* Mes Animaux */}
            <TabsContent value="pets" className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Mes Animaux</CardTitle>
                      <CardDescription>Gérez les profils de vos compagnons</CardDescription>
                    </div>
                    <Button onClick={() => navigate('/pet/new')}>
                      Ajouter un animal
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  {pets.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Aucun animal enregistré
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {pets.map((pet) => (
                        <Card key={pet.id}>
                          <CardContent className="pt-6">
                            <div className="text-center space-y-2">
                              <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 flex items-center justify-center text-4xl">
                                {pet.species === 'dog' ? '🐕' : '🐈'}
                              </div>
                              <h3 className="font-semibold text-lg">{pet.name}</h3>
                              <p className="text-sm text-muted-foreground">
                                {pet.breed} • {pet.age} ans • {pet.weight}kg
                              </p>
                              <Button variant="outline" size="sm" onClick={() => navigate(`/pet/${pet.id}`)}>
                                Modifier
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Favoris */}
            <TabsContent value="favorites" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Promeneurs Favoris</CardTitle>
                  <CardDescription>Vos promeneurs préférés</CardDescription>
                </CardHeader>
                <CardContent>
                  {favoriteWalkers.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Aucun promeneur favori
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {favoriteWalkers.map((favorite) => (
                        <Card key={favorite.id}>
                          <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                                  👤
                                </div>
                                <div>
                                  <h3 className="font-semibold">
                                    {favorite.walker?.profile?.first_name} {favorite.walker?.profile?.last_name}
                                  </h3>
                                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                    <MapPin className="h-4 w-4" />
                                    {favorite.walker?.profile?.city}
                                    <span>•</span>
                                    <span>⭐ {favorite.walker?.average_rating || 0}/5</span>
                                  </div>
                                </div>
                              </div>
                              <Button onClick={() => navigate(`/booking?walker_id=${favorite.walker?.id}`)}>
                                Réserver
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Factures */}
            <TabsContent value="invoices" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Factures</CardTitle>
                  <CardDescription>Téléchargez vos factures</CardDescription>
                </CardHeader>
                <CardContent>
                  {invoices.length === 0 ? (
                    <p className="text-center text-muted-foreground py-8">
                      Aucune facture disponible
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {invoices.map((invoice) => (
                        <Card key={invoice.id}>
                          <CardContent className="pt-6">
                            <div className="flex items-center justify-between">
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <FileText className="h-4 w-4" />
                                  <h3 className="font-semibold">
                                    Facture #{invoice.id}
                                  </h3>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                  {new Date(invoice.created_at).toLocaleDateString('fr-FR')} • 
                                  {invoice.booking?.service_type && ` ${getServiceName(invoice.booking.service_type)}`}
                                </p>
                              </div>
                              <div className="flex items-center gap-4">
                                <p className="text-xl font-bold">{invoice.amount}€</p>
                                <Button variant="outline" size="sm">
                                  <Download className="h-4 w-4 mr-2" />
                                  Télécharger
                                </Button>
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
          </Tabs>
        </div>
      </main>

      <Footer />
      <FloatingActionButton />
    </div>
  );
};

export default OwnerDashboard;
