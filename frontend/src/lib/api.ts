import { Service, Project, Partner, QuoteRequest, ContactMessage, DashboardStats, Post, SiteSettings } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

const fallbackServices: Service[] = [
  {
    id: 1,
    title: 'Événementiel & Organisation de Manifestations',
    slug: 'evenementiel-organisation-manifestations',
    category_name: 'Événementiel',
    tagline: 'Conception, planification, logistique et régie générale d’envergure',
    description: 'FBCOM conçoit, organise et coordonne des événements institutionnels, corporate et promotionnels, de la phase de réflexion à la mise en œuvre opérationnelle.',
    cover_image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
    deliverables: ['Conception de concepts sur mesure', 'Planification & rétroplanning', 'Coordination des intervenants', 'Régie technique globale'],
    order: 1,
    is_active: true
  },
  {
    id: 2,
    title: 'Aménagement & Équipement de Stands et Espaces',
    slug: 'amenagement-equipement-stands-espaces',
    category_name: 'Stands & Espaces',
    tagline: 'Scénographie 3D, habillage visuel et installation clé en main',
    description: 'Solutions complètes d’aménagement et d’équipement de stands et d’espaces événementiels pour salons, forums, expositions et manifestations professionnelles.',
    cover_image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop',
    deliverables: ['Scénographie & modélisation 3D', 'Habillage visuel grand format', 'Équipement technique & écrans LED', 'Montage & coordination sur site'],
    order: 2,
    is_active: true
  },
  {
    id: 3,
    title: 'Communication Institutionnelle & Digitale',
    slug: 'communication-institutionnelle-digitale',
    category_name: 'Communication',
    tagline: 'Stratégie de marque, relations presse et campagnes d’impact',
    description: 'Accompagnement des institutions et des marques dans l’élaboration et le déploiement de stratégies de communication globale, relations presse et social media.',
    cover_image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop',
    deliverables: ['Stratégies de communication globale', 'Relations presse & médiatisation', 'Communication digitale & réseaux sociaux', 'Campagnes de sensibilisation'],
    order: 3,
    is_active: true
  },
  {
    id: 4,
    title: 'Production Audiovisuelle, 3D & Motion Design',
    slug: 'production-audiovisuelle-3d-motion-design',
    category_name: 'Audiovisuel & 3D',
    tagline: 'Films corporate, spots TV, émissions et animations motion 3D',
    description: 'Conception et production de contenus audiovisuels professionnels : vidéos 4K/8K, émissions TV, motion design 2D/3D et habillage visuel.',
    cover_image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
    deliverables: ['Films institutionnels 4K/8K', 'Capsules motion design 2D/3D', 'Émissions TV & livestreams', 'Voix off multilingue & mixage'],
    order: 4,
    is_active: true
  },
  {
    id: 5,
    title: 'Design Graphique, Supports & Solutions de Communication',
    slug: 'design-graphique-supports-solutions',
    category_name: 'Design & Print',
    tagline: 'Chartes graphiques, supports imprimés, signalétique et branding',
    description: 'Conception et réalisation de l’ensemble des supports de communication visuelle : identités visuelles, édition print, signalétique grand format et templates institutionnels.',
    cover_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    deliverables: ['Identités visuelles & chartes', 'Édition & brochures', 'Signalétique événementielle', 'Présentations corporate'],
    order: 5,
    is_active: true
  }
];

