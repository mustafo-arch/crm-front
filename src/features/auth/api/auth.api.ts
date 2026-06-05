import { $api } from "../../../service/api";
import type { LoginResponse, RefreshResponse } from "../types/auth.types";


export const authApi = {
  login: async (phone: string, password: string) => {
    const response = await $api.post<LoginResponse>('/auth/login', { phone, password });
    return response.data;
  },

  refresh: async () => {
    // Tana qismi bo'sh, lekin withCredentials orqali cookie baribir boradi
    const response = await $api.post<RefreshResponse>('/auth/refresh');
    return response.data;
  },

  logout: async () => {
    const response = await $api.post<{ message: string }>('/auth/logout');
    return response.data;
  },

  whoami: async () => {
    const response = await $api.get('/auth/whoami');
    return response.data;
  }
};