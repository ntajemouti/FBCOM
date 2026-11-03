'use client';

import React from 'react';
import { 
  Users, UserCheck, Briefcase, 
  FileText, CheckCircle2, Clapperboard
} from 'lucide-react';

export default function TeamSection() {
  const productionRoles = [
    { title: 'Scénariste – Rédacteur', desc: 'Scripts, scénarios, conducteurs et messages clés à fort impact émotionnel.' },
    { title: 'Réalisateur', desc: 'Direction artistique, conduite du tournage et cohérence narrative cinématographique.' },
    { title: 'Ingénieur Prise de Vue / DOP', desc: 'Choix techniques optiques, cadrage, lumière et rendu visuel cinéma.' },
    { title: 'Ingénieur du Son', desc: 'Prise de son de proximité, traitement acoustique, mixage et intelligibilité.' },
    { title: 'Éclairagiste Spécialisé', desc: 'Installation projecteurs LED, mise en valeur scénique et continuité lumineuse.' },
    { title: 'Motion Designers & Infographistes', desc: 'Habillage visuel, animation 2D/3D, infographies et déclinaisons visuelles.' },
    { title: 'Cadreurs & Photographes', desc: 'Captation vidéo multicaméras et couverture photographique terrain dynamique.' }
  ];

  return (
    <section id="equipe" className="relative py-24 bg-[#080D1A] text-white border-b border-[#00ACC5]/20 overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-[#00ACC5]/10 rounded-full filter blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-4">
            <Users className="w-3.5 h-3.5" />
            <span>Organisation & Capital Humain</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
            Une Équipe Pluridisciplinaire <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-[#00ACC5]">
              Dédiée à Votre Réussite
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            FBCOM s’appuie sur une structure agile et des ressources humaines qualifiées 
            permettant d’assurer une gestion maîtrisée et une qualité constante sur chaque projet.
          </p>
        </div>

        {/* Direction Générale Card (Boufala Faiza) */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="p-8 sm:p-10 rounded-3xl cinema-glass border border-[#00ACC5]/40 shadow-[0_20px_60px_rgba(0,0,0,0.7)] text-center relative overflow-hidden group">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#1B3C68] to-[#00ACC5] p-1 mx-auto mb-5 shadow-[0_0_25px_rgba(0,172,197,0.4)]">
              <div className="w-full h-full rounded-full bg-[#090F1C] flex items-center justify-center text-[#00ACC5]">
                <UserCheck className="w-9 h-9" />
              </div>
            </div>

            <div className="inline-block px-3 py-1 rounded-md bg-[#00ACC5]/20 text-[#00ACC5] text-xs font-mono-tech font-bold uppercase tracking-wider mb-2">
              ORGANIGRAMME EXÉCUTIF
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
              Boufala Faiza
            </h3>

            <p className="text-sm font-semibold text-cyan-300 uppercase tracking-widest mb-4">
              Direction Générale
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              Assure la définition des orientations stratégiques de l’agence, la supervision globale des activités 
              et le suivi des engagements contractuels. Elle veille à la cohérence des projets, au respect des standards 
              de qualité et à la pleine satisfaction des clients.
            </p>
          </div>
        </div>

        {/* 3 Main Operational Departments */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          {/* Dept 1: Chefs de Projets */}
          <div className="p-8 rounded-3xl bg-[#090F1C] border border-white/10 hover:border-[#00ACC5]/50 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#00ACC5]/15 border border-[#00ACC5]/30 flex items-center justify-center text-[#00ACC5] mb-6">
                <Briefcase className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                Équipe de Chefs de Projets
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                Assurent le pilotage opérationnel des missions. Ils coordonnent l’ensemble des intervenants, 
                planifient les actions, suivent l’exécution des prestations et veillent au respect scrupuleux des délais et des budgets.
              </p>
            </div>
            <div className="pt-4 border-t border-white/10 text-xs font-mono-tech text-cyan-400">
              COORDINATION 360° & SUIVI TERRAIN
            </div>
          </div>

          {/* Dept 2: Technique & Production */}
          <div className="p-8 rounded-3xl bg-[#090F1C] border border-[#00ACC5]/40 shadow-[0_0_30px_rgba(0,172,197,0.15)] flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-[#00ACC5]/10 rounded-full filter blur-xl pointer-events-none" />
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#00ACC5] text-white flex items-center justify-center shadow-[0_0_15px_#00ACC5] mb-6">
                <Clapperboard className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                Équipe Technique & Production
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                Spécialistes chevronnés en écriture, tournage, prise de vue 4K/8K, éclairage studio, 
                son broadcast, motion design 2D/3D et post-production complète (montage, étalonnage, mixage).
              </p>
            </div>
            <div className="pt-4 border-t border-white/10 text-xs font-mono-tech text-[#00ACC5] font-bold">
              RÉALISATEURS, DOP & MOTION DESIGNERS
            </div>
          </div>

          {/* Dept 3: Administratif & Comptable */}
          <div className="p-8 rounded-3xl bg-[#090F1C] border border-white/10 hover:border-[#00ACC5]/50 transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#00ACC5]/15 border border-[#00ACC5]/30 flex items-center justify-center text-[#00ACC5] mb-6">
                <FileText className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">
                Département Administratif
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                Prend en charge la gestion financière, budgétaire et administrative. 
                Garantit la conformité contractuelle, le suivi des dépenses et la transparence financière complète.
              </p>
            </div>
            <div className="pt-4 border-t border-white/10 text-xs font-mono-tech text-cyan-400">
              GOUVERNANCE, RIGUEUR & TRANSPARENCE
            </div>
          </div>

        </div>

        {/* Roles Details Grid */}
        <div className="p-8 sm:p-10 rounded-3xl cinema-glass border border-white/10">
          <div className="mb-6">
            <span className="text-xs font-mono-tech text-[#00ACC5] font-bold uppercase tracking-wider">
              MÉTIERS DU TOURNAGE ET DE LA POST-PRODUCTION
            </span>
            <h4 className="text-xl font-bold text-white mt-1">
              Les Spécialistes Mobilisés sur Vos Projets
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {productionRoles.map((role, rIdx) => (
              <div key={rIdx} className="p-4 rounded-xl bg-[#060911] border border-white/10">
                <div className="flex items-center gap-2 text-sm font-bold text-white mb-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#00ACC5] shrink-0" />
                  <span>{role.title}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {role.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
