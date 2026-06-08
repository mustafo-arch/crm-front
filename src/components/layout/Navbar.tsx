import { useAuthStore } from '../../features/auth/store/auth.store';
import { useNavigate } from 'react-router-dom';

export const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = async () => {
    if (window.confirm('Tizimdan chiqmoqchimisiz?')) {
      await logout();
      navigate('/login');
    }
  };

  return (
    <header style={styles.navbar}>
      <div style={styles.welcome}>
        Xush kelibsiz, <strong style={{ color: '#111827' }}>{user?.firstName} {user?.lastName}</strong> 👋
      </div>
      
      <div style={styles.profileSection}>
        <div style={styles.avatar}>
          {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
        </div>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Chiqish 🚪
        </button>
      </div>
    </header>
  );
};

const styles: Record<string, React.CSSProperties> = {
  navbar: { height: '64px', backgroundColor: '#fff', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px', position: 'fixed', top: 0, left: '260px', right: 0, zIndex: 100, fontFamily: 'sans-serif' },
  welcome: { fontSize: '15px', color: '#4b5563' },
  profileSection: { display: 'flex', alignItems: 'center', gap: '14px' },
  avatar: { width: '36px', height: '36px', backgroundColor: '#eff6ff', color: '#2563eb', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold', fontSize: '14px', border: '1px solid #bfdbfe' },
  logoutBtn: { padding: '6px 12px', backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600, fontSize: '13px', transition: '0.2s' }
};