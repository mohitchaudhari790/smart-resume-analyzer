import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (email, password) => {
    console.log('API login called with:', email);
    const formData = new FormData();
    formData.append('username', email);
    formData.append('password', password);
    console.log('FormData created, posting to /auth/login');
    return api.post('/auth/login', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getMe: () => api.get('/auth/me'),
};

export const resumeAPI = {
  upload: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/resume/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  list: () => api.get('/resume/list'),
  get: (id) => api.get(`/resume/${id}`),
};

export const jobAPI = {
  create: (data) => api.post('/jobs/create', data),
  list: (skip = 0, limit = 100) => api.get(`/jobs/list?skip=${skip}&limit=${limit}`),
  get: (id) => api.get(`/jobs/${id}`),
  delete: (id) => api.delete(`/jobs/${id}`),
};

export const matchAPI = {
  matchJobs: (resumeId, topN = 10) => api.get(`/match/jobs/${resumeId}?top_n=${topN}`),
  getHistory: (resumeId) => api.get(`/match/history/${resumeId}`),
};

export default api;
