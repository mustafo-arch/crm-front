import React from 'react';
import { NavLink } from 'react-router-dom';

export const Sidebar = () => {
  return (
    <aside style={styles.sidebar}>
      {/* LOGO QISMI */}
      <div style={styles.logoSection}>
        <h1 style={styles.logoText}>Silicon CRM</h1>
        <span style={styles.badge}>ADMIN PANEL</span>
      </div>

      {/* MENYULAR RO'YXATI */}
      <nav style={styles.nav}>
        <NavLink 
          to="/dashboard" 
          style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}
        >
          📊 Dashboard
        </NavLink>

        <NavLink 
          to="/teachers" 
          style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}
        >
          🧑‍🏫 O'qituvchilar
        </NavLink>

        <NavLink 
          to="/groups" 
          style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}
        >
          👥 Guruhlar
        </NavLink>

        <NavLink 
          to="/students" 
          style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}
        >
          🎓 Talabalar
        </NavLink>

        <NavLink 
          to="/rooms" 
          style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}
        >
          🏢 Xonalar
        </NavLink>

        <NavLink 
          to="/attendance" 
          style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}
        >
          📅 Davomat
        </NavLink>

        <NavLink 
          to="/finance" 
          style={({ isActive }) => isActive ? { ...styles.link, ...styles.activeLink } : styles.link}
        >
          💰 Moliya
        </NavLink>
      </nav>
    </aside>
  );
};

// 💅 SIDEBAR DIZAYN STYLES
const styles: Record<string, React.CSSProperties> = {
  sidebar: {
    width: '260px',
    height: '100vh',
    backgroundColor: '#0f172a', // To'q ko'k / qora fon (Professional rang)
    color: '#94a3b8',
    display: 'flex',
    flexDirection: 'column',
    position: 'fixed',
    top: 0,
    left: 0,
    borderRight: '1px solid #1e293b',
    fontFamily: 'sans-serif'
  },
  logoSection: {
    padding: '24px',
    borderBottom: '1px solid #1e293b',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px'
  },
  logoText: {
    color: '#f8fafc',
    fontSize: '20px',
    fontWeight: 700,
    margin: 0,
    letterSpacing: '0.5px'
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#1e293b',
    color: '#38bdf8',
    fontSize: '11px',
    fontWeight: 600,
    padding: '2px 8px',
    borderRadius: '4px',
    letterSpacing: '0.5px'
  },
  nav: {
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    flex: 1
  },
  link: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 16px',
    color: '#94a3b8',
    textDecoration: 'none',
    fontSize: '14px',
    fontWeight: 500,
    borderRadius: '8px',
    transition: 'all 0.2s ease'
  },
  // Aktiv sahifa uchun dizayn (Sening loyihangdagi ko'k rangga moslandi)
  activeLink: {
    backgroundColor: '#2563eb',
    color: '#ffffff',
    fontWeight: 600,
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2)'
  }
};