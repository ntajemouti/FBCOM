'use client';

import React from 'react';
import Link from 'next/link';
import { Award, Target, Compass, ShieldCheck, ArrowRight } from 'lucide-react';

export default function AboutSection() {
  const values = [
    { title: 'Créativité', desc: 'Concevoir des approches inédites et mémorables.' },
    { title: 'Professionnalisme', desc: 'Rigueur opérationnelle et respect strict des engagements.' },
    { title: 'Innovation', desc: 'Maîtrise des technologies audiovisuelles et scénographiques de pointe.' },
    { title: 'Excellence', desc: 'Un sens aigu du détail sur chaque image et chaque dispositif.' },
  ];

  return (
    <section className="py-24 bg-[#07090E] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Text */}
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00D2ED]/10 border border-[#00D2ED]/20 text-[#00D2ED] text-xs font-semibold uppercase tracking-wider mb-4">
              Qui Sommes-Nous
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
              Une passion : transformer vos idées en <span className="text-gradient-cyan">réalités marquantes</span>.
            </h2>

            <p className="text-base text-slate-300 leading-relaxed mb-6 font-normal">
              <strong className="text-white">FBCOM SARL AU</strong> est un acteur dynamique et innovant dans les 
              domaines de l’événementiel, de la communication et de la production audiovisuelle. 
              Depuis notre création, nous nous engageons à fournir des prestations de haute qualité 
              qui dépassent les attentes de nos clients, qu’il s’agisse de grandes institutions, 
              d’entreprises privées ou d’organisations internationales.
            </p>

            <p className="text-sm text-slate-400 leading-relaxed mb-8">
              Notre équipe pluridisciplinaire réunit des réalisateurs, directeurs artistiques, 
              scénographes, motion designers et stratèges de communication animés par le même objectif : 
              valoriser votre réputation et susciter une émotion durable.
            </p>

            <Link
              href="/a-propos"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#00D2ED] hover:underline"
            >
              Découvrir notre histoire et nos engagements
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right Values Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((v, i) => (
              <div key={i} className="glass-card rounded-xl p-6 border border-white/10 hover:border-[#00D2ED]/30 transition-all">
                <div className="w-10 h-10 rounded-lg bg-[#00D2ED]/10 text-[#00D2ED] flex items-center justify-center mb-4 font-bold text-sm">
                  0{i + 1}
                </div>
                <h4 className="text-base font-bold text-white mb-2">{v.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
