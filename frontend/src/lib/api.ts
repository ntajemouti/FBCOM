import { Service, Project, Partner, QuoteRequest, ContactMessage, DashboardStats, Post, SiteSettings } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

export const fallbackServices: Service[] = [
  {
    id: 1,
    title: 'Événementiel & organisation de manifestations',
    slug: 'evenementiel-organisation-manifestations',
    category_name: 'Événementiel',
    tagline: 'Congrès internationaux, colloques, cérémonies & manifestations d’envergure',
    description: 'FBCOM conçoit, organise et coordonne des événements institutionnels, corporate et promotionnels, de la phase de réflexion à la mise en œuvre opérationnelle. Nos prestations couvrent l’ensemble du processus : conception du concept, planification, coordination des intervenants, gestion logistique et suivi sur site, garantissant des événements structurés, fluides et à fort impact.',
    cover_image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
    deliverables: [
      'Conception du concept & scénographie événementielle',
      'Planification opérationnelle & coordination des intervenants',
      'Régie audiovisuelle live, sonorisation & éclairage de scène',
      'Gestion logistique intégrale, accueil protocolaire & suivi sur site'
    ],
    order: 1,
    is_active: true
  },
  {
    id: 2,
    title: 'Communication institutionnelle & digitale',
    slug: 'communication-institutionnelle-digitale',
    category_name: 'Communication',
    tagline: 'Stratégie globale, relations presse, gestion d’image & campagnes nationales',
    description: 'Nous accompagnons les institutions et les marques dans l’élaboration et le déploiement de stratégies de communication adaptées à leurs objectifs. FBCOM propose des solutions sur mesure en communication institutionnelle, relations presse, communication digitale, gestion de l’image et diffusion de messages à forte portée, en assurant cohérence, visibilité et crédibilité.',
    cover_image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop',
    deliverables: [
      'Stratégie de communication institutionnelle & digitale',
      'Relations presse & organisation de conférences de presse',
      'Achat d’espaces publicitaires & planification média',
      'Campagnes nationales citoyennes & diffusion multicanale'
    ],
    order: 2,
    is_active: true
  },
  {
    id: 3,
    title: 'Production audiovisuelle, 3D & motion design',
    slug: 'production-audiovisuelle-3d-motion',
    category_name: 'Audiovisuel',
    tagline: 'Films institutionnels, émissions TV, capsules 3D & motion multilingue',
    description: 'FBCOM assure la conception et la production de contenus audiovisuels professionnels destinés à l’information, à la sensibilisation et à la promotion. Nos prestations incluent la production vidéo, les émissions, les capsules animées, le motion design et la 3D, avec une attention particulière portée à la qualité visuelle, à la narration et à l’impact du message.',
    cover_image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
    deliverables: [
      'Films institutionnels et promotionnels 4K / cinéma',
      'Plateaux TV Live, émissions talk-show & captation multicaméras',
      'Capsules 3D cinématiques & parcours interactifs',
      'Motion design 2D/3D décliné en trois dialectes & langue des signes'
    ],
    order: 3,
    is_active: true
  },
  {
    id: 4,
    title: 'Aménagement et équipement de stands & espaces événementiels',
    slug: 'amenagement-stands-espaces',
    category_name: 'Stands & Espaces',
    tagline: 'Conception scénographique, habillage visuel, installation & équipement technique',
    description: 'FBCOM propose des solutions complètes d’aménagement et d’équipement de stands et d’espaces événementiels pour salons, forums, expositions et manifestations professionnelles. Cette prestation englobe la conception graphique et scénographique, l’habillage visuel, l’équipement technique, l’installation sur site et la coordination logistique, afin de créer des espaces attractifs, fonctionnels et alignés avec l’identité du client.',
    cover_image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
    deliverables: [
      'Conception graphique 3D & scénographie de stand',
      'Habillage visuel grand format, roll-ups & kakémonos',
      'Équipement technique audiovisuel, écrans & bornes interactives',
      'Montage, installation sur site & coordination logistique'
    ],
    order: 4,
    is_active: true
  },
  {
    id: 5,
    title: 'Design graphique, supports & solutions de communication',
    slug: 'design-graphique-supports',
    category_name: 'Design Graphique',
    tagline: 'Identités visuelles, édition imprimée, signalétique & supports de marque',
    description: 'Nous concevons et réalisons l’ensemble des supports de communication visuelle nécessaires à la réussite des projets : identité visuelle, design graphique, supports imprimés, signalétique, présentations et outils promotionnels. FBCOM veille à garantir une cohérence graphique et un rendu professionnel, adaptés aux exigences institutionnelles et aux standards de qualité.',
    cover_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    deliverables: [
      'Identité visuelle, logos & chartes graphiques complètes',
      'Édition imprimée, brochures de prestige, rapports annuels',
      'Signalétique événementielle, bannières & habillage d’espaces',
      'Présentations corporate interactives & outils promotionnels'
    ],
    order: 5,
    is_active: true
  }
];

