'use client';

import React, { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServicesSection from '@/components/home/ServicesSection';
import EquipmentSection from '@/components/home/EquipmentSection';
import Link from 'next/link';
import Image from 'next/image';
import { api, fallbackServices } from '@/lib/api';
import { Service } from '@/types';
import { Check, ChevronRight } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function ServicesPage() {
  const { t, lang } = useSite();
  const [services, setServices] = useState<Service[]>(fallbackServices);

  useEffect(() => {
    api.getServices().then(res => {
      if (res && res.length > 0) setServices(res);
    });
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-gray-900 dark:text-white flex flex-col transition-colors duration-300">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        <div className="mb-16">
          <div className="section-bullet mb-3">{t.servicesPage.kicker}</div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
            {t.servicesPage.title}
          </h1>
          <p className="text-slate-600 dark:text-slate-200 text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
            {t.servicesPage.subtitle}
          </p>
        </div>

        <div className="space-y-16">
          {services.map((service, index) => {
            const isReversed = index % 2 === 1;
            const itemTitle = t.services.items[index]?.title || service.title;
            const itemDesc = t.services.items[index]?.desc || service.description;

            return (
              <div 
                key={service.id || index} 
                className={`bg-gray-50 dark:bg-[#0B111E] rounded-3xl p-8 sm:p-12 border border-gray-200 dark:border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  isReversed ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div>
                  <span className="text-xs font-bold text-[#00ACC5] uppercase tracking-wider block mb-2">
                    {t.servicesPage.domainLabel} 0{index + 1}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
                    {itemTitle}
                  </h2>
                  <p className="text-slate-600 dark:text-slate-200 text-sm sm:text-base leading-relaxed mb-6 font-normal">
                    {itemDesc}
                  </p>

                  <div className="space-y-2.5 mb-8">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-300 mb-2">
                      {t.servicesPage.includedHeader}
                    </h4>
                    {service.deliverables?.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-100 font-medium">
                        <Check className="w-4 h-4 text-[#00ACC5] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="btn-framek-primary"
                  >
                    <span>{t.servicesPage.contactBtn} {itemTitle}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="relative h-72 sm:h-96 w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 shadow-md">
                  {service.cover_image && (
                    <Image
                      src={service.cover_image}
                      alt={itemTitle}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#1B3C67] to-[#0B1528] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div>
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-2">
              {t.servicesPage.bannerTitle}
            </h3>
            <p className="text-sky-200 text-sm max-w-xl">
              {t.servicesPage.bannerDesc}
            </p>
          </div>
          <Link
            href="/contact"
            className="btn-framek-primary whitespace-nowrap"
          >
            <span>{t.servicesPage.bannerBtn}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
