'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronRight, Menu, X, Sun, Moon } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme, lang, setLang, t } = useSite();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname.startsWith('/admin')) return null;

  const isHome = pathname === '/';

  const navLinks = [
    { name: t.nav.home, href: '/' },
    { name: t.nav.services, href: '/services' },
    { name: t.nav.projects, href: '/realisations' },
    { name: t.nav.about, href: '/a-propos' },
    { name: t.nav.team, href: '/equipe' },
    { name: t.nav.contact, href: '/contact' },
  ];

  // When at the top of the homepage, the navbar is transparent with a soft gradient so the hero video/carousel shows through
  const isTransparentHeroNav = isHome && !scrolled;
  const isLightNav = !isTransparentHeroNav && theme === 'light';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 select-none ${
        isTransparentHeroNav
          ? 'bg-gradient-to-b from-black/85 via-black/40 to-transparent py-4 sm:py-5 text-white backdrop-blur-[2px]'
          : scrolled
          ? isLightNav
            ? 'bg-white/95 backdrop-blur-xl py-3 sm:py-3.5 border-b border-slate-200/90 shadow-[0_4px_25px_rgba(0,0,0,0.06)] text-slate-900'
            : 'bg-[#06080F]/95 backdrop-blur-xl py-3 sm:py-3.5 border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.6)] text-white'
          : isLightNav
          ? 'bg-white py-4 border-b border-slate-200 text-slate-900'
          : 'bg-[#06080F] py-4 border-b border-white/10 text-white'
      }`}
    >
      {/* Conteneur pleine largeur équilibré */}
      <div className="w-full px-4 sm:px-6 md:px-8 lg:px-10 xl:px-14 2xl:px-18">
        <div className="flex items-center justify-between w-full">
          
          {/* 1. GAUCHE : Logo officiel FBCOM */}
          <div className="flex-1 flex items-center justify-start">
            <Link 
              href="/" 
              className="relative flex items-center shrink-0 group py-1"
              aria-label="FBCOM Maroc — Accueil"
            >
              <Image
                src="/logo-fbcom.png"
                alt="FBCOM Logo Officiel"
                width={180}
                height={150}
                priority
                className="h-11 sm:h-13 lg:h-15 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm"
              />
            </Link>
          </div>

          {/* 2. CENTRE : Liens de navigation clairs et aérés */}
          <nav 
            className="hidden lg:flex items-center justify-center gap-5 lg:gap-7 xl:gap-9 shrink-0"
            aria-label="Navigation principale"
          >
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative py-2 px-1 text-[15px] xl:text-[16px] font-semibold tracking-wide transition-all duration-200 group ${
                    active 
                      ? 'text-[#00ACC5]' 
                      : isLightNav
                      ? 'text-slate-700 hover:text-[#00ACC5]'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  <span>{link.name}</span>
                  
                  {/* Soulignement actif permanent cyan, et animation au survol */}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full transition-all duration-300 ${
                      active
                        ? 'bg-[#00ACC5] opacity-100 shadow-[0_0_8px_rgba(0,172,197,0.8)]'
                        : 'bg-[#00ACC5] opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100 origin-center'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* 3. DROITE : Controls (Lang Switcher + Theme Toggle + Contact Button) */}
          <div className="flex-1 flex items-center justify-end gap-2.5 sm:gap-3.5">
            
            {/* Language Switcher Pill (FR | EN) */}
            <div className={`inline-flex items-center rounded-full p-0.5 border transition-colors ${
              isLightNav
                ? 'bg-slate-100 border-slate-200'
                : 'bg-white/10 border-white/15'
            }`}>
              <button
                type="button"
                onClick={() => setLang('fr')}
                title="Passer en Français"
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  lang === 'fr'
                    ? 'bg-[#00ACC5] text-white shadow-sm'
                    : isLightNav
                    ? 'text-slate-600 hover:text-slate-900'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                FR
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                title="Switch to English"
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#00ACC5] text-white shadow-sm'
                    : isLightNav
                    ? 'text-slate-600 hover:text-slate-900'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            {/* Dark Mode / Light Mode Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              title={theme === 'dark' ? 'Passer en mode clair' : 'Passer en mode sombre'}
              aria-label="Changer le mode du thème"
              className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 border cursor-pointer ${
                isLightNav
                  ? 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800'
                  : 'bg-white/10 hover:bg-white/20 border-white/15 text-white'
              }`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400 animate-in spin-in-180 duration-300" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700 animate-in spin-in-180 duration-300" />
              )}
            </button>

            {/* Contactez-nous button */}
            <div className="hidden lg:flex items-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-full bg-[#00ACC5] hover:bg-[#1B3C67] text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_4px_16px_rgba(0,172,197,0.3)] hover:shadow-[0_6px_22px_rgba(0,172,197,0.5)] hover:scale-105 active:scale-95 group shrink-0"
              >
                <span>{t.nav.contactUs}</span>
                <ChevronRight className="w-4 h-4 text-white transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {/* Mobile Actions: Hamburger button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`p-2 rounded-xl transition-colors border cursor-pointer ${
                  isLightNav
                    ? 'text-slate-800 bg-slate-100 hover:bg-slate-200 border-slate-200'
                    : 'text-white bg-white/10 hover:bg-white/15 border-white/15'
                }`}
                aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* Menu mobile */}
      {mobileOpen && (
        <div className={`lg:hidden px-6 py-6 mt-3 space-y-4 shadow-2xl border-b animate-in fade-in slide-in-from-top-4 duration-200 ${
          isLightNav
            ? 'bg-white/98 text-slate-900 border-slate-200'
            : 'bg-[#06080F]/98 backdrop-blur-2xl text-white border-white/10'
        }`}>
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-base font-semibold py-2.5 px-3 rounded-xl transition-colors flex items-center justify-between ${
                    active 
                      ? 'bg-[#00ACC5]/15 text-[#00ACC5] border border-[#00ACC5]/30' 
                      : isLightNav
                      ? 'text-slate-700 hover:bg-slate-100'
                      : 'text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                  {active && <span className="w-2 h-2 rounded-full bg-[#00ACC5]" />}
                </Link>
              );
            })}
          </div>

          <div className={`pt-4 border-t flex flex-col gap-3 ${isLightNav ? 'border-slate-200' : 'border-white/10'}`}>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#00ACC5] text-white font-bold text-sm uppercase tracking-wider shadow-lg"
            >
              <span>{t.nav.contactUs}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
