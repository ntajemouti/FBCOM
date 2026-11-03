'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { playFocusBeep } from '@/lib/sound';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    // Check if user already saw preloader in this session via async check
    let timer: NodeJS.Timeout;
    try {
      if (sessionStorage.getItem('fbcom_preloader_shown')) {
        timer = setTimeout(() => {
          setIsLoaded(true);
          setShouldRender(false);
        }, 0);
        return () => clearTimeout(timer);
      }
    } catch {
      // Storage access safety
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            playFocusBeep();
            setIsLoaded(true);
            try {
              sessionStorage.setItem('fbcom_preloader_shown', 'true');
            } catch {
              // ignore
            }
            setTimeout(() => setShouldRender(false), 700);
          }, 150);
          return 100;
        }
        return prev + Math.floor(Math.random() * 14) + 6;
      });
    }, 45);

    return () => {
      clearInterval(interval);
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (!shouldRender) return null;

  return (
    <div
      className={`fixed inset-0 z-[99999] bg-[#060911] flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] select-none ${
        isLoaded ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      {/* Background glowing orbital rings */}
      <div className="absolute w-[360px] h-[360px] rounded-full border border-[#00ACC5]/20 animate-spin [animation-duration:15s] pointer-events-none" />
      <div className="absolute w-[440px] h-[440px] rounded-full border border-[#1B3C68]/30 animate-spin [animation-duration:25s] [animation-direction:reverse] pointer-events-none" />

      {/* Center Logo with Luminous Cyan Aura */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative h-16 w-52 sm:h-20 sm:w-60 mb-6 filter drop-shadow-[0_0_25px_rgba(0,172,197,0.5)] animate-pulse">
          <Image
            src="/logo-fbcom.png"
            alt="FBCOM Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        {/* Slogan */}
        <p className="text-xs font-mono-tech tracking-[0.25em] uppercase text-[#00ACC5] font-bold mb-8">
          « Le plaisir de communiquer »
        </p>

        {/* Progress Bar Container */}
        <div className="w-56 sm:w-64 h-1.5 bg-white/10 rounded-full overflow-hidden relative border border-white/10 mb-3">
          <div
            className="h-full bg-gradient-to-r from-[#1B3C68] via-[#00ACC5] to-cyan-300 transition-all duration-100 rounded-full shadow-[0_0_12px_#00ACC5]"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        {/* Counter & Status */}
        <div className="flex items-center justify-between w-56 sm:w-64 text-[11px] font-mono-tech text-slate-400">
          <span className="flex items-center gap-1.5 text-cyan-300">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ACC5] animate-ping" />
            <span>CHARGEMENT</span>
          </span>
          <span className="font-bold text-white tracking-widest">{Math.min(progress, 100)}%</span>
        </div>
      </div>

      {/* Bottom Studio Tag */}
      <div className="absolute bottom-8 text-[10px] font-mono-tech text-slate-400 uppercase tracking-widest">
        FBCOM SARL AU • CASABLANCA • MAROC
      </div>
    </div>
  );
}
