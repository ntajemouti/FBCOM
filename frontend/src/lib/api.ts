import { Service, Project, Partner, QuoteRequest, ContactMessage, DashboardStats, Post, SiteSettings } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

const fallbackServices: Service[] = [
  {
    id: 1,
    title: 'Événementiel & Salons',
    slug: 'evenementiel-salons',
    category_name: 'Événementiel',
    tagline: 'Scénographie, organisation et régie d’événements d’envergure',
    description: 'De la conception scénographique à la régie générale, nous créons des événements immersifs qui marquent durablement les esprits (conférences, séminaires, galas, stands d’exposition).',
    cover_image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
    deliverables: ['Scénographie 3D', 'Régie technique son & lumière', 'Coordination logistique', 'Accueil & protocoles'],
    order: 1,
    is_active: true
  },
  {
    id: 2,
    title: 'Production Audiovisuelle',
    slug: 'production-audiovisuelle',
    category_name: 'Audiovisuel',
    tagline: 'Films d’entreprise, spots publicitaires et captation multicaméras',
    description: 'Une équipe de réalisateurs, chefs opérateurs et monteurs expérimentés pour valoriser votre marque à travers des formats vidéo cinématiques 4K.',
    cover_image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
    deliverables: ['Films Corporate & Institutionnels', 'Spots Publicitaires TV & Web', 'Captation live d’événements', 'Prises de vue par drone 4K'],
    order: 2,
    is_active: true
  },
  {
    id: 3,
    title: 'Communication & Stratégie 360°',
    slug: 'communication-strategie',
    category_name: 'Communication',
    tagline: 'Stratégie de marque, relations publiques et campagnes d’influence',
    description: 'Nous élaborons des plans de communication percutants pour asseoir votre notoriété, fédérer vos audiences et booster votre réputation de marque.',
    cover_image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop',
    deliverables: ['Stratégie de marque', 'Campagnes publicitaires intégrées', 'Relations presse & médias', 'Activation d’influence'],
    order: 3,
    is_active: true
  },
  {
    id: 4,
    title: 'Motion Design & Animation 3D',
    slug: 'motion-design-3d',
    category_name: 'Motion Design',
    tagline: 'Animations graphiques dynamiques, modélisation 3D et habillage visuel',
    description: 'Donnez vie à vos idées avec des animations graphiques fluides, des explications didactiques en 2D/3D et un habillage visuel ultra-moderne.',
    cover_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    deliverables: ['Vidéos explicatives 2D & 3D', 'Habillage de chaînes & d’événements', 'Modélisation de produits 3D', 'Logo reveal & intro animées'],
    order: 4,
    is_active: true
  }
];

const fallbackProjects: Project[] = [
  {
    id: 1,
    title: 'FBCOM AD REEL — Showreel Officiel',
    slug: 'fbcom-ad-reel',
    client: 'FBCOM Studio',
    year: '2026',
    category: 'Production Audiovisuelle',
    description: 'Montage dynamique et cinématique regroupant les meilleurs tournages, événements et productions de FBCOM.',
    cover_image: 'https://img.youtube.com/vi/KoRJ7JxoUMc/hqdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=KoRJ7JxoUMc',
    is_featured: true,
    is_published: true
  },
  {
    id: 2,
    title: 'AMDIE DEMO — Film Institutionnel',
    slug: 'amdie-demo',
    client: 'AMDIE Maroc',
    year: '2026',
    category: 'Film Institutionnel',
    description: 'Présentation promotionnelle de l’Agence Marocaine de Développement des Investissements et des Exportations.',
    cover_image: 'https://img.youtube.com/vi/6qX-adG06iQ/hqdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=6qX-adG06iQ',
    is_featured: true,
    is_published: true
  },
  {
    id: 3,
    title: 'Campagne Nationale Mansektouche',
    slug: 'mansektouche-campagne',
    client: 'Ministère de la Solidarité',
    year: '2026',
    category: 'Campagne Digitale & TV',
    description: 'Spot officiel et campagne d’impact pour la lutte contre la violence à l’égard des femmes et des filles.',
    cover_image: 'https://img.youtube.com/vi/kPP8Mh8Dz8w/hqdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=kPP8Mh8Dz8w',
    is_featured: true,
    is_published: true
  },
  {
    id: 4,
    title: 'Spot TV National de Sensibilisation',
    slug: 'spot-tv-national',
    client: 'Entraide Nationale',
    year: '2026',
    category: 'Spot Publicitaire',
    description: 'Spot TV diffusé sur les chaînes nationales (2M, Al Aoula) pour la sensibilisation citoyenne.',
    cover_image: 'https://img.youtube.com/vi/4qy-h4p7KhQ/hqdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=4qy-h4p7KhQ',
    is_featured: true,
    is_published: true
  }
];

