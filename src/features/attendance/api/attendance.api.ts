import { $api } from '../../../service/api';
import { AttendanceStatus, type AttendanceSheet } from '../types/attendance.types';

export const attendanceApi = {
  // 1. O'qituvchilar uchun kunlik davomat jadvali (Faqat TEACHER roli uchun)
  getTeacherGroupSheet: async (groupId: string, date: string): Promise<AttendanceSheet> => {
    const { data } = await $api.get(`/teacher/attendance/group/${groupId}`, { params: { date } });
    return data;
  },

  // 2. Admin va O'qituvchilar uchun oylik umumiy davomat jadvali (Ikkala rolga ham ochiq)
  getGroupMonthSheets: async (groupId: string, month: string) => {
    const { data } = await $api.get(`/attendance/group/${groupId}/month`, { params: { month } });
    return data;
  },

  // Davomatni yangilash (Bulk Update)
  updateSheet: async (sheetId: string, items: { studentId: string; status: AttendanceStatus; comment?: string }[]) => {
    return await $api.patch(`/teacher/attendance/sheet/${sheetId}`, { items });
  }
};