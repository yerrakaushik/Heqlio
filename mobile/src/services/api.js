import axios from 'axios';

// Use your local IP or backend URL
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'https://ais-dev-2ioweeneeplcbklhg24eyp-33263719271.asia-southeast1.run.app'; // Replace with actual backend URL

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const authAPI = {
  login: (data) => api.post('/auth/login', data),
  register: (data) => api.post('/auth/register', data),
};

export const patientAPI = {
  getDashboard: (patientId) => api.get(`/patients/${patientId}/dashboard`),
  getHeartRate: (patientId) => api.get(`/patients/${patientId}/heart-rate`),
  getActivity: (patientId) => api.get(`/patients/${patientId}/activity`),
  getAlerts: (patientId) => api.get(`/patients/${patientId}/alerts`),
  getRecommendations: (patientId) => api.get(`/patients/${patientId}/recommendations`),
};

export const aiAPI = {
  chat: (data) => api.post('/ai/chat', data),
};

export const emergencyAPI = {
  triggerSOS: (data) => api.post('/emergency/trigger', data),
};

export default api;
