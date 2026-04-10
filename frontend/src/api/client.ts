import axios from 'axios';
import type { Service, Product, ContactInfo, SharamPromotion } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  services: {
    getAll: async (): Promise<Service[]> => {
      const response = await apiClient.get('/services');
      return response.data;
    },
  },

  products: {
    getAll: async (params?: { category?: string; featured?: boolean }): Promise<Product[]> => {
      const response = await apiClient.get('/products', { params });
      return response.data;
    },
    getSharamPromotions: async (): Promise<SharamPromotion[]> => {
      const response = await apiClient.get('/products/sharam-promotions');
      return response.data;
    },
  },

  contact: {
    getAll: async (): Promise<ContactInfo[]> => {
      const response = await apiClient.get('/contact');
      return response.data;
    },
  },
};

export default apiClient;
