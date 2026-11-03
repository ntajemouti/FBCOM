'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Calendar, Layers, Megaphone, Video, 
  Palette, ChevronRight, CheckCircle2, Sparkles,
  ArrowUpRight
} from 'lucide-react';

export const OFFICIAL_SERVICES = [
  {
    id: 1,
    number: '01',
    title: 'Événementiel & Organisation de Manifestations',
    shortTitle: 'Événementiel',
    tagline: 'Conception, planification, logistique et régie générale d’envergure',
    description: 'FBCOM conçoit, organise et coordonne des événements institutionnels, corporate et promotionnels, de la phase de réflexion à la mise en œuvre opérationnelle. Nos prestations couvrent l’ensemble du processus : conception du concept, planification, coordination des intervenants, gestion logistique et suivi sur site, garantissant des événements structurés, fluides et à fort impact.',
    icon: Calendar,
    deliverables: [
      'Conception de concepts événementiels sur mesure',
      'Planification rigoureuse et rétroplanning opérationnel',
      'Coordination des intervenants et gestion protocolaire',
      'Régie technique globale, son, lumière et diffusion sur site'
    ],
    highlight: 'Manifestations institutionnelles & Salons nationaux'
  },
  {
    id: 2,
    number: '02',
    title: 'Aménagement & Équipement de Stands et Espaces',
    shortTitle: 'Stands & Espaces',
    tagline: 'Scénographie 3D, habillage visuel et installation clé en main',
    description: 'FBCOM propose des solutions complètes d’aménagement et d’équipement de stands et d’espaces événementiels pour salons, forums, expositions et manifestations professionnelles. Cette prestation englobe la conception graphique et scénographique, l’habillage visuel, l’équipement technique, l’installation sur site et la coordination logistique.',
    icon: Layers,
    deliverables: [
      'Scénographie et modélisation 3D d’espaces et stands',
      'Habillage visuel grand format, roll-ups et enseignes',
      'Équipement technique, mobilier haut de gamme et écrans LED',
      'Montage, démontage et coordination logistique sur site'
    ],
    highlight: 'Forums, Foires internationales et Espaces VIP'
  },
  {
    id: 3,
    number: '03',
    title: 'Communication Institutionnelle & Digitale',
    shortTitle: 'Communication 360°',
    tagline: 'Stratégie de marque, relations presse et campagnes d’impact',
    description: 'Nous accompagnons les institutions et les marques dans l’élaboration et le déploiement de stratégies de communication adaptées à leurs objectifs. FBCOM propose des solutions sur mesure en communication institutionnelle, relations presse, communication digitale, gestion de l’image et diffusion de messages à forte portée, en assurant cohérence, visibilité et crédibilité.',
    icon: Megaphone,
    deliverables: [
      'Élaboration de stratégies de communication globale et institutionnelle',
      'Relations presse, organisation de conférences et médiatisation',
      'Communication digitale, stratégie réseaux sociaux et community management',
      'Gestion d’image de marque et diffusion de campagnes de sensibilisation'
    ],
    highlight: 'Campagnes d’intérêt général & Ministères'
  },
  {
    id: 4,
    number: '04',
    title: 'Production Audiovisuelle, 3D & Motion Design',
    shortTitle: 'Audiovisuel & 3D',
    tagline: 'Films corporate, spots TV, émissions et animations motion 3D',
    description: 'FBCOM assure la conception et la production de contenus audiovisuels professionnels destinés à l’information, à la sensibilisation et à la promotion. Nos prestations incluent la production vidéo, les émissions, les capsules animées, le motion design et la 3D, avec une attention particulière portée à la qualité visuelle, à la narration et à l’impact du message.',
    icon: Video,
    deliverables: [
      'Films institutionnels et promotionnels en qualité cinéma 4K/8K',
      'Capsules motion design 2D/3D et infographies didactiques',
      'Production d’émissions TV, plateaux multicaméras et livestreams',
      'Enregistrement voix off multilingue, traduction et mixage audio'
    ],
    highlight: 'Films promotionnels, Spot TV et Plateaux Live'
  },
  {
    id: 5,
    number: '05',
    title: 'Design Graphique, Supports & Solutions de Communication',
    shortTitle: 'Design & Print',
    tagline: 'Chartes graphiques, supports imprimés, signalétique et branding',
    description: 'Nous concevons et réalisons l’ensemble des supports de communication visuelle nécessaires à la réussite des projets : identité visuelle, design graphique, supports imprimés, signalétique, présentations et outils promotionnels. FBCOM veille à garantir une cohérence graphique et un rendu professionnel adaptés aux exigences institutionnelles.',
    icon: Palette,
    deliverables: [
      'Création et refonte d’identités visuelles et chartes graphiques',
      'Édition et supports imprimés (brochures, rapports d’activité, plaquettes)',
      'Signalétique événementielle, kakémonos et bannières haute définition',
      'Présentations corporate interactives et templates institutionnels'
    ],
    highlight: 'Cohérence graphique totale et finitions premium'
  }
];

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<number>(0);
  const activeService = OFFICIAL_SERVICES[activeTab];

  return (
    <section id="services" className="relative py-24 bg-[#060911] text-white border-b border-[#00ACC5]/20 overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#00ACC5]/10 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-8 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Expertises & Pôles de Compétences</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Nos 5 Domaines d’Intervention <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-[#00ACC5]">
                Une Prise en Charge Globale
              </span>
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#1B3C68] hover:bg-[#00ACC5] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md group border border-[#00ACC5]/40"
          >
            <span>Voir tous les services</span>
            <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Interactive Master Services Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: 5 Service Selector Tabs */}
          <div className="lg:col-span-5 space-y-3">
            {OFFICIAL_SERVICES.map((s, idx) => {
              const Icon = s.icon;
              const isActive = activeTab === idx;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveTab(idx)}
                  className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 flex items-center justify-between group ${
                    isActive
                      ? 'bg-gradient-to-r from-[#1B3C68]/90 to-[#00ACC5]/30 border-[#00ACC5] shadow-[0_0_25px_rgba(0,172,197,0.25)] translate-x-1'
                      : 'bg-[#0B1220]/70 border-white/10 hover:border-white/30 hover:bg-[#0E1726]'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
                      isActive 
                        ? 'bg-[#00ACC5] text-white shadow-[0_0_15px_#00ACC5]' 
                        : 'bg-white/5 text-slate-400 group-hover:text-white'
                    }`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono-tech text-[#00ACC5] font-bold block">
                        {s.number} / SERVICE
                      </span>
                      <h4 className="text-base font-bold text-white group-hover:text-cyan-200 transition-colors">
                        {s.shortTitle}
                      </h4>
                    </div>
                  </div>

                  <ArrowUpRight className={`w-4 h-4 transition-transform ${
                    isActive ? 'text-[#00ACC5] translate-x-0.5 -translate-y-0.5' : 'text-slate-500 opacity-60'
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right Column: Detailed Interactive Showcase Card */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl cinema-glass border border-[#00ACC5]/40 shadow-[0_20px_60px_rgba(0,0,0,0.8)] relative overflow-hidden">
              
              {/* Service Number Watermark */}
              <div className="absolute top-4 right-8 text-8xl font-black text-white/[0.04] select-none pointer-events-none font-mono-tech">
                {activeService.number}
              </div>

              {/* Tag / Highlight */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#00ACC5]/20 text-[#00ACC5] text-xs font-mono-tech font-bold uppercase tracking-wider mb-4">
                <span>{activeService.highlight}</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
                {activeService.title}
              </h3>

              <p className="text-sm font-semibold text-cyan-200 mb-6 italic">
                « {activeService.tagline} »
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
                {activeService.description}
              </p>

              {/* Deliverables Checklist */}
              <div className="space-y-3 pt-6 border-t border-white/10 mb-8">
                <h5 className="text-xs font-mono-tech uppercase tracking-widest text-[#00ACC5] font-bold">
                  LIVRABLES & PRESTATIONS COUVERTES :
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  {activeService.deliverables.map((item, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-[#00ACC5] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Action */}
              <div className="flex items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#00ACC5] hover:bg-[#1B3C68] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(0,172,197,0.4)]"
                >
                  <span>Demander un échange pour ce service</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
