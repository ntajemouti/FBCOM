export interface Service {
  id: number;
  title: string;
  slug: string;
  category_name: string;
  tagline?: string;
  description: string;
  icon?: string;
  cover_image?: string;
  deliverables?: string[];
  order?: number;
  is_active?: boolean;
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  client: string;
  year: string;
  category: string;
  description: string;
  cover_image?: string;
  video_url?: string;
  gallery?: string[];
  services_performed?: string[];
  is_featured?: boolean;
  is_published?: boolean;
}

export interface QuoteRequest {
  id: number;
  reference: string;
  service_type: string;
  client_name: string;
  company?: string;
  email: string;
  phone: string;
  event_date?: string;
  budget_range?: string;
  description: string;
  status: 'NOUVELLE' | 'EN_ETUDE' | 'CONTACTEE' | 'ACCEPTEE' | 'REFUSEE' | 'TERMINEE';
  admin_notes?: string;
  created_at: string;
}

export interface ContactMessage {
  id: number;
  full_name: string;
  company?: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface Partner {
  id: number;
  name: string;
  logo_url: string;
  website?: string;
  order?: number;
}

export interface Post {
  id: number;
  title: string;
  slug: string;
  category: string;
  excerpt?: string;
  content: string;
  cover_image?: string;
  author?: string;
  status: string;
  created_at: string;
}

export interface SiteSettings {
  site_name?: string;
  tagline?: string;
  phone?: string;
  email?: string;
  address?: string;
  whatsapp?: string;
  hero_video_id?: string;
  hero_video_title?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  youtube?: string;
}

export interface MonthlyChartItem {
  month: string;
  devis: number;
  valeur_kdh: number;
}

export interface DonutChartItem {
  name?: string;
  status?: string;
  label?: string;
  value: number;
  color: string;
}

export interface DashboardStats {
  counts: {
    quotes_total: number;
    quotes_new: number;
    messages_total: number;
    messages_unread: number;
    projects_total: number;
    services_total: number;
    posts_total?: number;
    conversion_rate?: number;
    pipeline_dh?: string;
  };
  monthly_quotes_chart?: MonthlyChartItem[];
  services_donut_chart?: DonutChartItem[];
  status_donut_chart?: DonutChartItem[];
  recent_quotes: QuoteRequest[];
  recent_messages: ContactMessage[];
  status_distribution?: Record<string, number>;
}
