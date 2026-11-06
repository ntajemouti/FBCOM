'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

interface ProjectItem {
  id: string;
  title: string;
  client: string;
  year: string;
  category: string;
  poster: string;
  youtubeId?: string;
  description: string;
  services: string[];
}

const FBCOM_VIDEOS: ProjectItem[] = [
  {
    id: 'amdie',
    title: 'AMDIE — Le Maroc, Terre d’Avenir et d’Investissement',
    client: 'AMDIE Maroc',
    year: '2024',
    category: 'Film Institutionnel',
    poster: '/posters/amdie-demo-poster.jpg',
    youtubeId: '6qX-adG06iQ',
    description: 'Un film institutionnel d’envergure conçu pour sublimer la dynamique économique et industrielle du Royaume. Alliant narration percutante, prises de vue aériennes et habillage graphique soigné, cette production positionne le Maroc comme une destination d’investissement incontournable sur l’échiquier mondial.',
    services: ['Conception & Scénarisation', 'Prises de Vue Aériennes & Sol', 'Motion Graphics', 'Voix Off Institutionnelle']
  },
  {
    id: 'mansektouche',
    title: 'Campagne Nationale « Mansektouche » — Mobilisation Citoyenne',
    client: 'Ministère de la Solidarité (MSISF)',
    year: '2023',
    category: 'Campagne Digitale & TV',
    poster: '/posters/mansektouche-20-poster.jpg',
    youtubeId: 'kPP8Mh8Dz8w',
    description: 'Un spot puissant et percutant conçu pour toucher les consciences et susciter l’action collective contre la violence faite aux femmes. Porté par une réalisation sensible et un message universel, ce dispositif a été diffusé à grande échelle sur les chaînes de télévision nationales et les plateformes numériques.',
    services: ['Production Exécutive', 'Réalisation Publicitaire', 'Mixage Broadcast TV', 'Déclinaisons Réseaux Sociaux']
  },
  {
    id: 'campagne21',
    title: 'Lancement Officiel de la 21ᵉ Campagne Nationale (#نبلغوا_جميع)',
    client: 'Ministère de la Solidarité (MSISF)',
    year: '2023',
    category: 'Couverture Événementielle',
    poster: '/posters/lancement-campagne-21-poster.jpg',
    youtubeId: 'JKyLQNJw0LI',
    description: 'Une régie événementielle et audiovisuelle complète pour la cérémonie officielle de lancement à Rabat. De la captation multicaméras en direct à la diffusion des allocutions ministérielles, l’événement a bénéficié d’une restitution express en vidéo pour une diffusion presse et médias instantanée.',
    services: ['Régie Technique Plénière', 'Captation Multicaméras Live', 'Film Récapitulatif Express', 'Photographie Institutionnelle']
  },
  {
    id: 'entraide',
    title: 'Entraide Nationale — Spot TV National de Sensibilisation',
    client: 'Entraide Nationale',
    year: '2024',
    category: 'Spot Publicitaire & TV',
    poster: 'https://i.ytimg.com/vi/4qy-h4p7KhQ/hqdefault.jpg',
    youtubeId: '4qy-h4p7KhQ',
    description: 'Création d’un spot publicitaire et citoyen à forte résonance sociale. Un scénario percutant, une direction artistique soignée et un sound design immersif au service de la sensibilisation aux actions de l’Entraide Nationale sur l’ensemble du territoire marocain.',
    services: ['Scénarisation & Storyboarding', 'Tournage Caméras Cinéma', 'Étalonnage Couleur', 'Sound Design']
  },
  {
    id: 'salma-tazi',
    title: 'Entretien Institutionnel & Réalisations — Direction de la Femme',
    client: 'Ministère de la Solidarité (MSISF)',
    year: '2023',
    category: 'Production Audiovisuelle & Studio TV',
    poster: '/posters/salma-tazi-bestoff-poster.jpg',
    youtubeId: 'iMZYllUguro',
    description: 'Production exécutive intégrale, éclairage studio trois points, captation sonore HF et réalisation du format institutionnel de restitution des réalisations de la Direction de la Femme.',
    services: ['Production Studio 4K', 'Éclairage Trois Points', 'Captation Sonore HF Broadcast', 'Montage & Habillage Graphique']
  }
];

