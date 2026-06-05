export type UserRole = 'ADMIN' | 'TEACHER' | 'STUDENT' | 'MANAGER'; // Prisma Rolllari

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phone: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export interface RefreshResponse {
  accessToken: string;
}

export interface JwtPayload {
  sub: string;
  role: UserRole;
  isActive: boolean;
  exp: number;
}