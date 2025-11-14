import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_AI_SERVICE_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token a todas las peticiones
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('glowex_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export interface RegisterData {
  email: string;
  password: string;
  full_name: string;
  user_type: 'student' | 'mentor';
}

export interface LoginData {
  email: string;
  password: string;
}

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  user_type: string;
  avatar?: string;
  bio?: string;
  instagram_url?: string;
  linkedin_url?: string;
  foda_completed: boolean;
}

export const authAPI = {
  register: async (data: RegisterData) => {
    const response = await api.post('/api/auth/register', data);
    if (response.data.success && response.data.data.token) {
      localStorage.setItem('glowex_token', response.data.data.token);
      localStorage.setItem('glowex_user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  login: async (data: LoginData) => {
    const response = await api.post('/api/auth/login', data);
    if (response.data.success && response.data.data.token) {
      localStorage.setItem('glowex_token', response.data.data.token);
      localStorage.setItem('glowex_user', JSON.stringify(response.data.data.user));
    }
    return response.data;
  },

  logout: async () => {
    try {
      await api.post('/api/auth/logout');
    } finally {
      localStorage.removeItem('glowex_token');
      localStorage.removeItem('glowex_user');
    }
  },

  getCurrentUser: async (): Promise<UserProfile> => {
    const response = await api.get('/api/auth/me');
    return response.data.data;
  },

  updateProfile: async (updates: Partial<UserProfile>) => {
    const response = await api.put('/api/auth/profile', updates);
    if (response.data.success) {
      localStorage.setItem('glowex_user', JSON.stringify(response.data.data));
    }
    return response.data;
  },

  isAuthenticated: (): boolean => {
    return !!localStorage.getItem('glowex_token');
  },

  getStoredUser: (): UserProfile | null => {
    const userStr = localStorage.getItem('glowex_user');
    return userStr ? JSON.parse(userStr) : null;
  },
};

export default api;
