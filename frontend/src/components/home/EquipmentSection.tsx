'use client';

import React, { useState } from 'react';
import { Camera, Cpu, Terminal, Radio, Film, Shield } from 'lucide-react';

const GEAR_CATEGORIES = [
  {
    id: 'audio-video',
    name: 'Production Audiovisuelle',
    icon: Camera,
    badge: '4K/8K CINEMA GEAR',
    items: [
      {
        category: 'Boîtiers & Caméras Principales',
        specs: ['Canon EOS R50 (Hybride 4K Ultra-Détaillé)', 'Sony ZV-E10 (Capteur APS-C Haute Sensibilité)']
      },
      {
        category: 'Optiques Cinéma Haute Luminosité',
        specs: ['Sigma 16mm f/1.4 DC DN Contemporary (Grand angle lumineux)', 'Sigma 30mm f/1.4 DC DN (Bokeh cinématique & piqué)']
      },
      {
        category: 'Supports & Stabilisation Dynamique',
        specs: ['Trépied Manfrotto Compact Action', 'Trépied Pro Fotopro X-Go Carbone', 'Gimbal Motorisé DJI Osmo Mobile SE']
      },
      {
        category: 'Lumières & Éclairage Studio',
        specs: ['Projecteur Godox SL60W (Lumière du jour continue 5600K)', 'Kit Panneaux LED Neewer 660 Bi-Color avec diffuseurs']
      },
      {
        category: 'Prise de Son Haute Définition',
        specs: ['Système Double Émetteur Rode Wireless Go II (Sans fil broadcast)', 'Microphones Cravate Boya BY-M1']
      }
    ]
  },
  {
    id: 'it-design',
    name: 'Post-Production & Design 3D',
    icon: Cpu,
    badge: 'APPLE SILICON & WORKSTATIONS',
    items: [
      {
        category: 'Stations de Calcul & Montage',
        specs: ['Apple MacBook Pro M2 (Rendu ProRes 422/4444)', 'Dell XPS Haute Performance Intel Core i7', 'Asus ZenBook i7 Station Nomade']
      },
      {
        category: 'Moniteurs d’Étalonnage Colorimétrique',
        specs: ['Dell UltraSharp 27” IPS 4K (Couverture 99% sRGB / DCI-P3)', 'Moniteur de Référence LG IPS HDR']
      },
      {
        category: 'Numérisation & Création Graphique',
        specs: ['Tablette Graphique Wacom Intuos S (Sensibilité pression 4096 niveaux)']
      },
      {
        category: 'Stockage Sécurisé Ultra-Rapide (NVMe)',
        specs: ['SSD Externes Samsung T7 (1050 Mo/s Transfert)', 'SSD SanDisk Extreme Pro 1 To Résistant aux chocs']
      }
    ]
  },
  {
    id: 'software',
    name: 'Logiciels & Licences Officielles',
    icon: Terminal,
    badge: 'INDUSTRY STANDARD APPS',
    items: [
      {
        category: 'Suite Créative Audiovisuelle & Graphique',
        specs: ['Adobe Premiere Pro (Montage broadcast)', 'Adobe After Effects (Motion design 2D/3D & compositing)', 'Adobe Photoshop, Illustrator & InDesign']
      },
      {
        category: 'Gestion de Projet & Pilotage',
        specs: ['Notion Pro Workspace', 'Trello Enterprise', 'Mailchimp Campaign Manager']
      },
      {
        category: 'Diffusion & Analyse d’Impact Digital',
        specs: ['Meta Business Suite (Instagram / Facebook)', 'Buffer Analytics & Scheduling', 'Agorapulse Social Suite']
      }
    ]
  },
  {
    id: 'events-regie',
    name: 'Événementiel, Régie & Connectique',
    icon: Radio,
    badge: 'LOGISTIQUE SUR SITE',
    items: [
      {
        category: 'Animations Photo & Instantanés',
        specs: ['Borne Photo Type Selfie Box interactive', 'Appareils photo instantanés Fujifilm Instax']
      },
      {
        category: 'Impression & Signalétique sur Site',
        specs: ['Imprimantes Laser Couleur Recto/Verso', 'Imprimantes Grand Format HP Ink Tank / Epson EcoTank A3', 'Papiers Photo, Glacé et Tirages 300g']
      },
      {
        category: 'Communication Terrain & Connectivité',
        specs: ['Flotte de Talkie-Walkies UHF Professionnels', 'Routeur 4G Haut Débit Huawei B535 pour Livestreams', 'Multiprises sécurisées avec parafoudre & Hubs USB-C']
      }
    ]
  }
];

export default function EquipmentSection() {
  const [activeCat, setActiveCat] = useState<string>('audio-video');
  const activeGear = GEAR_CATEGORIES.find(c => c.id === activeCat) || GEAR_CATEGORIES[0];

  return (
    <section className="relative py-24 bg-[#080D1A] text-white border-b border-[#00ACC5]/20 overflow-hidden">
      
      {/* Background radial accent */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#1B3C68]/20 rounded-full filter blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-4">
            <Film className="w-3.5 h-3.5" />
            <span>Moyens Techniques & Arsenal Professionnel</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4 leading-tight">
            Des Équipements de Pointe pour <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-100 to-[#00ACC5]">
              Une Autonomie & Qualité Totale
            </span>
          </h2>

          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            FBCOM investit continuellement dans du matériel moderne de prise de vue, d’éclairage, 
            de post-production et de régie pour garantir des livrables de niveau international.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {GEAR_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCat === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                className={`p-4 rounded-2xl border text-left transition-all duration-300 flex items-center gap-3.5 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#1B3C68] to-[#00ACC5]/40 border-[#00ACC5] shadow-[0_0_20px_rgba(0,172,197,0.3)] translate-y-[-2px]'
                    : 'bg-[#0C1322] border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                  isActive ? 'bg-[#00ACC5] text-white shadow-md' : 'bg-white/5 text-slate-400'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-mono-tech text-cyan-400 block font-bold">
                    {cat.badge}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-white block">
                    {cat.name}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Gear Details Showcase */}
        <div className="p-8 sm:p-12 rounded-3xl cinema-glass border border-[#00ACC5]/30 shadow-[0_25px_80px_rgba(0,0,0,0.7)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 mb-8 border-b border-white/10 gap-4">
            <div>
              <span className="text-xs font-mono-tech text-[#00ACC5] uppercase font-bold tracking-widest">
                INVENTAIRE TECHNIQUE DÉTAILLÉ
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {activeGear.name}
              </h3>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-[#00ACC5]/20 text-[#00ACC5] font-mono-tech text-xs font-bold border border-[#00ACC5]/40 self-start sm:self-auto">
              {activeGear.badge}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeGear.items.map((group, idx) => (
              <div 
                key={idx}
                className="p-5 rounded-2xl bg-[#080E1A] border border-white/10 hover:border-[#00ACC5]/40 transition-colors"
              >
                <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#00ACC5]" />
                  <span>{group.category}</span>
                </h4>
                <ul className="space-y-2">
                  {group.specs.map((spec, sIdx) => (
                    <li key={sIdx} className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                      <span className="text-[#00ACC5] font-mono-tech text-[10px] mt-0.5">▸</span>
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Trust Banner */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#00ACC5]" />
              <span>Matériel propriétaire garanti et révisé avant chaque tournage</span>
            </div>
            <span className="font-mono-tech text-cyan-400 text-[11px]">
              DOUBLAGE TECHNIQUE & SÉCURITÉ DE TOURNAGE GARANTIS
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
