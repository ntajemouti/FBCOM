import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProjectsSection from '@/components/home/ProjectsSection';
import { api } from '@/lib/api';

export const metadata = {
  title: 'Nos Réalisations & Projets — FBCOM',
  description: 'Explorez nos productions audiovisuelles, événements d’envergure et créations motion design.',
};

export default function RealisationsPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <div className="pt-24 flex-1">
        <ProjectsSection />
      </div>
      <Footer />
    </div>
  );
}
