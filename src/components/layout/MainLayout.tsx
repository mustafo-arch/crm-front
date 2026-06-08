import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export const MainLayout = () => {


  return (
    <div style={styles.layoutContainer}>
      {/* Chap panel menyu */}
      <Sidebar />

      {/* O'ng tarafdagi umumiy blok */}
      <div style={styles.mainContent}>
        {/* Yuqori navbar */}
        <Navbar />

        {/* Ichki sahifalar (Dashboard, Teachers, Groups va h.k.) ochiladigan joy */}
        <main style={styles.pageWrapper}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

// CSS uslublari
const styles: Record<string, React.CSSProperties> = {
  layoutContainer: { 
    display: 'flex', 
    minHeight: '100vh', 
    backgroundColor: '#f9fafb' 
  },
  mainContent: { 
    flex: 1, 
    marginLeft: '260px', 
    display: 'flex', 
    flexDirection: 'column', 
    minWidth: 0 
  },
  pageWrapper: { 
    marginTop: '64px', 
    padding: '24px', 
    flex: 1, 
    overflowY: 'auto' 
  }
};