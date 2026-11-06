'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, Volume2, VolumeX, ChevronRight, Video, Calendar } from 'lucide-react';
import FullSectionLogoParticles from './FullSectionLogoParticles';
import { useSite } from '@/context/SiteContext';

export default function Hero() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const presentationSectionRef = useRef<HTMLElement>(null);
  const logoAnchorRef = useRef<HTMLDivElement>(null);
  const { t } = useSite();

  const toggleSound = () => {
    if (videoRef.current) {
      const nextMuted = !videoRef.current.muted;
      videoRef.current.muted = nextMuted;
      setIsMuted(nextMuted);
      if (!nextMuted && videoRef.current.paused) {
        videoRef.current.play().catch(() => {});
      }
    }
  };

  return (
    <>
      {/* 1. HERO PLEIN ÉCRAN IMMERSIF (100SVH / 100DVH BORD À BORD) */}
      <section className="relative w-full h-screen h-[100svh] min-h-[580px] bg-black overflow-hidden flex items-center justify-center select-none">
        
        {/* Vidéo de fond en plein écran object-cover sans marges ni bordures */}
        <div className="absolute inset-0 w-full h-full">
          <video
            ref={videoRef}
            src="/videos/hero.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            className="w-full h-full object-cover transition-opacity duration-700"
          />

          {/* Dégradés cinématiques subtils pour intégration harmonieuse */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/60 pointer-events-none z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#00ACC5]/5 rounded-full blur-[170px] pointer-events-none z-10" />
        </div>

        {/* Bouton du son discret en bas à droite */}
        <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-30">
          <button
            onClick={toggleSound}
            className="pointer-events-auto w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-neutral-900/85 hover:bg-neutral-800 text-white/90 hover:text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 shadow-2xl hover:scale-110 active:scale-95 group cursor-pointer"
            title={isMuted ? t.hero.soundOn : t.hero.soundOff}
            aria-label={isMuted ? t.hero.soundOn : t.hero.soundOff}
          >
            {!isMuted ? (
              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#00ACC5] transition-transform group-hover:scale-110 animate-pulse" />
            ) : (
              <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-white/80 transition-transform group-hover:scale-110" />
            )}
          </button>
        </div>

        {/* Indicateur de défilement épuré centré en bas */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 pointer-events-none flex flex-col items-center select-none opacity-80 transition-opacity hover:opacity-100">
          <div className="w-5 h-8 rounded-full border border-white/40 flex items-start justify-center p-1 bg-black/30 backdrop-blur-md shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ACC5] animate-bounce" />
          </div>
        </div>

        {/* Transition douce vers la section suivante */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white dark:from-[#06080F] via-white/60 dark:via-[#06080F]/60 to-transparent pointer-events-none z-10 transition-colors duration-300" />
      </section>

      {/* 2. SECTION UNIFIÉE HAUT DE GAMME : SLOGAN FBCOM & LOGO POINTILLISME INTERACTIF */}
      <section 
        ref={presentationSectionRef}
        className="relative bg-white dark:bg-[#06080F] text-gray-900 dark:text-white py-16 sm:py-24 lg:py-28 overflow-hidden border-b border-gray-100 dark:border-white/10 transition-colors duration-300"
      >
        {/* Canvas de logo permanent en particules et dispersion fluide (z-0) */}
        <FullSectionLogoParticles
          containerRef={presentationSectionRef}
          anchorRef={logoAnchorRef}
          logoSrc="/logo-fbcom.png"
        />

        {/* Reflets de lumière ambiants très doux et élégants */}
        <div className="absolute -top-32 -left-32 w-[550px] h-[550px] bg-[#00ACC5]/5 dark:bg-[#00ACC5]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-36 -right-36 w-[600px] h-[600px] bg-[#1B3C67]/5 dark:bg-[#1B3C67]/15 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-sky-100/25 dark:bg-sky-950/20 rounded-full blur-[160px] pointer-events-none" />

        {/* Conteneur large sans marges excessives */}
        <div className="w-full px-5 sm:px-8 md:px-12 lg:px-14 xl:px-16 2xl:px-24 relative z-10 pointer-events-auto">
          
          {/* GRILLE 2 COLONNES */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center mb-16 lg:mb-20">
            
            {/* COLONNE GAUCHE — TITRE ASASI, SLOGAN & PRÉSENTATION INSTITUTIONNELLE */}
            <motion.div 
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 xl:col-span-6 flex flex-col justify-center text-left"
            >
              
              {/* Slogan officiel en signature subtile et soignée */}
              <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-[0.22em] text-[#00ACC5] uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ACC5]" />
                <span>{t.hero.slogan}</span>
              </div>

              {/* Titre Principal (3ONWAN ASASI) fort, prestigieux et percutant */}
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] xl:text-[48px] font-black text-[#0B1528] dark:text-white tracking-tight leading-[1.12] mb-6">
                {t.hero.titlePart1} <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#1B3C67] via-[#00ACC5] to-[#007A8C] dark:from-[#9BDFF8] dark:via-[#00ACC5] dark:to-[#439EB1]">
                  {t.hero.titlePart2}
                </span>
              </h1>

              {/* Présentation professionnelle */}
              <p className="text-base sm:text-lg text-slate-700 dark:text-slate-100 leading-relaxed mb-4 font-normal">
                {t.hero.desc1}
              </p>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-200 leading-relaxed mb-6 font-normal">
                {t.hero.desc2}
              </p>

              {/* 3 Piliers de Crédibilité */}
              <div className="grid grid-cols-3 gap-3 sm:gap-6 py-4 my-1 border-y border-slate-200/80 dark:border-white/10 mb-7 max-w-xl">
                <div>
                  <div className="text-xl sm:text-2xl font-black text-[#1B3C67] dark:text-[#9BDFF8] tracking-tight">{t.hero.stat1Value}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-200 font-semibold">{t.hero.stat1Label}</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-[#00ACC5] tracking-tight">{t.hero.stat2Value}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-200 font-semibold">{t.hero.stat2Label}</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black text-[#0B1528] dark:text-white tracking-tight">{t.hero.stat3Value}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-200 font-semibold">{t.hero.stat3Label}</div>
                </div>
              </div>

              {/* Bouton d'action */}
              <div>
                <Link
                  href="/realisations"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#1B3C67] hover:bg-[#00ACC5] dark:bg-[#00ACC5] dark:hover:bg-[#1B3C67] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-md hover:shadow-xl hover:scale-105 active:scale-95 group cursor-pointer"
                >
                  <Video className="w-4 h-4 text-white" />
                  <span>{t.nav.projects}</span>
                  <ChevronRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

            </motion.div>

            {/* COLONNE DROITE — ANCRE POUR LE LOGO INTERACTIF PERMANENT */}
            <div className="lg:col-span-5 xl:col-span-6 flex items-center justify-center relative min-h-[340px] sm:min-h-[420px] lg:min-h-[500px]">
              <div
                ref={logoAnchorRef}
                className="w-full max-w-[440px] sm:max-w-[480px] lg:max-w-[540px] aspect-[4/3] relative pointer-events-none"
              />
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
