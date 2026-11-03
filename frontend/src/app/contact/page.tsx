'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { api } from '@/lib/api';
import { 
  Mail, Phone, MapPin, Send, CheckCircle2, 
  Sparkles, MessageSquare 
} from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    full_name: '',
    company: '',
    email: '',
    phone: '',
    subject: 'Production Audiovisuelle',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await api.submitContact(formData);
      if (res.success) setSubmitted(true);
    } catch {
      setErrorMsg('Erreur lors de l’envoi. Veuillez réessayer ou nous joindre sur WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#060911] text-[#E2E8F0] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00ACC5]/15 border border-[#00ACC5]/30 text-[#00ACC5] text-xs font-bold uppercase tracking-wider mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Contact Direct • FBCOM SARL AU</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-4">
            Parlons de Votre Projet
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Notre direction et nos chefs de projets vous accompagnent de la conception à la réalisation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
          
          {/* Left Cards */}
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-[#090F1C] border border-white/10 hover:border-[#00ACC5]/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#00ACC5]/20 text-[#00ACC5] flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base mb-1">Siège & Studio</h3>
              <p className="text-xs text-slate-400 leading-relaxed">Casablanca, Maroc</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#090F1C] border border-white/10 hover:border-[#00ACC5]/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#00ACC5]/20 text-[#00ACC5] flex items-center justify-center mb-4">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base mb-1">Téléphone</h3>
              <p className="text-xs text-slate-400 leading-relaxed">+212 5 22 00 00 00</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#090F1C] border border-white/10 hover:border-[#00ACC5]/40 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-[#00ACC5]/20 text-[#00ACC5] flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base mb-1">Email Officiel</h3>
              <p className="text-xs text-slate-400 leading-relaxed">contact@fbcom.ma</p>
            </div>

            <a
              href="https://wa.me/212661000000"
              target="_blank"
              rel="noopener noreferrer"
              className="p-6 rounded-2xl bg-gradient-to-r from-[#090F1C] to-emerald-950/40 border border-emerald-500/30 hover:border-emerald-400 transition-all flex items-center gap-4 group block"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">WhatsApp Direct</h4>
                <p className="text-xs text-emerald-400">Échange rapide avec un chef de projet</p>
              </div>
            </a>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-2 p-8 sm:p-10 rounded-3xl cinema-glass border border-[#00ACC5]/30">
            {submitted ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#00ACC5] text-white flex items-center justify-center mx-auto shadow-[0_0_25px_#00ACC5]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white">Message Reçu avec Succès !</h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  Merci d’avoir contacté FBCOM. Notre équipe traitera votre demande et reviendra vers vous sous 24h.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-xl font-bold text-white mb-2">Transmettez-nous votre brief ou question</h3>

                {errorMsg && (
                  <div className="p-3 rounded-lg bg-red-950/50 text-red-400 text-xs border border-red-500/30">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-tech text-slate-400 mb-1">Nom Complet *</label>
                    <input
                      type="text"
                      required
                      value={formData.full_name}
                      onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-white/10 text-white text-sm focus:border-[#00ACC5] focus:outline-none transition-colors"
                      placeholder="Ex: Mohammed Alami"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-tech text-slate-400 mb-1">Organisme / Entreprise</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-white/10 text-white text-sm focus:border-[#00ACC5] focus:outline-none transition-colors"
                      placeholder="Ex: Ministère, Entreprise SA..."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-tech text-slate-400 mb-1">Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-white/10 text-white text-sm focus:border-[#00ACC5] focus:outline-none transition-colors"
                      placeholder="m.alami@domaine.ma"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-tech text-slate-400 mb-1">Téléphone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-white/10 text-white text-sm focus:border-[#00ACC5] focus:outline-none transition-colors"
                      placeholder="+212 6 XX XX XX XX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono-tech text-slate-400 mb-1">Domaine d’Intervention Concerne</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-white/10 text-white text-sm focus:border-[#00ACC5] focus:outline-none transition-colors"
                  >
                    <option value="Production Audiovisuelle">Production Audiovisuelle, 3D & Motion Design</option>
                    <option value="Événementiel">Événementiel & Organisation de Manifestations</option>
                    <option value="Stands & Espaces">Aménagement & Équipement de Stands</option>
                    <option value="Communication Institutionnelle">Communication Institutionnelle & Digitale</option>
                    <option value="Design Graphique">Design Graphique & Signalétique Print</option>
                    <option value="Autre Demande">Autre Demande Spécifique</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono-tech text-slate-400 mb-1">Votre Message / Détails du Projet *</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-white/10 text-white text-sm focus:border-[#00ACC5] focus:outline-none transition-colors"
                    placeholder="Décrivez votre besoin, dates de l’événement, objectifs..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-[#00ACC5] hover:bg-[#1B3C68] text-white font-bold text-sm uppercase tracking-wider transition-all duration-300 shadow-[0_0_25px_rgba(0,172,197,0.4)] hover:scale-[1.01] flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  <span>{isSubmitting ? 'Envoi en cours...' : 'Envoyer le Message'}</span>
                </button>
              </form>
            )}
          </div>

        </div>

      </main>

      <Footer />
    </div>
  );
}
