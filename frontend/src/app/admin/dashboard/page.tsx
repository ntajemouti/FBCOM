'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  BarChart3, PieChart, Users, FileText, Settings, Video, 
  Briefcase, Bell, CheckCircle2, Clock, AlertCircle, 
  Search, Plus, Trash2, Edit3, Eye, ArrowUpRight, LogOut, 
  Phone, Mail, MapPin, Globe, Sparkles, X, Save, RefreshCw, 
  TrendingUp, Layers, Check, ChevronRight, Play, ExternalLink
} from 'lucide-react';
import { api } from '@/lib/api';
import { DashboardStats, QuoteRequest, ContactMessage, Service, Project, Post, SiteSettings, DonutChartItem, MonthlyChartItem } from '@/types';

export default function AdminDashboardPage() {
  const router = useRouter();
  const [token, setToken] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'quotes' | 'services' | 'projects' | 'posts' | 'settings'>('overview');
  
  // Data States
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [quotes, setQuotes] = useState<QuoteRequest[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [settings, setSettings] = useState<SiteSettings>({});
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  
  // UI States
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedQuote, setSelectedQuote] = useState<QuoteRequest | null>(null);
  
  // Modals for CRUD
  const [editingService, setEditingService] = useState<Partial<Service> | null>(null);
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [editingPost, setEditingPost] = useState<Partial<Post> | null>(null);
  const [previewVideoId, setPreviewVideoId] = useState<string | null>(null);

  // Authentication check
  useEffect(() => {
    const savedToken = localStorage.getItem('fbcom_admin_token');
    if (!savedToken) {
      router.push('/admin/login');
      return;
    }
    setToken(savedToken);
    loadAllData(savedToken);
  }, []);

  const showNotification = (text: string, type: 'success' | 'error' = 'success') => {
    setFeedbackMessage({ text, type });
    setTimeout(() => setFeedbackMessage(null), 4000);
  };

  const loadAllData = async (authToken: string) => {
    setIsLoading(true);
    try {
      const [statsData, quotesData, servicesData, projectsData, postsData, settingsData, messagesData] = await Promise.all([
        api.getAdminStats(authToken),
        api.getAdminQuotes(authToken),
        api.getServices(),
        api.getProjects(),
        api.getPosts(),
        api.getSettings(),
        api.getAdminMessages(authToken)
      ]);

      setStats(statsData);
      setQuotes(quotesData);
      setServices(servicesData);
      setProjects(projectsData);
      setPosts(postsData);
      setSettings(settingsData);
      setMessages(messagesData);
    } catch (e) {
      console.error('Error loading data', e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('fbcom_admin_token');
    localStorage.removeItem('fbcom_admin_user');
    router.push('/admin/login');
  };

  // --- QUOTES HANDLERS ---
  const handleUpdateStatus = async (id: number, status: string) => {
    if (!token) return;
    try {
      await api.updateQuoteStatus(token, id, status);
      setQuotes(prev => prev.map(q => q.id === id ? { ...q, status: status as any } : q));
      if (selectedQuote && selectedQuote.id === id) {
        setSelectedQuote(prev => prev ? { ...prev, status: status as any } : null);
      }
      showNotification('Statut du devis mis à jour avec succès !');
    } catch (e) {
      showNotification('Erreur lors de la mise à jour du statut', 'error');
    }
  };

  const handleDeleteQuote = async (id: number) => {
    if (!token || !confirm('Confirmer la suppression de cette demande de devis ?')) return;
    try {
      await api.deleteQuote(token, id);
      setQuotes(prev => prev.filter(q => q.id !== id));
      if (selectedQuote?.id === id) setSelectedQuote(null);
      showNotification('Devis supprimé');
    } catch (e) {
      showNotification('Erreur suppression devis', 'error');
    }
  };

  // --- SERVICES CRUD HANDLERS ---
  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !editingService) return;
    try {
      setIsSaving(true);
      if (editingService.id) {
        const updated = await api.updateService(token, editingService.id, editingService);
        setServices(prev => prev.map(s => s.id === updated.id ? updated : s));
        showNotification('Service mis à jour avec succès');
      } else {
        const created = await api.createService(token, editingService);
        setServices(prev => [...prev, created]);
        showNotification('Nouveau service ajouté au site');
      }
      setEditingService(null);
    } catch (e) {
      showNotification('Erreur enregistrement service', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteService = async (id: number) => {
    if (!token || !confirm('Supprimer définitivement ce service ?')) return;
    try {
      await api.deleteService(token, id);
      setServices(prev => prev.filter(s => s.id !== id));
      showNotification('Service supprimé');
    } catch (e) {
      showNotification('Erreur suppression service', 'error');
    }
  };

  // --- PROJECTS / REEL HANDLERS ---
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !editingProject) return;
    try {
      setIsSaving(true);
      if (editingProject.id) {
        const updated = await api.updateProject(token, editingProject.id, editingProject);
        setProjects(prev => prev.map(p => p.id === updated.id ? updated : p));
        showNotification('Projet mis à jour avec succès');
      } else {
        const created = await api.createProject(token, editingProject);
        setProjects(prev => [created, ...prev]);
        showNotification('Nouveau projet ajouté au portfolio');
      }
      setEditingProject(null);
    } catch (e) {
      showNotification('Erreur enregistrement projet', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeleteProject = async (id: number) => {
    if (!token || !confirm('Supprimer ce projet ?')) return;
    try {
      await api.deleteProject(token, id);
      setProjects(prev => prev.filter(p => p.id !== id));
      showNotification('Projet supprimé');
    } catch (e) {
      showNotification('Erreur suppression projet', 'error');
    }
  };

  const handleSetAsHeroVideo = async (youtubeId: string, title: string) => {
    if (!token) return;
    try {
      await api.updateSettings(token, {
        hero_video_id: youtubeId,
        hero_video_title: title
      });
      setSettings(prev => ({ ...prev, hero_video_id: youtubeId, hero_video_title: title }));
      showNotification(`La vidéo Hero du site a été mise à jour : ${title}`);
    } catch (e) {
      showNotification('Erreur mise à jour vidéo Hero', 'error');
    }
  };

  // --- POSTS CRUD HANDLERS ---
  const handleSavePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !editingPost) return;
    try {
      setIsSaving(true);
      if (editingPost.id) {
        const updated = await api.updatePost(token, editingPost.id, editingPost);
        setPosts(prev => prev.map(p => p.id === updated.id ? updated : p));
        showNotification('Annonce mise à jour');
      } else {
        const created = await api.createPost(token, editingPost);
        setPosts(prev => [created, ...prev]);
        showNotification('Nouvelle annonce publiée sur le site');
      }
      setEditingPost(null);
    } catch (e) {
      showNotification('Erreur enregistrement annonce', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleDeletePost = async (id: number) => {
    if (!token || !confirm('Supprimer cette annonce ?')) return;
    try {
      await api.deletePost(token, id);
      setPosts(prev => prev.filter(p => p.id !== id));
      showNotification('Annonce supprimée');
    } catch (e) {
      showNotification('Erreur suppression annonce', 'error');
    }
  };

  // --- SETTINGS HANDLER ---
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    try {
      setIsSaving(true);
      await api.updateSettings(token, settings);
      showNotification('Coordonnées et paramètres du site mis à jour en direct !');
    } catch (e) {
      showNotification('Erreur enregistrement des paramètres', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  // --- HELPER FOR CHARTS ---
  const maxMonthlyVal = stats?.monthly_quotes_chart 
    ? Math.max(...stats.monthly_quotes_chart.map(m => m.devis))
    : 20;

  const totalDonutServices = stats?.services_donut_chart
    ? stats.services_donut_chart.reduce((acc, curr) => acc + curr.value, 0)
    : 56;

  const totalDonutStatus = stats?.status_donut_chart
    ? stats.status_donut_chart.reduce((acc, curr) => acc + curr.value, 0)
    : 18;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-950 text-white flex items-center justify-center">
        <div className="text-center">
          <RefreshCw className="w-10 h-10 text-[#00ACC5] animate-spin mx-auto mb-4" />
          <p className="text-sm font-semibold tracking-wider uppercase text-neutral-400">
            Chargement de la plateforme d'administration FBCOM...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0D14] text-slate-100 flex flex-col font-sans">
      
      {/* 1. TOP EXECUTIVE NAVBAR */}
      <header className="sticky top-0 z-40 bg-[#0F1420]/90 backdrop-blur-xl border-b border-slate-800/80 px-4 sm:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#00ACC5] to-[#1B3C67] flex items-center justify-center text-white font-black text-lg shadow-[0_0_15px_rgba(0,172,197,0.5)]">
                F
              </div>
              <div>
                <span className="font-extrabold text-lg text-white tracking-wider block leading-none">
                  FBCOM <span className="text-[#00ACC5] text-xs font-bold uppercase tracking-widest ml-1">OS</span>
                </span>
                <span className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
                  Plateforme d'Administration Globale
                </span>
              </div>
            </Link>
          </div>

          {/* Quick Actions & Live Badges */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition-all border border-slate-700"
            >
              <span>Voir le site public</span>
              <ExternalLink className="w-3 h-3 text-[#00ACC5]" />
            </Link>

            <div className="h-4 w-px bg-slate-800 hidden md:block" />

            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Système en ligne</span>
            </div>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-bold transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      {/* NOTIFICATION TOAST */}
      {feedbackMessage && (
        <div className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl backdrop-blur-xl border transition-all animate-bounce ${
          feedbackMessage.type === 'success'
            ? 'bg-emerald-950/90 text-emerald-200 border-emerald-700'
            : 'bg-red-950/90 text-red-200 border-red-700'
        }`}>
          {feedbackMessage.type === 'success' ? <CheckCircle2 className="w-5 h-5 text-emerald-400" /> : <AlertCircle className="w-5 h-5 text-red-400" />}
          <span className="text-xs sm:text-sm font-semibold">{feedbackMessage.text}</span>
        </div>
      )}

      {/* 2. NAVIGATION TABS */}
      <div className="bg-[#0F1420]/50 border-b border-slate-800/60 sticky top-[61px] z-30 backdrop-blur-md px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex overflow-x-auto no-scrollbar gap-1 py-2">
          <button
            onClick={() => setActiveTab('overview')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
              activeTab === 'overview'
                ? 'bg-[#00ACC5] text-white shadow-[0_0_15px_rgba(0,172,197,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>1. Statistiques & Graphiques</span>
          </button>

          <button
            onClick={() => setActiveTab('quotes')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
              activeTab === 'quotes'
                ? 'bg-[#00ACC5] text-white shadow-[0_0_15px_rgba(0,172,197,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>2. Devis & Prospects ({quotes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('services')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
              activeTab === 'services'
                ? 'bg-[#00ACC5] text-white shadow-[0_0_15px_rgba(0,172,197,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>3. Services du Site ({services.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
              activeTab === 'projects'
                ? 'bg-[#00ACC5] text-white shadow-[0_0_15px_rgba(0,172,197,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span>4. Vidéos & Projets ({projects.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('posts')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
              activeTab === 'posts'
                ? 'bg-[#00ACC5] text-white shadow-[0_0_15px_rgba(0,172,197,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Bell className="w-3.5 h-3.5" />
            <span>5. Annonces & Actualités ({posts.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
              activeTab === 'settings'
                ? 'bg-[#00ACC5] text-white shadow-[0_0_15px_rgba(0,172,197,0.4)]'
                : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            <Settings className="w-3.5 h-3.5" />
            <span>6. Coordonnées & Hero Vidéo</span>
          </button>
        </div>
      </div>

      {/* 3. MAIN DASHBOARD CONTENT */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-8">
        
        {/* ========================================================
            TAB 1: VUE D'ENSEMBLE & GRAPHIQUES (« LEVEL AKHOR »)
            ======================================================== */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fade-in">
            
            {/* KPI STAT CARDS */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              <div className="p-5 sm:p-6 rounded-2xl bg-[#0F1420] border border-slate-800/80 relative overflow-hidden group hover:border-[#00ACC5]/50 transition-all">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#00ACC5]/10 rounded-full blur-2xl group-hover:bg-[#00ACC5]/20 transition-all" />
                <div className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2 flex items-center justify-between">
                  <span>Volume d’Affaires Pipeline</span>
                  <TrendingUp className="w-4 h-4 text-[#00ACC5]" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  {stats?.counts.pipeline_dh || '2 950 000 DH'}
                </div>
                <div className="text-[11px] text-emerald-400 mt-2 flex items-center gap-1 font-semibold">
                  <span>+28% ce trimestre</span>
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-[#0F1420] border border-slate-800/80 relative overflow-hidden group hover:border-[#00ACC5]/50 transition-all">
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />
                <div className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2 flex items-center justify-between">
                  <span>Total Devis Enregistrés</span>
                  <FileText className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  {quotes.length} <span className="text-xs font-normal text-slate-400">prospects</span>
                </div>
                <div className="text-[11px] text-blue-400 mt-2 flex items-center gap-1 font-semibold">
                  <span>{quotes.filter(q => q.status === 'NOUVELLE').length} nouveaux à traiter</span>
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-[#0F1420] border border-slate-800/80 relative overflow-hidden group hover:border-[#00ACC5]/50 transition-all">
                <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-all" />
                <div className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2 flex items-center justify-between">
                  <span>Taux de Conversion</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  {stats?.counts.conversion_rate || 66.7}%
                </div>
                <div className="text-[11px] text-slate-400 mt-2 flex items-center gap-1 font-semibold">
                  <span>Devis acceptés ou terminés</span>
                </div>
              </div>

              <div className="p-5 sm:p-6 rounded-2xl bg-[#0F1420] border border-slate-800/80 relative overflow-hidden group hover:border-[#00ACC5]/50 transition-all">
                <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all" />
                <div className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2 flex items-center justify-between">
                  <span>Contenus en Ligne</span>
                  <Layers className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white">
                  {services.length + projects.length + posts.length}
                </div>
                <div className="text-[11px] text-purple-400 mt-2 flex items-center gap-1 font-semibold">
                  <span>{services.length} services • {projects.length} projets</span>
                </div>
              </div>
            </div>

            {/* CHARTS SECTION 1: BAR CHART (A3MIDA) FOR MONTHLY PERFORMANCE */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#0F1420] border border-slate-800/80 shadow-2xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#00ACC5] mb-1">
                    Graphique en Colonnes • Évolution Temporelle
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white">
                    Demandes de Devis & Volume Budgétaire Mensuel (kDH)
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-xs font-semibold">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-[#00ACC5]" />
                    <span>Nombre de Devis</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded bg-[#1B3C67]" />
                    <span>Budget Estimé (kDH)</span>
                  </div>
                </div>
              </div>

              {/* Responsive SVG Bar Chart */}
              <div className="h-64 sm:h-72 w-full flex items-end justify-between gap-3 sm:gap-6 pt-6 pb-2 px-2 sm:px-6 border-b border-slate-800">
                {stats?.monthly_quotes_chart?.map((item, idx) => {
                  const barHeightPercent = Math.max(15, Math.min(100, (item.devis / maxMonthlyVal) * 90));
                  const valHeightPercent = Math.max(10, Math.min(100, (item.valeur_kdh / 900) * 85));

                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center h-full justify-end group relative cursor-pointer">
                      
                      {/* Tooltip on Hover */}
                      <div className="absolute -top-14 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-slate-900 border border-[#00ACC5]/50 text-white text-[11px] font-bold py-1.5 px-3 rounded-xl shadow-2xl pointer-events-none whitespace-nowrap z-20">
                        <div>{item.month} : <strong className="text-[#00ACC5]">{item.devis} Devis</strong></div>
                        <div className="text-slate-300">Volume : {item.valeur_kdh} 000 DH</div>
                      </div>

                      {/* Bar Pair */}
                      <div className="w-full flex items-end justify-center gap-1.5 h-full">
                        {/* Quotes Bar */}
                        <div
                          style={{ height: `${barHeightPercent}%` }}
                          className="w-full max-w-[28px] rounded-t-lg bg-gradient-to-t from-[#00ACC5] to-[#51E1F7] group-hover:brightness-125 transition-all shadow-[0_0_12px_rgba(0,172,197,0.3)] flex items-start justify-center pt-1"
                        >
                          <span className="text-[10px] font-black text-black hidden sm:inline">
                            {item.devis}
                          </span>
                        </div>

                        {/* Value Bar (kDH) */}
                        <div
                          style={{ height: `${valHeightPercent}%` }}
                          className="w-full max-w-[28px] rounded-t-lg bg-gradient-to-t from-[#1B3C67] to-[#3B669F] group-hover:brightness-125 transition-all shadow-md hidden sm:flex items-start justify-center pt-1"
                        >
                          <span className="text-[9px] font-bold text-white/80">
                            {item.valeur_kdh}k
                          </span>
                        </div>
                      </div>

                      {/* Month Label */}
                      <span className="text-[11px] font-bold text-slate-400 mt-3 group-hover:text-[#00ACC5] transition-colors">
                        {item.month}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* CHARTS SECTION 2: DONUT / CIRCULAR CHARTS (MOKHTATAT DA2IRIYA) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* DONUT 1: Répartition par Domaine de Service */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0F1420] border border-slate-800/80 shadow-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-[#00ACC5] mb-1">
                  Graphique Circulaire • Services
                </div>
                <h3 className="text-xl font-black text-white mb-6">
                  Répartition des Demandes par Pôle
                </h3>

                <div className="flex flex-col sm:flex-row items-center gap-8">
                  {/* Donut Visual via SVG */}
                  <div className="relative w-44 h-44 shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      {/* Background circle */}
                      <path
                        className="text-slate-800/60"
                        strokeWidth="3.8"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      {/* Dynamic Slices */}
                      {(() => {
                        let accumulated = 0;
                        return stats?.services_donut_chart?.map((item, idx) => {
                          const percent = (item.value / totalDonutServices) * 100;
                          const strokeDash = `${percent} ${100 - percent}`;
                          const strokeOffset = -accumulated;
                          accumulated += percent;

                          return (
                            <path
                              key={idx}
                              stroke={item.color}
                              strokeWidth="3.8"
                              strokeDasharray={strokeDash}
                              strokeDashoffset={strokeOffset}
                              strokeLinecap="round"
                              fill="none"
                              className="transition-all duration-700 hover:opacity-80"
                            />
                          );
                        });
                      })()}
                    </svg>

                    {/* Center Text */}
                    <div className="absolute text-center select-none">
                      <div className="text-2xl font-black text-white">{totalDonutServices}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Demandes</div>
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="space-y-3 w-full">
                    {stats?.services_donut_chart?.map((item, idx) => {
                      const percent = Math.round((item.value / totalDonutServices) * 100);
                      return (
                        <div key={idx} className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-900/60 border border-slate-800/50">
                          <div className="flex items-center gap-2.5">
                            <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                            <span className="font-semibold text-slate-200">{item.name}</span>
                          </div>
                          <div className="flex items-center gap-2 font-bold">
                            <span className="text-white">{item.value}</span>
                            <span className="text-slate-400 text-[11px]">({percent}%)</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* DONUT 2: Répartition par Statut des Devis */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0F1420] border border-slate-800/80 shadow-2xl">
                <div className="text-xs font-bold uppercase tracking-wider text-[#00ACC5] mb-1">
                  Graphique Circulaire • Pipeline Commercial
                </div>
                <h3 className="text-xl font-black text-white mb-6">
                  Statut des Prospects & Conversion
                </h3>

                <div className="flex flex-col sm:flex-row items-center gap-8">
                  {/* Donut Visual */}
                  <div className="relative w-44 h-44 shrink-0 flex items-center justify-center">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <path
                        className="text-slate-800/60"
                        strokeWidth="3.8"
                        stroke="currentColor"
                        fill="none"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      {(() => {
                        let accumulated = 0;
                        return stats?.status_donut_chart?.map((item, idx) => {
                          const percent = (item.value / totalDonutStatus) * 100;
                          const strokeDash = `${percent} ${100 - percent}`;
                          const strokeOffset = -accumulated;
                          accumulated += percent;

                          return (
                            <path
                              key={idx}
                              stroke={item.color}
                              strokeWidth="3.8"
                              strokeDasharray={strokeDash}
                              strokeDashoffset={strokeOffset}
                              strokeLinecap="round"
                              fill="none"
                              className="transition-all duration-700 hover:opacity-80"
                            />
                          );
                        });
                      })()}
                    </svg>

                    <div className="absolute text-center select-none">
                      <div className="text-2xl font-black text-white">{totalDonutStatus}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Prospects</div>
                    </div>
                  </div>

                  {/* Legend */}
                  <div className="space-y-2.5 w-full">
                    {stats?.status_donut_chart?.map((item, idx) => {
                      const percent = Math.round((item.value / totalDonutStatus) * 100);
                      return (
                        <div key={idx} className="flex items-center justify-between text-xs p-2 rounded-xl bg-slate-900/60 border border-slate-800/50">
                          <div className="flex items-center gap-2.5">
                            <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                            <span className="font-semibold text-slate-200">{item.label}</span>
                          </div>
                          <div className="flex items-center gap-2 font-bold">
                            <span className="text-white">{item.value}</span>
                            <span className="text-slate-400 text-[11px]">({percent}%)</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

            </div>

            {/* QUICK CONTROLS BAR TO JUMP TO OTHER SECTIONS */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-[#0F1420] via-slate-900 to-[#0F1420] border border-[#00ACC5]/30 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#00ACC5]/20 text-[#00ACC5] flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Contrôle direct sur les contenus du site</h4>
                  <p className="text-xs text-slate-400">Ajoutez des projets, modifiez les tarifs et gérez les coordonnées en 1 clic.</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <button onClick={() => setActiveTab('quotes')} className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-all">
                  Gérer les devis
                </button>
                <button onClick={() => { setActiveTab('projects'); setEditingProject({}); }} className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-all">
                  + Ajouter un projet
                </button>
                <button onClick={() => setActiveTab('settings')} className="px-4 py-2 rounded-xl bg-[#00ACC5] hover:bg-[#1B3C67] text-xs font-bold text-white transition-all shadow-[0_0_15px_rgba(0,172,197,0.4)]">
                  Modifier Coordonnées & Vidéo
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ========================================================
            TAB 2: GESTION DES DEVIS & PROSPECTS
            ======================================================== */}
        {activeTab === 'quotes' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-white">Demandes de Devis Client ({quotes.length})</h2>
                <p className="text-xs text-slate-400">Consultez, filtrez et mettez à jour le statut de vos devis en temps réel.</p>
              </div>

              {/* Search input */}
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Rechercher par nom, email..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0F1420] border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-[#00ACC5]"
                />
              </div>
            </div>

            {/* Quotes Table */}
            <div className="bg-[#0F1420] rounded-3xl border border-slate-800/80 overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900/80 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
                    <tr>
                      <th className="py-4 px-6">Référence</th>
                      <th className="py-4 px-6">Client / Entreprise</th>
                      <th className="py-4 px-6">Domaine</th>
                      <th className="py-4 px-6">Budget</th>
                      <th className="py-4 px-6">Date</th>
                      <th className="py-4 px-6">Statut</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {quotes
                      .filter(q => q.client_name.toLowerCase().includes(searchTerm.toLowerCase()) || q.reference.toLowerCase().includes(searchTerm.toLowerCase()))
                      .map((q) => (
                        <tr key={q.id} className="hover:bg-slate-800/30 transition-colors">
                          <td className="py-4 px-6 font-mono font-bold text-[#00ACC5]">
                            {q.reference}
                          </td>
                          <td className="py-4 px-6">
                            <div className="font-bold text-white">{q.client_name}</div>
                            <div className="text-[11px] text-slate-400">{q.company || q.email}</div>
                          </td>
                          <td className="py-4 px-6">
                            <span className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-200 font-semibold text-[10px]">
                              {q.service_type}
                            </span>
                          </td>
                          <td className="py-4 px-6 font-semibold text-slate-200">
                            {q.budget_range || 'Non spécifié'}
                          </td>
                          <td className="py-4 px-6 text-slate-400 text-[11px]">
                            {new Date(q.created_at).toLocaleDateString('fr-FR')}
                          </td>
                          <td className="py-4 px-6">
                            <select
                              value={q.status}
                              onChange={(e) => handleUpdateStatus(q.id, e.target.value)}
                              className="bg-slate-900 text-xs rounded-lg px-2.5 py-1.5 border border-slate-700 font-semibold focus:outline-none focus:border-[#00ACC5]"
                            >
                              <option value="NOUVELLE">Nouvelle</option>
                              <option value="EN_ETUDE">En étude</option>
                              <option value="CONTACTEE">Contactée</option>
                              <option value="ACCEPTEE">Acceptée</option>
                              <option value="REFUSEE">Refusée</option>
                              <option value="TERMINEE">Terminée</option>
                            </select>
                          </td>
                          <td className="py-4 px-6 text-right space-x-2">
                            <button
                              onClick={() => setSelectedQuote(q)}
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-[#00ACC5] text-slate-300 hover:text-white transition-all"
                              title="Voir les détails"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteQuote(q.id)}
                              className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-300 hover:text-white transition-all"
                              title="Supprimer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 3: GESTION DES SERVICES DU SITE
            ======================================================== */}
        {activeTab === 'services' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-white">Pôles d'Expertise & Services ({services.length})</h2>
                <p className="text-xs text-slate-400">Gérez les 4 pôles affichés sur le site, leurs descriptions et livrables.</p>
              </div>
              <button
                onClick={() => setEditingService({
                  title: '',
                  category_name: 'Audiovisuel',
                  tagline: '',
                  description: '',
                  deliverables: ['Livrable 1', 'Livrable 2'],
                  is_active: true
                })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00ACC5] hover:bg-[#1B3C67] text-white text-xs font-bold transition-all shadow-[0_0_15px_rgba(0,172,197,0.4)]"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter un Service</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((s) => (
                <div key={s.id} className="p-6 rounded-3xl bg-[#0F1420] border border-slate-800/80 flex flex-col justify-between hover:border-[#00ACC5]/40 transition-all shadow-xl">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 rounded-full bg-[#00ACC5]/20 text-[#00ACC5] text-[10px] font-bold uppercase tracking-wider">
                        {s.category_name}
                      </span>
                      <span className="text-xs text-slate-500 font-mono">Ordre: {s.order || s.id}</span>
                    </div>
                    <h3 className="text-lg font-black text-white mb-1">{s.title}</h3>
                    <p className="text-xs text-[#00ACC5] font-semibold mb-3">{s.tagline}</p>
                    <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed mb-4">{s.description}</p>
                    
                    {/* Deliverables tags */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {s.deliverables?.map((d, i) => (
                        <span key={i} className="px-2.5 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-[10px] text-slate-300">
                          ✓ {d}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> En ligne
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setEditingService(s)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-[#00ACC5] text-xs font-bold text-white transition-all flex items-center gap-1.5"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Modifier</span>
                      </button>
                      <button
                        onClick={() => handleDeleteService(s.id)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-400 hover:text-white transition-all"
                        title="Supprimer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 4: GESTION DES VIDÉOS & PROJETS (PORTFOLIO & HERO)
            ======================================================== */}
        {activeTab === 'projects' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-white">Productions, Réalisations & Vidéos ({projects.length})</h2>
                <p className="text-xs text-slate-400">Contrôlez les vidéos réelles du site et choisissez celle qui tourne dans le Hero.</p>
              </div>
              <button
                onClick={() => setEditingProject({
                  title: '',
                  client: 'Client FBCOM',
                  year: '2026',
                  category: 'Production Audiovisuelle',
                  description: '',
                  video_url: 'https://www.youtube.com/watch?v=KoRJ7JxoUMc',
                  cover_image: '',
                  is_published: true
                })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00ACC5] hover:bg-[#1B3C67] text-white text-xs font-bold transition-all shadow-[0_0_15px_rgba(0,172,197,0.4)]"
              >
                <Plus className="w-4 h-4" />
                <span>Ajouter un Projet Vidéo</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((p) => {
                const ytMatch = p.video_url?.match(/(?:v=|embed\/|youtu\.be\/)([A-Za-z0-9_-]{11})/);
                const ytId = ytMatch ? ytMatch[1] : 'KoRJ7JxoUMc';
                const isHeroVideo = settings.hero_video_id === ytId;

                return (
                  <div key={p.id} className="rounded-3xl bg-[#0F1420] border border-slate-800/80 overflow-hidden flex flex-col justify-between group hover:border-[#00ACC5]/50 transition-all shadow-xl">
                    <div className="relative h-48 w-full bg-black">
                      <img
                        src={p.cover_image || `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <button
                        onClick={() => setPreviewVideoId(ytId)}
                        className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition-all"
                      >
                        <div className="w-12 h-12 rounded-full bg-[#00ACC5] text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-white ml-0.5" />
                        </div>
                      </button>

                      {isHeroVideo && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#00ACC5] text-white text-[10px] font-black uppercase tracking-wider shadow-lg flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Vidéo Actuelle du Hero
                        </span>
                      )}

                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md text-white text-[10px] font-bold">
                        {p.year}
                      </span>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#00ACC5] block mb-1">
                          {p.category} • {p.client}
                        </span>
                        <h3 className="text-sm font-bold text-white mb-2 leading-snug line-clamp-2">
                          {p.title}
                        </h3>
                        <p className="text-xs text-slate-400 line-clamp-2 mb-4">
                          {p.description}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                        <button
                          onClick={() => handleSetAsHeroVideo(ytId, p.title)}
                          disabled={isHeroVideo}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all ${
                            isHeroVideo
                              ? 'bg-emerald-500/20 text-emerald-400 cursor-default'
                              : 'bg-slate-800 hover:bg-[#00ACC5] text-white'
                          }`}
                        >
                          {isHeroVideo ? '✓ Vidéo Hero Active' : 'Placer en Hero'}
                        </button>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => setEditingProject(p)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-[#00ACC5] text-white transition-all"
                            title="Modifier"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteProject(p.id)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-400 hover:text-white transition-all"
                            title="Supprimer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================
            TAB 5: GESTION DES ANNONCES & ACTUALITÉS
            ======================================================== */}
        {activeTab === 'posts' && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-white">Annonces & Actualités de l'Agence ({posts.length})</h2>
                <p className="text-xs text-slate-400">Publiez des annonces d'événements, récompenses et communiqués officiels FBCOM.</p>
              </div>
              <button
                onClick={() => setEditingPost({
                  title: '',
                  category: 'Actualités',
                  excerpt: '',
                  content: '',
                  status: 'PUBLISHED'
                })}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00ACC5] hover:bg-[#1B3C67] text-white text-xs font-bold transition-all shadow-[0_0_15px_rgba(0,172,197,0.4)]"
              >
                <Plus className="w-4 h-4" />
                <span>Créer une Annonce</span>
              </button>
            </div>

            {posts.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-[#0F1420] border border-slate-800">
                <Bell className="w-10 h-10 text-slate-600 mx-auto mb-3" />
                <p className="text-sm text-slate-400 font-semibold">Aucune annonce publiée pour le moment.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {posts.map((post) => (
                  <div key={post.id} className="p-6 rounded-3xl bg-[#0F1420] border border-slate-800/80 flex flex-col justify-between shadow-xl">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="px-2.5 py-1 rounded-md bg-[#00ACC5]/20 text-[#00ACC5] text-[10px] font-bold uppercase">
                          {post.category}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {new Date(post.created_at).toLocaleDateString('fr-FR')}
                        </span>
                      </div>
                      <h3 className="text-base font-black text-white mb-2">{post.title}</h3>
                      <p className="text-xs text-slate-400 mb-4 line-clamp-3">{post.excerpt || post.content}</p>
                    </div>

                    <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                      <span className="text-[11px] text-emerald-400 font-semibold">● Publiée</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setEditingPost(post)}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-[#00ACC5] text-xs font-bold text-white transition-all flex items-center gap-1.5"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Modifier</span>
                        </button>
                        <button
                          onClick={() => handleDeletePost(post.id)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-red-600 text-slate-400 hover:text-white transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================
            TAB 6: COORDONNÉES D'ENTREPRISE & PARAMÈTRES DU SITE
            ======================================================== */}
        {activeTab === 'settings' && (
          <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
            <div>
              <h2 className="text-2xl font-black text-white">Coordonnées de l’Entreprise & Réglages Globaux</h2>
              <p className="text-xs text-slate-400">
                Tout ce que vous modifiez ici s'applique immédiatement sur le site public de FBCOM (Navbar, Footer, Hero, Contact).
              </p>
            </div>

            <form onSubmit={handleSaveSettings} className="p-8 rounded-3xl bg-[#0F1420] border border-slate-800/80 shadow-2xl space-y-6">
              
              {/* Vidéo Hero ID */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-[#00ACC5]/40 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00ACC5]">
                  <Video className="w-4 h-4" />
                  <span>Vidéo Principale du Hero (YouTube ID)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-300 font-semibold block mb-1">Identifiant Vidéo YouTube</label>
                    <input
                      type="text"
                      value={settings.hero_video_id || ''}
                      onChange={e => setSettings({ ...settings, hero_video_id: e.target.value })}
                      placeholder="ex: KoRJ7JxoUMc"
                      className="w-full px-4 py-2.5 rounded-xl bg-black border border-slate-700 text-xs text-white font-mono focus:outline-none focus:border-[#00ACC5]"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-300 font-semibold block mb-1">Titre de la Vidéo</label>
                    <input
                      type="text"
                      value={settings.hero_video_title || ''}
                      onChange={e => setSettings({ ...settings, hero_video_title: e.target.value })}
                      placeholder="ex: FBCOM AD REEL"
                      className="w-full px-4 py-2.5 rounded-xl bg-black border border-slate-700 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
                    />
                  </div>
                </div>
              </div>

              {/* Coordonnées de Contact Direct */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1.5 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#00ACC5]" />
                    <span>Numéro de Téléphone Officiel</span>
                  </label>
                  <input
                    type="text"
                    value={settings.phone || ''}
                    onChange={e => setSettings({ ...settings, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1.5 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#00ACC5]" />
                    <span>Email de Contact Professionnel</span>
                  </label>
                  <input
                    type="email"
                    value={settings.email || ''}
                    onChange={e => setSettings({ ...settings, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1.5 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Numéro WhatsApp Direct</span>
                  </label>
                  <input
                    type="text"
                    value={settings.whatsapp || ''}
                    onChange={e => setSettings({ ...settings, whatsapp: e.target.value })}
                    placeholder="+212 6..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-300 font-semibold block mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#00ACC5]" />
                    <span>Adresse du Siège</span>
                  </label>
                  <input
                    type="text"
                    value={settings.address || ''}
                    onChange={e => setSettings({ ...settings, address: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
                  />
                </div>
              </div>

              {/* Réseaux Sociaux */}
              <div className="pt-4 border-t border-slate-800 space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Liens Réseaux Sociaux</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">YouTube</label>
                    <input
                      type="text"
                      value={settings.youtube || ''}
                      onChange={e => setSettings({ ...settings, youtube: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Instagram</label>
                    <input
                      type="text"
                      value={settings.instagram || ''}
                      onChange={e => setSettings({ ...settings, instagram: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">LinkedIn</label>
                    <input
                      type="text"
                      value={settings.linkedin || ''}
                      onChange={e => setSettings({ ...settings, linkedin: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Facebook</label>
                    <input
                      type="text"
                      value={settings.facebook || ''}
                      onChange={e => setSettings({ ...settings, facebook: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
                    />
                  </div>
                </div>
              </div>

              {/* Submit button */}
              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#00ACC5] hover:bg-[#1B3C67] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(0,172,197,0.4)] disabled:opacity-50"
                >
                  <Save className="w-4 h-4" />
                  <span>{isSaving ? 'Enregistrement...' : 'Enregistrer les Coordonnées'}</span>
                </button>
              </div>

            </form>
          </div>
        )}

      </main>

      {/* ========================================================
          MODAL 1: DÉTAIL D'UN DEVIS
          ======================================================== */}
      {selectedQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-fade-in">
          <div className="bg-[#0F1420] border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 overflow-hidden shadow-2xl relative">
            <button
              onClick={() => setSelectedQuote(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="mb-6">
              <span className="font-mono text-xs text-[#00ACC5] font-bold block mb-1">
                {selectedQuote.reference}
              </span>
              <h3 className="text-xl font-black text-white">{selectedQuote.client_name}</h3>
              <p className="text-xs text-slate-400">{selectedQuote.company || 'Particulier / Professionnel'}</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs mb-6 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div>
                <span className="text-slate-500 block mb-0.5">Email</span>
                <strong className="text-slate-200">{selectedQuote.email}</strong>
              </div>
              <div>
                <span className="text-slate-500 block mb-0.5">Téléphone</span>
                <strong className="text-slate-200">{selectedQuote.phone}</strong>
              </div>
              <div>
                <span className="text-slate-500 block mb-0.5">Domaine demandé</span>
                <strong className="text-[#00ACC5]">{selectedQuote.service_type}</strong>
              </div>
              <div>
                <span className="text-slate-500 block mb-0.5">Budget prévisionnel</span>
                <strong className="text-slate-200">{selectedQuote.budget_range || 'Non précisé'}</strong>
              </div>
            </div>

            <div className="mb-6">
              <span className="text-xs text-slate-400 font-semibold block mb-2">Description du projet client :</span>
              <p className="text-xs text-slate-200 leading-relaxed p-4 rounded-2xl bg-black/50 border border-slate-800 whitespace-pre-wrap">
                {selectedQuote.description}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Modifier le statut :</span>
                <select
                  value={selectedQuote.status}
                  onChange={(e) => handleUpdateStatus(selectedQuote.id, e.target.value)}
                  className="bg-slate-900 text-xs text-white rounded-lg px-3 py-1.5 border border-slate-700 font-semibold"
                >
                  <option value="NOUVELLE">Nouvelle</option>
                  <option value="EN_ETUDE">En étude</option>
                  <option value="CONTACTEE">Contactée</option>
                  <option value="ACCEPTEE">Acceptée</option>
                  <option value="REFUSEE">Refusée</option>
                  <option value="TERMINEE">Terminée</option>
                </select>
              </div>

              <button
                onClick={() => setSelectedQuote(null)}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-all"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
          MODAL 2: AJOUT / ÉDITION SERVICE
          ======================================================== */}
      {editingService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-fade-in">
          <form onSubmit={handleSaveService} className="bg-[#0F1420] border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative space-y-4">
            <button
              type="button"
              onClick={() => setEditingService(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black text-white">
              {editingService.id ? 'Modifier le Service' : 'Ajouter un Nouveau Service'}
            </h3>

            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Titre du service</label>
              <input
                type="text"
                required
                value={editingService.title || ''}
                onChange={e => setEditingService({ ...editingService, title: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
              />
            </div>

            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Catégorie</label>
              <input
                type="text"
                required
                value={editingService.category_name || ''}
                onChange={e => setEditingService({ ...editingService, category_name: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
              />
            </div>

            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Accroche (Tagline)</label>
              <input
                type="text"
                value={editingService.tagline || ''}
                onChange={e => setEditingService({ ...editingService, tagline: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
              />
            </div>

            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Description</label>
              <textarea
                required
                rows={3}
                value={editingService.description || ''}
                onChange={e => setEditingService({ ...editingService, description: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-xs text-slate-300 font-bold"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-6 py-2 rounded-xl bg-[#00ACC5] text-xs text-white font-bold"
              >
                {isSaving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ========================================================
          MODAL 3: AJOUT / ÉDITION PROJET & VIDÉO
          ======================================================== */}
      {editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-fade-in">
          <form onSubmit={handleSaveProject} className="bg-[#0F1420] border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative space-y-4">
            <button
              type="button"
              onClick={() => setEditingProject(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black text-white">
              {editingProject.id ? 'Modifier la Réalisation' : 'Ajouter une Réalisation'}
            </h3>

            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Titre de la production</label>
              <input
                type="text"
                required
                value={editingProject.title || ''}
                onChange={e => setEditingProject({ ...editingProject, title: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-300 font-semibold block mb-1">Client</label>
                <input
                  type="text"
                  required
                  value={editingProject.client || ''}
                  onChange={e => setEditingProject({ ...editingProject, client: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
                />
              </div>
              <div>
                <label className="text-xs text-slate-300 font-semibold block mb-1">Catégorie</label>
                <input
                  type="text"
                  required
                  value={editingProject.category || ''}
                  onChange={e => setEditingProject({ ...editingProject, category: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">URL Vidéo YouTube ou Identifiant</label>
              <input
                type="text"
                required
                value={editingProject.video_url || ''}
                onChange={e => setEditingProject({ ...editingProject, video_url: e.target.value })}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
              />
            </div>

            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Description</label>
              <textarea
                required
                rows={3}
                value={editingProject.description || ''}
                onChange={e => setEditingProject({ ...editingProject, description: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-xs text-slate-300 font-bold"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-6 py-2 rounded-xl bg-[#00ACC5] text-xs text-white font-bold"
              >
                {isSaving ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ========================================================
          MODAL 4: AJOUT / ÉDITION ANNONCE
          ======================================================== */}
      {editingPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md animate-fade-in">
          <form onSubmit={handleSavePost} className="bg-[#0F1420] border border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative space-y-4">
            <button
              type="button"
              onClick={() => setEditingPost(null)}
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-slate-800 text-slate-400 hover:text-white flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black text-white">
              {editingPost.id ? 'Modifier l’Annonce' : 'Publier une Nouvelle Annonce'}
            </h3>

            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Titre</label>
              <input
                type="text"
                required
                value={editingPost.title || ''}
                onChange={e => setEditingPost({ ...editingPost, title: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
              />
            </div>

            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Catégorie</label>
              <input
                type="text"
                required
                value={editingPost.category || ''}
                onChange={e => setEditingPost({ ...editingPost, category: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
              />
            </div>

            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">Contenu / Message</label>
              <textarea
                required
                rows={4}
                value={editingPost.content || ''}
                onChange={e => setEditingPost({ ...editingPost, content: e.target.value })}
                className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:outline-none focus:border-[#00ACC5]"
              />
            </div>

            <div className="flex justify-end gap-2 pt-3">
              <button
                type="button"
                onClick={() => setEditingPost(null)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-xs text-slate-300 font-bold"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="px-6 py-2 rounded-xl bg-[#00ACC5] text-xs text-white font-bold"
              >
                {isSaving ? 'Enregistrement...' : 'Publier'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ========================================================
          MODAL 5: LECTEUR VIDÉO LIVE DE TEST
          ======================================================== */}
      {previewVideoId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl animate-fade-in">
          <div className="relative w-full max-w-4xl bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl border border-neutral-700">
            <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00ACC5]">Prévisualisation Vidéo</span>
              <button
                onClick={() => setPreviewVideoId(null)}
                className="w-8 h-8 rounded-full bg-neutral-800 hover:bg-[#00ACC5] text-white flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-video w-full bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${previewVideoId}?autoplay=1&rel=0`}
                className="w-full h-full"
                allowFullScreen
                allow="autoplay; encrypted-media; picture-in-picture"
              />
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
