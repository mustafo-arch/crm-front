export interface Student {
  id: string;
  userId: string;
  fullName: string;
  phone: string;
  isActive: boolean;
  dateOfBirth: string | null; // ISO Date yoki YYYY-MM-DD
  startDate: string | null;   // ISO Date yoki YYYY-MM-DD
  createdAt: string;
}

export interface QueryStudentParams {
  search?: string;
  isActive?: boolean;
  page?: number;
  limit?: number;
}

export interface StudentsResponse {
  items: Student[];
  meta: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

export interface CreateStudentPayload {
  firstName: string;
  lastName: string;
  phone: string;
  password?: string;
  dateOfBirth?: string; // YYYY-MM-DD
  startDate?: string;   // YYYY-MM-DD
}

export interface UpdateStudentPayload {
  firstName?: string;
  lastName?: string;
  phone?: string;
  password?: string;
  isActive?: boolean;
  dateOfBirth?: string; // YYYY-MM-DD
  startDate?: string;   // YYYY-MM-DD
}