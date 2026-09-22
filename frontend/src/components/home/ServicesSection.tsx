'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Service } from '@/types';
import { ChevronRight } from 'lucide-react';

interface Props {
  services: Service[];
}

export default function ServicesSection({ services }: Props) {
  // Vimeo preview IDs matching the theme demo
  const vimeoPreviews = [
    'https://player.vimeo.com/video/1153954088?background=1&autoplay=1&loop=1&muted=1',
    'https://player.vimeo.com/video/1153973699?background=1&autoplay=1&loop=1&muted=1',
    'https://player.vimeo.com/video/1088965267?background=1&autoplay=1&loop=1&muted=1',
    'https://player.vimeo.com/video/1153973699?background=1&autoplay=1&loop=1&muted=1',
  ];

  return (
    <section className="py-20 bg-gray-50 text-gray-900 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header line */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
          <div className="section-bullet">what we do</div>
          <Link href="/services" className="btn-framek">
            <span>view all services</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">Services</h2>
          <p className="text-gray-500 text-sm sm:text-base">
            Nous proposons une gamme complète de services vidéo adaptés aux entreprises de toutes tailles, notamment :
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, idx) => (
            <div
              key={s.id || idx}
              className="bg-white rounded-2xl overflow-hidden border border-gray-200 hover-video-card flex flex-col group"
            >
              {/* Image & Hover Video container */}
              <div className="relative h-48 w-full bg-black overflow-hidden">
                {s.cover_image && (
                  <Image
                    src={s.cover_image}
                    alt={s.title}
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
              </div>

              {/* Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold uppercase tracking-tight text-gray-900 mb-2 group-hover:text-[#00ACC5] transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3 mb-4">
                    {s.description}
                  </p>
                </div>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#00ACC5] hover:text-[#1B3C67] transition-colors pt-2"
                >
                  <span>Learn More</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