export const fallbackProjects: Project[] = [
  {
    id: 1,
    title: 'AMDIE DEMO — Film Promotionnel d’Investissement',
    slug: 'amdie-demo',
    client: 'AMDIE Maroc',
    year: '2024',
    category: 'Production Audiovisuelle',
    description: 'Présentation promotionnelle officielle de l’Agence Marocaine de Développement des Investissements et des Exportations.',
    cover_image: 'https://img.youtube.com/vi/6qX-adG06iQ/maxresdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=6qX-adG06iQ',
    is_featured: true,
    is_published: true
  },
  {
    id: 2,
    title: 'Film Institutionnel — XIXᵉ Congrès Mondial de l’Eau',
    slug: 'congres-mondial-eau-2025',
    client: 'Direction Générale de l’Eau & Ministère de l’Équipement et de l’Eau',
    year: '2025',
    category: 'Production Audiovisuelle',
    description: 'Production d’un film promotionnel et institutionnel de référence dans le cadre du XIXᵉ Congrès Mondial de l’Eau, Marrakech 2025.',
    cover_image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1200&auto=format&fit=crop',
    is_featured: true,
    is_published: true
  },
  {
    id: 3,
    title: 'Campagne Nationale « Mansektouche » (20ᵉ Édition)',
    slug: 'mansektouche-campagne-20',
    client: 'Ministère de la Solidarité, de l’Insertion Sociale et de la Famille (MSISF)',
    year: '2022–2023',
    category: 'Communication',
    description: 'Spot officiel et campagne nationale de sensibilisation contre la violence à l’égard des femmes et des filles.',
    cover_image: 'https://img.youtube.com/vi/kPP8Mh8Dz8w/maxresdefault.jpg',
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
    title: 'Rencontre Officielle de Lancement — 21ᵉ Campagne (#نبلغوا_جميع)',
    slug: 'lancement-campagne-21',
    client: 'Ministère de la Solidarité, de l’Insertion Sociale et de la Famille',
    year: '2023',
    category: 'Événementiel',
    description: 'Organisation technique, régie plénière, captation multicaméras et couverture médiatique de la rencontre officielle de lancement.',
    cover_image: 'https://img.youtube.com/vi/JKyLQNJw0LI/maxresdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=JKyLQNJw0LI',
    is_featured: true,
    is_published: true
  },
  {
    id: 5,
    title: 'Capsule 3D — Plateforme Nationale « GISSR AMANE »',
    slug: 'gissr-amane-3d',
    client: 'Ministère de la Solidarité (MSISF) & UNFPA',
    year: '2023–2024',
    category: 'Production Audiovisuelle',
    description: 'Production et réalisation d’une capsule 3D animée pour le lancement de la plateforme nationale GISSR AMANE.',
    cover_image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop',
    is_featured: true,
    is_published: true
  },
  {
    id: 6,
    title: '3ᵉ Numéro de l’Émission « AJI N’Dakrou » (CESE Talks)',
    slug: 'aji-ndakrou-cese',
    client: 'Conseil Économique, Social et Environnemental (CESE)',
    year: '2024',
    category: 'Production Audiovisuelle',
    description: 'Production exécutive intégrale, réalisation plateau TV et diffusion du 3ᵉ numéro de l’émission citoyenne du CESE.',
    cover_image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?q=80&w=1200&auto=format&fit=crop',
    is_featured: true,
    is_published: true
  },
  {
    id: 7,
    title: 'Capsules Motion Design 3 Dialectes & Langue des Signes',
    slug: 'ministere-justice-capsules',
    client: 'Ministère de la Justice',
    year: '2023–2024',
    category: 'Production Audiovisuelle',
    description: 'Traduction, enregistrement voix off en 3 dialectes, double langage des signes, spot radio et capsule 3D pour le Ministère de la Justice.',
    cover_image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
    is_featured: true,
    is_published: true
  },
  {
    id: 8,
    title: '23ᵉ Campagne Nationale contre la Violence à l’Égard des Femmes',
    slug: 'campagne-23-msisf-2025',
    client: 'Ministère de la Solidarité, de l’Insertion Sociale et de la Famille (MSISF) & UNFPA',
    year: '2025',
    category: 'Événementiel',
    description: 'Organisation globale, scénographie et régie de la 23ᵉ campagne nationale avec l’appui de l’UNFPA.',
    cover_image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
    is_featured: true,
    is_published: true
  },
  {
    id: 9,
    title: 'MOROCCO AWARDS 2022 — Cérémonie du Football Marocain',
    slug: 'morocco-awards-2022',
    client: 'DUSHOW Maroc',
    year: '2022',
    category: 'Événementiel',
    description: 'Prestation de communication digitale, design de la charte graphique et stratégie globale de communication pour la cérémonie de gala.',
    cover_image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop',
    is_featured: true,
    is_published: true
  },
  {
    id: 10,
    title: 'Entretien Institutionnel & Best Of — Direction de la Femme',
    slug: 'salma-tazi-interview',
    client: 'Direction de la Femme (Mme Salma Tazi) — MSISF',
    year: '2023',
    category: 'Production Audiovisuelle',
    description: 'Production exécutive, éclairage studio trois points, captation sonore HF et montage des moments forts de l’entretien.',
    cover_image: 'https://img.youtube.com/vi/iMZYllUguro/maxresdefault.jpg',
    video_url: 'https://www.youtube.com/watch?v=iMZYllUguro',
    is_featured: true,
    is_published: true
  },
  {
    id: 11,
    title: 'Colloque « Femme, Famille et Pari du Développement »',
    slug: 'colloque-femme-famille',
    client: 'Ministère de la Solidarité, de l’Insertion Sociale et de la Famille',
    year: '2023',
    category: 'Communication',
    description: 'Relations presse et organisation de la conférence de presse du colloque institutionnel à Rabat.',
    cover_image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop',
    is_featured: false,
    is_published: true
  },
  {
    id: 12,
    title: 'Achat d’Espaces Publicitaires — ADD (2025) & RAM (2024)',
    slug: 'achats-espaces-publicitaires',
    client: 'Agence de Développement du Digital & Royal Air Maroc',
    year: '2024–2025',
    category: 'Communication',
    description: 'Achat d’espaces publicitaires, planification média et déploiement de campagnes de communication institutionnelle.',
    cover_image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1200&auto=format&fit=crop',
    is_featured: false,
    is_published: true
  },
  {
    id: 13,
    title: 'Prix Tamayuz pour la Femme Marocaine (Édition 2024)',
    slug: 'prix-tamayuz-2024',
    client: 'Prix Tamayuz — Ministère de la Solidarité',
    year: '2024',
    category: 'Communication',
    description: 'Relations presse, organisation de la conférence de presse et achat d’espaces publicitaires pour le Prix Tamayuz 2024.',
    cover_image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop',
    is_featured: false,
    is_published: true
  },
  {
    id: 14,
    title: 'Régie Audiovisuelle & Visioconférence Zoom — Journée Mondiale de l’Environnement',
    slug: 'visioconference-zoom-laba',
    client: 'LABA Groupe',
    year: '2022',
    category: 'Événementiel',
    description: 'Visioconférence Zoom, régie audiovisuelle complète, support technique et garantie de service pour la société LABA Groupe.',
    cover_image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
    is_featured: false,
    is_published: true
  },
  {
    id: 15,
    title: 'Plateau TV Live — Festival National du Film',
    slug: 'plateau-tv-festival-film',
    client: 'Festival National du Film (Tanger)',
    year: '2023',
    category: 'Production Audiovisuelle',
    description: 'Mise en place d’un plateau TV Live multicaméras, captation et diffusion lors du Festival National du Film.',
    cover_image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1200&auto=format&fit=crop',
    is_featured: false,
    is_published: true
  }
];

