'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, ChevronRight, MessageSquare, Sparkles } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="relative py-28 bg-[#060911] text-white overflow-hidden flex items-center justify-center border-t border-[#00ACC5]/20">
      
      {/* Background radial gradient glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,172,197,0.15),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none opacity-30" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Transformons Vos Idées en Réalités Marquantes</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
          Prêt à Donner vie à <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-[#00ACC5]">
            Votre Prochain Grand Projet ?
          </span>
        </h2>

        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
          Que ce soit pour un film institutionnel, une campagne nationale, l’aménagement d’un stand 
          ou un événement corporate, l’équipe <strong>FBCOM</strong> est à votre écoute à Casablanca.
        </p>

        {/* Contact Links Strip */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-10">
          <a
            href="mailto:contact@fbcom.ma"
            className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#090F1C] border border-white/10 hover:border-[#00ACC5] text-white hover:text-[#00ACC5] transition-all font-semibold text-xs sm:text-sm"
          >
            <div className="w-8 h-8 rounded-full bg-[#00ACC5]/20 flex items-center justify-center text-[#00ACC5]">
              <Mail className="w-4 h-4" />
            </div>
            <span>contact@fbcom.ma</span>
          </a>

          <a
            href="tel:+212522000000"
            className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#090F1C] border border-white/10 hover:border-[#00ACC5] text-white hover:text-[#00ACC5] transition-all font-semibold text-xs sm:text-sm"
          >
            <div className="w-8 h-8 rounded-full bg-[#00ACC5]/20 flex items-center justify-center text-[#00ACC5]">
              <Phone className="w-4 h-4" />
            </div>
            <span>+212 5 22 00 00 00</span>
          </a>

          <a
            href="https://wa.me/212661000000"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#090F1C] border border-emerald-500/30 hover:border-emerald-400 text-white hover:text-emerald-300 transition-all font-semibold text-xs sm:text-sm"
          >
            <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
              <MessageSquare className="w-4 h-4" />
            </div>
            <span>WhatsApp Direct</span>
          </a>
        </div>

        <Link
          href="/contact"
          className="inline-flex items-center gap-2.5 px-9 py-4 rounded-full bg-[#00ACC5] hover:bg-[#1B3C68] text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(0,172,197,0.4)] hover:scale-105 group"
        >
          <span>Prendre contact avec nous</span>
          <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>

      </div>
    </section>
  );
}
