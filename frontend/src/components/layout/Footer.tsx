'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-[#04060C] border-t border-[#00ACC5]/20 text-slate-400 pt-16 pb-12 relative overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-48 bg-[#00ACC5]/5 rounded-full filter blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-5">
            <div className="relative h-12 w-44">
              <Image 
                src="/logo-fbcom.png" 
                alt="FBCOM Logo" 
                fill 
                className="object-contain filter drop-shadow-[0_0_10px_rgba(0,172,197,0.3)]"
              />
            </div>

            <p className="text-xs font-mono-tech text-[#00ACC5] uppercase font-bold tracking-widest">
              « Le plaisir de communiquer »
            </p>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-400 max-w-sm">
              <strong className="text-white">FBCOM SARL AU</strong> — Agence globale de communication, 
              d’événementiel et de production audiovisuelle basée à Casablanca. Conception stratégique, 
              tournage 4K/8K, motion design 3D et aménagement d’espaces.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a 
                href="https://instagram.com/fbcom.ma" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="Instagram" 
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00ACC5] hover:border-[#00ACC5] transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a 
                href="https://linkedin.com/company/fbcom" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="LinkedIn" 
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00ACC5] hover:border-[#00ACC5] transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.738-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a 
                href="https://youtube.com/@FBcommunicationz" 
                target="_blank" 
                rel="noreferrer" 
                aria-label="YouTube" 
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00ACC5] hover:border-[#00ACC5] transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-xs font-mono-tech uppercase tracking-widest mb-5 font-bold">
              NAVIGATION
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li><Link href="/" className="hover:text-[#00ACC5] transition-colors">Accueil</Link></li>
              <li><Link href="/services" className="hover:text-[#00ACC5] transition-colors">Nos 5 Domaines</Link></li>
              <li><Link href="/realisations" className="hover:text-[#00ACC5] transition-colors">Réalisations Réelles</Link></li>
              <li><Link href="/#camera-experience" className="hover:text-[#00ACC5] transition-colors">Studio Caméra 3D</Link></li>
              <li><Link href="/a-propos" className="hover:text-[#00ACC5] transition-colors">À Propos & Valeurs</Link></li>
              <li><Link href="/equipe" className="hover:text-[#00ACC5] transition-colors">Organigramme & Équipe</Link></li>
              <li><Link href="/contact" className="hover:text-[#00ACC5] transition-colors">Contactez-nous</Link></li>
            </ul>
          </div>

          {/* 5 Services */}
          <div>
            <h4 className="text-white text-xs font-mono-tech uppercase tracking-widest mb-5 font-bold">
              EXPERTISES CLÉS
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li><Link href="/services" className="hover:text-[#00ACC5] transition-colors">Événementiel & Salons</Link></li>
              <li><Link href="/services" className="hover:text-[#00ACC5] transition-colors">Aménagement de Stands 3D</Link></li>
              <li><Link href="/services" className="hover:text-[#00ACC5] transition-colors">Communication Digitale</Link></li>
              <li><Link href="/services" className="hover:text-[#00ACC5] transition-colors">Production Vidéo 4K/8K</Link></li>
              <li><Link href="/services" className="hover:text-[#00ACC5] transition-colors">Motion Design & 3D</Link></li>
              <li><Link href="/services" className="hover:text-[#00ACC5] transition-colors">Design Graphique & Print</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-xs font-mono-tech uppercase tracking-widest mb-5 font-bold">
              COORDONNÉES
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00ACC5] shrink-0 mt-0.5" />
                <span>Casablanca, Maroc</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00ACC5] shrink-0" />
                <a href="tel:+212522000000" className="hover:text-[#00ACC5] transition-colors">+212 5 22 00 00 00</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#00ACC5] shrink-0" />
                <a href="mailto:contact@fbcom.ma" className="hover:text-[#00ACC5] transition-colors">contact@fbcom.ma</a>
              </li>
              <li className="pt-2">
                <a
                  href="https://wa.me/212661000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold hover:bg-emerald-500 hover:text-white transition-all"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Direct</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} FBCOM SARL AU. Tous droits réservés • Casablanca, Maroc.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-slate-300 transition-colors">Mentions légales</Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">Politique de confidentialité</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
