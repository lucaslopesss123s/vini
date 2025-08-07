import { AboutSection } from '@/components/landing/about';
import { BenefitsSection } from '@/components/landing/benefits';
import { FaqSection } from '@/components/landing/faq';
import { FinalCtaSection } from '@/components/landing/final-cta';
import { Footer } from '@/components/landing/footer';
import { Header } from '@/components/landing/header';
import { HeroSection } from '@/components/landing/hero';
import { ModulesSection } from '@/components/landing/modules';
import { PricingSection } from '@/components/landing/pricing';
import { TargetAudienceSection } from '@/components/landing/target-audience';
import { TestimonialsSection } from '@/components/landing/testimonials';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <TargetAudienceSection />
        <TestimonialsSection />
        <BenefitsSection />
        <ModulesSection />
        <PricingSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
