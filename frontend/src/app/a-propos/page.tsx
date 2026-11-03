import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BrandStorySection from '@/components/home/BrandStorySection';
import TeamSection from '@/components/home/TeamSection';
import Link from 'next/link';
import { ChevronRight, Sparkles } from 'lucide-react';

export const metadata = {
  title: 'À Propos — FBCOM Sarl AU | Agence Globale de Communication & Événementiel',
  description: 'Présentation générale, mission, vision, valeurs et organigramme de FBCOM Sarl AU.',
};

export default function AProposPage() {
  return (
    <div className="min-h-screen bg-[#060911] text-[#E2E8F0] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-24">
        {/* Header Hero */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>« Le plaisir de communiquer » • FBCOM SARL AU</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6">
            Présentation Générale & Identité
          </h1>

          <p className="text-slate-300 text-base sm:text-xl max-w-3xl mx-auto leading-relaxed">
            Agence de communication et d’événementiel à dimension globale, spécialisée dans la conception, 
            la production et la mise en œuvre de projets innovants et à fort impact.
          </p>
        </div>

        {/* Brand Story (Mission, Vision, 4 Values, Stats) */}
        <BrandStorySection />

        {/* Team & Organigramme */}
        <TeamSection />

        {/* Bottom CTA */}
        <div className="text-center py-16">
          <Link 
            href="/contact" 
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#00ACC5] hover:bg-[#1B3C68] text-white font-bold text-sm tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(0,172,197,0.4)] hover:scale-105"
          >
            <span>Échanger avec notre équipe</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
