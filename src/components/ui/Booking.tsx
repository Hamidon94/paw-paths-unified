import React, { useState, useEffect } from 'react';
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { useNavigate, useSearchParams } from 'react-router-dom';
import { supabase } from "@/integrations/supabase/client";
import { User } from '@supabase/supabase-js';
import { Calendar as CalendarIcon, Clock, DollarSign, MapPin } from 'lucide-react';

const services = [
  { id: 'walk', name: 'Promenade', basePrice: 7, unit: '30 min' },
  { id: 'visit', name: 'Visite simple', basePrice: 19, unit: '30 min' },
  { id: 'sanitary_visit', name: 'Visite sanitaire / entretien', basePrice: 35, unit: '30 min' },
  { id: 'home_sitting', name: 'Garde à domicile', basePrice: 31, unit: 'nuitée / 24h' },
  { id: 'boarding', name: 'Pension canine', basePrice: 26, unit: '24h' },
  { id: 'vet_transport', name: 'Accompagnement vétérinaire', basePrice: 35, unit: 'trajet' }
];

const Booking = () => {
  const [user, setUser] = useState<User | null>(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const [selectedService, setSelectedService] = useState('');
  const [duration, setDuration] = useState(30);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState('09:00');
  const [selectedPet, setSelectedPet] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [pets, setPets] = useState<any[]>([]);
  const [price, setPrice] = useState(0);

  const walkerId = searchParams.get('walker_id');

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/auth');
      } else {
        setUser(user);
        fetchPets(user.id);
      }
    };
    checkUser();
  }, [navigate]);

  const fetchPets = async (userId: string) => {
    const { data, error } = await supabase
      .from('pets')
      .select('*')
      .eq('owner_id', userId);
    
    if (data) {
      setPets(data);
    }
  };

  useEffect(() => {
    if (selectedService) {
      const service = services.find(s => s.id === selectedService);
      if (service) {
        if (selectedService === 'walk') {
          // Pour les promenades: 7€ pour 30min, 13€ pour 1h, +7€ par tranche de 30min supplémentaire
          if (duration === 30) {
            setPrice(7);
          } else if (duration === 60) {
            setPrice(13);
          } else {
            const additionalSlots = (duration - 60) / 30;
            setPrice(13 + (additionalSlots * 7));
          }
        } else {
          setPrice(service.basePrice);
        }
      }
    }
  }, [selectedService, duration]);

  const handleBooking = async () => {
    if (!user || !selectedService || !selectedDate || !selectedPet) {
      alert('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const { data, error } = await supabase
      .from('bookings')
      .insert({
        owner_id: user.id,
        walker_id: walkerId,
        pet_id: selectedPet,
        service_type: selectedService,
        duration_minutes: duration,
        scheduled_date: selectedDate.toISOString().split('T')[0],
        scheduled_time: selectedTime,
        price: price,
        special_instructions: specialInstructions,
        status: 'pending'
      });

    if (error) {
      alert('Erreur lors de la réservation: ' + error.message);
    } else {
      alert('Réservation créée avec succès! En attente de confirmation du promeneur.');
      navigate('/dashboard/owner');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent">
            Réserver un service
          </h1>

          <Card>
            <CardHeader>
              <CardTitle>Détails de la réservation</CardTitle>
              <CardDescription>Remplissez les informations pour réserver un service</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Sélection du service */}
              <div className="space-y-2">
                <Label htmlFor="service">Service *</Label>
                <Select value={selectedService} onValueChange={setSelectedService}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choisissez un service" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map(service => (
                      <SelectItem key={service.id} value={service.id}>
                        {service.name} - {service.basePrice}€ / {service.unit}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Durée (pour les promenades) */}
              {selectedService === 'walk' && (
                <div className="space-y-2">
                  <Label htmlFor="duration">Durée *</Label>
                  <Select value={duration.toString()} onValueChange={(val) => setDuration(parseInt(val))}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="30">30 minutes - 7€</SelectItem>
                      <SelectItem value="60">1 heure - 13€</SelectItem>
                      <SelectItem value="90">1h30 - 20€</SelectItem>
                      <SelectItem value="120">2 heures - 27€</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Sélection de l'animal */}
              <div className="space-y-2">
                <Label htmlFor="pet">Animal *</Label>
                <Select value={selectedPet} onValueChange={setSelectedPet}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choisissez votre animal" />
                  </SelectTrigger>
                  <SelectContent>
                    {pets.map(pet => (
                      <SelectItem key={pet.id} value={pet.id.toString()}>
                        {pet.name} ({pet.species === 'dog' ? 'Chien' : 'Chat'})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {pets.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    Vous devez d'abord ajouter un animal dans votre profil.
                  </p>
                )}
              </div>

              {/* Calendrier */}
              <div className="space-y-2">
                <Label>Date *</Label>
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                  disabled={(date) => date < new Date()}
                  className="rounded-md border"
                />
              </div>

              {/* Heure */}
              <div className="space-y-2">
                <Label htmlFor="time">Heure *</Label>
                <Input
                  id="time"
                  type="time"
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                />
              </div>

              {/* Instructions spéciales */}
              <div className="space-y-2">
                <Label htmlFor="instructions">Instructions spéciales</Label>
                <Textarea
                  id="instructions"
                  placeholder="Ajoutez des instructions ou des informations importantes pour le promeneur..."
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  rows={4}
                />
              </div>

              {/* Prix total */}
              <div className="flex items-center justify-between p-4 bg-primary/10 rounded-lg">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  <span className="font-semibold">Prix total:</span>
                </div>
                <span className="text-2xl font-bold text-primary">{price}€</span>
              </div>

              {/* Bouton de réservation */}
              <Button 
                onClick={handleBooking} 
                className="w-full"
                size="lg"
                disabled={!selectedService || !selectedDate || !selectedPet}
              >
                Réserver maintenant
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
      <FloatingActionButton />
    </div>
  );
};

export default Booking;
