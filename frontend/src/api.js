import axios from 'axios';

export const getApiBaseUrl = () => {
  if (import.meta.env.VITE_API_BASE_URL) {
    return import.meta.env.VITE_API_BASE_URL;
  }
  if (typeof window !== 'undefined' && window.location) {
    const host = window.location.hostname;
    if (host.includes('onrender.com')) {
      const backendHost = host.replace(/frontend|ui|client/g, 'backend');
      if (backendHost !== host) {
        return `https://${backendHost}/api`;
      }
      return `${window.location.origin}/api`;
    }
    if (host !== 'localhost' && host !== '127.0.0.1') {
      return `${window.location.origin}/api`;
    }
  }
  return 'http://localhost:8000/api';
};

const API_BASE_URL = getApiBaseUrl();

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
});

client.interceptors.response.use(
  (response) => {
    if (typeof response.data === 'string' && response.data.trim().toLowerCase().startsWith('<!doctype')) {
      return Promise.reject(new Error("Received static HTML instead of JSON API response"));
    }
    return response;
  },
  (error) => Promise.reject(error)
);

export const api = {
  getHealth: () => client.get('/health'),
  clearAll: () => client.delete('/contracts/clear'),
  reseed: () => client.post('/reseed'),
  getContracts: () => client.get('/contracts'),
  getContract: (id) => client.get(`/contracts/${id}`),
  deleteContract: (id) => client.delete(`/contracts/${id}`),
  uploadContract: (formData) => client.post('/contracts/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  uploadInvoices: (records) => client.post('/upload/invoices', records),
  getCompliance: () => client.get('/compliance'),
  getDigitalTwin: () => client.get('/digital-twin'),
  simulateWhatIf: (payload) => client.post('/digital-twin/what-if', payload),
  getSwot: () => client.get('/swot'),
  exportReports: () => client.get('/reports/export', { responseType: 'blob' }),
  chatQuery: (payload) => client.post('/chat', payload),
};

