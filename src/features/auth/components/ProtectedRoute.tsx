import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/auth.store';

export const ProtectedRoute = () => {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'sans-serif' }}>
        <h3>Yuklanmoqda...</h3>
      </div>
    );
  }

  // Agar user avtorizatsiyadan o'tmagan bo'lsa, login sahifasiga
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};