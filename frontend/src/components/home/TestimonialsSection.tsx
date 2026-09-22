'use client';

import React from 'react';
import { Star } from 'lucide-react';

export default function TestimonialsSection() {
  const reviews = [
    {
      text: '“Framek & FBCOM ont réalisé un travail exceptionnel sur nos vidéos de communication. La gestion de projet de la pré-production à la livraison a été parfaite.”',
      name: 'Direction de la Communication',
      role: 'Partenaire Institutionnel'
    },
    {
      text: '“Une équipe rigoureuse, créative et extrêmement réactive. La captation live et le film de synthèse de notre convention ont fait l\'unanimité.”',
      name: 'Directeur Général',
      role: 'Groupe Entreprise'
    },
    {
      text: '“Le motion design et les capsules vidéo créées pour notre campagne nationale ont dépassé toutes nos attentes en termes d\'impact et d\'engagement.”',
      name: 'Chef de Département',
      role: 'Organisme Public'
    }
  ];

  return (
    <section className="py-20 bg-white text-gray-900 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="section-bullet mb-8">avis & retours</div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Avis Clients</h2>
            <p className="text-gray-500 text-sm leading-relaxed">
              La satisfaction de nos partenaires et clients est au cœur de chaque dispositif que nous déployons.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-bold text-gray-900">5.0 / 5</span>
              <span className="text-xs text-gray-500">(Partenaires certifiés)</span>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((r, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gray-50 border border-gray-200 flex flex-col justify-between">
                <p className="text-xs text-gray-600 leading-relaxed italic mb-6">{r.text}</p>
                <div className="pt-4 border-t border-gray-200">
                  <div className="font-bold text-gray-900 text-xs">{r.name}</div>
                  <div className="text-[11px] text-gray-500">{r.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
