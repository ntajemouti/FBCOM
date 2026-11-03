import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/home/Hero';
import PartnersTicker from '@/components/home/PartnersTicker';
import ThreeCameraViewer from '@/components/camera/ThreeCameraViewer';
import BrandStorySection from '@/components/home/BrandStorySection';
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
    <main className="min-h-screen bg-[#060911] text-[#E2E8F0]">
      <Navbar />
      <Hero />
      <PartnersTicker partners={partners} />
      <ThreeCameraViewer />
      <BrandStorySection />
      <ServicesSection />
      <EquipmentSection />
      <ProjectsSection />
      <TeamSection />
      <CtaBanner />
      <Footer />
    </main>
  );
}
