'use client';

import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TeamSection from '@/components/home/TeamSection';
import EquipmentSection from '@/components/home/EquipmentSection';
import Link from 'next/link';
import { UserCheck, Camera, Laptop, Film, Radio, Printer, Cpu, ChevronRight, ShieldCheck } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function EquipePage() {
  const { t } = useSite();

  const categoryIcons = [Camera, Laptop, Film, Radio, Printer, Cpu];

  return (
    <div className="min-h-screen bg-transparent text-gray-900 dark:text-white flex flex-col transition-colors duration-300">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto w-full">
        
        {/* Header */}
        <div className="mb-14">
          <div className="section-bullet mb-3">{t.teamPage.kicker}</div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
            {t.teamPage.title}
          </h1>
          <p className="text-slate-600 dark:text-slate-200 text-sm sm:text-base max-w-3xl leading-relaxed font-normal">
            {t.teamPage.subtitle}
          </p>
        </div>

        {/* SECTION 1: MOYENS HUMAINS */}
        <section className="mb-20">
          <div className="flex items-center justify-between pb-4 mb-8 border-b border-gray-200 dark:border-white/10">
            <div>
              <span className="text-xs font-bold text-[#00ACC5] uppercase tracking-wider block">{t.teamPage.part1Kicker}</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
                {t.teamPage.part1Title}
              </h2>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-semibold">
              <UserCheck className="w-4 h-4 text-[#00ACC5]" />
              <span>{t.teamPage.part1Badge}</span>
            </div>
          </div>

          {/* Direction Générale Highlight */}
          <div className="mb-8 p-8 rounded-3xl bg-[#07090E] text-white border border-neutral-800 dark:border-white/15 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#00ACC5]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#00ACC5]/20 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-2">
                  {t.teamPage.dgBadge}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">{t.teamPage.dgName}</h3>
                <p className="text-neutral-400 dark:text-slate-300 text-sm mt-1">{t.teamPage.dgTitle}</p>
              </div>
              <p className="text-xs sm:text-sm text-neutral-300 dark:text-slate-200 max-w-lg leading-relaxed">
                {t.teamPage.dgDesc}
              </p>
            </div>
          </div>

          {/* Other Roles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.teamPage.roles.map((h, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gray-50 dark:bg-[#0B111E] border border-gray-200 dark:border-white/10 hover:border-[#00ACC5] dark:hover:border-[#00ACC5] transition-all flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#00ACC5] uppercase tracking-wider block mb-1">
                    {h.role}
                  </span>
                  <h4 className="font-bold text-gray-900 dark:text-white text-base mb-1">{h.name}</h4>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-300 mb-3">{h.title}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-200 leading-relaxed font-normal">{h.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 2: MOYENS TECHNIQUES */}
        <section className="mb-16">
          <div className="flex items-center justify-between pb-4 mb-8 border-b border-gray-200 dark:border-white/10">
            <div>
              <span className="text-xs font-bold text-[#00ACC5] uppercase tracking-wider block">{t.teamPage.part2Kicker}</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
                {t.teamPage.part2Title}
              </h2>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#00ACC5]" />
              <span>{t.teamPage.part2Badge}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {t.teamPage.categories.map((cat, idx) => {
              const IconC = categoryIcons[idx % categoryIcons.length];
              return (
                <div key={idx} className="p-8 rounded-3xl bg-gray-50 dark:bg-[#0B111E] border border-gray-200 dark:border-white/10 hover:border-[#00ACC5]/50 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-200 dark:border-white/10">
                      <div className="w-10 h-10 rounded-2xl bg-[#00ACC5]/10 text-[#00ACC5] flex items-center justify-center">
                        <IconC className="w-5 h-5" />
                      </div>
                      <h3 className="font-bold text-gray-900 dark:text-white text-base sm:text-lg">{cat.category}</h3>
                    </div>

                    <ul className="space-y-3">
                      {cat.items.map((it, itemIdx) => (
                        <li key={itemIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00ACC5] shrink-0 mt-2" />
                          <span>{it}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <div className="text-center pt-8 border-t border-gray-200 dark:border-white/10">
          <Link href="/contact" className="btn-framek-primary">
            <span>{t.teamPage.ctaBtn}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
