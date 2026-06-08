import { $api } from '../../../service/api';
import type { 
  Group, 
  GroupQuery, 
  GroupsResponse, 
  GroupStats, 
  GroupStudentsResponse 
} from '../types/groups.types';

export const groupsApi = {
  /**
   * 1. Barcha guruhlarni olish
   */
  getAll: async (params: GroupQuery): Promise<GroupsResponse> => {
    const response = await $api.get<GroupsResponse>('/groups', { params });
    return response.data;
  },

  /**
   * 2. ID bo'yicha bitta guruhni olish
   */
  getOne: async (id: string): Promise<Group> => {
    const response = await $api.get<Group>(`/groups/${id}`);
    return response.data;
  },

  /**
   * 3. Guruh statistikasini olish
   */
  getStats: async (id: string): Promise<GroupStats> => {
    const response = await $api.get<GroupStats>(`/groups/${id}/stats`);
    return response.data;
  },

  /**
   * 4. Guruhdagi faol o'quvchilar ro'yxatini olish
   */
  getStudents: async (id: string): Promise<GroupStudentsResponse> => {
    const response = await $api.get<GroupStudentsResponse>(`/groups/${id}/students`);
    return response.data;
  },

  /**
   * 5. Yangi guruh ochish
   */
  create: async (
    dto: Omit<Group, 'id' | 'isActive' | 'createdAt' | 'updatedAt' | 'deactivatedAt' | 'deactivateReason'>
  ): Promise<Group> => {
    const response = await $api.post<Group>('/groups', dto);
    return response.data;
  },

  /**
   * 6. Guruh ma'lumotlarini tahrirlash
   */
  update: async (id: string, dto: Partial<Group> & { deactivateReason?: string }): Promise<Group> => {
    const response = await $api.patch<Group>(`/groups/${id}`, dto);
    return response.data;
  },

  /**
   * 7. Guruhni arxivlash (Soft delete)
   */
  remove: async (id: string, reason?: string): Promise<Group> => {
    const response = await $api.delete<Group>(`/groups/${id}`, {
      params: { reason },
    });
    return response.data;
  },
};