'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Play, X, ExternalLink, Sparkles } from 'lucide-react';

const REAL_PROJECTS = [
  {
    title: 'FBCOM AD REEL — Showreel Officiel de l’Agence',
    category: 'Production Audiovisuelle',
    client: 'FBCOM Studio',
    year: '2026',
    youtubeId: 'KoRJ7JxoUMc',
    description: 'Montage dynamique et cinématique regroupant les meilleurs tournages, événements et productions de FBCOM.'
  },
  {
    title: 'AMDIE DEMO — Film Institutionnel d’Investissement',
    category: 'Film Institutionnel',
    client: 'AMDIE Maroc',
    year: '2026',
    youtubeId: '6qX-adG06iQ',
    description: 'Présentation promotionnelle de l’Agence Marocaine de Développement des Investissements et des Exportations.'
  },
  {
    title: 'Campagne Nationale Mansektouche (20ème Édition)',
    category: 'Campagne Digitale & TV',
    client: 'Ministère de la Solidarité',
    year: '2026',
    youtubeId: 'kPP8Mh8Dz8w',
    description: 'Spot officiel et campagne d’impact pour la lutte contre la violence à l’égard des femmes et des filles.'
  },
  {
    title: 'Lancement de la Campagne Nationale 21',
    category: 'Couverture Événementielle',
    client: 'Ministère de la Solidarité',
    year: '2026',
    youtubeId: 'JKyLQNJw0LI',
    description: 'Couverture audiovisuelle intégrale de la cérémonie de lancement institutionnel à Rabat.'
  },
  {
    title: 'Spot TV National de Sensibilisation',
    category: 'Spot Publicitaire',
    client: 'Entraide Nationale',
    year: '2026',
    youtubeId: '4qy-h4p7KhQ',
    description: 'Spot TV diffusé sur les chaînes nationales (2M, Al Aoula) pour la sensibilisation citoyenne.'
  },
  {
    title: 'Activités Territoriales ADS & INAS — Best Off',
    category: 'Événementiel & Reportage',
    client: 'ADS Entraide Nationale',
    year: '2026',
    youtubeId: '6MBRdawJcNo',
    description: 'Rétrospective dynamique des activités sur le terrain dans plusieurs régions du Royaume.'
  }
];

export default function ProjectsSection() {
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('TOUS');

  const categories = ['TOUS', 'Production Audiovisuelle', 'Film Institutionnel', 'Campagne Digitale & TV', 'Couverture Événementielle', 'Spot Publicitaire'];

  const filteredProjects = selectedCategory === 'TOUS'
    ? REAL_PROJECTS
    : REAL_PROJECTS.filter(p => p.category === selectedCategory);

  const activeProject = REAL_PROJECTS.find(p => p.youtubeId === selectedVideo);

  return (
    <section className="py-24 bg-neutral-950 text-white border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header line */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 pb-6 border-b border-neutral-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00ACC5]/20 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100% Réalisations Réelles FBCOM</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Nos Réalisations Audiovisuelles
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base mt-2 max-w-2xl">
              Découvrez les vraies productions, campagnes nationales et événements produits et réalisés par les équipes de <strong>FBCOM</strong> au Maroc.
            </p>
          </div>

          <Link 
            href="/devis" 
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00ACC5] hover:bg-white text-white hover:text-black font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(0,172,197,0.4)]"
          >
            <span>Démarrer un projet</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-white text-black font-bold shadow-lg'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800 border border-neutral-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((p, idx) => (
            <div
              key={idx}
              className="bg-neutral-900/90 rounded-2xl overflow-hidden border border-neutral-800 hover:border-[#00ACC5]/60 flex flex-col group transition-all duration-300 hover:-translate-y-1.5 shadow-xl"
            >
              {/* Video Thumbnail (Real YouTube capture) */}
              <div 
                onClick={() => setSelectedVideo(p.youtubeId)}
                className="relative h-60 w-full bg-neutral-950 cursor-pointer overflow-hidden"
              >
                <img
                  src={`https://img.youtube.com/vi/${p.youtubeId}/hqdefault.jpg`}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Play icon overlay */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-colors">
                  <div className="w-14 h-14 rounded-full bg-[#00ACC5] text-white flex items-center justify-center shadow-2xl transform group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-white ml-0.5" />
                  </div>
                </div>

                <div className="absolute top-3 left-3 px-3 py-1 rounded-md bg-black/80 backdrop-blur-md text-[#00ACC5] text-[11px] font-bold">
                  {p.client}
                </div>

                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md text-white text-[11px] font-bold">
                  {p.year}
                </span>
              </div>

              {/* Meta */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold text-[#00ACC5] uppercase tracking-wider block mb-2">
                    {p.category}
                  </span>
                  <h3 className="font-bold text-white text-base leading-snug mb-2 group-hover:text-[#00ACC5] transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-neutral-400 text-xs line-clamp-2 leading-relaxed">
                    {p.description}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedVideo(p.youtubeId)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:text-[#00ACC5] transition-colors pt-4 mt-4 border-t border-neutral-800"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Regarder la vidéo</span>
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Video Modal Player */}
      {selectedVideo && activeProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-6 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-5xl bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl border border-neutral-700">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800">
              <div>
                <span className="text-xs font-bold text-[#00ACC5] uppercase tracking-wider">
                  {activeProject.client} • {activeProject.category}
                </span>
                <h3 className="text-lg font-bold text-white line-clamp-1">{activeProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedVideo(null)}
                className="w-10 h-10 rounded-full bg-neutral-800 hover:bg-[#00ACC5] text-white flex items-center justify-center transition-colors"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1&rel=0&modestbranding=1`}
                title={activeProject.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>

            {/* Modal Footer */}
            <div className="p-5 bg-neutral-950 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-neutral-400">
              <p>{activeProject.description}</p>
              <a
                href={`https://www.youtube.com/watch?v=${selectedVideo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#00ACC5] hover:underline font-bold shrink-0"
              >
                <span>Ouvrir sur YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
