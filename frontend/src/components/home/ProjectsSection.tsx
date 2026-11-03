'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ChevronRight, Play, X, Sparkles, Building
} from 'lucide-react';

export const REAL_REFERENCES = [
  {
    id: 1,
    title: 'XIXᵉ Congrès Mondial de l’Eau — Marrakech 2025',
    category: 'Production Audiovisuelle & 3D',
    client: 'Ministère de l’Équipement et de l’Eau & DGE',
    year: '2025',
    description: 'Production intégrale d’un film promotionnel et institutionnel de prestige à l’occasion du XIXᵉ Congrès Mondial de l’Eau à Marrakech.',
    youtubeId: 'KoRJ7JxoUMc',
    highlight: 'Événement Mondial Majeur'
  },
  {
    id: 2,
    title: '23ᵉ Campagne Nationale & Plateforme GISSR AMANE',
    category: 'Campagne Digitale & TV',
    client: 'Ministère de la Solidarité & UNFPA',
    year: '2025',
    description: 'Conception et réalisation de la campagne nationale de lutte contre la violence à l’égard des femmes et capsule 3D immersive pour le lancement de GISSR AMANE.',
    youtubeId: 'kPP8Mh8Dz8w',
    highlight: 'Portée Citoyenne & Impact National'
  },
  {
    id: 3,
    title: 'Émission Officielle “AJI N’Dakrou” & Rencontres CESE',
    category: 'Production Audiovisuelle',
    client: 'Conseil Économique, Social et Environnemental (CESE)',
    year: '2024',
    description: 'Production exécutive du 3ᵉ numéro de l’émission de débat public “AJI N’Dakrou” et organisation logistique des rencontres institutionnelles du CESE.',
    youtubeId: '6qX-adG06iQ',
    highlight: 'Débat Institutionnel & TV'
  },
  {
    id: 4,
    title: 'Capsules Motion Design en 3 Dialectes & Spot Radio 3D',
    category: 'Motion Design & 3D',
    client: 'Ministère de la Justice',
    year: '2024',
    description: 'Conception de capsules didactiques en motion design déclinées en 3 dialectes, enregistrement voix-off multilingue, double langage des signes et capsule 3D.',
    youtubeId: '4qy-h4p7KhQ',
    highlight: 'Inclusion & Vulgarisation Citoyenne'
  },
  {
    id: 5,
    title: 'Achat d’Espaces Publicitaires & Diffusion Stratégique',
    category: 'Communication & Médias',
    client: 'Royal Air Maroc (RAM) & ADD',
    year: '2024-2025',
    description: 'Plan média, achat d’espaces publicitaires et pilotage de campagnes de visibilité pour le compte de la compagnie nationale RAM et de l’Agence de Développement du Digital.',
    youtubeId: 'JKyLQNJw0LI',
    highlight: 'Campagnes d’Envergure Internationale'
  },
  {
    id: 6,
    title: 'Morocco Awards 2022 — Cérémonie du Football Marocain',
    category: 'Événementiel & Branding',
    client: 'DUSHOW Maroc',
    year: '2022',
    description: 'Stratégie globale de communication, charte graphique exclusive et déploiement de la communication digitale pour la grande soirée des trophées du football.',
    youtubeId: '6MBRdawJcNo',
    highlight: 'Gala Sportif & Événementiel de Prestige'
  },
  {
    id: 7,
    title: 'Plateau TV Live Broadcast & Régie Multicaméras',
    category: 'Production Audiovisuelle',
    client: 'Festival National du Film',
    year: '2023',
    description: 'Mise en place d’un plateau de télévision en direct avec régie multicaméras HD, son broadcast et diffusion en temps réel lors du Festival National du Film.',
    youtubeId: 'KoRJ7JxoUMc',
    highlight: 'Couverture Culturelle & Direct TV'
  },
  {
    id: 8,
    title: 'Visioconférence Internationale & Régie Hybride',
    category: 'Événementiel & Régie',
    client: 'LABA Groupe — Journée de l’Environnement',
    year: '2022',
    description: 'Régie audiovisuelle complète, captation, visioconférence interactive sécurisée et support technique garanti pour la Journée Mondiale de l’Environnement.',
    youtubeId: '6qX-adG06iQ',
    highlight: 'Régie Hybride & Technique Connectée'
  }
];

