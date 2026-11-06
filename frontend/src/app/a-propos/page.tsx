'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BrandStorySection from '@/components/home/BrandStorySection';
import TeamSection from '@/components/home/TeamSection';
import Link from 'next/link';
import { ChevronRight, Award, Target, Sparkles } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function AProposPage() {
  const { t } = useSite();

  return (
    <div className="min-h-screen bg-transparent text-gray-900 dark:text-white flex flex-col transition-colors duration-300">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        
        {/* Header */}
        <div className="mb-12">
          <div className="section-bullet mb-3">{t.aboutPage.kicker}</div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
            {t.aboutPage.title}
          </h1>
          <p className="text-slate-600 dark:text-slate-200 text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
            {t.aboutPage.subtitle}
          </p>
        </div>

        {/* Presentation Card */}
        <div className="bg-gray-50 dark:bg-[#0B111E] rounded-3xl p-8 sm:p-12 border border-gray-200 dark:border-white/10 mb-12 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00ACC5]/10 text-[#00ACC5] text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.aboutPage.badge}</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
            {t.aboutPage.whoWeAreTitle}
          </h2>

          <p className="text-slate-700 dark:text-slate-100 text-base sm:text-lg leading-relaxed font-normal">
            <strong className="text-gray-900 dark:text-white">FBCOM Sarl AU</strong> {t.aboutPage.whoWeAreP1.replace('FBCOM Sarl AU', '').trim()}
          </p>

          <p className="text-slate-600 dark:text-slate-200 text-sm sm:text-base leading-relaxed font-normal">
            {t.aboutPage.whoWeAreP2}
          </p>

          {/* Key metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-200 dark:border-white/10">
            <div>
              <div className="text-3xl font-extrabold text-gray-900 dark:text-white">{t.aboutPage.metrics.val1}</div>
              <div className="text-xs uppercase font-semibold text-slate-500 dark:text-slate-300 mt-1">{t.aboutPage.metrics.label1}</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-gray-900 dark:text-white">{t.aboutPage.metrics.val2}</div>
              <div className="text-xs uppercase font-semibold text-slate-500 dark:text-slate-300 mt-1">{t.aboutPage.metrics.label2}</div>
            </div>
            <div>
              <div className="text-3xl font-extrabold text-gray-900 dark:text-white">{t.aboutPage.metrics.val3}</div>
              <div className="text-xs uppercase font-semibold text-slate-500 dark:text-slate-300 mt-1">{t.aboutPage.metrics.label3}</div>
            </div>
          </div>
        </div>

        {/* Mission & Vision Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="p-8 rounded-3xl bg-gray-50 dark:bg-[#0B111E] border border-gray-200 dark:border-white/10 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#00ACC5]/10 text-[#00ACC5] flex items-center justify-center mb-4">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{t.aboutPage.missionTitle}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-200 leading-relaxed font-normal">
                {t.aboutPage.missionDesc}
              </p>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-gray-50 dark:bg-[#0B111E] border border-gray-200 dark:border-white/10 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#00ACC5]/10 text-[#00ACC5] flex items-center justify-center mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{t.aboutPage.visionTitle}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-200 leading-relaxed font-normal">
                {t.aboutPage.visionDesc}
              </p>
            </div>
          </div>
        </div>

        {/* 4 Valeurs Officielles */}
        <div className="mb-16">
          <div className="section-bullet mb-3">{t.aboutPage.pillarsKicker}</div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-8">
            {t.aboutPage.pillarsTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {t.aboutPage.values.map((v, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gray-50 dark:bg-[#0B111E] border border-gray-200 dark:border-white/10 flex flex-col justify-between">
                <div>
                  <div className="w-8 h-8 rounded-full bg-[#00ACC5] text-white flex items-center justify-center font-bold text-xs mb-4">
                    0{i + 1}
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm mb-2">{v.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-200 leading-relaxed font-normal">{v.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8 border-t border-gray-200 dark:border-white/10">
          <Link href="/contact" className="btn-framek-primary">
            <span>{t.aboutPage.ctaBtn}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
