'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Play, ChevronRight, Sparkles, 
  Video, Calendar, Award, X, CheckCircle2, Film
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
  const [isModalOpen, setIsModalOpen] = useState(false);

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
      } catch (e) {
        // use default reels
      }
    }
    loadHeroSetting();
  }, []);

  const currentReel = reels[activeReelIndex] || reels[0];

  return (
    <>
      {/* ========================================================
          1. CARROUSEL VIDÉO PLEIN ÉCRAN (Prend 100% du Carrousel)
          ======================================================== */}
      <section className="relative w-full h-[80vh] sm:h-[88vh] lg:h-[95vh] bg-black overflow-hidden flex items-center justify-center">
        
        {/* Vidéo plein écran couvrant l'intégralité du carrousel sans bandes noires */}
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
          <iframe
            key={currentReel.id}
            src={`https://www.youtube-nocookie.com/embed/${currentReel.id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${currentReel.id}&showinfo=0&rel=0&iv_load_policy=3&disablekb=1&modestbranding=1&playsinline=1`}
            title={currentReel.label}
            allow="autoplay; encrypted-media; picture-in-picture"
            style={{
              width: 'max(100vw, 178vh)',
              height: 'max(56.25vw, 100vh)',
            }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-opacity duration-1000 scale-[1.05]"
          />

          {/* Dégradé cinématographique léger */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />
        </div>

        {/* Flèches de navigation du carrousel (Précédent / Suivant) */}
        <div className="absolute inset-y-0 inset-x-4 sm:inset-x-8 z-30 flex items-center justify-between pointer-events-none">
          <button
            onClick={() => setActiveReelIndex((activeReelIndex - 1 + reels.length) % reels.length)}
            className="pointer-events-auto w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/50 hover:bg-[#00ACC5] text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 shadow-2xl hover:scale-110 group"
            aria-label="Vidéo précédente"
          >
            <ChevronRight className="w-5 h-5 rotate-180 transition-transform group-hover:-translate-x-0.5" />
          </button>

          <button
            onClick={() => setActiveReelIndex((activeReelIndex + 1) % reels.length)}
            className="pointer-events-auto w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/50 hover:bg-[#00ACC5] text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 shadow-2xl hover:scale-110 group"
            aria-label="Vidéo suivante"
          >
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Bouton discret en bas à droite : Son & Plein écran */}
        <div className="absolute bottom-6 right-6 z-30">
          <button
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-black/70 hover:bg-[#00ACC5] text-white backdrop-blur-md border border-white/20 text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-2xl hover:scale-105 group"
            title="Ouvrir la vidéo avec le son"
          >
            <Play className="w-3.5 h-3.5 fill-current text-[#00ACC5] group-hover:text-white transition-colors" />
            <span>Son & Plein écran</span>
          </button>
        </div>

        {/* Indicateur de la vidéo en cours en bas à gauche */}
        <div className="absolute bottom-6 left-6 z-30 hidden sm:flex items-center gap-2 text-xs text-white/80 bg-black/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
          <span className="w-2 h-2 rounded-full bg-[#00ACC5] animate-pulse" />
          <span>Vidéo {activeReelIndex + 1}/{reels.length} : <strong className="text-white">{currentReel.label}</strong></span>
        </div>

        {/* Transition vers la section suivante */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-neutral-950 to-transparent pointer-events-none" />
      </section>

      {/* ========================================================
          2. SECTION DE PRÉSENTATION PLACÉE SOUS LE CARROUSEL / VIDÉO
          (Spacieuse, aérée, contrôle des vidéos, CTAs et KPIs)
          ======================================================== */}
      <section className="bg-neutral-950 text-white py-14 sm:py-20 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* SÉLECTEUR DE VIDÉOS RÉELLES FBCOM */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-neutral-900/90 border border-neutral-800 mb-14 shadow-lg">
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#00ACC5] font-bold">
              <Film className="w-4 h-4" />
              <span>Changer de production dans la vidéo :</span>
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
                  <span>{reel.label}</span>
                </button>
              ))}
            </div>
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
                href="/devis"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#00ACC5] hover:bg-[#1B3C67] text-white font-bold text-sm tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(0,172,197,0.4)] hover:scale-105 group"
              >
                <Sparkles className="w-4 h-4" />
                <span>Demander un devis gratuit</span>
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/realisations"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-white text-gray-900 hover:bg-[#00ACC5] hover:text-white font-bold text-sm tracking-wide transition-all duration-300 shadow-xl hover:scale-105 group"
              >
                <Play className="w-4 h-4 fill-current transition-transform group-hover:scale-110" />
                <span>Explorer nos réalisations</span>
              </Link>

              <button
                onClick={() => setIsModalOpen(true)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-700 font-semibold text-sm transition-all"
              >
                <span>Voir la vidéo avec le son</span>
              </button>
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

      {/* ========================================================
          3. LECTEUR MODAL PLEIN ÉCRAN AVEC SON STÉRÉO
          ======================================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 sm:p-6 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-5xl bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl border border-neutral-700">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-900/90">
              <div>
                <div className="text-xs text-[#00ACC5] font-bold uppercase tracking-wider">
                  Production Réelle FBCOM • {currentReel.tag}
                </div>
                <h3 className="text-lg font-bold text-white">{currentReel.label}</h3>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-10 h-10 rounded-full bg-neutral-800 hover:bg-[#00ACC5] text-white flex items-center justify-center transition-colors"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Video Player with Audio */}
            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${currentReel.id}?autoplay=1&rel=0&modestbranding=1`}
                title={currentReel.label}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>

            {/* Modal Footer Switcher */}
            <div className="p-4 bg-neutral-950 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800">
              <div className="text-xs text-neutral-400">
                Client / Projet : <strong className="text-white">{currentReel.client}</strong>
              </div>
              <div className="flex items-center gap-2">
                {reels.map((reel, idx) => (
                  <button
                    key={reel.id}
                    onClick={() => setActiveReelIndex(idx)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      activeReelIndex === idx
                        ? 'bg-[#00ACC5] text-white'
                        : 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    }`}
                  >
                    {reel.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
