import { Header } from "@/components/ui/header";
import { Footer } from "@/components/ui/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Shield, Heart, Star, TrendingUp, Users, Award, Clock } from "lucide-react";

const WhyUs = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-sage-light/30 to-background">
          <div className="container mx-auto text-center">
            <Badge className="mb-4 bg-sage/10 text-sage border-sage/30">
              La différence DogWalking
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Pourquoi choisir{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                DogWalking
              </span>
              ?
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Parce que votre chien mérite ce qu'il y a de mieux. Découvrez ce qui fait de DogWalking 
              la plateforme n°1 en France pour les promenades de chiens.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-sage fill-sage" />
                <span className="font-semibold">4.9/5 sur 10 000+ avis</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-sage" />
                <span className="font-semibold">12 547 propriétaires satisfaits</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-sage" />
                <span className="font-semibold">523 promeneurs certifiés</span>
              </div>
            </div>
          </div>
        </section>

        {/* Main Benefits */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
              <div>
                <Badge className="mb-4 bg-sage/10 text-sage border-sage/30">
                  Sécurité & Confiance
                </Badge>
                <h2 className="text-4xl font-bold mb-6">
                  Votre tranquillité d'esprit est notre priorité absolue
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Nous ne prenons aucun risque avec la sécurité de votre compagnon. Chaque promeneur 
                  passe par un processus de vérification rigoureux avant d'être accepté sur notre plateforme.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-sage-light/20 rounded-lg">
                      <Shield className="w-6 h-6 text-sage" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Vérification d'identité complète</h4>
                      <p className="text-muted-foreground">
                        Pièce d'identité, justificatif de domicile et entretien vidéo obligatoires.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-sage-light/20 rounded-lg">
                      <Shield className="w-6 h-6 text-sage" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Casier judiciaire B2 vérifié</h4>
                      <p className="text-muted-foreground">
                        Tous nos promeneurs fournissent un extrait de casier judiciaire vierge.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-sage-light/20 rounded-lg">
                      <Shield className="w-6 h-6 text-sage" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Assurance RC pro 1 000 000€</h4>
                      <p className="text-muted-foreground">
                        Couverture maximale en cas d'incident pendant la promenade.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="p-2 bg-sage-light/20 rounded-lg">
                      <Shield className="w-6 h-6 text-sage" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">Formation aux premiers secours canins</h4>
                      <p className="text-muted-foreground">
                        Nos promeneurs savent réagir en cas d'urgence.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative">
                <div className="bg-gradient-to-br from-sage/20 to-ocean/20 rounded-2xl p-8 shadow-2xl">
                  <div className="space-y-6">
                    <div className="bg-white rounded-lg p-6 shadow-lg">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-sage rounded-full flex items-center justify-center">
                          <Check className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="font-semibold">Identité vérifiée</div>
                          <div className="text-sm text-muted-foreground">100% des promeneurs</div>
                        </div>
                      </div>
                      <div className="w-full bg-sage-light/30 rounded-full h-2">
                        <div className="bg-sage h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-6 shadow-lg">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-ocean rounded-full flex items-center justify-center">
                          <Check className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="font-semibold">Assurés</div>
                          <div className="text-sm text-muted-foreground">Couverture 1M€</div>
                        </div>
                      </div>
                      <div className="w-full bg-ocean-light/30 rounded-full h-2">
                        <div className="bg-ocean h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-6 shadow-lg">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-sage rounded-full flex items-center justify-center">
                          <Check className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="font-semibold">Formés</div>
                          <div className="text-sm text-muted-foreground">Premiers secours</div>
                        </div>
                      </div>
                      <div className="w-full bg-sage-light/30 rounded-full h-2">
                        <div className="bg-sage h-2 rounded-full" style={{ width: '100%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Transparency */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
              <div className="order-2 lg:order-1">
                <Card className="shadow-2xl">
                  <CardHeader className="bg-gradient-to-br from-ocean/10 to-sage/10">
                    <CardTitle className="text-2xl">Suivi en Temps Réel</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-sage-light/10 rounded-lg">
                        <span className="font-semibold">Départ de la promenade</span>
                        <Badge className="bg-sage text-white">14:00</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-ocean-light/10 rounded-lg">
                        <span className="font-semibold">Position actuelle</span>
                        <Badge className="bg-ocean text-white">📍 Parc</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-sage-light/10 rounded-lg">
                        <span className="font-semibold">Photos reçues</span>
                        <Badge className="bg-sage text-white">3 📸</Badge>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-ocean-light/10 rounded-lg">
                        <span className="font-semibold">Retour prévu</span>
                        <Badge className="bg-ocean text-white">15:00</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              <div className="order-1 lg:order-2">
                <Badge className="mb-4 bg-ocean/10 text-ocean border-ocean/30">
                  Transparence Totale
                </Badge>
                <h2 className="text-4xl font-bold mb-6">
                  Suivez chaque instant de la promenade
                </h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Avec DogWalking, vous n'êtes jamais dans le noir. Notre système de suivi GPS 
                  en temps réel vous permet de voir exactement où se trouve votre chien à tout moment.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-ocean mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">GPS en temps réel</h4>
                      <p className="text-muted-foreground">
                        Suivez le parcours exact de la promenade sur une carte interactive.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-ocean mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Photos et vidéos</h4>
                      <p className="text-muted-foreground">
                        Recevez des photos de votre chien pendant la promenade.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-6 h-6 text-ocean mt-1" />
                    <div>
                      <h4 className="font-semibold mb-1">Rapport détaillé</h4>
                      <p className="text-muted-foreground">
                        Comportement, rencontres, besoins... tout est noté.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Comparison */}
        <section className="py-20 px-4 bg-gradient-to-b from-background to-sage-light/20">
          <div className="container mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                DogWalking vs{" "}
                <span className="text-muted-foreground">les autres</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Découvrez pourquoi plus de 12 000 propriétaires nous font confiance
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full bg-white rounded-lg shadow-lg">
                <thead className="bg-gradient-to-r from-sage to-ocean text-white">
                  <tr>
                    <th className="p-4 text-left">Critères</th>
                    <th className="p-4 text-center">DogWalking</th>
                    <th className="p-4 text-center">Autres plateformes</th>
                    <th className="p-4 text-center">Promeneurs indépendants</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-4 font-semibold">Vérification d'identité</td>
                    <td className="p-4 text-center"><Check className="w-6 h-6 text-sage mx-auto" /></td>
                    <td className="p-4 text-center text-muted-foreground">Partielle</td>
                    <td className="p-4 text-center text-muted-foreground">❌</td>
                  </tr>
                  <tr className="border-b bg-sage-light/10">
                    <td className="p-4 font-semibold">Casier judiciaire B2</td>
                    <td className="p-4 text-center"><Check className="w-6 h-6 text-sage mx-auto" /></td>
                    <td className="p-4 text-center text-muted-foreground">❌</td>
                    <td className="p-4 text-center text-muted-foreground">❌</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-semibold">Assurance RC pro</td>
                    <td className="p-4 text-center"><Check className="w-6 h-6 text-sage mx-auto" /></td>
                    <td className="p-4 text-center text-muted-foreground">Variable</td>
                    <td className="p-4 text-center text-muted-foreground">Rare</td>
                  </tr>
                  <tr className="border-b bg-sage-light/10">
                    <td className="p-4 font-semibold">Suivi GPS temps réel</td>
                    <td className="p-4 text-center"><Check className="w-6 h-6 text-sage mx-auto" /></td>
                    <td className="p-4 text-center text-muted-foreground">Parfois</td>
                    <td className="p-4 text-center text-muted-foreground">❌</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-4 font-semibold">Support client 24/7</td>
                    <td className="p-4 text-center"><Check className="w-6 h-6 text-sage mx-auto" /></td>
                    <td className="p-4 text-center text-muted-foreground">Limité</td>
                    <td className="p-4 text-center text-muted-foreground">❌</td>
                  </tr>
                  <tr className="border-b bg-sage-light/10">
                    <td className="p-4 font-semibold">Garantie satisfait ou remboursé</td>
                    <td className="p-4 text-center"><Check className="w-6 h-6 text-sage mx-auto" /></td>
                    <td className="p-4 text-center text-muted-foreground">Rare</td>
                    <td className="p-4 text-center text-muted-foreground">❌</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-semibold">Prix transparents</td>
                    <td className="p-4 text-center"><Check className="w-6 h-6 text-sage mx-auto" /></td>
                    <td className="p-4 text-center text-muted-foreground">Variable</td>
                    <td className="p-4 text-center text-muted-foreground">Négociable</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-4 bg-gradient-to-r from-sage/10 to-ocean/10">
          <div className="container mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Rejoignez la communauté DogWalking
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Plus de 12 000 propriétaires ont déjà fait le choix de la tranquillité d'esprit. 
              Et vous ?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button 
                variant="sage" 
                size="lg" 
                className="text-lg px-8"
                onClick={() => window.location.href = '/walkers'}
              >
                Trouver un promeneur
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8"
                onClick={() => window.location.href = '/auth'}
              >
                Créer un compte gratuit
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              🎉 Offre de lancement : -20% sur votre première promenade avec le code WELCOME20
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default WhyUs;

