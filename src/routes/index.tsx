import { createBrowserRouter, Navigate } from 'react-router-dom';
import { MainLayout } from '../components/layout/MainLayout';
import { LoginPage } from '../features/auth/pages/LoginPage'; // O'zingdagi yo'l
import { TeacherListPage } from '../features/teacher/pages/TeacherListPage';
import { RoomListPage } from '../features/room/pages/RoomListPage';
import { StudentListPage } from '../features/students/pages/StudentListPage';
import { GroupListPage } from '../features/group/pages/GroupListPage';

// 🆕 Davomat sahifasini import qilamiz
import { AttendanceListPage } from '../features/attendance/pages/AttendanceListPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />, 
  },
  {
    path: '/',
    element: <MainLayout />, 
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <div>Dashboard — Statistika</div>,
      },
      {
        path: 'teachers',
        element: <TeacherListPage />,
      },
      {
        path: 'students',
        element: <StudentListPage />,
      },
      {
        path: 'rooms',
        element: <RoomListPage />,
      },
      {
        path: 'groups',
        element: <GroupListPage />,
      },
      // 🆕 Davomat uchun yo'l
      {
        path: 'attendance', 
        element: <AttendanceListPage />,
      },
      {
        path: '*',
        element: (
          <div style={{ padding: '20px', textAlign: 'center' }}>
            ⚠️ Sahifa topilmadi.
          </div>
        ),
      }
    ],
  },
]);