export interface Service {
  id: string;
  title: string;
  slug: string;
  shortDescription?: string;
  description: string;
  category?: string;
  coverImage?: string;
  galleryImages?: string[] | null;
  featured: boolean;
  isPublished?: boolean;
  order: number;
  seoTitle?: string;
  seoDescription?: string;
}

export interface ProjectImage {
  id?: string;
  url: string;
  caption?: string;
  order: number;
  isCover: boolean;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  location: string;
  category: string;
  client?: string;
  completionDate?: string;
  coverImage?: string;
  featured: boolean;
  isPublished?: boolean;
  order: number;
  seoTitle?: string;
  seoDescription?: string;
  images?: ProjectImage[];
}

export interface Equipment {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  image?: string;
  specifications: Record<string, string>;
  availability: 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE';
  order: number;
}

export type EnquiryStatus = 'NEW' | 'CONTACTED' | 'QUOTATION_SENT' | 'CONVERTED' | 'CLOSED';

export interface EnquiryNote {
  id: string;
  enquiryId: string;
  userId?: string;
  note: string;
  createdAt: string;
  user?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export interface Enquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  location?: string;
  serviceRequired?: string;
  estimatedArea?: string;
  message: string;
  status: EnquiryStatus;
  isArchived: boolean;
  createdAt: string;
  updatedAt: string;
  notes?: EnquiryNote[];
}

export interface EnquiryPayload {
  name: string;
  phone: string;
  email?: string;
  location?: string;
  serviceRequired?: string;
  estimatedArea?: string;
  message: string;
}

export interface SiteSettings {
  company_name?: string;
  short_name?: string;
  tagline?: string;
  sub_tagline?: string;
  phone?: string;
  email?: string;
  whatsapp_number?: string;
  address?: string;
  business_hours?: string;
  google_maps_url?: string;
  copyright?: string;
}

export interface PageSEO {
  id?: string;
  pageSlug: string;
  title: string;
  metaDescription: string;
  canonicalUrl?: string;
  keywords?: string;
}

export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'EDITOR';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt?: string;
}

export interface AuditLog {
  id: string;
  userId?: string;
  action: string;
  entity: string;
  entityId?: string;
  details?: any;
  ipAddress?: string;
  createdAt: string;
  user?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export interface DashboardMetrics {
  projects: { total: number; published: number };
  services: { total: number; published: number };
  equipment: { total: number; available: number; inUse: number };
  enquiries: {
    total: number;
    new: number;
    contacted: number;
    quotationSent: number;
    converted: number;
  };
}

export interface DashboardOverview {
  metrics: DashboardMetrics;
  recentEnquiries: Enquiry[];
  recentAuditLogs: AuditLog[];
}
