import { $api } from '../../../service/api';
import type { Room, CreateRoomPayload, UpdateRoomPayload } from '../types/rooms.types';

const API_URL = '/rooms';

export const roomsApi = {
  // Barcha faol xonalarni olish
  getAll: async (p0: never[]): Promise<Room[]> => {
    const response = await $api.get<Room[]>(API_URL);
    return response.data;
  },

  // Bitta xonani ID bo'yicha olish
  getOne: async (id: string): Promise<Room> => {
    const response = await $api.get<Room>(`${API_URL}/${id}`);
    return response.data;
  },

  // Yangi xona yaratish
  create: async (payload: CreateRoomPayload): Promise<Room> => {
    const response = await $api.post<Room>(API_URL, payload);
    return response.data;
  },

  // Xonani tahrirlash
  update: async (id: string, payload: UpdateRoomPayload): Promise<Room> => {
    const response = await $api.patch<Room>(`${API_URL}/${id}`, payload);
    return response.data;
  },

  // Xonani o'chirish (Soft-delete)
  remove: async (id: string): Promise<Room> => {
    const response = await $api.delete<Room>(`${API_URL}/${id}`);
    return response.data;
  },
};