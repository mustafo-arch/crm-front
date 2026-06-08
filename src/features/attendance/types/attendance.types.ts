// Backenddagi enumga mos string qiymatlar
export enum AttendanceStatus {
  PRESENT = 'PRESENT',
  ABSENT = 'ABSENT',
  LATE = 'LATE',
  UNKNOWN = 'UNKNOWN',
}

export interface AttendanceStudent {
  studentId: string;
  fullName: string;
  status: AttendanceStatus;
  comment?: string | null;
}

export interface AttendanceSheet {
  sheetId: string;
  date: string;
  lesson: number | null;
  status: 'OPEN' | 'LOCKED';
  students: AttendanceStudent[];
}