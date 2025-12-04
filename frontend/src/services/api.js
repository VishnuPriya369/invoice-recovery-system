import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Cases API
export const caseAPI = {
  getAll: () => api.get('/cases/'),
  getById: (id) => api.get(`/cases/${id}`),
  create: (caseData) => api.post('/cases/', caseData),
  update: (id, caseData) => api.put(`/cases/${id}`, caseData),
  delete: (id) => api.delete(`/cases/${id}`),
  search: (query) => api.get(`/cases/search/?q=${query}`),
};

// Clients API  
export const clientAPI = {
  getAll: () => api.get('/clients/'),
  create: (clientData) => api.post('/clients/', clientData),
};

// Invoices API
export const invoiceAPI = {
  getAll: () => api.get('/invoices/'),
  create: (invoiceData) => api.post('/invoices/', invoiceData),
};

export default api;