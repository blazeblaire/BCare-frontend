import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Family Members API
export const membersAPI = {
  getAll: () => api.get('/members'),
  getOne: (id) => api.get(`/members/${id}`),
  create: (data) => api.post('/members', data),
  update: (id, data) => api.put(`/members/${id}`, data),
  delete: (id) => api.delete(`/members/${id}`),
};

// Health Records API
export const recordsAPI = {
  getByMember: (memberId) => api.get(`/members/${memberId}/records`),
  create: (memberId, data) => api.post(`/members/${memberId}/records`, data),
  delete: (recordId) => api.delete(`/records/${recordId}`),
};

// Appointments API
export const appointmentsAPI = {
  getAll: () => api.get('/appointments'),
  getByMember: (memberId) => api.get(`/members/${memberId}/appointments`),
  create: (memberId, data) => api.post(`/members/${memberId}/appointments`, data),
  update: (appointmentId, data) => api.put(`/appointments/${appointmentId}`, data),
  delete: (appointmentId) => api.delete(`/appointments/${appointmentId}`),
};

// Immunizations API
export const immunizationsAPI = {
  getByMember: (memberId) => api.get(`/members/${memberId}/immunizations`),
  create: (memberId, data) => api.post(`/members/${memberId}/immunizations`, data),
  delete: (immunizationId) => api.delete(`/immunizations/${immunizationId}`),
};

export default api;