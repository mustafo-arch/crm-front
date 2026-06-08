import { $api } from "../../../service/api";
import type { CreateTeacherPayload, QueryTeacherDto, Teacher, TeacherGroup, TeachersResponse, UpdateTeacherPayload } from "../types/teachers.types";


export const teachersApi = {
  // Qaytarish tipi endi aniq TeachersResponse (toza array emas)
  getAll: async (params?: QueryTeacherDto): Promise<TeachersResponse> => {
    const response = await $api.get<TeachersResponse>('/teachers', { params });
    return response.data;
  },

  getById: async (id: string): Promise<Teacher> => {
    const response = await $api.get<Teacher>(`/teachers/${id}`);
    return response.data;
  },

  create: async (data: CreateTeacherPayload): Promise<Teacher> => {
    const response = await $api.post<Teacher>('/teachers', data);
    return response.data;
  },

  update: async (id: string, data: UpdateTeacherPayload): Promise<Teacher> => {
    const response = await $api.patch<Teacher>(`/teachers/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<{ message: string }> => {
    const response = await $api.delete<{ message: string }>(`/teachers/${id}`);
    return response.data;
  },

  restore: async (id: string): Promise<Teacher> => {
    const response = await $api.patch<Teacher>(`/teachers/${id}/restore`);
    return response.data;
  },

  getMyGroups: async (): Promise<TeacherGroup[]> => {
    const response = await $api.get<TeacherGroup[]>('/teachers/my-groups');
    return response.data;
  }
};