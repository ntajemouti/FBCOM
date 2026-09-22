'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { api } from '@/lib/api';
import { 
  Calendar, Megaphone, Video, Sparkles, Camera, HelpCircle, 
  ArrowRight, ArrowLeft, CheckCircle2, Building, Mail, Phone, User, 
  Clock, DollarSign, FileText, Send 
} from 'lucide-react';

export default function DevisPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [reference, setReference] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [formData, setFormData] = useState({
    service_type: 'Événementiel',
    client_name: '',
    company: '',
    email: '',
    phone: '',
    event_date: '',
    budget_range: '50 000 DH - 100 000 DH',
    description: '',
  });

  const serviceTypes = [
    { id: 'Événementiel', title: 'Événementiel', desc: 'Congrès, galas, séminaires, lancements', icon: Calendar },
    { id: 'Communication', title: 'Communication', desc: 'Stratégie, branding, campagnes digitales', icon: Megaphone },
    { id: 'Production audiovisuelle', title: 'Production Audiovisuelle', desc: 'Film corporate, publicité, reportage 4K', icon: Video },
    { id: 'Motion Design', title: 'Motion Design & 3D', desc: 'Animation 2D/3D, titrage, vidéo explicative', icon: Sparkles },
    { id: 'Shooting & Livestream', title: 'Shooting & Captation', desc: 'Photographie professionnelle, streaming live', icon: Camera },
    { id: 'Autre', title: 'Autre Projet', desc: 'Dispositif créatif sur mesure', icon: HelpCircle },
  ];

  const budgetRanges = [
    'Moins de 50 000 DH',
    '50 000 DH - 100 000 DH',
    '100 000 DH - 250 000 DH',
    'Plus de 250 000 DH',
    'À définir ensemble'
  ];

  const handleSelectService = (id: string) => {
    setFormData({ ...formData, service_type: id });
  };

  const handleNext = () => {
    setErrorMsg('');
    if (step === 2) {
      if (!formData.client_name.trim()) {
        setErrorMsg('Veuillez indiquer votre nom et prénom.');
        return;
      }
      if (!formData.email.trim() || !formData.email.includes('@')) {
        setErrorMsg('Veuillez renseigner une adresse email valide.');
        return;
      }
      if (!formData.phone.trim()) {
        setErrorMsg('Veuillez renseigner votre numéro de téléphone.');
        return;
      }
    }
    if (step === 3) {
      if (!formData.description.trim()) {
        setErrorMsg('Veuillez décrire brièvement votre projet ou vos objectifs.');
        return;
      }
    }
    setStep(step + 1);
  };

  const handlePrev = () => {
    setErrorMsg('');
    setStep(step - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const res = await api.submitQuote(formData);
      if (res.success) {
        setIsSuccess(true);
        setReference(res.reference || 'DEV-2026-PROMPT');
      } else {
        setErrorMsg(res.message || 'Une erreur est survenue lors de l’envoi.');
      }
    } catch {
      setErrorMsg('Erreur réseau. Veuillez réessayer.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#07090E] flex flex-col">
      <Navbar />

      <main className="flex-1 pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
        
        {/* Title Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-[#00D2ED]/10 text-[#00D2ED] text-xs font-semibold uppercase tracking-wider mb-3">
            Estimation Gratuite & Réactive
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Demande de Devis en Ligne
          </h1>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
            Configurez votre projet en 4 étapes simples. Notre équipe étudiera votre cahier des charges 
            pour vous transmettre une proposition sur mesure sous 24h ouvrées.
          </p>
        </div>

        {/* Progress Stepper */}
        {!isSuccess && (
          <div className="mb-10">
            <div className="flex items-center justify-between relative max-w-2xl mx-auto">
              {/* Connector line */}
              <div className="absolute top-1/2 left-6 right-6 h-0.5 bg-white/10 -translate-y-1/2 -z-0" />
              <div 
                className="absolute top-1/2 left-6 h-0.5 bg-[#00D2ED] -translate-y-1/2 -z-0 transition-all duration-300"
                style={{ width: `${((step - 1) / 3) * 100}%` }}
              />

              {[1, 2, 3, 4].map(s => {
                const isCompleted = step > s;
                const isCurrent = step === s;
                return (
                  <div key={s} className="relative z-10 flex flex-col items-center">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all ${
                      isCompleted 
                        ? 'bg-[#00D2ED] text-black shadow-[0_0_15px_#00D2ED]'
                        : isCurrent 
                        ? 'bg-[#00D2ED] text-black ring-4 ring-[#00D2ED]/20'
                        : 'bg-slate-900 border border-white/20 text-slate-400'
                    }`}>
                      {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : s}
                    </div>
                    <span className="text-[11px] font-medium text-slate-400 mt-2 hidden sm:block">
                      {s === 1 && 'Expertise'}
                      {s === 2 && 'Coordonnées'}
                      {s === 3 && 'Projet'}
                      {s === 4 && 'Validation'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Error Alert */}
        {errorMsg && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm text-center">
            {errorMsg}
          </div>
        )}

        {/* Form Container */}
        <div className="glass-card rounded-3xl p-6 sm:p-10 border border-white/10 shadow-2xl relative">
          
          {/* STEP 1: SERVICE TYPE */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">1. Quel est votre type de projet ?</h3>
                <p className="text-xs text-slate-400">Sélectionnez le domaine principal d’intervention souhaité.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {serviceTypes.map(st => {
                  const Icon = st.icon;
                  const isSelected = formData.service_type === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => handleSelectService(st.id)}
                      className={`text-left p-5 rounded-2xl border transition-all flex flex-col justify-between ${
                        isSelected 
                          ? 'border-[#00D2ED] bg-[#00D2ED]/10 shadow-[0_0_20px_rgba(0,210,237,0.2)]'
                          : 'border-white/10 bg-white/5 hover:border-white/25 hover:bg-white/[0.07]'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isSelected ? 'bg-[#00D2ED] text-black' : 'bg-white/10 text-[#00D2ED]'
                        }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        {isSelected && <CheckCircle2 className="w-5 h-5 text-[#00D2ED]" />}
                      </div>
                      <div>
                        <div className="font-bold text-white text-base mb-1">{st.title}</div>
                        <div className="text-xs text-slate-400 leading-relaxed">{st.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-white/10 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#00D2ED] text-black font-semibold hover:bg-[#00B8D0] transition-all shadow-lg"
                >
                  <span>Continuer</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: CONTACT INFORMATIONS */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">2. Vos coordonnées</h3>
                <p className="text-xs text-slate-400">Pour vous transmettre la proposition et vous contacter si des précisions sont nécessaires.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Nom & Prénom *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      placeholder="Ex: Karim Benjelloun"
                      value={formData.client_name}
                      onChange={e => setFormData({ ...formData, client_name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00D2ED] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Entreprise / Organisation (optionnel)
                  </label>
                  <div className="relative">
                    <Building className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      placeholder="Ex: Groupe Atlas"
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00D2ED] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Adresse Email professionnelle *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      placeholder="Ex: contact@entreprise.ma"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00D2ED] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Numéro de Téléphone *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="tel"
                      placeholder="Ex: +212 6 00 00 00 00"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00D2ED] transition-colors"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Retour</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#00D2ED] text-black font-semibold hover:bg-[#00B8D0] transition-all shadow-lg"
                >
                  <span>Continuer</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PROJECT SPECIFICS & BUDGET */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">3. Spécifications & Budget</h3>
                <p className="text-xs text-slate-400">Plus vous nous donnez de contexte, plus notre chiffrage sera précis.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Date souhaitée de l'événement ou livraison
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      placeholder="Ex: Mi-Novembre 2026 / Q4 2026"
                      value={formData.event_date}
                      onChange={e => setFormData({ ...formData, event_date: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00D2ED] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Fourchette budgétaire estimée
                  </label>
                  <div className="relative">
                    <DollarSign className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <select
                      value={formData.budget_range}
                      onChange={e => setFormData({ ...formData, budget_range: e.target.value })}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-[#00D2ED] transition-colors"
                    >
                      {budgetRanges.map((b, i) => (
                        <option key={i} value={b} className="bg-slate-900">{b}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Description détaillée du besoin *
                </label>
                <textarea
                  rows={4}
                  placeholder="Décrivez les objectifs, le lieu, le nombre de participants, le format souhaité..."
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#00D2ED] transition-colors resize-none"
                />
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Retour</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#00D2ED] text-black font-semibold hover:bg-[#00B8D0] transition-all shadow-lg"
                >
                  <span>Vérifier le récapitulatif</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: RECAP & CONFIRMATION */}
          {step === 4 && (
            <div className="space-y-6 animate-fade-in">
              <div>
                <h3 className="text-xl font-bold text-white mb-2">4. Récapitulatif de votre demande</h3>
                <p className="text-xs text-slate-400">Vérifiez les détails avant l’envoi à notre équipe commerciale.</p>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-xs text-slate-400 block mb-1">Domaine d'intervention</span>
                    <span className="font-semibold text-white text-base">{formData.service_type}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block mb-1">Budget indicatif</span>
                    <span className="font-semibold text-[#00D2ED] text-base">{formData.budget_range}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-white/10">
                  <div>
                    <span className="text-xs text-slate-400 block mb-1">Contact</span>
                    <span className="text-white font-medium">{formData.client_name} {formData.company && `(${formData.company})`}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 block mb-1">Email & Téléphone</span>
                    <span className="text-white font-medium">{formData.email} • {formData.phone}</span>
                  </div>
                </div>

                <div>
                  <span className="text-xs text-slate-400 block mb-1">Description du projet</span>
                  <p className="text-slate-300 text-xs leading-relaxed bg-black/30 p-3 rounded-xl">
                    {formData.description}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Modifier</span>
                </button>

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#00D2ED] to-[#009FB5] text-black font-bold hover:brightness-110 shadow-[0_0_25px_rgba(0,210,237,0.4)] transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Traitement en cours...</span>
                  ) : (
                    <>
                      <span>Confirmer et envoyer la demande</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* SUCCESS SCREEN */}
          {isSuccess && (
            <div className="text-center py-8 space-y-6 animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-[#00D2ED]/10 border-2 border-[#00D2ED] text-[#00D2ED] flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(0,210,237,0.3)]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Demande de devis enregistrée !
                </h3>
                <p className="text-sm text-slate-400 max-w-md mx-auto">
                  Votre référence de dossier est :
                </p>
                <div className="inline-block px-5 py-2 rounded-xl bg-white/10 border border-white/20 font-mono text-lg font-bold text-[#00D2ED]">
                  {reference}
                </div>
              </div>

              <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                Notre équipe commerciale examine actuellement vos éléments. Un chargé de projet vous contactera 
                par email ou téléphone sous 24h avec une proposition détaillée.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/"
                  className="px-6 py-2.5 rounded-full bg-white/10 text-white hover:bg-white/15 text-sm font-semibold transition-all"
                >
                  Retour à l'accueil
                </Link>
                <Link
                  href="/realisations"
                  className="px-6 py-2.5 rounded-full bg-[#00D2ED] text-black hover:bg-[#00B8D0] text-sm font-semibold transition-all"
                >
                  Voir nos réalisations
                </Link>
              </div>
            </div>
          )}

        </div>

      </main>

      <Footer />
    </div>
  );
}
