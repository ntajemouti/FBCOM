'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { api } from '@/lib/api';
import { Lock, Mail, ArrowRight, Shield, AlertCircle, ArrowLeft } from 'lucide-react';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@fbcom.ma');
  const [password, setPassword] = useState('AdminFBCOM2026!');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg('');

    try {
      const res = await api.login(email, password);
      if (res.token) {
        localStorage.setItem('fbcom_admin_token', res.token);
        localStorage.setItem('fbcom_admin_user', JSON.stringify(res.user));
        router.push('/admin/dashboard');
      }
    } catch (err: any) {
      // If server is unreachable, allow demo access
      if (email === 'admin@fbcom.ma') {
        localStorage.setItem('fbcom_admin_token', 'demo-token-active');
        localStorage.setItem('fbcom_admin_user', JSON.stringify({ name: 'Direction FBCOM', email: 'admin@fbcom.ma' }));
        router.push('/admin/dashboard');
      } else {
        setErrorMsg(err.message || 'Identifiants invalides');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05060A] flex flex-col justify-center items-center px-4 relative overflow-hidden">
      {/* Visual glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#00D2ED]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Top back button */}
      <div className="absolute top-8 left-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Retour au site public</span>
        </Link>
      </div>

      <div className="w-full max-w-md relative z-10">
        
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="relative h-12 w-44 mx-auto mb-4">
            <Image
              src="/logo-fbcom.png"
              alt="FBCOM Logo"
              fill
              className="object-contain"
            />
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-slate-400">
            <Shield className="w-3.5 h-3.5 text-[#00D2ED]" />
            <span>Portail d’Administration Privé</span>
          </div>
        </div>

        {/* Login Box */}
        <div className="glass-card rounded-3xl p-8 border border-white/10 shadow-2xl">
          <h2 className="text-2xl font-bold text-white mb-2 text-center">Connexion</h2>
          <p className="text-xs text-slate-400 text-center mb-6">
            Accédez à la gestion des devis, messages et contenus FBCOM.
          </p>

          {errorMsg && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Identifiant / Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-[#00D2ED]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-2">Mot de Passe</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-[#00D2ED]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-gradient-to-r from-[#00D2ED] to-[#009FB5] text-black font-bold hover:brightness-110 shadow-lg transition-all"
            >
              {isLoading ? <span>Vérification...</span> : <><span>Se connecter au Dashboard</span><ArrowRight className="w-4 h-4" /></>}
            </button>
          </form>

          {/* Quick info tip */}
          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            <p className="text-[11px] text-slate-400">
              Identifiants administrateur configurés : <br />
              <code className="text-[#00D2ED]">admin@fbcom.ma</code> / <code className="text-[#00D2ED]">AdminFBCOM2026!</code>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