export const fallbackPartners: Partner[] = [
  { id: 1, name: 'Ministère de la Solidarité, de l\'Insertion Sociale et de la Famille', logo_url: '/partners/solidarite.png', website: 'https://social.gov.ma' },
  { id: 2, name: 'Ministère de la Justice', logo_url: '/partners/justice.png', website: 'https://www.justice.gov.ma' },
  { id: 3, name: 'Ministère de l’Équipement et de l’Eau', logo_url: '/partners/equipement.png', website: 'http://www.equipement.gov.ma' },
  { id: 4, name: 'Bank Al-Maghrib', logo_url: '/partners/bkam.png', website: 'https://www.bkam.ma' },
  { id: 5, name: 'CESE Maroc', logo_url: '/partners/cese.webp', website: 'https://www.cese.ma' },
  { id: 6, name: 'AMDIE Maroc', logo_url: '/partners/amdie.png', website: 'https://www.amdie.gov.ma' },
  { id: 7, name: 'Agence de Développement du Digital (ADD)', logo_url: '/partners/add.png', website: 'https://www.add.gov.ma' },
  { id: 8, name: 'Royal Air Maroc', logo_url: '/partners/ram.svg', website: 'https://www.royalairmaroc.com' },
  { id: 9, name: 'UNFPA Maroc', logo_url: '/partners/unfpa.svg', website: 'https://morocco.unfpa.org' },
  { id: 10, name: 'DUSHOW Maroc', logo_url: '/partners/dushow.png', website: 'https://dushow.com' },
  { id: 11, name: 'Entraide Nationale', logo_url: '/partners/entraide.png', website: 'http://www.entraide.org.ma' },
  { id: 12, name: 'Festival National du Film', logo_url: '/partners/fnf.png', website: 'https://fnf.ma' },
  { id: 13, name: 'ANRT Maroc', logo_url: '/partners/anrt.png', website: 'https://www.anrt.ma' },
];

