import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { useAuthStore } from './features/auth/store/auth.store';
import { router } from './routes'; // 🚀 Yangi yaratgan routerimizni import qilamiz

function App() {
  const { checkAuth, isLoading } = useAuthStore();

  useEffect(() => {
    // Sahifa yangilanganda token bo'lsa, backenddan user ma'lumotlarini tortadi
    checkAuth();
  }, [checkAuth]);

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontFamily: 'sans-serif' }}>
        <h2>Tizim yuklanmoqda...🔄</h2>
      </div>
    );
  }

  // 🎯 Toza va lo'nda: faqat provayderni qaytaramiz
  return <RouterProvider router={router} />;
}

export default App;