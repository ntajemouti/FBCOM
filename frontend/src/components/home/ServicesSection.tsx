'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Service } from '@/types';
import { ChevronRight } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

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

export default function ServicesSection({ services }: Props) {
  const { t, lang } = useSite();

  // Vimeo preview IDs matching the theme demo
  const vimeoPreviews = [
    'https://player.vimeo.com/video/1153954088?background=1&autoplay=1&loop=1&muted=1',
    'https://player.vimeo.com/video/1153973699?background=1&autoplay=1&loop=1&muted=1',
    'https://player.vimeo.com/video/1088965267?background=1&autoplay=1&loop=1&muted=1',
    'https://player.vimeo.com/video/1153954088?background=1&autoplay=1&loop=1&muted=1',
    'https://player.vimeo.com/video/1153973699?background=1&autoplay=1&loop=1&muted=1',
  ];

  return (
    <section className="py-24 bg-transparent text-gray-900 dark:text-white relative overflow-hidden transition-colors duration-300">
      {/* Subtle ambient light reflections */}
      <div className="absolute top-1/4 -right-48 w-[450px] h-[450px] bg-[#00ACC5]/5 dark:bg-[#00ACC5]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-48 w-[450px] h-[450px] bg-[#1B3C67]/5 dark:bg-[#1B3C67]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header line */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between mb-8"
        >
          <div className="section-bullet">{t.services.bullet}</div>
          <Link href="/services" className="btn-framek">
            <span>{t.services.allServices}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <h2 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-3">
            {t.services.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-200 text-sm sm:text-base max-w-2xl leading-relaxed font-normal">
            {t.services.subtitle}
          </p>
        </motion.div>

        {/* Services Grid (responsive for 5 services) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, idx) => {
            const itemTitle = t.services.items[idx]?.title || s.title;
            const itemDesc = t.services.items[idx]?.desc || s.description;
            const itemCategory = t.services.items[idx]?.category || `Pôle 0${idx + 1}`;

            return (
              <motion.div
                key={s.id || idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.7, delay: idx * 0.12, ease: [0.16, 1, 0.3, 1] }}
                className={`bg-white dark:bg-[#0B111E] rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 hover:border-[#00ACC5] dark:hover:border-[#00ACC5] hover-video-card flex flex-col group transition-all duration-300 shadow-sm dark:shadow-[0_4px_20px_rgba(0,0,0,0.4)] hover:shadow-xl ${
                  idx === 3 || idx === 4 ? 'lg:col-span-1' : ''
                }`}
              >
                {/* Image & Hover Video container */}
                <div className="relative h-52 w-full bg-slate-900 overflow-hidden">
                  {s.cover_image && (
                    <Image
                      src={s.cover_image}
                      alt={itemTitle}
                      fill
                      className="object-cover transition-opacity duration-300 group-hover:opacity-0"
                    />
                  )}
                  {/* Looping video iframe on hover */}
                  <iframe
                    src={vimeoPreviews[idx % vimeoPreviews.length]}
                    className="w-full h-full object-cover pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    frameBorder="0"
                    allow="autoplay; fullscreen"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[#00D2ED] text-[10px] font-bold uppercase tracking-wider border border-white/10">
                    {itemCategory}
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold uppercase tracking-tight text-gray-900 dark:text-white mb-2 group-hover:text-[#00ACC5] transition-colors leading-snug">
                      {itemTitle}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-200 leading-relaxed line-clamp-3 mb-4 font-normal">
                      {itemDesc}
                    </p>
                  </div>

                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00ACC5] hover:text-[#1B3C67] dark:hover:text-[#38BDF8] transition-colors pt-3 border-t border-gray-100 dark:border-white/10"
                  >
                    <span>{lang === 'fr' ? 'En savoir plus' : 'Learn more'}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
