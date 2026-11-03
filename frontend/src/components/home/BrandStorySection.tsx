'use client';

import React from 'react';
import { 
  ShieldCheck, Target, HeartHandshake, Zap, 
  Compass, CheckCircle
} from 'lucide-react';

export default function BrandStorySection() {
  const values = [
    {
      title: 'Maîtrise & Rigueur',
      subtitle: 'Planification & Précision',
      desc: 'Nous accordons une importance primordiale à la planification, à l’organisation et au respect des engagements, garantissant une exécution fluide et conforme aux attentes les plus exigeantes.',
      icon: ShieldCheck,
      color: '#00ACC5'
    },
    {
      title: 'Création Utile',
      subtitle: 'Stratégie & Impact',
      desc: 'La créativité chez FBCOM est pensée comme un levier stratégique au service des objectifs du client, et non comme une finalité. Chaque concept répond à un besoin précis et mesurable.',
      icon: Target,
      color: '#38BDF8'
    },
    {
      title: 'Responsabilité & Éthique',
      subtitle: 'Transparence & Intégrité',
      desc: 'Nous agissons avec transparence, intégrité et sens des responsabilités, tant dans la gestion des projets que dans nos relations avec nos partenaires institutionnels et collaborateurs.',
      icon: HeartHandshake,
      color: '#00ACC5'
    },
    {
      title: 'Engagement Opérationnel',
      subtitle: 'Implication Totale',
      desc: 'Chaque projet est pris en charge avec un fort niveau d’implication, depuis la phase de conception stratégique jusqu’à la livraison finale, avec une attention constante portée aux résultats.',
      icon: Zap,
      color: '#38BDF8'
    }
  ];

  return (
    <section className="relative py-24 bg-[#080D1A] text-white border-b border-[#00ACC5]/20 overflow-hidden">
      
      {/* Subtle background glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#00ACC5]/10 rounded-full filter blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#1B3C68]/25 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-16 pb-8 border-b border-white/10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-4">
              <Compass className="w-3.5 h-3.5 text-[#00ACC5]" />
              <span>Présentation Générale • FBCOM Sarl AU</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Le Plaisir de Communiquer, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-[#00ACC5]">
                L’Excellence de Réaliser
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Agence de communication et d’événementiel à dimension globale, <strong>FBCOM</strong> transforme 
              vos ambitions en expériences concrètes, mémorables et mesurables sur l’ensemble du territoire marocain.
            </p>
          </div>
        </div>

        {/* 2 Big Cards: Notre Mission & Notre Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          
          {/* Mission Card */}
          <div className="p-8 rounded-3xl cinema-glass cinema-glass-hover relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-[#00ACC5]/20 border border-[#00ACC5]/40 flex items-center justify-center text-[#00ACC5] mb-6 group-hover:scale-110 transition-transform">
              <Target className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono-tech text-[#00ACC5] uppercase tracking-wider mb-2 font-bold">
              01 / VOCATION
            </div>
            <h3 className="text-2xl font-black text-white mb-4">Notre Mission</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              Accompagner les institutions, entreprises et organisations dans la valorisation de leur image 
              et la réussite de leurs projets grâce à une approche globale alliant réflexion stratégique, 
              créativité et exécution opérationnelle sur mesure.
            </p>
            <div className="flex items-center gap-2 text-xs text-cyan-300 font-semibold">
              <CheckCircle className="w-4 h-4 text-[#00ACC5]" />
              <span>Solutions adaptées aux enjeux institutionnels et sociétaux</span>
            </div>
          </div>

          {/* Vision Card */}
          <div className="p-8 rounded-3xl cinema-glass cinema-glass-hover relative overflow-hidden group">
            <div className="w-12 h-12 rounded-2xl bg-[#1B3C68]/50 border border-[#00ACC5]/30 flex items-center justify-center text-cyan-300 mb-6 group-hover:scale-110 transition-transform">
              <Compass className="w-6 h-6" />
            </div>
            <div className="text-xs font-mono-tech text-[#00ACC5] uppercase tracking-wider mb-2 font-bold">
              02 / PERSPECTIVE
            </div>
            <h3 className="text-2xl font-black text-white mb-4">Notre Vision</h3>
            <p className="text-slate-300 text-sm leading-relaxed mb-6">
              S’imposer comme l’acteur de référence dans les domaines de la communication globale et de l’événementiel, 
              en intégrant les nouvelles technologies d’image, l’art narratif et les réalités du terrain 
              pour offrir des résultats durables et porteurs de sens.
            </p>
            <div className="flex items-center gap-2 text-xs text-cyan-300 font-semibold">
              <CheckCircle className="w-4 h-4 text-[#00ACC5]" />
              <span>Exigence créative et technique de haut niveau</span>
            </div>
          </div>

        </div>

        {/* 4 Core Values Grid */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono-tech text-[#00ACC5] uppercase tracking-widest font-bold">
              ENGAGEMENT & ÉTHIQUE
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Les 4 Piliers Fondamentaux de FBCOM
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div 
                  key={v.title}
                  className="p-6 rounded-2xl bg-[#0B1220] border border-white/10 hover:border-[#00ACC5]/50 transition-all duration-300 hover:-translate-y-1 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-[#00ACC5] mb-5 group-hover:bg-[#00ACC5] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-[11px] font-mono-tech text-[#00ACC5] uppercase font-bold tracking-wider mb-1">
                    {v.subtitle}
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{v.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Official Stats Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl bg-[#090F1C] border border-[#00ACC5]/25">
          <div className="text-center sm:text-left p-3">
            <div className="text-3xl sm:text-4xl font-black text-white">600+</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">Films & Événements</div>
          </div>

          <div className="text-center sm:text-left p-3">
            <div className="text-3xl sm:text-4xl font-black text-white">10+ Ans</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">Au service des marques</div>
          </div>

          <div className="text-center sm:text-left p-3">
            <div className="text-3xl sm:text-4xl font-black text-white">42+</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">Experts & Cadreurs</div>
          </div>

          <div className="text-center sm:text-left p-3">
            <div className="text-3xl sm:text-4xl font-black text-[#00ACC5]">100%</div>
            <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-medium">Projets Réels Réalisés</div>
          </div>
        </div>

      </div>
    </section>
  );
}
