import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Heart, FileCheck, Clock } from "lucide-react";

export const DogWalkingProtect = () => {
  const protections = [
    {
      icon: Shield,
      title: "Assurance Responsabilité Civile",
      description: "Tous nos promeneurs sont couverts par une assurance RC professionnelle pour votre tranquillité d'esprit."
    },
    {
      icon: Heart,
      title: "Garantie Bien-être Animal",
      description: "Nous garantissons le respect du bien-être de votre compagnon pendant toute la durée du service."
    },
    {
      icon: FileCheck,
      title: "Vérifications Approfondies",
      description: "Vérification d'identité, casier judiciaire B2 et certificats de formation pour tous nos promeneurs."
    },
    {
      icon: Clock,
      title: "Service Client 7j/7",
      description: "Notre équipe est disponible 7 jours sur 7 pour répondre à toutes vos questions et préoccupations."
    }
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
            <Shield className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            DogWalkingProtect
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Votre sécurité et celle de votre compagnon sont notre priorité absolue
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {protections.map((protection, index) => {
            const Icon = protection.icon;
            return (
              <Card key={index} className="border-2 border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">{protection.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {protection.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-3xl mx-auto bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20">
            <CardContent className="pt-6">
              <h3 className="text-2xl font-bold mb-3">Protection Complète Incluse</h3>
              <p className="text-muted-foreground mb-4">
                Chaque réservation sur DogWalking est automatiquement couverte par notre programme DogWalkingProtect, sans frais supplémentaires. Profitez d'une tranquillité d'esprit totale à chaque promenade.
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span>Assurance jusqu'à 1 000 000€</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span>Support 24/7</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                  <span>Remboursement garanti</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
