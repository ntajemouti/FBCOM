'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { 
  ChevronRight, Sparkles, 
  Video, Calendar, Award, CheckCircle2, Film,
  Volume2, VolumeX, Play
} from 'lucide-react';
import { api } from '@/lib/api';

const DEFAULT_REELS = [
  {
    id: 'KoRJ7JxoUMc',
    label: 'FBCOM Showreel Officiel',
    tag: 'Production Audiovisuelle',
    client: 'FBCOM Showreel',
    year: '2026'
  },
  {
    id: '6qX-adG06iQ',
    label: 'AMDIE DEMO',
    tag: 'Film Institutionnel',
    client: 'AMDIE Maroc',
    year: '2026'
  },
  {
    id: 'kPP8Mh8Dz8w',
    label: 'Campagne Mansektouche',
    tag: 'Campagne Nationale',
    client: 'Ministère de la Solidarité',
    year: '2026'
  },
  {
    id: '4qy-h4p7KhQ',
    label: 'Spot TV National',
    tag: 'Spot Publicitaire',
    client: 'Entraide Nationale',
    year: '2026'
  }
];

export default function Hero() {
  const [reels, setReels] = useState(DEFAULT_REELS);
  const [activeReelIndex, setActiveReelIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);

  // Touch swipe support for mobile & tablet
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  const iframeRef = useRef<HTMLIFrameElement>(null);

  // 1. Auto-advance every 5 seconds in an infinite loop ONLY when sound is muted
  // When sound is active (isMuted === false), auto-rotation is paused so the client can listen to the video
  useEffect(() => {
    if (!isMuted) return;

    const timer = setInterval(() => {
      setActiveReelIndex((prev) => (prev + 1) % reels.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isMuted, reels.length]);

  // Allow dynamic hero video from settings if configured
  useEffect(() => {
    async function loadHeroSetting() {
      try {
        const settings = await api.getSettings();
        if (settings && settings.hero_video_id) {
          const heroId = settings.hero_video_id;
          const heroTitle = settings.hero_video_title || 'Vidéo Principale FBCOM';
          setReels(prev => {
            const exists = prev.find(r => r.id === heroId);
            if (!exists) {
              return [
                {
                  id: heroId,
                  label: heroTitle,
                  tag: 'Production Vedette',
                  client: 'FBCOM',
                  year: '2026'
                },
                ...prev
              ];
            }
            return prev;
          });
        }
      } catch {
        // use default reels
      }
    }
    loadHeroSetting();
  }, []);

  const currentReel = reels[activeReelIndex] || reels[0];

  // 2. In-place Audio Toggle without opening any modal window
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

  // 3. Touch Swipe Handling (Swipe left/right with finger on mobile and tablet)
  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    if (distance > minSwipeDistance) {
      // Swiped Left -> Next video
      setActiveReelIndex((prev) => (prev + 1) % reels.length);
    } else if (distance < -minSwipeDistance) {
      // Swiped Right -> Previous video
      setActiveReelIndex((prev) => (prev - 1 + reels.length) % reels.length);
    }
  };

  return (
    <>
      {/* ========================================================
          1. CARROUSEL VIDÉO PLEIN ÉCRAN
          - Format 100% adapté à tous les écrans (Mobile, Tablette, PC)
          - Défilement automatique toutes les 5s en boucle infinie (si son coupé)
          - Flèches visibles UNIQUEMENT sur PC (lg:flex), masquées sur mobile & tablette
          - Navigation par glissement tactile (Swipe) au doigt sur mobile & tablette
          - Activation du son directement sur place SANS ouvrir d'autre fenêtre/écran
          ======================================================== */}
      <section 
        className="relative w-full aspect-video sm:aspect-auto sm:h-[72vh] lg:h-[88vh] bg-black overflow-hidden flex items-center justify-center select-none"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        
        {/* Vidéo plein écran couvrant l'intégralité du carrousel de façon fluide */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none flex items-center justify-center">
          <iframe
            ref={iframeRef}
            key={`${currentReel.id}-${isMuted ? 'muted' : 'unmuted'}`}
            src={`https://www.youtube-nocookie.com/embed/${currentReel.id}?enablejsapi=1&autoplay=1&mute=${isMuted ? 1 : 0}&controls=0&loop=1&playlist=${currentReel.id}&playsinline=1&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1`}
            title={currentReel.label}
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

        {/* Flèches de navigation du carrousel (UNIQUEMENT SUR PC - lg:flex, MASQUÉES SUR MOBILE ET TABLETTE) */}
        <div className="hidden lg:flex absolute inset-y-0 inset-x-6 z-30 items-center justify-between pointer-events-none">
          <button
            onClick={() => setActiveReelIndex((activeReelIndex - 1 + reels.length) % reels.length)}
            className="pointer-events-auto w-12 h-12 rounded-full bg-black/60 hover:bg-[#00ACC5] text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 shadow-2xl hover:scale-110 group"
            aria-label="Vidéo précédente"
            title="Vidéo précédente"
          >
            <ChevronRight className="w-5 h-5 rotate-180 transition-transform group-hover:-translate-x-0.5" />
          </button>

          <button
            onClick={() => setActiveReelIndex((activeReelIndex + 1) % reels.length)}
            className="pointer-events-auto w-12 h-12 rounded-full bg-black/60 hover:bg-[#00ACC5] text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 shadow-2xl hover:scale-110 group"
            aria-label="Vidéo suivante"
            title="Vidéo suivante"
          >
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Bouton direct pour activer/couper le son sur place (SANS ouvrir d'autre écran) */}
        <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-30">
          <button
            onClick={toggleSound}
            className={`pointer-events-auto inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-bold uppercase tracking-wider backdrop-blur-md border transition-all duration-300 shadow-2xl hover:scale-105 group ${
              !isMuted 
                ? 'bg-[#00ACC5] text-white border-[#00ACC5] shadow-[0_0_20px_rgba(0,172,197,0.6)]' 
                : 'bg-black/70 hover:bg-[#00ACC5] text-white border-white/20'
            }`}
            title={isMuted ? 'Activer le son de la vidéo' : 'Couper le son de la vidéo'}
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

        {/* Indicateur vidéo & statut de la rotation automatique en bas à gauche */}
        <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-30 flex items-center gap-2 text-xs text-white/90 bg-black/65 backdrop-blur-md px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full border border-white/10">
          <span className="w-2 h-2 rounded-full bg-[#00ACC5] animate-pulse" />
          <span className="font-semibold text-white truncate max-w-[140px] sm:max-w-none">
            {currentReel.label}
          </span>
          <span className="text-[10px] text-slate-300 px-2 py-0.5 rounded-full bg-white/10 hidden sm:inline-block">
            {isMuted ? '5s auto' : 'Son actif'}
          </span>
        </div>

        {/* Transition vers la section suivante */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-neutral-950 to-transparent pointer-events-none" />
      </section>

      {/* ========================================================
          2. SECTION DE PRÉSENTATION PLACÉE SOUS LE CARROUSEL / VIDÉO
          (Sélecteur de vidéos réelles, indicateurs 5s, CTAs et chiffres clés)
          ======================================================== */}
      <section className="bg-neutral-950 text-white py-14 sm:py-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* SÉLECTEUR DE VIDÉOS RÉELLES FBCOM AVEC CONTRÔLE DIRECT */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800 mb-14 shadow-lg">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#00ACC5] font-bold">
              <Film className="w-4 h-4" />
              <span>Productions Réelles FBCOM :</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {reels.map((reel, idx) => (
                <button
                  key={reel.id}
                  onClick={() => setActiveReelIndex(idx)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-300 flex items-center gap-1.5 ${
                    activeReelIndex === idx
                      ? 'bg-[#00ACC5] text-white shadow-[0_0_15px_rgba(0,172,197,0.5)] font-bold scale-105'
                      : 'bg-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-700'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${activeReelIndex === idx ? 'bg-white' : 'bg-neutral-500'}`} />
                  <span>{reel.label}</span>
                </button>
              ))}
            </div>

            {/* Bouton de contrôle du son également disponible dans la barre */}
            <button
              onClick={toggleSound}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                !isMuted 
                  ? 'bg-[#00ACC5] text-white border-[#00ACC5]' 
                  : 'bg-neutral-800 text-neutral-300 border-neutral-700 hover:text-white'
              }`}
            >
              {!isMuted ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{isMuted ? 'Activer le son' : 'Son activé'}</span>
            </button>
          </div>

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
