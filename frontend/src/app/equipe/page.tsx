import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TeamSection from '@/components/home/TeamSection';
import EquipmentSection from '@/components/home/EquipmentSection';
import Link from 'next/link';
import { ChevronRight, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'Notre Équipe & Organigramme — FBCOM Sarl AU',
  description: 'Découvrez l’équipe de direction et les pôles de compétences techniques de FBCOM Sarl AU à Casablanca.',
};

export default function EquipePage() {
  return (
    <div className="min-h-screen bg-[#060911] text-[#E2E8F0] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        {/* Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Organisation & Capital Humain • FBCOM</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6">
            Notre Équipe Humaine & Pôles Experts
          </h1>

          <p className="text-slate-300 text-base sm:text-xl max-w-3xl mx-auto leading-relaxed">
            De la direction générale aux réalisateurs, scénaristes, ingénieurs du son et motion designers, 
            chaque talent est mobilisé pour l’excellence de vos projets.
          </p>
        </div>

        {/* Team Component */}
        <TeamSection />

        {/* Technical Gear */}
        <EquipmentSection />

        {/* Bottom CTA */}
        <div className="text-center py-16">
          <Link 
            href="/contact" 
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#00ACC5] hover:bg-[#1B3C68] text-white font-bold text-sm tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(0,172,197,0.4)] hover:scale-105"
          >
            <span>Prendre contact avec la direction</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
