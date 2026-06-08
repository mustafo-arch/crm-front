export interface Group {
  id: string;
  name: string;
  capacity: number;
  daysPattern: 'ODD' | 'EVEN';
  startTime: string;
  endTime: string;
  monthlyFee: number;
  isActive: boolean;
  roomId: string | null;
  deactivatedAt: string | null;
  deactivateReason: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface GroupQuery {
  search?: string;
  daysPattern?: 'ODD' | 'EVEN';
  isActive?: boolean;
  roomId?: string;
  page?: number;
  limit?: number;
}

export interface GroupsResponse {
  items: Group[];
  meta: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

export interface GroupStats {
  group: {
    id: string;
    name: string;
    isActive: boolean;
    capacity: number;
  };
  activeEnrollments: number;
  remaining: number;
  isFull: boolean;
}

// 🆕 Talabalar ro'yxati uchun aniq tiplar
export interface GroupStudent {
  enrollmentId: string;
  studentId: string;
  userId: string;
  fullName: string;
  phone: string;
  joinDate: string;
}

export interface GroupStudentsResponse {
  group: {
    id: string;
    name: string;
  };
  students: GroupStudent[];
}

// Xonalar moduli uchun umumiy tip (konflikt bo'lmasligi uchun)
export interface GroupModuleRoom {
  id: string;
  name: string;
  capacity: number;
}