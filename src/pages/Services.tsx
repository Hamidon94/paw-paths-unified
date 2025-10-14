import React from 'react';
import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { FloatingActionButton } from "@/components/ui/floating-action-button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';

const services = [
  {
    id: 'walk',
    name: 'Promenade',
    description: 'Promenade adaptée aux besoins de votre chien',
    pricing: [
      { duration: '30 min', price: 7 },
      { duration: '1 heure', price: 13 },
      { duration: '1h30', price: 20 },
      { duration: '2 heures', price: 27 }
    ],
    features: [
      'Promenade en laisse',
      'Socialisation avec d\'autres chiens',
      'Photos pendant la balade',
      'Suivi GPS en temps réel'
    ]
  },
  {
    id: 'visit',
    name: 'Visite simple',
    description: 'Visite à domicile pour nourrir et jouer avec votre animal',
    pricing: [
      { duration: '30 min', price: 19 }
    ],
    features: [
      'Nourriture et eau',
      'Jeux et câlins',
      'Nettoyage litière (chats)',
      'Photos et rapport'
    ]
  },
  {
    id: 'sanitary_visit',
    name: 'Visite sanitaire',
    description: 'Visite avec entretien complet de l\'animal',
    pricing: [
      { duration: '30 min', price: 35 }
    ],
    features: [
      'Nourriture et eau',
      'Soins d\'hygiène',
      'Administration médicaments',
      'Rapport détaillé'
    ]
  },
  {
    id: 'home_sitting',
    name: 'Garde à domicile',
    description: 'Le promeneur reste chez vous pour garder votre animal',
    pricing: [
      { duration: 'nuitée / 24h', price: 31 }
    ],
    features: [
      'Présence continue',
      'Promenades incluses',
      'Soins et jeux',
      'Sécurité du domicile'
    ]
  },
  {
    id: 'boarding',
    name: 'Pension canine',
    description: 'Votre chien est accueilli chez le promeneur',
    pricing: [
      { duration: '24h', price: 26 }
    ],
    features: [
      'Hébergement confortable',
      'Promenades régulières',
      'Socialisation',
      'Photos quotidiennes'
    ]
  },
  {
    id: 'vet_transport',
    name: 'Accompagnement vétérinaire',
    description: 'Transport et accompagnement chez le vétérinaire',
    pricing: [
      { duration: 'trajet', price: 35 }
    ],
    features: [
      'Prise en charge à domicile',
      'Transport sécurisé',
      'Présence chez le vétérinaire',
      'Retour à domicile'
    ]
  }
];

const Services = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-background to-muted/20">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
              Nos Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Des services adaptés à tous les besoins de votre compagnon, avec des tarifs transparents et fixes
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {services.map((service) => (
              <Card key={service.id} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-2xl">{service.name}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col">
                  {/* Pricing */}
                  <div className="mb-6">
                    <p className="text-sm font-medium text-muted-foreground mb-2">Tarifs:</p>
                    {service.pricing.map((price, idx) => (
                      <div key={idx} className="flex items-baseline gap-2 mb-1">
                        <span className="text-3xl font-bold text-primary">{price.price}€</span>
                        <span className="text-sm text-muted-foreground">/ {price.duration}</span>
                      </div>
                    ))}
                  </div>

                  {/* Features */}
                  <div className="mb-6 flex-1">
                    <p className="text-sm font-medium text-muted-foreground mb-3">Inclus:</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* CTA Button */}
                  <Button 
                    onClick={() => navigate('/booking')}
                    className="w-full"
                  >
                    Réserver
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Comparison Table */}
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl">Tableau comparatif</CardTitle>
              <CardDescription>Comparez tous nos services en un coup d'œil</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left p-4 font-semibold">Service</th>
                      <th className="text-left p-4 font-semibold">Durée</th>
                      <th className="text-left p-4 font-semibold">Prix</th>
                      <th className="text-left p-4 font-semibold">Idéal pour</th>
                      <th className="text-center p-4 font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-muted/50">
                      <td className="p-4 font-medium">Promenade</td>
                      <td className="p-4">30 min à 2h</td>
                      <td className="p-4 text-primary font-bold">7€ - 27€</td>
                      <td className="p-4 text-sm">Chiens actifs, exercice quotidien</td>
                      <td className="p-4 text-center">
                        <Button size="sm" onClick={() => navigate('/booking')}>Réserver</Button>
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-muted/50">
                      <td className="p-4 font-medium">Visite simple</td>
                      <td className="p-4">30 min</td>
                      <td className="p-4 text-primary font-bold">19€</td>
                      <td className="p-4 text-sm">Chats, petits chiens, courte absence</td>
                      <td className="p-4 text-center">
                        <Button size="sm" onClick={() => navigate('/booking')}>Réserver</Button>
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-muted/50">
                      <td className="p-4 font-medium">Visite sanitaire</td>
                      <td className="p-4">30 min</td>
                      <td className="p-4 text-primary font-bold">35€</td>
                      <td className="p-4 text-sm">Animaux nécessitant des soins</td>
                      <td className="p-4 text-center">
                        <Button size="sm" onClick={() => navigate('/booking')}>Réserver</Button>
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-muted/50">
                      <td className="p-4 font-medium">Garde à domicile</td>
                      <td className="p-4">24h</td>
                      <td className="p-4 text-primary font-bold">31€</td>
                      <td className="p-4 text-sm">Longue absence, sécurité domicile</td>
                      <td className="p-4 text-center">
                        <Button size="sm" onClick={() => navigate('/booking')}>Réserver</Button>
                      </td>
                    </tr>
                    <tr className="border-b hover:bg-muted/50">
                      <td className="p-4 font-medium">Pension canine</td>
                      <td className="p-4">24h</td>
                      <td className="p-4 text-primary font-bold">26€</td>
                      <td className="p-4 text-sm">Vacances, déplacements</td>
                      <td className="p-4 text-center">
                        <Button size="sm" onClick={() => navigate('/booking')}>Réserver</Button>
                      </td>
                    </tr>
                    <tr className="hover:bg-muted/50">
                      <td className="p-4 font-medium">Accompagnement vétérinaire</td>
                      <td className="p-4">Trajet</td>
                      <td className="p-4 text-primary font-bold">35€</td>
                      <td className="p-4 text-sm">Rendez-vous vétérinaire</td>
                      <td className="p-4 text-center">
                        <Button size="sm" onClick={() => navigate('/booking')}>Réserver</Button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* DogWalkingProtect Section */}
          <Card className="mt-8 bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-3xl flex items-center gap-2">
                🛡️ DogWalkingProtect
              </CardTitle>
              <CardDescription className="text-lg">
                Votre tranquillité d'esprit, notre priorité
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">🔒 Sécurité maximale</h3>
                  <p className="text-sm text-muted-foreground">
                    Tous nos promeneurs sont vérifiés (carte d'identité, casier judiciaire B2) et assurés
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">💰 Garantie remboursement</h3>
                  <p className="text-sm text-muted-foreground">
                    Satisfaction garantie ou remboursé. Annulation gratuite jusqu'à 24h avant
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2">🏥 Assistance 24/7</h3>
                  <p className="text-sm text-muted-foreground">
                    Support client disponible à tout moment en cas d'urgence ou de question
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
      <FloatingActionButton />
    </div>
  );
};

export default Services;
