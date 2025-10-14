import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/ui/mobile-menu";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="text-2xl">🐕</div>
          <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            DogWalking
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a 
            href="/#how-it-works" 
            className="text-sm hover:text-primary transition-colors"
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById('how-it-works');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              } else {
                window.location.href = '/#how-it-works';
              }
            }}
          >
            Comment ça marche
          </a>
          <a href="/services" className="text-sm hover:text-primary transition-colors">
            Services
          </a>
          <a 
            href="/#pricing" 
            className="text-sm hover:text-primary transition-colors"
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById('pricing');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              } else {
                window.location.href = '/#pricing';
              }
            }}
          >
            Tarifs
          </a>
          <a href="/walkers" className="text-sm hover:text-primary transition-colors">
            Nos promeneurs
          </a>
          <a href="/blog" className="text-sm hover:text-primary transition-colors">
            Blog
          </a>
          <a 
            href="/#contact" 
            className="text-sm hover:text-primary transition-colors"
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById('contact');
              if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
              } else {
                window.location.href = '/#contact';
              }
            }}
          >
            Contact
          </a>
        </nav>
        
        <div className="hidden md:flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => window.location.href = '/auth'}>
            Connexion
          </Button>
          <Button variant="hero" size="sm" onClick={() => window.location.href = '/auth'}>
            S'inscrire
          </Button>
        </div>
        
        <MobileMenu />
      </div>
    </header>
  );
};