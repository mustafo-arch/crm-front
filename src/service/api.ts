import axios from 'axios';
import { useAuthStore } from '../features/auth/store/auth.store';

const API_URL = 'http://localhost:3000';

export const $api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// Request Interseptor (Token qo'shish)
$api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().accessToken;
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response Interseptor (401 ni ushlash va Refresh qilish)
$api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // 1. Agar so'rov url'i login yoki refresh bo'lsa, umuman aralashmaymiz!
    // Chunki login noto'g'ri bo'lsa backend 401 beradi, buni to'g'ri xatolik sifatida frontga qaytarish kerak.
    if (
      originalRequest.url?.includes('/auth/login') || 
      originalRequest.url?.includes('/auth/refresh')
    ) {
      return Promise.reject(error);
    }

    // 2. Agar boshqa sahifalarda (whoami, students va h.k.) 401 kelsa va qayta urinilmagan bo'lsa
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        // Yangi token so'raymiz
        const response = await axios.post<{ accessToken: string }>(
          `${API_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );

        const { accessToken } = response.data;
        
        // Xotirani yangilaymiz
        useAuthStore.getState().setAccessToken(accessToken);

        // Chala qolgan so'rovni qayta yuboramiz
        originalRequest.headers.Authorization = `Bearer ${accessToken}`;
        return $api(originalRequest);
      } catch (refreshError) {
        // Agar refresh ham 401 bersa, demak sessiya chindan tugagan
        useAuthStore.getState().logout();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);