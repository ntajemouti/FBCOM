import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Link from 'next/link';
import { ArrowRight, Users } from 'lucide-react';

export const metadata = {
  title: 'Notre Équipe & Pôles de Compétences — FBCOM',
  description: 'Rencontrez les talents et experts qui orchestrent vos projets chez FBCOM.',
};

export default function EquipePage() {
  const poles = [
    {
      title: 'Pôle Direction & Stratégie',
      desc: 'Cadrage des projets, accompagnement conseil et supervision de la relation client.',
      members: ['Direction Générale', 'Consultant Stratégie de Marque', 'Responsable Partenariats']
    },
    {
      title: 'Pôle Événementiel & Scénographie',
      desc: 'Conception des espaces, gestion logistique, coordination technique et régie directe.',
      members: ['Chef de Projet Événementiel', 'Régisseur Général', 'Scénographe 3D']
    },
    {
      title: 'Pôle Production Audiovisuelle',
      desc: 'Tournage, cadre, lumière, son, montage cinématique et étalonnage haute fidélité.',
      members: ['Réalisateur & Cadreur', 'Pilote de Drone certifié', 'Monteur & Étalonneur']
    },
    {
      title: 'Pôle Création & Motion Design',
      desc: 'Graphisme, animations 2D/3D, infographies animées et identités visuelles dynamiques.',
      members: ['Lead Motion Designer', 'Graphiste & Directeur Artistique']
    },
  ];

  return (
    <div className="min-h-screen bg-[#07090E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 rounded-full bg-[#00D2ED]/10 text-[#00D2ED] text-xs font-semibold uppercase tracking-wider mb-3">
            L'Équipe FBCOM
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Des talents dédiés à votre réussite
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Une synergie de compétences créatives et opérationnelles pour transformer chaque défi en succès retentissant.
          </p>
        </div>

        {/* Poles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {poles.map((p, i) => (
            <div key={i} className="glass-card rounded-2xl p-8 border border-white/10">
              <span className="text-xs text-[#00D2ED] font-mono uppercase font-bold tracking-wider">
                Département 0{i + 1}
              </span>
              <h3 className="text-xl font-bold text-white mt-1 mb-3">{p.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">{p.desc}</p>
              
              <div className="space-y-2 pt-4 border-t border-white/5">
                {p.members.map((m, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00D2ED]" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/devis"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#00D2ED] text-black font-semibold hover:bg-[#00B8D0] transition-all shadow-lg"
          >
            <span>Confier votre projet à notre équipe</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </main>

      <Footer />
    </div>
  );
}