export default function ProjectsSection() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const { t } = useSite();

  return (
    <section id="realisations" className="py-20 sm:py-24 bg-transparent text-gray-900 dark:text-white relative overflow-hidden transition-colors duration-300">
      {/* Reflets de lumière ambiants */}
      <div className="absolute top-1/4 -left-48 w-[500px] h-[500px] bg-[#00ACC5]/5 dark:bg-[#00ACC5]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-48 w-[550px] h-[550px] bg-[#1B3C67]/5 dark:bg-[#1B3C67]/15 rounded-full blur-[160px] pointer-events-none" />

      {/* Conteneur principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* En-tête de section */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 sm:mb-16"
        >
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#00ACC5] mb-2">
            {t.projects.kicker}
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t.projects.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-200 text-sm sm:text-base mt-2 max-w-xl leading-relaxed font-normal">
            {t.projects.subtitle}
          </p>
        </motion.div>

        {/* Lignes de projets */}
        <div className="divide-y divide-slate-200/80 dark:divide-white/10">
          {FBCOM_VIDEOS.map((project) => {
            const isPlaying = activeProjectId === project.id;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="py-12 sm:py-16 first:pt-0 last:pb-0"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  
                  {/* Colonne gauche : Lecteur vidéo 16:9 */}
                  <div className="lg:col-span-6">
                    <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-900 border border-slate-200/90 dark:border-white/10 group shadow-lg dark:shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
                      {isPlaying ? (
                        <div className="relative w-full h-full">
                          <iframe
                            src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0&modestbranding=1&controls=1&showinfo=0&vq=hd1080`}
                            title={project.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            loading="lazy"
                            className="w-full h-full border-0"
                          />
                          <button
                            onClick={() => setActiveProjectId(null)}
                            className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/85 hover:bg-[#00ACC5] text-white flex items-center justify-center transition-colors border border-white/20 backdrop-blur-md cursor-pointer"
                            aria-label="Fermer la vidéo"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div
                          onClick={() => setActiveProjectId(project.id)}
                          className="relative w-full h-full cursor-pointer overflow-hidden"
                          role="button"
                          tabIndex={0}
                          aria-label={`Lire la vidéo : ${project.title}`}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setActiveProjectId(project.id);
                            }
                          }}
                        >
                          {/* Image de couverture */}
                          <img
                            src={project.poster}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                          />

                          {/* Gradient Vignette */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent group-hover:via-black/5 transition-colors duration-300" />

                          {/* Bouton de lecture */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white/25 backdrop-blur-md border border-white/40 flex items-center justify-center text-white shadow-xl group-hover:bg-[#00ACC5] group-hover:border-[#00ACC5] group-hover:scale-110 transition-all duration-300">
                              <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white ml-0.5 text-white" />
                            </div>
                          </div>

                          {/* Badge HD */}
                          <div className="absolute bottom-3 right-3 pointer-events-none">
                            <span className="px-2 py-0.5 rounded bg-black/75 backdrop-blur-md text-white text-[10px] font-medium border border-white/20">
                              {t.projects.hdBadge}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Colonne droite : Textes nets et lisibles */}
                  <div className="lg:col-span-6 flex flex-col justify-center space-y-3.5">
                    
                    {/* Header catégorie & client */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs uppercase tracking-wider text-[#00ACC5] font-bold">
                        {project.category}
                      </span>
                      <span className="text-slate-300 dark:text-slate-600 text-xs">•</span>
                      <span className="text-xs text-slate-800 dark:text-slate-100 font-semibold">
                        {project.client}
                      </span>
                      <span className="text-slate-300 dark:text-slate-600 text-xs">•</span>
                      <span className="text-xs text-slate-500 dark:text-slate-300 font-mono">
                        {project.year}
                      </span>
                    </div>

                    {/* Titre du projet */}
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm sm:text-base text-slate-600 dark:text-slate-200 leading-relaxed font-normal">
                      {project.description}
                    </p>

                    {/* Tags services */}
                    {project.services && project.services.length > 0 && (
                      <div className="pt-2">
                        <div className="flex flex-wrap gap-1.5 sm:gap-2">
                          {project.services.map((service, sIdx) => (
                            <span
                              key={sIdx}
                              className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-white/[0.06] text-slate-700 dark:text-slate-200 border border-slate-200/90 dark:border-white/15"
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
