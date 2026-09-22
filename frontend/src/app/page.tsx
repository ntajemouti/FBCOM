import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import PartnersTicker from '@/components/home/PartnersTicker';
import IntroSection from '@/components/home/IntroSection';
import ServicesSection from '@/components/home/ServicesSection';
import ValuesSection from '@/components/home/ValuesSection';
import ProjectsSection from '@/components/home/ProjectsSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CtaBanner from '@/components/home/CtaBanner';
import { api } from '@/lib/api';

export const metadata = {
  title: 'FBCOM – Video Production, Événementiel & Communication',
  description: 'FBCOM Sarl AU est un acteur dynamique et innovant dans les domaines de l’événementiel, de la communication et de la production.',
};

export default async function HomePage() {
  const [services, partners] = await Promise.all([
    api.getServices(),
    api.getPartners(),
  ]);

  return (
    <main className="min-h-screen bg-white text-gray-900">
      <Navbar />
      <Hero />
      <PartnersTicker partners={partners} />
      <IntroSection />
      <ServicesSection services={services} />
      <ValuesSection />
      <ProjectsSection />
      <TestimonialsSection />
      <CtaBanner />
      <Footer />
    </main>
  );
}
