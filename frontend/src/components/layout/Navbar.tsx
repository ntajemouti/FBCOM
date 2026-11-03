'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronRight, Menu, X, Camera } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname.startsWith('/admin')) return null;

  const navLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Réalisations', href: '/realisations' },
    { name: 'À Propos', href: '/a-propos' },
    { name: 'Équipe', href: '/equipe' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060911]/90 backdrop-blur-xl py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)] border-b border-[#00ACC5]/20'
          : 'bg-gradient-to-b from-[#060911]/90 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Official FBCOM Logo with subtle cyan glow */}
          <Link href="/" className="relative h-10 w-32 sm:h-12 sm:w-36 block group">
            <Image
              src="/logo-fbcom.png"
              alt="FBCOM Logo"
              fill
              className="object-contain filter drop-shadow-[0_0_8px_rgba(0,172,197,0.3)] group-hover:drop-shadow-[0_0_15px_rgba(0,172,197,0.6)] transition-all"
              priority
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map(link => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-xs font-bold uppercase tracking-wider transition-colors relative py-1 hover:text-[#00ACC5] ${
                    active ? 'text-[#00ACC5]' : 'text-slate-300'
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00ACC5] shadow-[0_0_8px_#00ACC5]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/#camera-experience"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/5 hover:bg-[#00ACC5]/20 border border-white/10 hover:border-[#00ACC5]/40 text-xs font-mono-tech text-cyan-300 transition-all"
            >
              <Camera className="w-3.5 h-3.5 text-[#00ACC5]" />
              <span>Studio 3D</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00ACC5] hover:bg-[#1B3C68] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_15px_rgba(0,172,197,0.3)] hover:scale-105 group"
            >
              <span>Contactez-nous</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2.5">
            <Link
              href="/contact"
              className="text-xs px-3 py-1.5 rounded-full bg-[#00ACC5] text-white font-bold"
            >
              Contact
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-white bg-white/10 rounded-xl border border-white/10"
              aria-label="Menu"
            >
              {mobileOpen ? <X className="w-5 h-5 text-[#00ACC5]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#090F1C] border-b border-[#00ACC5]/30 px-6 py-6 mt-3 space-y-4 shadow-2xl backdrop-blur-2xl">
          <div className="flex flex-col space-y-2">
            {navLinks.map(link => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-base font-bold py-2.5 px-4 rounded-xl transition-all ${
                    active 
                      ? 'bg-[#00ACC5]/20 text-[#00ACC5] border border-[#00ACC5]/40' 
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <Link
              href="/#camera-experience"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-3 rounded-full bg-white/5 border border-white/10 text-cyan-300 font-mono-tech text-xs flex items-center justify-center gap-2"
            >
              <Camera className="w-4 h-4 text-[#00ACC5]" />
              <span>Tester le Studio Caméra 3D</span>
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-3 rounded-full bg-[#00ACC5] text-white font-bold text-xs uppercase tracking-wider shadow-lg"
            >
              Contactez l’agence FBCOM
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
