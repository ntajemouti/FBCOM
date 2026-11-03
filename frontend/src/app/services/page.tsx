import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServicesSection from '@/components/home/ServicesSection';
import EquipmentSection from '@/components/home/EquipmentSection';
import Link from 'next/link';
import { ChevronRight, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Nos Services & Expertises — FBCOM Sarl AU',
  description: 'Les 5 piliers de FBCOM : Événementiel, Aménagement de stands, Communication institutionnelle, Production audiovisuelle 3D, et Design graphique.',
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-[#060911] text-[#E2E8F0] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        {/* Header Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Offre de Prestations 360° • FBCOM</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6">
            Nos Domaines d’Intervention
          </h1>

          <p className="text-slate-300 text-base sm:text-xl max-w-3xl mx-auto leading-relaxed">
            De la stratégie de communication à la logistique événementielle, en passant par la production 
            audiovisuelle 4K/8K et l’aménagement d’espaces professionnels.
          </p>
        </div>

        {/* Master Services Section */}
        <ServicesSection />

        {/* Equipment & Technical Arsenal */}
        <EquipmentSection />

        {/* Bottom CTA */}
        <div className="text-center py-16">
          <Link 
            href="/contact" 
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#00ACC5] hover:bg-[#1B3C68] text-white font-bold text-sm tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(0,172,197,0.4)] hover:scale-105"
          >
            <span>Demander un devis ou un accompagnement</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