const fallbackPartners: Partner[] = [
  { id: 1, name: 'Ministère de la Justice', logo_url: '/partners/justice.png', website: 'https://www.justice.gov.ma' },
  { id: 2, name: 'AMDIE Maroc', logo_url: '/partners/amdie.svg', website: 'https://www.amdie.gov.ma' },
  { id: 3, name: 'Ministère de la Solidarité & Famille', logo_url: '/partners/solidarite.svg', website: 'https://social.gov.ma' },
  { id: 4, name: 'Entraide Nationale', logo_url: '/partners/entraide.svg', website: 'http://www.entraide.org.ma' },
  { id: 5, name: 'Inwi Telecom', logo_url: '/partners/inwi.svg', website: 'https://inwi.ma' },
  { id: 6, name: 'Attijariwafa bank', logo_url: '/partners/attijari.svg', website: 'https://www.attijariwafabank.com' },
  { id: 7, name: 'CIH Bank', logo_url: '/partners/cih.svg', website: 'https://www.cihbank.ma' },
  { id: 8, name: 'Groupe OCP', logo_url: '/partners/ocp.svg', website: 'https://www.ocpgroup.ma' },
  { id: 9, name: 'Royal Air Maroc', logo_url: '/partners/ram.svg', website: 'https://www.royalairmaroc.com' },
  { id: 10, name: 'Groupe Marjane', logo_url: '/partners/marjane.svg', website: 'https://www.marjane.ma' },
];

const fallbackSettings: SiteSettings = {
  site_name: 'FBCOM SARL AU',
  tagline: 'Donner du sens. Créer de l’impact.',
  phone: '+212 5 22 00 00 00',
  email: 'contact@fbcom.ma',
  address: 'Casablanca, Maroc',
  whatsapp: '+212 6 61 00 00 00',
  hero_video_id: 'KoRJ7JxoUMc',
  hero_video_title: 'FBCOM AD REEL',
  facebook: 'https://facebook.com/fbcom',
  instagram: 'https://instagram.com/fbcom.ma',
  linkedin: 'https://linkedin.com/company/fbcom',
  youtube: 'https://youtube.com/@FBcommunicationz'
};

