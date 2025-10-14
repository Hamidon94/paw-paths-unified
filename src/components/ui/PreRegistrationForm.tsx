import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export const PreRegistrationForm = () => {
  const [animalType, setAnimalType] = useState('');
  const [animalName, setAnimalName] = useState('');
  const [weightRange, setWeightRange] = useState('');
  const [color, setColor] = useState('');
  const [breed, setBreed] = useState('');
  const [observations, setObservations] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const prefilledData = {
      animalType,
      animalName,
      weightRange,
      color,
      breed,
      observations,
    };
    // Store prefilledData in local storage or pass via state for the registration page
    localStorage.setItem('prefilledRegistrationData', JSON.stringify(prefilledData));
    navigate('/auth', { state: { prefilledData, isRegister: true, userType: 'owner' } });
  };

  return (
    <section id="pre-registration" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Pré-inscrivez votre compagnon</h2>
        <p className="mt-4 text-lg text-gray-600">Renseignez quelques informations sur votre animal pour accélérer votre inscription.</p>
        <Card className="mx-auto mt-10 max-w-lg">
          <CardHeader>
            <CardTitle>Informations sur votre animal</CardTitle>
            <CardDescription>Ces informations seront pré-remplies lors de votre inscription.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="animalType">Type d'animal</Label>
                  <Select onValueChange={setAnimalType} value={animalType}>
                    <SelectTrigger id="animalType">
                      <SelectValue placeholder="Chien ou Chat ?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="chien">Chien</SelectItem>
                      <SelectItem value="chat">Chat</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="animalName">Nom de l'animal</Label>
                  <Input id="animalName" placeholder="Ex: Rex" value={animalName} onChange={(e) => setAnimalName(e.target.value)} />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="weightRange">Tranche de poids</Label>
                  <Select onValueChange={setWeightRange} value={weightRange}>
                    <SelectTrigger id="weightRange">
                      <SelectValue placeholder="Sélectionnez une tranche" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-5kg">0-5 kg</SelectItem>
                      <SelectItem value="5-10kg">5-10 kg</SelectItem>
                      <SelectItem value="10-20kg">10-20 kg</SelectItem>
                      <SelectItem value="20-40kg">20-40 kg</SelectItem>
                      <SelectItem value="40kg+">40 kg et plus</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="color">Couleur</Label>
                  <Input id="color" placeholder="Ex: Fauve" value={color} onChange={(e) => setColor(e.target.value)} />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="breed">Race</Label>
                <Input id="breed" placeholder="Ex: Labrador" value={breed} onChange={(e) => setBreed(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="observations">Observations (comportement, besoins spécifiques...)</Label>
                <Textarea id="observations" placeholder="Ex: Aime jouer à la balle, un peu craintif avec les inconnus." value={observations} onChange={(e) => setObservations(e.target.value)} />
              </div>
              <Button type="submit" className="w-full">Pré-inscrire et continuer</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

