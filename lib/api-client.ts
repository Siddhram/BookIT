/**
 * API client utilities for making requests to backend
 */

import axios from 'axios';
import type { 
  ExperienceListItem, 
  ExperienceDetail, 
  CreateBookingInput, 
  BookingResponse,
  ValidatePromoInput,
  PromoResponse 
} from './validations';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiClient = {
  async getExperiences() {
    const { data } = await api.get('/api/experiences');
    return data;
  },

  async getExperience(id: string) {
    const { data } = await api.get(`/api/experiences/${id}`);
    return data;
  },

  createBooking: async (input: CreateBookingInput): Promise<BookingResponse> => {
    const { data } = await api.post('/api/bookings', input);
    return data;
  },

  validatePromo: async (input: ValidatePromoInput): Promise<PromoResponse> => {
    const { data } = await api.post('/api/promo/validate', input);
    return data;
  },
};

export default apiClient;
