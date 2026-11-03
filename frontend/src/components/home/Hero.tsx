'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { 
  ChevronRight, Sparkles,
  Volume2, VolumeX, Play, Camera
} from 'lucide-react';

export default function Hero() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // In-place Audio Toggle directly on native HTML5 video element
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
      {/* ========================================================
          1. VIDÉO HERO 100% LARGEUR (CHADA L'3ORD) - MOITIÉ DE L'ÉCRAN MOBILE (~50VH)
          - Sur mobile : prend la moitié de l'écran (~48-50vh) pour un équilibre parfait
          - Format pleine largeur (w-full) adapté à 100% à l'écran du téléphone
          - Vidéo 100% visible, claire, nette, HD 1080p sans AUCUN rognage
          - Bouton du son discret en bas à droite (icône transparente grise)
          ======================================================== */}
      <section className="relative w-full h-[48vh] sm:h-[70vh] lg:h-[85vh] min-h-[260px] bg-black overflow-hidden flex items-center justify-center select-none pt-12 sm:pt-0">
        
        {/* Conteneur vidéo 100% largeur */}
        <div className="relative w-full h-full flex items-center justify-center bg-black overflow-hidden">
          <video
            ref={videoRef}
            src="/videos/hero.mp4"
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="auto"
            className="w-full h-full object-contain aspect-video transition-opacity duration-500"
          />

          {/* Dégradé cinématographique léger */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#060911] via-transparent to-black/30 pointer-events-none" />

          {/* Top Cinema HUD Tag on Desktop */}
          <div className="absolute top-4 left-6 hidden sm:flex items-center gap-3 z-30 pointer-events-none">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono-tech text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span>SHOWREEL OFFICIEL FBCOM</span>
            </span>
            <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/10 text-[10px] font-mono-tech text-slate-400">
              1080P PRORES 422
            </span>
          </div>

          {/* Bouton du son discret en bas à droite */}
          <div className="absolute bottom-3 right-3 sm:bottom-6 sm:right-6 z-30">
            <button
              onClick={toggleSound}
              className="pointer-events-auto w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-neutral-900/60 hover:bg-neutral-800/80 text-white/80 hover:text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 shadow-xl hover:scale-110 active:scale-95 group"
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

        {/* Transition fluide vers la section suivante */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#060911] to-transparent pointer-events-none" />
      </section>

      {/* ========================================================
          2. BANNIÈRE D'ACCROCHE & NAVIGATION RAPIDE VERS LE STUDIO 3D
          ======================================================== */}
      <section className="bg-[#060911] text-white pt-8 pb-14 border-b border-[#00ACC5]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-4xl mx-auto text-center">
            
            {/* Signature Slogan Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              <span>« Le plaisir de communiquer » • Agence Globale Casablanca</span>
            </div>

            {/* Titre fort */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
              L’Art de Sublimer Vos Projets <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-[#00ACC5]">
                en Vidéo, Événementiel & 3D
              </span>
            </h1>

            {/* Paragraphe descriptif */}
            <p className="text-base sm:text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto mb-10 font-normal">
              De la conception stratégique à la réalisation technique sur le terrain, 
              <strong> FBCOM Sarl AU</strong> produit vos films institutionnels, vos campagnes nationales, 
              vos aménagements d’espaces et vos manifestations d’envergure au Maroc.
            </p>

            {/* Boutons d'action rapides */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#00ACC5] hover:bg-[#1B3C68] text-white font-bold text-sm tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(0,172,197,0.4)] hover:scale-105 group"
              >
                <Sparkles className="w-4 h-4" />
                <span>Contacter l’agence</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <a
                href="#camera-experience"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#1B3C68] hover:bg-[#00ACC5] text-white font-bold text-sm tracking-wide transition-all duration-300 shadow-xl hover:scale-105 border border-[#00ACC5]/40 group"
              >
                <Camera className="w-4 h-4 text-cyan-300 transition-transform group-hover:scale-110" />
                <span>Tester le Studio Caméra 3D</span>
              </a>

              <a
                href="#realisations"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white/10 hover:bg-white text-white hover:text-black font-bold text-sm tracking-wide transition-all duration-300 border border-white/20 hover:scale-105 group"
              >
                <Play className="w-4 h-4 fill-current transition-transform group-hover:scale-110" />
                <span>Nos Réalisations Réelles</span>
              </a>
            </div>

          </div>

        </div>
      </section>
    </>
  );
}
