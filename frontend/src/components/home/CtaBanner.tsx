'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, ChevronRight } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="relative py-28 bg-black text-white overflow-hidden flex items-center justify-center">
      {/* Background Vimeo video */}
      <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden opacity-40">
        <iframe
          src="https://player.vimeo.com/video/1088963010?background=1&autoplay=1&loop=1&byline=0&title=0&muted=1"
          className="w-full h-full object-cover scale-[1.2]"
          frameBorder="0"
          allow="autoplay; fullscreen"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-8">
          Bring your idea to life!
        </h2>

        <p className="text-slate-200 text-base max-w-xl mx-auto mb-10 leading-relaxed">
          Contactez l’équipe FBCOM pour concevoir vos événements, campagnes de communication et productions audiovisuelles.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10">
          <a
            href="mailto:contact@fbcom.ma"
            className="flex items-center gap-3 text-white hover:text-[#00ACC5] transition-colors font-semibold text-sm"
          >
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <Mail className="w-4 h-4 text-[#00ACC5]" />
            </div>
            <span>contact@fbcom.ma</span>
          </a>

          <a
            href="tel:+212522000000"
            className="flex items-center gap-3 text-white hover:text-[#00ACC5] transition-colors font-semibold text-sm"
          >
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
              <Phone className="w-4 h-4 text-[#00ACC5]" />
            </div>
            <span>+212 5 22 00 00 00</span>
          </a>
        </div>

        <Link
          href="/devis"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#00ACC5] hover:bg-[#1B3C67] text-white font-bold text-sm uppercase tracking-wider transition-all shadow-xl group"
        >
          <span>Obtenir une proposition chiffrée</span>
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
