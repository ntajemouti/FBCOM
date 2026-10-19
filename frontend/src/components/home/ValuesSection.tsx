'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function ValuesSection() {
  const values = [
    {
      title: 'La créativité sans limites',
      desc: 'Nous nous sommes lancés dans ce secteur pour raconter des histoires captivantes, collaborer avec de grands penseurs et faire le lien entre les idées et les gens.'
    },
    {
      title: 'Récits authentiques',
      desc: 'Nous sommes une société de production créative spécialisée dans la création d\'histoires uniques pour vous aider à mieux communiquer avec vos clients.'
    },
    {
      title: 'L\'excellence dans chaque cadre',
      desc: 'Nous ne croyons pas aux solutions standardisées. Chaque solution que nous créons est conçue sur mesure pour répondre à vos défis spécifiques.'
    },
    {
      title: 'Travail motivé par la passion',
      desc: 'Les partenariats collaboratifs sont importants pour nous car il ne s\'agit pas d\'avoir raison, mais plutôt de découvrir la bonne idée.'
    }
  ];

  return (
    <section className="py-20 bg-white text-gray-900 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header line */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
          <div className="section-bullet">nos valeurs</div>
          <Link href="/equipe" className="btn-framek">
            <span>Découvrez notre équipe</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Title + Devis Button */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-16">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-gray-900 max-w-3xl leading-snug">
            Nous sommes une agence de médias numériques axée sur les résultats et orientée client.
          </h2>

          <Link href="/contact" className="btn-framek-primary shrink-0 self-start lg:self-auto">
            <span>Contactez-nous</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className="p-6 rounded-2xl bg-gray-50 border border-gray-200 hover:border-[#00ACC5] transition-all duration-300"
            >
              <div className="w-8 h-8 rounded-full bg-[#00ACC5] text-white flex items-center justify-center font-bold text-xs mb-4">
                0{i + 1}
              </div>
              <h3 className="font-bold text-gray-900 text-base mb-2">{v.title}</h3>
              <p className="text-xs text-gray-600 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
