'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function TestimonialsSection() {
  const { t, lang } = useSite();

  const reviews = lang === 'fr' ? [
    {
      text: '“FBCOM a réalisé un travail remarquable sur nos campagnes audiovisuelles institutionnelles. La gestion de projet, de la scénarisation à la diffusion nationale, a été menée avec rigueur et créativité.”',
      name: 'Direction de la Communication',
      role: 'Partenaire Institutionnel (Rabat)'
    },
    {
      text: '“Une équipe rigoureuse, hautement qualifiée et extrêmement réactive. La captation multi-caméras et la couverture événementielle de notre congrès ont fait l’unanimité auprès des participants.”',
      name: 'Comité d’Organisation',
      role: 'Manifestation Nationale & Congrès'
    },
    {
      text: '“Le motion design et les capsules vidéo créées pour notre campagne nationale ont dépassé toutes nos attentes en termes de clarté pédagogique et d’impact citoyen.”',
      name: 'Chef de Département Partenariats',
      role: 'Organisme Public National'
    }
  ] : [
    {
      text: '“FBCOM accomplished outstanding work on our institutional audiovisual campaigns. Project management, from screenwriting to national broadcast, was executed with rigor and creativity.”',
      name: 'Communications Directorate',
      role: 'Institutional Partner (Rabat)'
    },
    {
      text: '“A rigorous, highly skilled, and exceptionally responsive team. The multi-camera broadcast and event staging of our congress received unanimous praise from participants.”',
      name: 'Organizing Committee',
      role: 'National Congress & Summit'
    },
    {
      text: '“The motion design and video capsules created for our national campaign exceeded all our expectations in pedagogical clarity and civic impact.”',
      name: 'Head of Partnerships',
      role: 'National Public Entity'
    }
  ];

  return (
    <section className="pt-20 pb-36 bg-transparent text-gray-900 dark:text-white relative overflow-hidden transition-colors duration-300">
      {/* Reflets de lumière ambiants */}
      <div className="absolute top-1/2 -left-40 w-96 h-96 bg-[#00ACC5]/5 dark:bg-[#00ACC5]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-40 w-96 h-96 bg-[#1B3C67]/5 dark:bg-[#1B3C67]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="section-bullet mb-8">{t.testimonials.bullet}</div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-4"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              {t.testimonials.title}
            </h2>
            <p className="text-slate-600 dark:text-slate-200 text-sm leading-relaxed font-normal">
              {t.testimonials.subtitle}
            </p>
            <div className="flex items-center gap-2 pt-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-bold text-gray-900 dark:text-white">5.0 / 5</span>
              <span className="text-xs text-slate-500 dark:text-slate-300 font-medium">{t.testimonials.certified}</span>
            </div>
          </motion.div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 rounded-2xl bg-gray-50/80 dark:bg-[#0B111E] border border-gray-200 dark:border-white/10 flex flex-col justify-between shadow-sm dark:shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-md hover:border-[#00ACC5] dark:hover:border-[#00ACC5] transition-all"
              >
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-100 leading-relaxed italic mb-6 font-normal">
                  {r.text}
                </p>
                <div className="pt-4 border-t border-gray-200 dark:border-white/10">
                  <div className="text-xs font-bold text-gray-900 dark:text-white">{r.name}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-300 font-medium">{r.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
