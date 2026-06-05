import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './features/auth/store/auth.store';
import { LoginPage } from './features/auth/pages/LoginPage';
import { ProtectedRoute } from './features/auth/components/ProtectedRoute';
import { MainLayout } from './components/layout/MainLayout';
import { DashboardPage } from './features/dashboard/dashboard/DashboardPage';

function App() {
  const { checkAuth, isLoading } = useAuthStore();

  useEffect(() => {
    // Sahifa yangilanganda localStorageda token bo'lsa, backenddan user ma'lumotlarini tortadi
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'sans-serif' }}>
        <h2>Tizim yuklanmoqda...</h2>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        {/* Himoyalangan qism */}
        <Route element={<ProtectedRoute />}>
          <Route element={<MainLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/attendance" element={<div>📅 Davomat sahifasi</div>} />
            <Route path="/groups" element={<div>👥 Guruhlar sahifasi</div>} />
            <Route path="/students" element={<div>🎓 Talabalar sahifasi</div>} />
            <Route path="/finance" element={<div>💰 Moliya sahifasi</div>} />
            <Route path="/teachers" element={<div>👨‍🏫 O'qituvchilar sahifasi</div>} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;