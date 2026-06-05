import { useAuthStore } from '../../features/auth/store/auth.store';

export const Navbar = () => {
  const { user, logout } = useAuthStore();

  return (
    <div style={styles.navbar}>
      <div style={styles.pageTitle}>Tizim boshqaruvi</div>
      <div style={styles.userSection}>
        <div style={styles.userInfo}>
          <span style={styles.userName}>{user?.firstName} {user?.lastName}</span>
          <span style={styles.userRole}>{user?.role}</span>
        </div>
        <button onClick={logout} style={styles.logoutBtn}>Chiqish 🚪</button>
      </div>
    </div>
  );
};

const styles = {
  navbar: { height: '64px', backgroundColor: '#ffffff', borderBottom: '1px solid #e5e7eb', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 24px' },
  pageTitle: { fontSize: '18px', fontWeight: 600, color: '#111827' },
  userSection: { display: 'flex', alignItems: 'center', gap: '16px' },
  userInfo: { display: 'flex', flexDirection: 'column' as const, textAlign: 'right' as const },
  userName: { fontSize: '14px', fontWeight: 500, color: '#374151' },
  userRole: { fontSize: '12px', color: '#9ca3af', fontWeight: 'bold' },
  logoutBtn: { padding: '6px 12px', backgroundColor: '#fee2e2', color: '#dc2626', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 500 },
};