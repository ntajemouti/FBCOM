'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { 
  ChevronRight, Sparkles, 
  Video, Calendar, Award, CheckCircle2,
  Volume2, VolumeX, Play, Maximize, ChevronDown
} from 'lucide-react';

export default function Hero() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // In-place Audio Toggle directly on the native HTML5 video element
  const toggleSound = () => {
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
    }
  };

  // Fullscreen support for mobile & desktop
  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      } else if ((videoRef.current as any).webkitEnterFullscreen) {
        // iOS Safari native fullscreen
        (videoRef.current as any).webkitEnterFullscreen();
      }
    }
  };

  return (
    <>
      {/* ========================================================
          1. VIDÉO HERO 100% NATIVE MP4 (100% VISIBLE SANS AUCUN ROGNAGE)
          - h-[100dvh] sur mobile : occupe tout l'écran du téléphone
          - object-contain : 100% de la vidéo apparaît sans AUCUNE coupure
          - Arrière-plan cinématique dynamique flouté (Ambient Blur) pour remplir l'espace
          - Bouton du son + Plein écran discrets en gris transparent
          ======================================================== */}
      <section className="relative w-full h-[100dvh] sm:h-[85vh] lg:h-[92vh] bg-neutral-950 overflow-hidden flex items-center justify-center select-none">
        
        {/* Arrière-plan dynamique ambiant flouté : remplit tout l'écran mobile de couleurs et mouvements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
          <video
            src="/videos/hero.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="w-full h-full object-cover filter blur-3xl scale-125 opacity-35 brightness-75"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Vidéo principale : 100% VISIBLE ET NETTE, ZÉRO COUPURE */}
        <div className="relative z-10 w-full max-w-6xl mx-auto px-2 sm:px-6 flex items-center justify-center">
          <div className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)] border border-white/15 bg-black">
            <video
              ref={videoRef}
              src="/videos/hero.mp4"
              autoPlay
              loop
              muted={isMuted}
              playsInline
              preload="auto"
              className="w-full h-full object-contain"
            />

            {/* Boutons discrets transparents en bas à droite de la vidéo */}
            <div className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-30 flex items-center gap-2">
              {/* Bouton Plein Écran */}
              <button
                onClick={toggleFullscreen}
                className="pointer-events-auto w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-neutral-900/60 hover:bg-neutral-800/80 text-white/80 hover:text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 shadow-xl hover:scale-110 active:scale-95"
                title="Plein écran"
                aria-label="Plein écran"
              >
                <Maximize className="w-4 h-4 text-white/80" />
              </button>

              {/* Bouton Son */}
              <button
                onClick={toggleSound}
                className="pointer-events-auto w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-neutral-900/60 hover:bg-neutral-800/80 text-white/80 hover:text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 shadow-xl hover:scale-110 active:scale-95 group"
                title={isMuted ? 'Activer le son' : 'Couper le son'}
                aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
              >
                {!isMuted ? (
                  <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#00ACC5] transition-transform group-hover:scale-110 animate-pulse" />
                ) : (
                  <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-white/70 transition-transform group-hover:scale-110" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Indicateur discret de scroll sur mobile */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center pointer-events-none opacity-60 sm:hidden">
          <span className="text-[9px] tracking-widest uppercase text-white/70 mb-0.5 font-medium">Découvrir</span>
          <ChevronDown className="w-3.5 h-3.5 text-white/70 animate-bounce" />
        </div>

        {/* Transition vers la section suivante */}
        <div className="absolute bottom-0 left-0 right-0 h-14 bg-gradient-to-t from-neutral-950 to-transparent pointer-events-none z-10" />
      </section>

      {/* ========================================================
          2. SECTION DE PRÉSENTATION PLACÉE SOUS LA VIDÉO
          (Titre fort, texte de positionnement, CTAs et chiffres clés)
          ======================================================== */}
      <section className="bg-neutral-950 text-white py-14 sm:py-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* CONTENU PRINCIPAL : TITRE, TEXTE & CTAS */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>100% Réalisations Réelles • FBCOM SARL AU • Casablanca</span>
            </div>

            {/* Titre fort */}
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6">
              L’art de valoriser vos projets <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-[#00ACC5]">
                en vidéo & événements
              </span>
            </h2>

            {/* Paragraphe descriptif */}
            <p className="text-base sm:text-xl text-neutral-300 leading-relaxed max-w-3xl mx-auto mb-10 font-normal">
              FBCOM conçoit, produit et réalise vos films institutionnels, spots publicitaires, 
              couvertures d’événements et animations motion design au Maroc avec une exigence créative 
              et technique de haut niveau.
            </p>

            {/* Boutons d'action */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#00ACC5] hover:bg-[#1B3C67] text-white font-bold text-sm tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(0,172,197,0.4)] hover:scale-105 group"
              >
                <Sparkles className="w-4 h-4" />
                <span>Contacter l’agence</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/realisations"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-gray-900 hover:bg-[#00ACC5] hover:text-white font-bold text-sm tracking-wide transition-all duration-300 shadow-xl hover:scale-105 group"
              >
                <Play className="w-4 h-4 fill-current transition-transform group-hover:scale-110" />
                <span>Explorer nos réalisations</span>
              </Link>
            </div>
          </div>

          {/* 4 CARTES STATISTIQUES LISIBLES ET AÉRÉES */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-[#00ACC5]/50 transition-all text-left">
              <div className="text-xs text-[#00ACC5] font-semibold uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Production</span>
                <Video className="w-4 h-4" />
              </div>
              <div className="text-3xl font-black text-white">600+</div>
              <div className="text-xs text-neutral-400 mt-1">Films & Vidéos réalisés</div>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-[#00ACC5]/50 transition-all text-left">
              <div className="text-xs text-[#00ACC5] font-semibold uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Événementiel</span>
                <Calendar className="w-4 h-4" />
              </div>
              <div className="text-3xl font-black text-white">10+ ans</div>
              <div className="text-xs text-neutral-400 mt-1">Au service des marques</div>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-[#00ACC5]/50 transition-all text-left">
              <div className="text-xs text-[#00ACC5] font-semibold uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Équipe</span>
                <Award className="w-4 h-4" />
              </div>
              <div className="text-3xl font-black text-white">42+</div>
              <div className="text-xs text-neutral-400 mt-1">Experts & Techniciens</div>
            </div>

            <div className="p-6 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-[#00ACC5]/50 transition-all text-left">
              <div className="text-xs text-[#00ACC5] font-semibold uppercase tracking-wider mb-2 flex items-center justify-between">
                <span>Authenticité</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
              <div className="text-3xl font-black text-[#00ACC5]">100%</div>
              <div className="text-xs text-neutral-400 mt-1">Projets Réels Réalisés</div>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
