import { env } from '@/src/config/env';
import axios from 'axios';

export const apiClient = axios.create({
  baseURL: env.krakenApiUrl,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error?.response?.data?.error?.[0] ||
      error?.message ||
      'Unexpected API error';

    return Promise.reject(new Error(message));
  }
);