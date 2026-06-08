// Backend toView(row) metodidan qaytadigan aniq obyekt strukturasi
export interface Teacher {
  id: string;
  userId: string;
  fullName: string; // firstName va lastName o'rniga yagona fullName
  phone: string;
  isActive: boolean;
  photoUrl: string | null;
  monthlySalary: string | null;
  percentShare: string | null;
  createdAt: string;
}

// Backend findAll() metodidan qaytadigan paginatsiya formati
export interface TeachersResponse {
  meta: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
  items: Teacher[]; // O'qituvchilar ro'yxati items ichida keladi
}

// O'qituvchining shaxsiy guruhlari (findMyGroups dan qaytadigan format)
export interface TeacherGroup {
  groupId: string;
  groupName: string;
  daysPattern: string;
  startTime: string;
  endTime: string;
  room: {
    id: string;
    name: string;
    capacity: number;
  } | null;
  assignmentId: string;
  role: string;
}

export interface QueryTeacherDto {
  search?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface CreateTeacherPayload {
  userId?: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
  password?: string;
  monthlySalary?: string | null;
  percentShare?: string | null;
  photoUrl?: string;
}

export type UpdateTeacherPayload = Partial<Omit<CreateTeacherPayload, 'userId'>>;