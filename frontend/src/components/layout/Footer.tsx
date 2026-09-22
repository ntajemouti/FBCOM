'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Mail, Phone, MapPin, ArrowRight, Globe } from 'lucide-react';

export default function Footer() {
  const pathname = usePathname();
  const [settings, setSettings] = React.useState({
    phone: '+212 5 22 00 00 00',
    email: 'contact@fbcom.ma',
    address: 'Casablanca, Maroc',
    whatsapp: '+212 6 61 00 00 00',
    instagram: 'https://instagram.com/fbcom.ma',
    linkedin: 'https://linkedin.com/company/fbcom',
    facebook: 'https://facebook.com/fbcom',
    youtube: 'https://youtube.com/@FBcommunicationz'
  });

  React.useEffect(() => {
    import('@/lib/api').then(({ api }) => {
      api.getSettings().then(s => {
        if (s) setSettings(prev => ({ ...prev, ...s }));
      });
    });
  }, []);

  if (pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-[#05060A] border-t border-white/10 text-slate-400 pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-5">
            <div className="relative h-12 w-40">
              <Image 
                src="/logo-fbcom.png" 
                alt="FBCOM Logo" 
                fill 
                className="object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              FBCOM SARL AU — Agence spécialisée dans la communication, l’événementiel et la production audiovisuelle. 
              Donner du sens, créer de l’impact et sublimer l’image des marques.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href={settings.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00D2ED] hover:border-[#00D2ED] transition-all">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href={settings.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00D2ED] hover:border-[#00D2ED] transition-all">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.738-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              </a>
              <a href={settings.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00D2ED] hover:border-[#00D2ED] transition-all">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href={settings.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-[#00D2ED] hover:border-[#00D2ED] transition-all">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-5">Navigation</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-[#00D2ED] transition-colors">Accueil</Link></li>
              <li><Link href="/a-propos" className="hover:text-[#00D2ED] transition-colors">À Propos</Link></li>
              <li><Link href="/services" className="hover:text-[#00D2ED] transition-colors">Nos Services</Link></li>
              <li><Link href="/realisations" className="hover:text-[#00D2ED] transition-colors">Réalisations</Link></li>
              <li><Link href="/equipe" className="hover:text-[#00D2ED] transition-colors">Notre Équipe</Link></li>
              <li><Link href="/contact" className="hover:text-[#00D2ED] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Expertises */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-5">Expertises</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services" className="hover:text-[#00D2ED] transition-colors">Événementiel</Link></li>
              <li><Link href="/services" className="hover:text-[#00D2ED] transition-colors">Communication Digitale</Link></li>
              <li><Link href="/services" className="hover:text-[#00D2ED] transition-colors">Production Audiovisuelle</Link></li>
              <li><Link href="/services" className="hover:text-[#00D2ED] transition-colors">Motion Design & 3D</Link></li>
              <li><Link href="/services" className="hover:text-[#00D2ED] transition-colors">Shooting & Livestream</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-5">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#00D2ED] shrink-0 mt-1" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#00D2ED] shrink-0" />
                <a href={`tel:${settings.phone}`} className="hover:text-[#00D2ED] transition-colors">{settings.phone}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#00D2ED] shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-[#00D2ED] transition-colors">{settings.email}</a>
              </li>
              <li className="pt-2">
                <Link
                  href="/devis"
                  className="inline-flex items-center gap-1.5 text-xs text-[#00D2ED] hover:underline font-medium"
                >
                  Obtenir une proposition chiffrée
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} FBCOM SARL AU. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <Link href="/contact" className="hover:text-slate-300 transition-colors">Mentions légales</Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">Politique de confidentialité</Link>
            <Link href="/admin/login" className="hover:text-slate-300 transition-colors">Accès Gestion</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
