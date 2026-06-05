export const DashboardPage = () => {
  // Bularni keyinchalik backenddan statistika endpoint ochib olamiz
  const stats = [
    { title: 'Jami O\'quvchilar', count: '1,240 ta', color: '#3b82f6' },
    { title: 'Aktiv Guruhlar', count: '42 ta', color: '#10b981' },
    { title: 'O\'qituvchilar', count: '18 ta', color: '#8b5cf6' },
    { title: 'Shu oydagi tushum', count: '24,500,000 so\'m', color: '#f59e0b' },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: '20px', color: '#111827' }}>Asosiy ko'rsatkichlar</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
        {stats.map((stat, idx) => (
          <div key={idx} style={{ backgroundColor: '#fff', padding: '24px', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', borderLeft: `6px solid ${stat.color}` }}>
            <div style={{ color: '#6b7280', fontSize: '14px', fontWeight: 500, marginBottom: '8px' }}>{stat.title}</div>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#111827' }}>{stat.count}</div>
          </div>
        ))}
      </div>
    </div>
  );
};