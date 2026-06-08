// ❌ Eski noto'g'ri import: import axios from 'axios';
//  Loyihangizdagi tayyor sozlangan api obyektini import qiling:
import { $api } from '../../../service/api';
import type { 
  Student, 
  QueryStudentParams, 
  StudentsResponse, 
  CreateStudentPayload, 
  UpdateStudentPayload 
} from '../types/students.types';

const API_URL = '/students'; 

export const studentsApi = {
  // Barcha talabalarni olish
  getAll: async (params: QueryStudentParams): Promise<StudentsResponse> => {
    // axios o'rniga loyihangizning 'api' obyektidan foydalanamiz
    const response = await $api.get<StudentsResponse>(API_URL, { params });
    return response.data;
  },

  // Bitta talabani olish
  getOne: async (id: string): Promise<Student> => {
    const response = await $api.get<Student>(`${API_URL}/${id}`);
    return response.data;
  },

  // Yangi talaba yaratish
  create: async (payload: CreateStudentPayload): Promise<Student> => {
    // 🚀 Bu yerda ham 'api' ishlatiladi, u avtomat backend portini (masalan, :5000) va tokenni biriktiradi
    const response = await $api.post<Student>(API_URL, payload);
    return response.data;
  },

  // Yangilash
  update: async (id: string, payload: UpdateStudentPayload): Promise<Student> => {
    const response = await $api.patch<Student>(`${API_URL}/${id}`, payload);
    return response.data;
  },

  // O'chirish (Soft delete)
  remove: async (id: string): Promise<Student> => {
    const response = await $api.delete<Student>(`${API_URL}/${id}`);
    return response.data;
  },

  // Qayta tiklash
  restore: async (id: string): Promise<Student> => {
    const response = await $api.patch<Student>(`${API_URL}/${id}/restore`);
    return response.data;
  }
};