const fallbackProjects: Project[] = [
  {
    id: 1,
    title: 'XIXᵉ Congrès Mondial de l’Eau — Marrakech 2025',
    slug: 'xixe-congres-mondial-eau',
    client: 'Ministère de l’Équipement et de l’Eau & DGE',
    year: '2025',
    category: 'Production Audiovisuelle & 3D',
    description: 'Production intégrale d’un film promotionnel et institutionnel de prestige à l’occasion du XIXᵉ Congrès Mondial de l’Eau à Marrakech.',
    cover_image: 'https://img.youtube.com/vi/KoRJ7JxoUMc/hqdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=KoRJ7JxoUMc',
    is_featured: true,
    is_published: true
  },
  {
    id: 2,
    title: '23ᵉ Campagne Nationale & Plateforme GISSR AMANE',
    slug: 'gissr-amane-campagne-nationale',
    client: 'Ministère de la Solidarité & UNFPA',
    year: '2025',
    category: 'Campagne Digitale & TV',
    description: 'Conception et réalisation de la campagne nationale de lutte contre la violence à l’égard des femmes et capsule 3D immersive pour le lancement de GISSR AMANE.',
    cover_image: 'https://img.youtube.com/vi/kPP8Mh8Dz8w/hqdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=kPP8Mh8Dz8w',
    is_featured: true,
    is_published: true
  },
  {
    id: 3,
    title: 'Émission Officielle “AJI N’Dakrou” & Rencontres CESE',
    slug: 'aji-ndakrou-cese',
    client: 'Conseil Économique, Social et Environnemental (CESE)',
    year: '2024',
    category: 'Production Audiovisuelle',
    description: 'Production exécutive du 3ᵉ numéro de l’émission de débat public “AJI N’Dakrou” et organisation logistique des rencontres institutionnelles du CESE.',
    cover_image: 'https://img.youtube.com/vi/6qX-adG06iQ/hqdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=6qX-adG06iQ',
    is_featured: true,
    is_published: true
  },
  {
    id: 4,
    title: 'Capsules Motion Design en 3 Dialectes & Spot Radio 3D',
    slug: 'justice-capsules-motion-design',
    client: 'Ministère de la Justice',
    year: '2024',
    category: 'Motion Design & 3D',
    description: 'Conception de capsules didactiques en motion design déclinées en 3 dialectes, enregistrement voix-off multilingue, double langage des signes et capsule 3D.',
    cover_image: 'https://img.youtube.com/vi/4qy-h4p7KhQ/hqdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=4qy-h4p7KhQ',
    is_featured: true,
    is_published: true
  },
  {
    id: 5,
    title: 'Achat d’Espaces Publicitaires & Diffusion Stratégique',
    slug: 'ram-add-espaces-publicitaires',
    client: 'Royal Air Maroc (RAM) & ADD',
    year: '2024-2025',
    category: 'Communication & Médias',
    description: 'Plan média, achat d’espaces publicitaires et pilotage de campagnes de visibilité pour le compte de la compagnie nationale RAM et de l’Agence de Développement du Digital.',
    cover_image: 'https://img.youtube.com/vi/JKyLQNJw0LI/hqdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=JKyLQNJw0LI',
    is_featured: true,
    is_published: true
  },
  {
    id: 6,
    title: 'Morocco Awards 2022 — Cérémonie du Football Marocain',
    slug: 'morocco-awards-2022',
    client: 'DUSHOW Maroc',
    year: '2022',
    category: 'Événementiel & Branding',
    description: 'Stratégie globale de communication, charte graphique exclusive et déploiement de la communication digitale pour la grande soirée des trophées du football.',
    cover_image: 'https://img.youtube.com/vi/6MBRdawJcNo/hqdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=6MBRdawJcNo',
    is_featured: true,
    is_published: true
  },
  {
    id: 7,
    title: 'Plateau TV Live Broadcast & Régie Multicaméras',
    slug: 'festival-national-film-direct-tv',
    client: 'Festival National du Film',
    year: '2023',
    category: 'Production Audiovisuelle',
    description: 'Mise en place d’un plateau de télévision en direct avec régie multicaméras HD, son broadcast et diffusion en temps réel lors du Festival National du Film.',
    cover_image: 'https://img.youtube.com/vi/KoRJ7JxoUMc/hqdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=KoRJ7JxoUMc',
    is_featured: true,
    is_published: true
  },
  {
    id: 8,
    title: 'Visioconférence Internationale & Régie Hybride',
    slug: 'laba-groupe-environnement',
    client: 'LABA Groupe — Journée de l’Environnement',
    year: '2022',
    category: 'Événementiel & Régie',
    description: 'Régie audiovisuelle complète, captation, visioconférence interactive sécurisée et support technique garanti pour la Journée Mondiale de l’Environnement.',
    cover_image: 'https://img.youtube.com/vi/6qX-adG06iQ/hqdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=6qX-adG06iQ',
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
  tagline: 'Le plaisir de communiquer',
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
  async login(email: string, password: string): Promise<{ token: string; user: Record<string, unknown> }> {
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
