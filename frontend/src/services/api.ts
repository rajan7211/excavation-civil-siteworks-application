import axios from 'axios';
import type {
  Service,
  Project,
  Equipment,
  SiteSettings,
  PageSEO,
  EnquiryPayload,
  Enquiry,
  User,
  DashboardOverview,
  EnquiryStatus,
} from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach Authorization header if access token exists in localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('ecs_access_token');
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 unauthorized to automatically clean expired sessions
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (window.location.pathname.startsWith('/admin') && window.location.pathname !== '/admin/login') {
        localStorage.removeItem('ecs_access_token');
        localStorage.removeItem('ecs_user');
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  },
);

/* =========================================================================
   PUBLIC API ENDPOINTS
========================================================================= */

export const getServices = async (category?: string): Promise<Service[]> => {
  const res = await api.get('/services', { params: { category } });
  return res.data.data;
};

export const getServiceBySlug = async (slug: string): Promise<Service> => {
  const res = await api.get(`/services/${slug}`);
  return res.data.data;
};

export const getProjects = async (category?: string, featured?: boolean): Promise<Project[]> => {
  const res = await api.get('/projects', { params: { category, featured } });
  return res.data.data;
};

export const getProjectBySlug = async (slug: string): Promise<Project> => {
  const res = await api.get(`/projects/${slug}`);
  return res.data.data;
};

export const getEquipment = async (category?: string): Promise<Equipment[]> => {
  const res = await api.get('/equipment', { params: { category } });
  return res.data.data;
};

export const getPublicSettings = async (): Promise<SiteSettings> => {
  const res = await api.get('/settings/public');
  return res.data.data;
};

export const submitEnquiry = async (
  payload: EnquiryPayload,
): Promise<{ message: string; enquiryId: string }> => {
  const res = await api.post('/enquiries', payload);
  return res.data.data;
};

export const getPageSeo = async (slug: string): Promise<PageSEO> => {
  const res = await api.get(`/seo/${slug}`);
  return res.data.data;
};

/* =========================================================================
   AUTH API ENDPOINTS
========================================================================= */

export const login = async (
  email: string,
  pass: string,
): Promise<{ accessToken: string; user: User }> => {
  const res = await api.post('/auth/login', { email, password: pass });
  return res.data.data;
};

export const logout = async (): Promise<void> => {
  await api.post('/auth/logout');
};

export const getMe = async (): Promise<User> => {
  const res = await api.get('/auth/me');
  return res.data.data;
};

/* =========================================================================
   ADMIN DASHBOARD
========================================================================= */

export const getDashboardOverview = async (): Promise<DashboardOverview> => {
  const res = await api.get('/admin/dashboard/overview');
  return res.data.data;
};

/* =========================================================================
   ADMIN ENQUIRIES
========================================================================= */

export const getAdminEnquiries = async (params?: {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
}): Promise<{ items: Enquiry[]; meta: { total: number; page: number; limit: number; totalPages: number } }> => {
  const res = await api.get('/admin/enquiries', { params });
  return res.data.data;
};

export const getAdminEnquiry = async (id: string): Promise<Enquiry> => {
  const res = await api.get(`/admin/enquiries/${id}`);
  return res.data.data;
};

export const updateEnquiryStatus = async (id: string, status: EnquiryStatus): Promise<Enquiry> => {
  const res = await api.patch(`/admin/enquiries/${id}/status`, { status });
  return res.data.data;
};

export const addEnquiryNote = async (id: string, note: string): Promise<any> => {
  const res = await api.post(`/admin/enquiries/${id}/notes`, { note });
  return res.data.data;
};

export const deleteEnquiry = async (id: string): Promise<{ message: string }> => {
  const res = await api.delete(`/admin/enquiries/${id}`);
  return res.data.data;
};

/* =========================================================================
   ADMIN SERVICES
========================================================================= */

export const getAdminServices = async (): Promise<Service[]> => {
  const res = await api.get('/admin/services');
  return res.data.data;
};

export const createService = async (data: Partial<Service>): Promise<Service> => {
  const res = await api.post('/admin/services', data);
  return res.data.data;
};

export const updateService = async (id: string, data: Partial<Service>): Promise<Service> => {
  const res = await api.patch(`/admin/services/${id}`, data);
  return res.data.data;
};

export const deleteService = async (id: string): Promise<{ message: string }> => {
  const res = await api.delete(`/admin/services/${id}`);
  return res.data.data;
};

/* =========================================================================
   ADMIN PROJECTS
========================================================================= */

export const getAdminProjects = async (): Promise<Project[]> => {
  const res = await api.get('/admin/projects');
  return res.data.data;
};

export const createProject = async (data: Partial<Project>): Promise<Project> => {
  const res = await api.post('/admin/projects', data);
  return res.data.data;
};

export const updateProject = async (id: string, data: Partial<Project>): Promise<Project> => {
  const res = await api.patch(`/admin/projects/${id}`, data);
  return res.data.data;
};

export const deleteProject = async (id: string): Promise<{ message: string }> => {
  const res = await api.delete(`/admin/projects/${id}`);
  return res.data.data;
};

/* =========================================================================
   ADMIN EQUIPMENT
========================================================================= */

export const getAdminEquipment = async (): Promise<Equipment[]> => {
  const res = await api.get('/admin/equipment');
  return res.data.data;
};

export const createEquipment = async (data: Partial<Equipment>): Promise<Equipment> => {
  const res = await api.post('/admin/equipment', data);
  return res.data.data;
};

export const updateEquipment = async (id: string, data: Partial<Equipment>): Promise<Equipment> => {
  const res = await api.patch(`/admin/equipment/${id}`, data);
  return res.data.data;
};

export const deleteEquipment = async (id: string): Promise<{ message: string }> => {
  const res = await api.delete(`/admin/equipment/${id}`);
  return res.data.data;
};

/* =========================================================================
   ADMIN SETTINGS & SEO
========================================================================= */

export const getAdminSettings = async (): Promise<{ map: Record<string, string>; list: any[] }> => {
  const res = await api.get('/admin/settings');
  return res.data.data;
};

export const updateAdminSettings = async (settings: Record<string, string>): Promise<any> => {
  const res = await api.patch('/admin/settings', settings);
  return res.data.data;
};

export const getAdminSeo = async (): Promise<PageSEO[]> => {
  const res = await api.get('/admin/seo');
  return res.data.data;
};

export const updateAdminSeo = async (id: string, data: Partial<PageSEO>): Promise<PageSEO> => {
  const res = await api.patch(`/admin/seo/${id}`, data);
  return res.data.data;
};

/* =========================================================================
   ADMIN USERS
========================================================================= */

export const getAdminUsers = async (): Promise<User[]> => {
  const res = await api.get('/users');
  return res.data.data;
};

export const createAdminUser = async (data: {
  name: string;
  email: string;
  password: string;
  role: string;
}): Promise<User> => {
  const res = await api.post('/users', data);
  return res.data.data;
};

export const updateAdminUser = async (id: string, data: Partial<User>): Promise<User> => {
  const res = await api.patch(`/users/${id}`, data);
  return res.data.data;
};

export const deleteAdminUser = async (id: string): Promise<{ message: string }> => {
  const res = await api.delete(`/users/${id}`);
  return res.data.data;
};

export default api;
