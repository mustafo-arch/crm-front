import { create } from 'zustand';
import { authApi } from '../api/auth.api';
import type { User } from '../types/auth.types';

interface AuthState {
  user: User | null;
  accessToken: string | null; // Token endi faqat operativ xotirada saqlanadi
  isAuthenticated: boolean;
  isLoading: boolean;
  setAccessToken: (token: string | null) => void;
  login: (phone: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: true, // Ilova ilk bor yonganda tekshiruv tugaguncha true turadi

  setAccessToken: (token) => set({ accessToken: token }),

login: async (phone, password) => {
    set({ isLoading: true });
    try {
      const data = await authApi.login(phone, password);
      
      set({ 
        user: data.user, 
        accessToken: data.accessToken, 
        isAuthenticated: true 
      });

      // === LOG XABARI ===
      console.log('%c🔑 [AUTH SUCCESS]', 'color: #10b981; font-weight: bold;');
      console.log('1. Access Token xotiraga (Zustand) saqlandi.');
      console.log('2. Refresh Token xavfsiz Cookie-ga (httpOnly) joylashdi.');
      console.log('Foydalanuvchi:', data.user.firstName, `(${data.user.role})`);

    } catch (error) {
      set({ isAuthenticated: false, user: null, accessToken: null });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  logout: async () => {
    set({ isLoading: true });
    try {
      await authApi.logout(); // Backend refresh cookieni o'chiradi
    } catch (e) {
      console.error("Logoutda xatolik", e);
    } finally {
      set({ user: null, accessToken: null, isAuthenticated: false, isLoading: false });
    }
  },

  checkAuth: async () => {
    set({ isLoading: true });
    try {
      // Sahifa yangilanganda xotira bo'sh bo'ladi, shuning uchun birinchi bo'lib 
      // backenddan yangi accessToken so'raymiz (u cookiedagi refresh token orqali beradi)
      const refreshResponse = await authApi.refresh();
      const newAccessToken = refreshResponse.accessToken;

      // Yangi olingan token yordamida user kimligini aniqlaymiz
      set({ accessToken: newAccessToken });
      const userData = await authApi.whoami();
      
      set({ user: userData, isAuthenticated: true });
      console.log('🔄 [SESSIA TIKLANDI] Yangi access token olindi va profil yuklandi.');
    } catch (e) {
      set({ user: null, accessToken: null, isAuthenticated: false });
      console.log('⚠️ [SESSIA YO\'Q] Refresh token topilmadi yoki eskirgan.');
    } finally {
      set({ isLoading: false });
    }
  }
}));
