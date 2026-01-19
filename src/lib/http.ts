import axios from 'axios';

export const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 5000,
});

export const fiscalHttp = axios.create({
  baseURL: import.meta.env.VITE_FISCAL_API_URL,
});