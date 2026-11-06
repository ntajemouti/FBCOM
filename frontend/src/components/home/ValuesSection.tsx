'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function ValuesSection() {
  const { t, lang } = useSite();

  const values = t.values.items;

  return (
    <section className="pt-24 pb-36 bg-transparent text-gray-900 dark:text-white relative overflow-hidden transition-colors duration-300">
      {/* Subtle ambient light reflections */}
      <div className="absolute top-1/3 -left-48 w-[450px] h-[450px] bg-[#00ACC5]/5 dark:bg-[#00ACC5]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 -right-48 w-[450px] h-[450px] bg-[#1B3C67]/5 dark:bg-[#1B3C67]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header line */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between mb-8"
        >
          <div className="section-bullet">{t.values.bullet}</div>
          <Link href="/equipe" className="btn-framek">
            <span>{t.values.teamBtn}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>

        {/* Title + Contact Button */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-16"
        >
          <div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white max-w-3xl leading-snug">
              {lang === 'fr' 
                ? "L'excellence au service de la communication institutionnelle et événementielle." 
                : "Excellence in the service of institutional communication and events."}
            </h2>
            <p className="text-slate-600 dark:text-slate-200 text-sm mt-3 font-medium">
              {lang === 'fr'
                ? "Quatre principes cardinaux qui guident l'ensemble des interventions de l'équipe FBCOM au Maroc."
                : "Four cardinal principles that guide all interventions by the FBCOM team in Morocco."}
            </p>
          </div>

          <Link href="/contact" className="btn-framek-primary shrink-0 self-start lg:self-auto">
            <span>{t.nav.contactUs}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 rounded-2xl bg-gray-50/80 dark:bg-[#0B111E] hover:bg-white dark:hover:bg-[#121A2D] border border-gray-200 dark:border-white/10 hover:border-[#00ACC5] dark:hover:border-[#00ACC5] transition-all duration-300 flex flex-col justify-between shadow-sm dark:shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-lg hover:-translate-y-1 group"
            >
              <div>
                <div className="w-9 h-9 rounded-full bg-[#00ACC5] text-white flex items-center justify-center font-bold text-xs mb-4 shadow-sm group-hover:scale-110 transition-transform">
                  0{i + 1}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white text-base mb-2 group-hover:text-[#00ACC5] transition-colors">{v.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-200 leading-relaxed font-normal">{v.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
