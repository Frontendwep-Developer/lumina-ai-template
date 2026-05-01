import { Navbar } from '@/components/navbar';
import { HeroSection } from '@/components/hero-section';
import { TrustedBySection } from '@/components/trusted-by-section';
import { FeatureGrid } from '@/components/feature-grid';
import { PricingSection } from '@/components/pricing-section';
import { TestimonialsSection } from '@/components/testimonials-section';
import { CTAFooter } from '@/components/cta-footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <TrustedBySection />
      <FeatureGrid />
      <PricingSection />
      <TestimonialsSection />
      <CTAFooter />
    </main>
  );
}
