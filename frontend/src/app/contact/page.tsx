'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { api } from '@/lib/api';
import { Mail, MapPin, Send, CheckCircle2, Building2 } from 'lucide-react';
import { useSite } from '@/context/SiteContext';

export default function ContactPage() {
  const { t } = useSite();

  const [formData, setFormData] = useState({
    full_name: '',
    company: '',
    email: '',
    phone: '',
    subject: 'Demande de renseignement / Devis',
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
      setErrorMsg(t.contactPage.errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-gray-900 dark:text-white flex flex-col transition-colors duration-300">
      <Navbar />

      <main className="flex-1 pt-32 pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
        
        <div className="mb-12">
          <div className="section-bullet mb-3">{t.contactPage.kicker}</div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 dark:text-white tracking-tight mb-4">
            {t.contactPage.title}
          </h1>
          <p className="text-slate-600 dark:text-slate-200 text-sm sm:text-base max-w-2xl font-normal leading-relaxed">
            {t.contactPage.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
          <div className="space-y-6">
            {/* Siège social */}
            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-[#0B111E] border border-gray-200 dark:border-white/10">
              <div className="w-10 h-10 rounded-full bg-[#00ACC5] text-white flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-base mb-1">{t.contactPage.hqTitle}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-200 leading-relaxed font-normal">
                {t.contactPage.hqAddress}
              </p>
            </div>

            {/* Email */}
            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-[#0B111E] border border-gray-200 dark:border-white/10">
              <div className="w-10 h-10 rounded-full bg-[#00ACC5] text-white flex items-center justify-center mb-4">
                <Mail className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-base mb-1">{t.contactPage.emailTitle}</h3>
              <a href="mailto:contact@fbcom.ma" className="text-xs text-[#00ACC5] hover:underline font-bold">
                contact@fbcom.ma
              </a>
              <p className="text-[11px] text-slate-500 dark:text-slate-300 mt-1 font-medium">{t.contactPage.emailSub}</p>
            </div>

            {/* Identité légale */}
            <div className="p-6 rounded-2xl bg-gray-50 dark:bg-[#0B111E] border border-gray-200 dark:border-white/10">
              <div className="w-10 h-10 rounded-full bg-[#00ACC5] text-white flex items-center justify-center mb-4">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-base mb-1">{t.contactPage.legalTitle}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-200 leading-relaxed font-normal">
                {t.contactPage.legalDesc}
              </p>
              <div className="mt-2 text-xs italic text-[#00ACC5] font-semibold">
                {t.contactPage.legalSlogan}
              </div>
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

          <div className="lg:col-span-2 p-8 sm:p-10 rounded-3xl bg-gray-50 dark:bg-[#0B111E] border border-gray-200 dark:border-white/10">
            {submitted ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#00ACC5] text-white flex items-center justify-center mx-auto shadow-[0_0_25px_#00ACC5]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{t.contactPage.successTitle}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-200 max-w-md mx-auto font-normal">
                  {t.contactPage.successDesc}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{t.contactPage.formTitle}</h3>

                {errorMsg && (
                  <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-300 text-xs border border-red-200 dark:border-red-800">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 uppercase mb-1">{t.contactPage.formName}</label>
                    <input
                      type="text"
                      required
                      value={formData.full_name}
                      onChange={e => setFormData({ ...formData, full_name: e.target.value })}
                      className="w-full bg-white dark:bg-[#06080F] text-slate-900 dark:text-white border border-gray-300 dark:border-white/15 rounded-xl p-3 text-sm focus:outline-none focus:border-[#00ACC5]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 uppercase mb-1">{t.contactPage.formCompany}</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-white dark:bg-[#06080F] text-slate-900 dark:text-white border border-gray-300 dark:border-white/15 rounded-xl p-3 text-sm focus:outline-none focus:border-[#00ACC5]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 uppercase mb-1">{t.contactPage.formEmail}</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white dark:bg-[#06080F] text-slate-900 dark:text-white border border-gray-300 dark:border-white/15 rounded-xl p-3 text-sm focus:outline-none focus:border-[#00ACC5]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 uppercase mb-1">{t.contactPage.formPhone}</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white dark:bg-[#06080F] text-slate-900 dark:text-white border border-gray-300 dark:border-white/15 rounded-xl p-3 text-sm focus:outline-none focus:border-[#00ACC5]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 uppercase mb-1">{t.contactPage.formSubject}</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={e => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-white dark:bg-[#06080F] text-slate-900 dark:text-white border border-gray-300 dark:border-white/15 rounded-xl p-3 text-sm focus:outline-none focus:border-[#00ACC5]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 uppercase mb-1">{t.contactPage.formMessage}</label>
                  <textarea
                    required
                    rows={4}
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-white dark:bg-[#06080F] text-slate-900 dark:text-white border border-gray-300 dark:border-white/15 rounded-xl p-3 text-sm focus:outline-none focus:border-[#00ACC5] resize-none"
                  />
                </div>

                <button type="submit" disabled={isSubmitting} className="btn-framek-primary mt-2 cursor-pointer">
                  {isSubmitting ? <span>{t.contactPage.formSending}</span> : <><span>{t.contactPage.formSend}</span><Send className="w-4 h-4" /></>}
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
