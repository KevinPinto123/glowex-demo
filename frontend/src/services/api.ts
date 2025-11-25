import axios from 'axios';
import type { FODAProfile, MentorMatch } from '../types';

const API_BASE_URL = import.meta.env.VITE_AI_SERVICE_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const fodaAPI = {
  getQuestions: async () => {
    const response = await api.get('/api/ai/foda/questions');
    return response.data;
  },

  analyzeFODA: async (userId: string, answers: Record<string, string[]>): Promise<FODAProfile> => {
    const response = await api.post('/api/ai/foda/analyze', {
      userId,
      answers,
    });
    return response.data;
  },

  getProfile: async (userId: string): Promise<FODAProfile> => {
    const response = await api.get(`/api/ai/foda/profile/${userId}`);
    return response.data;
  },

  getMatching: async (userId: string, limit: number = 5): Promise<MentorMatch[]> => {
    const response = await api.get(`/api/ai/matching/${userId}`, {
      params: { limit },
    });
    return response.data;
  },

  searchMentors: async (query: string, filters?: Record<string, any>): Promise<MentorMatch[]> => {
    const response = await api.post('/api/ai/mentors/search', {
      query,
      filters,
    });
    return response.data;
  },
};

export default api;
