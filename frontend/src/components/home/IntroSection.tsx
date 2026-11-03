'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function IntroSection() {
  return (
    <section className="py-20 bg-white text-gray-900 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header line */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
          <div className="section-bullet">introduction</div>
          <Link href="/a-propos" className="btn-framek">
            <span>Qui Somme nous</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-gray-900 leading-tight">
              PRÉSENTATION GÉNÉRALE
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
              <strong className="text-gray-900">FBCOM Sarl AU</strong> est un acteur dynamique et innovant dans les domaines 
              de l’événementiel, de la communication et de la production. Depuis sa création, nous nous sommes engagés à 
              transformer les idées en réalités marquantes, en fournissant des services de haute qualité qui dépassent les 
              attentes de nos clients.
            </p>
          </div>
        </div>

        {/* Counters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-gray-200">
          <div className="border-l-2 border-[#00ACC5] pl-6">
            <div className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-1">Vidéos créées</div>
            <div className="text-4xl sm:text-5xl font-extrabold text-gray-900">600+</div>
          </div>

          <div className="border-l-2 border-[#00ACC5] pl-6">
            <div className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-1">Années d&apos;expérience</div>
            <div className="text-4xl sm:text-5xl font-extrabold text-gray-900">10+</div>
          </div>

          <div className="border-l-2 border-[#00ACC5] pl-6">
            <div className="text-xs uppercase tracking-wider font-semibold text-gray-500 mb-1">Équipes</div>
            <div className="text-4xl sm:text-5xl font-extrabold text-gray-900">42+</div>
          </div>
        </div>

      </div>
    </section>
  );
}