export default function ProjectsSection() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('TOUS');

  const categories = [
    'TOUS', 
    'Production Audiovisuelle', 
    'Campagne Digitale & TV', 
    'Motion Design & 3D', 
    'Événementiel & Branding', 
    'Communication & Médias'
  ];

  const filteredProjects = selectedCategory === 'TOUS'
    ? REAL_REFERENCES
    : REAL_REFERENCES.filter(p => p.category.includes(selectedCategory) || selectedCategory.includes(p.category));

  const activeProject = REAL_REFERENCES.find(p => p.youtubeId === selectedVideo);

  return (
    <section id="realisations" className="relative py-24 bg-[#060911] text-white border-b border-[#00ACC5]/20 overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#00ACC5]/10 rounded-full filter blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 pb-8 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Références Officielles • 100% Réalisations Réelles</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Nos Réalisations & Projets Phares <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-[#00ACC5]">
                La Preuve par l’Image
              </span>
            </h2>

            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
              Découvrez les projets réels certifiés de <strong>FBCOM</strong> pour les ministères, 
              les institutions publiques et les grandes marques au Maroc.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00ACC5] hover:bg-[#1B3C68] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(0,172,197,0.4)]"
          >
            <span>Démarrer un projet</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2.5 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 ${
                selectedCategory === cat
                  ? 'bg-[#00ACC5] text-white shadow-[0_0_15px_rgba(0,172,197,0.4)] scale-105'
                  : 'bg-[#0D1526] text-slate-400 hover:text-white border border-white/10 hover:border-white/20'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedVideo(proj.youtubeId)}
              className="group cursor-pointer rounded-2xl bg-[#090F1C] border border-white/10 hover:border-[#00ACC5]/50 overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 shadow-lg hover:shadow-[0_15px_30px_rgba(0,172,197,0.2)]"
            >
              <div>
                {/* Thumbnail Preview with Play Icon */}
                <div className="relative aspect-video w-full bg-black overflow-hidden">
                  <Image
                    src={`https://img.youtube.com/vi/${proj.youtubeId}/hqdefault.jpg`}
                    alt={proj.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-[#00ACC5]/80 group-hover:bg-[#00ACC5] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-all">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>

                  {/* Year Tag */}
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-mono-tech font-bold text-cyan-300 border border-white/10">
                    {proj.year}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <span className="text-[10px] font-mono-tech text-[#00ACC5] uppercase font-bold tracking-wider block mb-1">
                    {proj.category}
                  </span>
                  
                  <h3 className="text-base font-bold text-white group-hover:text-cyan-200 transition-colors leading-snug mb-2">
                    {proj.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
                    <Building className="w-3.5 h-3.5 text-[#00ACC5] shrink-0" />
                    <span className="truncate">{proj.client}</span>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {proj.description}
                  </p>
                </div>
              </div>

              {/* Bottom Card Action */}
              <div className="px-5 pb-5 pt-2 border-t border-white/5 flex items-center justify-between text-xs text-[#00ACC5] font-bold group-hover:text-white transition-colors">
                <span>Visionner le projet</span>
                <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Video Modal Player */}
      {selectedVideo && activeProject && (
        <div 
          className="fixed inset-0 z-[9999] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedVideo(null)}
        >
          <div 
            className="relative w-full max-w-4xl bg-[#090F1C] border border-[#00ACC5]/40 rounded-3xl overflow-hidden shadow-[0_25px_80px_rgba(0,172,197,0.3)] animate-in fade-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#060911]">
              <div>
                <span className="text-[10px] font-mono-tech text-[#00ACC5] uppercase font-bold tracking-wider">
                  {activeProject.client} • {activeProject.year}
                </span>
                <h4 className="text-base sm:text-lg font-bold text-white">
                  {activeProject.title}
                </h4>
              </div>
              <button
                onClick={() => setSelectedVideo(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1&rel=0`}
                title={activeProject.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Modal Description Footer */}
            <div className="p-6 bg-[#090F1C] border-t border-white/10">
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {activeProject.description}
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
