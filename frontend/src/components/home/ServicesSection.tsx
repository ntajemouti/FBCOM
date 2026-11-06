'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Service } from '@/types';
import { ChevronRight } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

interface Props {
  services: Service[];
}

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
