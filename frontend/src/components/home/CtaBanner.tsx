'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Mail, MapPin, ChevronRight, Sparkles } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function CtaBanner() {
  const { t } = useSite();

  return (
    <section className="relative py-24 sm:py-28 bg-transparent text-gray-900 dark:text-white overflow-hidden flex items-center justify-center transition-colors duration-300">
      {/* Reflets de lumière subtils et aériens */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[550px] bg-[#00ACC5]/8 dark:bg-[#00ACC5]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[#1B3C67]/5 dark:bg-[#1B3C67]/20 rounded-full blur-[150px] pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.96, y: 35 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-4xl mx-auto px-4 text-center"
      >
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-white/10 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-6 border border-[#00ACC5]/30 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#00ACC5] animate-pulse" />
          <span>{t.cta.slogan}</span>
        </div>

        <h2 className="text-4xl sm:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-6">
          {t.cta.title}
        </h2>

        <p className="text-slate-600 dark:text-slate-200 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          {t.cta.desc}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-10">
          <a
            href="mailto:contact@fbcom.ma"
            className="flex items-center gap-3 text-slate-700 dark:text-slate-200 hover:text-[#00ACC5] transition-all font-semibold text-sm bg-white dark:bg-[#0B111E] hover:bg-slate-50 dark:hover:bg-[#121A2D] px-6 py-3.5 rounded-full border border-slate-200/90 dark:border-white/10 hover:border-[#00ACC5] shadow-sm hover:shadow-md cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-[#00ACC5] flex items-center justify-center text-white">
              <Mail className="w-4 h-4 text-white" />
            </div>
            <span>contact@fbcom.ma</span>
          </a>

          <div className="flex items-center gap-3 text-slate-700 dark:text-slate-200 font-semibold text-sm bg-white dark:bg-[#0B111E] px-6 py-3.5 rounded-full border border-slate-200/90 dark:border-white/10 shadow-sm">
            <div className="w-8 h-8 rounded-full bg-[#1B3C67] flex items-center justify-center text-white">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span>{t.cta.address}</span>
          </div>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#00ACC5] hover:bg-[#1B3C67] text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_10px_25px_rgba(0,172,197,0.3)] hover:shadow-xl hover:scale-105 active:scale-95 group cursor-pointer"
        >
          <span>{t.cta.btn}</span>
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </motion.div>
    </section>
  );
}
