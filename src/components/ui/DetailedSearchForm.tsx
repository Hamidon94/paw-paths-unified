import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { Calendar as CalendarIcon, MapPin, Search } from "lucide-react";
import { useNavigate } from 'react-router-dom';

export const DetailedSearchForm = () => {
  const navigate = useNavigate();
  const [animalType, setAnimalType] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [address, setAddress] = useState('');
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [dogSize, setDogSize] = useState('');

  const handleSearch = () => {
    // Construire les paramètres de recherche
    const searchParams = new URLSearchParams();
    if (animalType) searchParams.append('animal', animalType);
    if (serviceType) searchParams.append('service', serviceType);
    if (address) searchParams.append('address', address);
    if (startDate) searchParams.append('start_date', format(startDate, 'yyyy-MM-dd'));
    if (endDate) searchParams.append('end_date', format(endDate, 'yyyy-MM-dd'));
    if (startTime) searchParams.append('start_time', startTime);
    if (endTime) searchParams.append('end_time', endTime);
    if (dogSize) searchParams.append('size', dogSize);

    // Rediriger vers la page de résultats
    navigate(`/find-walkers?${searchParams.toString()}`);
  };

  return (
    <Card className="w-full max-w-5xl mx-auto shadow-xl border-2 border-primary/20">
      <CardContent className="pt-8">
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
            Trouvez le promeneur idéal
          </h2>
          <p className="text-muted-foreground">
            Recherchez un promeneur disponible près de chez vous
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Type d'animal */}
          <div className="space-y-2">
            <Label htmlFor="animal-type">Type d'animal</Label>
            <Select value={animalType} onValueChange={setAnimalType}>
              <SelectTrigger id="animal-type">
                <SelectValue placeholder="Choisir..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="dog">Chien</SelectItem>
                <SelectItem value="cat">Chat</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Type de service */}
          <div className="space-y-2">
            <Label htmlFor="service-type">Type de service</Label>
            <Select value={serviceType} onValueChange={setServiceType}>
              <SelectTrigger id="service-type">
                <SelectValue placeholder="Choisir..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="walk">Promenade</SelectItem>
                <SelectItem value="visit">Visite simple</SelectItem>
                <SelectItem value="sanitary_visit">Visite sanitaire</SelectItem>
                <SelectItem value="home_sitting">Garde à domicile</SelectItem>
                <SelectItem value="boarding">Pension canine</SelectItem>
                <SelectItem value="vet_transport">Accompagnement vétérinaire</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Taille du chien */}
          {animalType === 'dog' && (
            <div className="space-y-2">
              <Label htmlFor="dog-size">Taille du chien</Label>
              <Select value={dogSize} onValueChange={setDogSize}>
                <SelectTrigger id="dog-size">
                  <SelectValue placeholder="Choisir..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Petit (0-10 kg)</SelectItem>
                  <SelectItem value="medium">Moyen (10-25 kg)</SelectItem>
                  <SelectItem value="large">Grand (25-45 kg)</SelectItem>
                  <SelectItem value="giant">Très grand (+45 kg)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Adresse */}
          <div className="space-y-2 md:col-span-2 lg:col-span-3">
            <Label htmlFor="address">Adresse ou code postal</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="address"
                type="text"
                placeholder="Ex: 75001 Paris ou 123 Rue de la Paix"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Date de début */}
          <div className="space-y-2">
            <Label>Date de début</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {startDate ? format(startDate, 'PPP', { locale: fr }) : 'Choisir une date'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={startDate}
                  onSelect={setStartDate}
                  initialFocus
                  locale={fr}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Date de fin */}
          <div className="space-y-2">
            <Label>Date de fin</Label>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="w-full justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {endDate ? format(endDate, 'PPP', { locale: fr }) : 'Choisir une date'}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={endDate}
                  onSelect={setEndDate}
                  initialFocus
                  locale={fr}
                  disabled={(date) => startDate ? date < startDate : false}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Heure de début */}
          <div className="space-y-2">
            <Label htmlFor="start-time">Heure de début</Label>
            <Input
              id="start-time"
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
            />
          </div>

          {/* Heure de fin */}
          <div className="space-y-2">
            <Label htmlFor="end-time">Heure de fin</Label>
            <Input
              id="end-time"
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
            />
          </div>
        </div>

        <div className="mt-6 flex justify-center">
          <Button
            size="lg"
            className="w-full md:w-auto px-12"
            onClick={handleSearch}
          >
            <Search className="mr-2 h-5 w-5" />
            Rechercher des promeneurs
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
