'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function IntroSection() {
  const { t, lang } = useSite();

  return (
    <section className="relative py-24 bg-transparent text-gray-900 dark:text-white overflow-hidden transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Header line */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center justify-between mb-8"
        >
          <div className="section-bullet">{t.intro.bullet}</div>
          <Link href="/a-propos" className="btn-framek group">
            <span>{t.intro.whoWeAre}</span>
            <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-gray-900 dark:text-white leading-tight">
              {t.intro.title}
            </h2>
            
            {/* Animated Slogan Badge */}
            <div className="mt-5 inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/10 backdrop-blur-md text-[#00ACC5] text-xs font-bold uppercase tracking-wider border border-[#00ACC5]/30 shadow-[0_2px_15px_rgba(0,172,197,0.15)] group hover:border-[#00ACC5] transition-all">
              <Sparkles className="w-3.5 h-3.5 text-[#00ACC5] animate-pulse" />
              <span className="font-semibold">{t.intro.slogan}</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 space-y-4"
          >
            <p className="text-slate-800 dark:text-slate-100 text-base sm:text-lg leading-relaxed font-normal">
              {t.intro.p1}
            </p>
            <p className="text-slate-600 dark:text-slate-200 text-sm sm:text-base leading-relaxed font-normal">
              {t.intro.p2}
            </p>
          </motion.div>
        </div>

        {/* Counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
          <motion.div 
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="border-l-2 border-[#00ACC5] pl-6 bg-white/90 dark:bg-[#0B111E]/90 backdrop-blur-md py-4 pr-4 rounded-r-2xl border border-gray-200/80 dark:border-white/10 shadow-md hover:shadow-lg transition-all"
          >
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-200 mb-1">
              {lang === 'fr' ? 'Fondée au Maroc' : 'Founded in Morocco'}
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">2010</div>
            <p className="text-xs text-slate-500 dark:text-slate-300 mt-1 font-medium">
              {lang === 'fr' ? '15+ années d\'expertise et de savoir-faire' : '15+ years of proven expertise'}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="border-l-2 border-[#00ACC5] pl-6 bg-white/90 dark:bg-[#0B111E]/90 backdrop-blur-md py-4 pr-4 rounded-r-2xl border border-gray-200/80 dark:border-white/10 shadow-md hover:shadow-lg transition-all"
          >
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-200 mb-1">
              {lang === 'fr' ? 'Projets & Réalisations' : 'Projects & Productions'}
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">100+</div>
            <p className="text-xs text-slate-500 dark:text-slate-300 mt-1 font-medium">
              {lang === 'fr' ? 'Événements d\'envergure, spots TV et campagnes' : 'Signature events, TV spots & national campaigns'}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="border-l-2 border-[#00ACC5] pl-6 bg-white/90 dark:bg-[#0B111E]/90 backdrop-blur-md py-4 pr-4 rounded-r-2xl border border-gray-200/80 dark:border-white/10 shadow-md hover:shadow-lg transition-all"
          >
            <div className="text-xs uppercase tracking-wider font-semibold text-slate-500 dark:text-slate-200 mb-1">
              {lang === 'fr' ? 'Engagement & Rigueur' : 'Commitment & Rigor'}
            </div>
            <div className="text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight">100%</div>
            <p className="text-xs text-slate-500 dark:text-slate-300 mt-1 font-medium">
              {lang === 'fr' ? 'Excellence opérationnelle garantie' : 'Guaranteed operational excellence'}
            </p>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
