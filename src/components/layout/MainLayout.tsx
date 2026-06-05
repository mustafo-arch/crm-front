import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Navbar } from './Navbar';

export const MainLayout = () => {
  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', backgroundColor: '#f9fafb' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          <Outlet /> {/* Ichki sahifalar (Dashboard, Finance va h.k.) shu yerga yuklanadi */}
        </div>
      </div>
    </div>
  );
};