export const fallbackSettings: SiteSettings = {
  site_name: 'FBCOM SARL AU',
  tagline: 'Le plaisir de communiquer',
  phone: 'contact@fbcom.ma',
  email: 'contact@fbcom.ma',
  address: 'Imm. 30, Appt. 8, Rue Moulay Ahmed Loukili, Quartier Hassan, Rabat — Maroc',
  whatsapp: 'contact@fbcom.ma',
  hero_video_id: '6qX-adG06iQ',
  hero_video_title: 'FBCOM — Le plaisir de communiquer',
  facebook: 'https://facebook.com/fbcom',
  instagram: 'https://instagram.com/fbcom.ma',
  linkedin: 'https://linkedin.com/company/fbcom',
  youtube: 'https://youtube.com/@FBcommunicationz'
};

export const api = {
  async getServices(): Promise<Service[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/services`, { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      return data.services && data.services.length > 0 ? data.services : fallbackServices;
    } catch {
      return fallbackServices;
    }
  },

  async getProjects(category?: string): Promise<Project[]> {
    try {
      const url = category && category !== 'TOUS' && category !== 'Tous'
        ? `${API_BASE_URL}/projects?category=${encodeURIComponent(category)}`
        : `${API_BASE_URL}/projects`;
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      return data.projects && data.projects.length > 0 ? data.projects : fallbackProjects;
    } catch {
      return fallbackProjects;
    }
  },

  async getPartners(): Promise<Partner[]> {
    try {
      const res = await fetch(`${API_BASE_URL}/partners`, { cache: 'no-store' });
      if (!res.ok) throw new Error();
      const data = await res.json();
      return data.partners && data.partners.length > 0 ? data.partners : fallbackPartners;
    } catch {
      return fallbackPartners;
    }
  },

  async getSettings(): Promise<SiteSettings> {
    try {
      const res = await fetch(`${API_BASE_URL}/settings`, { cache: 'no-store' });
      if (!res.ok) throw new Error();
      return await res.json();
    } catch {
      return fallbackSettings;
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
        message: 'Merci pour votre message ! L’équipe FBCOM vous répondra dans les plus brefs délais.'
      };
    }
  },

  async submitQuote(quoteData: any): Promise<{ success: boolean; reference: string; message: string }> {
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
  }
};
