import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProjectsSection from '@/components/home/ProjectsSection';
import ThreeCameraViewer from '@/components/camera/ThreeCameraViewer';

export const metadata = {
  title: 'Nos Réalisations & Projets — FBCOM Sarl AU',
  description: 'Explorez nos productions audiovisuelles, campagnes nationales et événements d’envergure au Maroc.',
};

export default function RealisationsPage() {
  return (
    <div className="min-h-screen bg-[#060911] text-[#E2E8F0] flex flex-col">
      <Navbar />
      <div className="pt-24 flex-1">
        <ProjectsSection />
        <ThreeCameraViewer />
      </div>
      <Footer />
    </div>
  );
}
