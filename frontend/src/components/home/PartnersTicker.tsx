'use client';

import React from 'react';
import Image from 'next/image';
import { ExternalLink, Sparkles } from 'lucide-react';
import { Partner } from '@/types';

interface Props {
  partners: Partner[];
}

export default function PartnersTicker({ partners }: Props) {
  if (!partners || partners.length === 0) return null;

  // Duplicate for seamless infinite marquee loop
  const list = [...partners, ...partners];

  return (
    <section className="py-14 bg-[#060911] border-b border-[#00ACC5]/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="section-bullet">Institutions & Partenaires</div>
          <span className="hidden sm:inline-block text-xs text-slate-400 font-medium">
            (Ils font confiance au savoir-faire de FBCOM)
          </span>
        </div>
        <div className="text-xs font-mono-tech font-bold text-[#00ACC5] uppercase tracking-wider hidden md:flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Partenaires Réels Certifiés</span>
        </div>
      </div>

      <div className="relative w-full overflow-hidden group">
        {/* Soft edge blur masks matching dark background */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#060911] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#060911] to-transparent z-10 pointer-events-none" />

        {/* Marquee track with hover-pause */}
        <div className="animate-marquee flex items-center gap-8 sm:gap-14 py-2 group-hover:[animation-play-state:paused]">
          {list.map((p, idx) => {
            const hasLink = Boolean(p.website);
            const Wrapper = hasLink ? 'a' : 'div';
            const linkProps = hasLink ? {
              href: p.website,
              target: '_blank',
              rel: 'noopener noreferrer',
              title: `Visiter le site officiel : ${p.name}`,
              'aria-label': `Site officiel de ${p.name}`
            } : {};

            return (
              <Wrapper
                key={idx}
                {...linkProps}
                className="relative flex flex-col items-center justify-center shrink-0 h-20 px-6 py-2 rounded-2xl bg-[#090F1C] hover:bg-[#0E1726] border border-white/10 hover:border-[#00ACC5] transition-all duration-300 shadow-sm hover:shadow-[0_0_20px_rgba(0,172,197,0.25)] hover:-translate-y-1 group/item cursor-pointer"
              >
                <div className="relative h-11 w-32 flex items-center justify-center brightness-125 opacity-80 group-hover/item:opacity-100 group-hover/item:scale-105 transition-all duration-300">
                  <Image
                    src={p.logo_url}
                    alt={p.name}
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Hover indicator pill */}
                <div className="absolute -bottom-2.5 opacity-0 group-hover/item:opacity-100 transition-all duration-200 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#1B3C68] text-white text-[10px] font-bold shadow-md pointer-events-none border border-[#00ACC5]/40">
                  <span>Partenaire</span>
                  <ExternalLink className="w-2.5 h-2.5 text-[#00ACC5]" />
                </div>
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