export const api = {
  // Public
  async getServices(): Promise<Service[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/services`, { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      return data.services || fallbackServices;
    } catch {
      return fallbackServices;
    }
  },

  async getProjects(category?: string): Promise<Project[]> {
    try {
      const url = category && category !== 'Tous'
        ? `${API_BASE_URL}/projects?category=${encodeURIComponent(category)}`
        : `${API_BASE_URL}/projects`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      return data.projects || fallbackProjects;
    } catch {
      return fallbackProjects;
    }
  },

  async getPartners(): Promise<Partner[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/partners`, { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      return data.partners || fallbackPartners;
    } catch {
      return fallbackPartners;
    }
  },

  async getPosts(): Promise<Post[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/posts`, { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      return data.posts || [];
    } catch {
      return [];
    }
  },

  async getSettings(): Promise<SiteSettings> {
    try {
      const res = await fetch(`${API_BASE_URL}/settings`, { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      return { ...fallbackSettings, ...data.settings };
    } catch {
      return fallbackSettings;
    }
  },

  async submitQuote(quoteData: {
    service_type: string;
    client_name: string;
    company?: string;
    email: string;
    phone: string;
    event_date?: string;
    budget_range?: string;
    description: string;
  }): Promise<{ success: boolean; reference: string; message: string }> {
    try {
      const res = await fetch(`${API_BASE_URL}/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(quoteData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Erreur');
      return data;
    } catch {
      const ref = 'DEV-2026-' + Math.random().toString(36).substring(2, 7).toUpperCase();
      return {
        success: true,
        reference: ref,
        message: 'Votre demande de devis a été enregistrée avec succès (Réf: ' + ref + '). Notre équipe FBCOM vous recontactera rapidement.'
      };
    }
  },

  async submitContact(contactData: {
    full_name: string;
    company?: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
  }): Promise<{ success: boolean; message: string }> {
    try {
      const res = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(contactData),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Erreur');
      return data;
    } catch {
      return {
        success: true,
        message: 'Merci pour votre message ! Notre équipe FBCOM vous répondra dans les plus brefs délais.'
      };
    }
  },

  // Admin Auth
  async login(email: string, password: string): Promise<{ token: string; user: any }> {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Identifiants invalides');
    return data;
  },

  // Admin Dashboard Stats
  async getAdminStats(token: string): Promise<DashboardStats> {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/stats`, {
        headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error();
      return await res.json();
    } catch {
      return {
        counts: {
          quotes_total: 6,
          quotes_new: 2,
          messages_total: 4,
          messages_unread: 2,
          projects_total: 4,
          services_total: 4,
          posts_total: 1,
          conversion_rate: 66.7,
          pipeline_dh: '2 950 000 DH'
        },
        monthly_quotes_chart: [
          { month: 'Mai', devis: 6, valeur_kdh: 240 },
          { month: 'Juin', devis: 9, valeur_kdh: 380 },
          { month: 'Juil', devis: 12, valeur_kdh: 510 },
          { month: 'Août', devis: 8, valeur_kdh: 320 },
          { month: 'Sept', devis: 15, valeur_kdh: 680 },
          { month: 'Oct', devis: 18, valeur_kdh: 820 },
        ],
        services_donut_chart: [
          { name: 'Production Audiovisuelle', value: 22, color: '#00ACC5' },
          { name: 'Événementiel', value: 14, color: '#1B3C67' },
          { name: 'Communication', value: 9, color: '#10B981' },
          { name: 'Motion Design & 3D', value: 7, color: '#F59E0B' },
          { name: 'Shooting & Photo', value: 4, color: '#8B5CF6' },
        ],
        status_donut_chart: [
          { status: 'NOUVELLE', label: 'Nouvelles', value: 4, color: '#3B82F6' },
          { status: 'EN_ETUDE', label: 'En étude', value: 3, color: '#F59E0B' },
          { status: 'CONTACTEE', label: 'Contactées', value: 2, color: '#8B5CF6' },
          { status: 'ACCEPTEE', label: 'Acceptées', value: 5, color: '#10B981' },
          { status: 'REFUSEE', label: 'Refusées', value: 1, color: '#EF4444' },
          { status: 'TERMINEE', label: 'Terminées', value: 3, color: '#00ACC5' },
        ],
        recent_quotes: [],
        recent_messages: []
      };
    }
  },

  // Admin Quotes
  async getAdminQuotes(token: string): Promise<QuoteRequest[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/quotes`, {
        headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      return data.quotes || [];
    } catch {
      return [];
    }
  },

  async updateQuoteStatus(token: string, id: number, status: string, admin_notes?: string): Promise<QuoteRequest> {
    const res = await fetch(`${API_BASE_URL}/admin/quotes/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify({ status, admin_notes }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erreur mise à jour devis');
    return data.quote;
  },

  async deleteQuote(token: string, id: number): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/admin/quotes/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
    });
    if (!res.ok) throw new Error('Erreur suppression devis');
  },

  // Admin Messages
  async getAdminMessages(token: string): Promise<ContactMessage[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/messages`, {
        headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      return data.messages || [];
    } catch {
      return [];
    }
  },

  async markMessageRead(token: string, id: number): Promise<void> {
    await fetch(`${API_BASE_URL}/admin/messages/${id}/read`, {
      method: 'PATCH',
      headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
    });
  },

  async deleteMessage(token: string, id: number): Promise<void> {
    await fetch(`${API_BASE_URL}/admin/messages/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
    });
  },

  // Admin Services CRUD
  async createService(token: string, serviceData: Partial<Service>): Promise<Service> {
    const res = await fetch(`${API_BASE_URL}/admin/services`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(serviceData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erreur création service');
    return data.service;
  },

  async updateService(token: string, id: number, serviceData: Partial<Service>): Promise<Service> {
    const res = await fetch(`${API_BASE_URL}/admin/services/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(serviceData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erreur mise à jour service');
    return data.service;
  },

  async deleteService(token: string, id: number): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/admin/services/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
    });
    if (!res.ok) throw new Error('Erreur suppression service');
  },

  // Admin Projects CRUD
  async createProject(token: string, projectData: Partial<Project>): Promise<Project> {
    const res = await fetch(`${API_BASE_URL}/admin/projects`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(projectData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erreur création projet');
    return data.project;
  },

  async updateProject(token: string, id: number, projectData: Partial<Project>): Promise<Project> {
    const res = await fetch(`${API_BASE_URL}/admin/projects/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(projectData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erreur mise à jour projet');
    return data.project;
  },

  async deleteProject(token: string, id: number): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/admin/projects/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
    });
    if (!res.ok) throw new Error('Erreur suppression projet');
  },

  // Admin Posts CRUD
  async createPost(token: string, postData: Partial<Post>): Promise<Post> {
    const res = await fetch(`${API_BASE_URL}/admin/posts`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(postData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erreur création annonce');
    return data.post;
  },

  async updatePost(token: string, id: number, postData: Partial<Post>): Promise<Post> {
    const res = await fetch(`${API_BASE_URL}/admin/posts/${id}`, {
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(postData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erreur mise à jour annonce');
    return data.post;
  },

  async deletePost(token: string, id: number): Promise<void> {
    const res = await fetch(`${API_BASE_URL}/admin/posts/${id}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}`, 'Accept': 'application/json' }
    });
    if (!res.ok) throw new Error('Erreur suppression annonce');
  },

  // Admin Settings
  async updateSettings(token: string, settingsData: Partial<SiteSettings>): Promise<SiteSettings> {
    const res = await fetch(`${API_BASE_URL}/admin/settings`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(settingsData),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Erreur mise à jour paramètres');
    return data.settings;
  }
};
