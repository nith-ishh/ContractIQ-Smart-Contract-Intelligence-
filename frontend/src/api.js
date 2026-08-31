import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api';

export const api = {
  getHealth: () => axios.get(`${API_BASE_URL}/health`),
  clearAll: () => axios.delete(`${API_BASE_URL}/contracts/clear`),
  getContracts: () => axios.get(`${API_BASE_URL}/contracts`),
  getContract: (id) => axios.get(`${API_BASE_URL}/contracts/${id}`),
  deleteContract: (id) => axios.delete(`${API_BASE_URL}/contracts/${id}`),
  uploadContract: (formData) => axios.post(`${API_BASE_URL}/contracts/upload`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  uploadInvoices: (records) => axios.post(`${API_BASE_URL}/upload/invoices`, records),
  getCompliance: () => axios.get(`${API_BASE_URL}/compliance`),
  getDigitalTwin: () => axios.get(`${API_BASE_URL}/digital-twin`),
  simulateWhatIf: (payload) => axios.post(`${API_BASE_URL}/digital-twin/what-if`, payload),
  getSwot: () => axios.get(`${API_BASE_URL}/swot`),
  exportReports: () => axios.get(`${API_BASE_URL}/reports/export`, { responseType: 'blob' }),
  chatQuery: (payload) => axios.post(`${API_BASE_URL}/chat`, payload),
};
