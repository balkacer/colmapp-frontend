import axios from 'axios';
import { authStorage } from '../modules/auth/storage';

export const http = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
});

http.interceptors.request.use((config) => {
  if (!config.headers?.Authorization) {
    const token = authStorage.get();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export const fiscalHttp = axios.create({
    baseURL: import.meta.env.VITE_FISCAL_API_URL,
});