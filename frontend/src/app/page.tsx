import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import PartnersTicker from '@/components/home/PartnersTicker';
import ScrollProgressBar from '@/components/ui/ScrollProgressBar';
import IntroSection from '@/components/home/IntroSection';
import ServicesSection from '@/components/home/ServicesSection';
import EquipmentSection from '@/components/home/EquipmentSection';
import ProjectsSection from '@/components/home/ProjectsSection';
import TeamSection from '@/components/home/TeamSection';
import CtaBanner from '@/components/home/CtaBanner';
import { api } from '@/lib/api';

export const metadata = {
  title: 'FBCOM — Agence Globale de Communication, Événementiel & Production Audiovisuelle',
  description: 'FBCOM Sarl AU — Le plaisir de communiquer. Conception, production audiovisuelle 4K/8K, 3D motion design, stands et organisation d’événements au Maroc.',
};

export default async function HomePage() {
  const partners = await api.getPartners();

  return (
    <main className="min-h-screen bg-transparent text-gray-900 dark:text-white relative overflow-x-hidden transition-colors duration-300">
      <ScrollProgressBar />
      <Navbar />
      <Hero />
      <PartnersTicker partners={partners} />
      <ServicesSection services={services} />
      <IntroSection />
      <ValuesSection />
      <ProjectsSection />
      <TeamSection />
      <CtaBanner />
      <Footer />
    </main>
  );
}
