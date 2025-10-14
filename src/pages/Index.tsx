import { Header } from "@/components/ui/header";
import { NotificationBanner } from "@/components/ui/notification-banner";
import { HeroSection } from "@/components/ui/hero-section";
import { StatsSection } from "@/components/ui/stats-section";
import { FeaturesSection } from "@/components/ui/features-section";
import { HowItWorksSection } from "@/components/ui/how-it-works-section";
import { PricingSection } from "@/components/ui/pricing-section";
import { PreRegistrationForm } from "@/components/ui/PreRegistrationForm";
import { DetailedSearchForm } from "@/components/ui/DetailedSearchForm";
import { DogWalkingProtect } from "@/components/ui/DogWalkingProtect";
import { FeaturedWalkersSection } from "@/components/ui/featured-walkers-section";
import { TestimonialsSection } from "@/components/ui/testimonials-section";
import { FaqSection } from "@/components/ui/faq-section";
import { UserTypesSection } from "@/components/ui/user-types-section";
import { ContactSection } from "@/components/ui/contact-section";
import { Footer } from "@/components/ui/footer";
import { FloatingActionButton } from "@/components/ui/floating-action-button";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <NotificationBanner />
      <Header />
      <main>
        <HeroSection />
        <section className="py-16 px-4 bg-gradient-to-b from-background to-muted/20">
          <div className="container mx-auto">
            <DetailedSearchForm />
          </div>
        </section>
        <StatsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <PricingSection />
        <DogWalkingProtect />
        <PreRegistrationForm />
        <FeaturedWalkersSection />
        <TestimonialsSection />
        <FaqSection />
        <UserTypesSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActionButton />
    </div>
  );
};

export default Index;
