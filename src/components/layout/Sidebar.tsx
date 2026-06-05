import { Link, useLocation } from 'react-router-dom';
import { useAuthStore } from '../../features/auth/store/auth.store';

export const Sidebar = () => {
  const { user } = useAuthStore();
  const location = useLocation();

  // Menyular ro'yxati va ularga ruxsat berilgan rollar
  const menuItems = [
    { path: '/dashboard', label: '📊 Dashboard', roles: ['ADMIN', 'MANAGER', 'TEACHER'] },
    { path: '/attendance', label: '📅 Davomat', roles: ['ADMIN', 'MANAGER', 'TEACHER'] },
    { path: '/groups', label: '👥 Guruhlar', roles: ['ADMIN', 'MANAGER', 'TEACHER'] },
    { path: '/students', label: '🎓 Talabalar', roles: ['ADMIN', 'MANAGER'] },
    { path: '/finance', label: '💰 Moliya', roles: ['ADMIN'] },
    { path: '/teachers', label: '👨‍🏫 O\'qituvchilar', roles: ['ADMIN'] },
  ];

  return (
    <div style={styles.sidebar}>
      <div style={styles.logo}>⚡ TEAM CRM</div>
      <nav style={styles.nav}>
        {menuItems.map((item) => {
          // Agar foydalanuvchi roli ushbu menyuga to'g'ri kelmasa, uni ko'rsatmaymiz
          if (user && !item.roles.includes(user.role)) return null;

          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                ...styles.link,
                backgroundColor: isActive ? '#374151' : 'transparent',
                color: isActive ? '#ffffff' : '#9ca3af',
              }}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

const styles = {
  sidebar: { width: '260px', backgroundColor: '#1f2937', height: '100vh', display: 'flex', flexDirection: 'column' as const, color: '#fff' },
  logo: { padding: '24px', fontSize: '20px', fontWeight: 'bold', borderBottom: '1px solid #374151', textAlign: 'center' as const, color: '#3b82f6' },
  nav: { display: 'flex', flexDirection: 'column' as const, gap: '4px', padding: '16px' },
  link: { padding: '12px 16px', borderRadius: '8px', textDecoration: 'none', fontWeight: 500, transition: 'all 0.2s' },
};