import React, { useState, useEffect } from 'react';
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useNavigate, useParams } from 'react-router-dom';
import { supabase } from "@/integrations/supabase/client";
import { User } from '@supabase/supabase-js';

const PetManagement = () => {
  const [user, setUser] = useState<User | null>(null);
  const { petId } = useParams();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    species: 'dog',
    breed: '',
    age: '',
    weight: '',
    color: '',
    medical_info: '',
    behavior_notes: '',
    special_needs: ''
  });

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        navigate('/auth');
      } else {
        setUser(user);
        if (petId && petId !== 'new') {
          fetchPet(petId);
        }
      }
    };
    checkUser();
  }, [navigate, petId]);

  const fetchPet = async (id: string) => {
    const { data, error } = await supabase
      .from('pets')
      .select('*')
      .eq('id', id)
      .single();
    
    if (data) {
      setFormData({
        name: data.name || '',
        species: data.species || 'dog',
        breed: data.breed || '',
        age: data.age?.toString() || '',
        weight: data.weight?.toString() || '',
        color: data.color || '',
        medical_info: data.medical_info || '',
        behavior_notes: data.behavior_notes || '',
        special_needs: data.special_needs || ''
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;

    const petData = {
      owner_id: user.id,
      name: formData.name,
      species: formData.species,
      breed: formData.breed,
      age: formData.age ? parseInt(formData.age) : null,
      weight: formData.weight ? parseFloat(formData.weight) : null,
      color: formData.color,
      medical_info: formData.medical_info,
      behavior_notes: formData.behavior_notes,
      special_needs: formData.special_needs
    };

    if (petId && petId !== 'new') {
      const { error } = await supabase
        .from('pets')
        .update(petData)
        .eq('id', petId);
      
      if (error) {
        alert('Erreur lors de la mise à jour: ' + error.message);
      } else {
        alert('Animal mis à jour avec succès!');
        navigate('/dashboard/owner');
      }
    } else {
      const { error } = await supabase
        .from('pets')
        .insert(petData);
      
      if (error) {
        alert('Erreur lors de la création: ' + error.message);
      } else {
        alert('Animal ajouté avec succès!');
        navigate('/dashboard/owner');
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-24">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold mb-8 bg-gradient-primary bg-clip-text text-transparent">
            {petId === 'new' ? 'Ajouter un animal' : 'Modifier l\'animal'}
          </h1>

          <Card>
            <CardHeader>
              <CardTitle>Informations de l'animal</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="species">Type d'animal *</Label>
                  <Select value={formData.species} onValueChange={(val) => setFormData({...formData, species: val})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="dog">Chien</SelectItem>
                      <SelectItem value="cat">Chat</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="breed">Race</Label>
                  <Input
                    id="breed"
                    value={formData.breed}
                    onChange={(e) => setFormData({...formData, breed: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Âge (années)</Label>
                    <Input
                      id="age"
                      type="number"
                      value={formData.age}
                      onChange={(e) => setFormData({...formData, age: e.target.value})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="weight">Poids (kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      step="0.1"
                      value={formData.weight}
                      onChange={(e) => setFormData({...formData, weight: e.target.value})}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="color">Couleur</Label>
                  <Input
                    id="color"
                    value={formData.color}
                    onChange={(e) => setFormData({...formData, color: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="medical_info">Informations médicales</Label>
                  <Textarea
                    id="medical_info"
                    placeholder="Vaccinations, allergies, traitements en cours..."
                    value={formData.medical_info}
                    onChange={(e) => setFormData({...formData, medical_info: e.target.value})}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="behavior_notes">Comportement</Label>
                  <Textarea
                    id="behavior_notes"
                    placeholder="Sociabilité, habitudes, caractère..."
                    value={formData.behavior_notes}
                    onChange={(e) => setFormData({...formData, behavior_notes: e.target.value})}
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="special_needs">Besoins spécifiques</Label>
                  <Textarea
                    id="special_needs"
                    placeholder="Régime alimentaire, précautions particulières..."
                    value={formData.special_needs}
                    onChange={(e) => setFormData({...formData, special_needs: e.target.value})}
                    rows={3}
                  />
                </div>

                <div className="flex gap-4">
                  <Button type="button" variant="outline" onClick={() => navigate('/dashboard/owner')}>
                    Annuler
                  </Button>
                  <Button type="submit" className="flex-1">
                    {petId === 'new' ? 'Ajouter' : 'Mettre à jour'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PetManagement;
