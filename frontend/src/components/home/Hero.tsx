'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { 
  ChevronRight, Sparkles, 
  Video, Calendar, Award, CheckCircle2,
  Volume2, VolumeX, Play
} from 'lucide-react';
import { api } from '@/lib/api';

const DEFAULT_VIDEO = {
  id: 'KoRJ7JxoUMc',
  label: 'FBCOM Showreel Officiel',
  tag: 'Production Audiovisuelle & Événementielle'
};

export default function Hero() {
  const [video, setVideo] = useState(DEFAULT_VIDEO);
  const [isMuted, setIsMuted] = useState(true);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Allow dynamic hero video from settings if configured
  useEffect(() => {
    async function loadHeroSetting() {
      try {
        const settings = await api.getSettings();
        if (settings && settings.hero_video_id) {
          setVideo({
            id: settings.hero_video_id,
            label: settings.hero_video_title || 'FBCOM Showreel Officiel',
            tag: 'Production Vedette'
          });
        }
      } catch {
        // use default video
      }
    }
    loadHeroSetting();
  }, []);

  // In-place Audio Toggle without opening any other window/screen
  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (iframeRef.current && iframeRef.current.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({
          event: 'command',
          func: nextMuted ? 'mute' : 'unMute',
          args: []
        }),
        '*'
      );
      if (!nextMuted) {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: 'command',
            func: 'setVolume',
            args: [100]
          }),
          '*'
        );
      }
    }
  };

  return (
    <>
      {/* ========================================================
          1. VIDÉO HERO PLEIN ÉCRAN (UNIQUE VIDÉO OFFICIELLE FBCOM)
          - 100% adaptée à tous les écrans (Mobile, Tablette, PC)
          - Lecture continue en boucle infinie (Loop)
          - Activation directe du son sur place sans aucune autre fenêtre
          ======================================================== */}
      <section className="relative w-full aspect-video sm:aspect-auto sm:h-[72vh] lg:h-[88vh] bg-black overflow-hidden flex items-center justify-center select-none">
        
        {/* Vidéo plein écran fluide */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none flex items-center justify-center">
          <iframe
            ref={iframeRef}
            key={`${video.id}-${isMuted ? 'muted' : 'unmuted'}`}
            src={`https://www.youtube-nocookie.com/embed/${video.id}?enablejsapi=1&autoplay=1&mute=${isMuted ? 1 : 0}&controls=0&loop=1&playlist=${video.id}&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1`}
            title={video.label}
            allow="autoplay; encrypted-media; picture-in-picture"
            style={{
              width: 'max(100vw, 178vh)',
              height: 'max(56.25vw, 100vh)',
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-opacity duration-700 scale-[1.02]"
          />

          {/* Dégradé cinématographique léger */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />
        </div>

        {/* Bouton direct pour activer / couper le son sur place */}
        <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-30">
          <button
            onClick={toggleSound}
            className={`pointer-events-auto inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md border transition-all duration-300 shadow-2xl hover:scale-105 group ${
              !isMuted 
                ? 'bg-[#00ACC5] text-white border-[#00ACC5] shadow-[0_0_20px_rgba(0,172,197,0.6)]' 
                : 'bg-black/70 hover:bg-[#00ACC5] text-white border-white/20'
            }`}
            title={isMuted ? 'Activer le son' : 'Couper le son'}
          >
            {!isMuted ? (
              <>
                <Volume2 className="w-4 h-4 text-white animate-bounce" />
                <span>Son Activé</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-[#00ACC5] group-hover:text-white transition-colors" />
                <span>Activer le son</span>
              </>
            )}
          </button>
        </div>

        {/* Badge informatif en bas à gauche */}
        <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-30 flex items-center gap-2 text-xs text-white/90 bg-black/65 backdrop-blur-md px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/10">
          <span className="w-2 h-2 rounded-full bg-[#00ACC5] animate-pulse" />
          <span className="font-semibold text-white truncate max-w-[160px] sm:max-w-none">
            {video.label}
          </span>
        </div>

        {/* Transition vers la section suivante */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-neutral-950 to-transparent pointer-events-none" />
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
