'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronRight, Menu, X, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (pathname.startsWith('/admin')) return null;

  const isHome = pathname === '/';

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
          ? 'bg-[#111111]/95 backdrop-blur-md py-3 shadow-md border-b border-white/10'
          : isHome
          ? 'bg-transparent py-6 text-white'
          : 'bg-[#111111] py-4 border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="relative h-10 w-32 sm:h-12 sm:w-36 block">
            <Image
              src="/logo-fbcom.png"
              alt="FBCOM Logo"
              fill
              className="object-contain"
              priority
            />
          </Link>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-semibold tracking-wide transition-colors relative py-1 hover:text-[#00ACC5] ${
                    active ? 'text-[#00ACC5]' : 'text-white'
                  }`}
                >
                  {link.name}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#00ACC5]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/admin/login"
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-[#00ACC5]" />
              Admin
            </Link>

            <Link
              href="/devis"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00ACC5] hover:bg-[#1B3C67] text-white text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-md group"
            >
              <span>Demander un devis</span>
              <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <Link
              href="/devis"
              className="text-xs px-3 py-1.5 rounded-full bg-[#00ACC5] text-white font-bold"
            >
              Devis
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-white bg-white/10 rounded-lg"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#111111] border-b border-white/10 px-6 py-6 mt-3 space-y-4 shadow-xl">
          <div className="flex flex-col space-y-3">
            {navLinks.map(link => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-white text-base font-semibold py-2 px-3 rounded hover:bg-white/5"
              >
                {link.name}
              </Link>
            ))}
          </div>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-2">
            <Link
              href="/devis"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-3 rounded-full bg-[#00ACC5] text-white font-bold text-sm"
            >
              Demander un devis
            </Link>
            <Link
              href="/admin/login"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center py-2 text-xs text-slate-400"
            >
              Portail Administration
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
