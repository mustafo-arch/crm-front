import React, { useEffect, useState } from 'react';
import { roomsApi } from '../api/rooms.api';
import { CreateRoomModal } from '../components/CreateRoomModal';
import { UpdateRoomModal } from '../components/UpdateRoomModal';
import type { Room } from '../types/rooms.types';

export const RoomListPage = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Modallar holati
  const [isCreateOpen, setIsCreateOpen] = useState<boolean>(false);
  const [isUpdateOpen, setIsUpdateOpen] = useState<boolean>(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const fetchRooms = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await roomsApi.getAll();
      setRooms(data);
    } catch (err) {
      console.error(err);
      setError('Xonalarni yuklashda xatolik yuz berdi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchRooms();
  }, []);

  const handleEditClick = (room: Room) => {
    setSelectedRoom(room);
    setIsUpdateOpen(true);
  };

  const handleRemove = async (id: string) => {
    if (window.confirm("Ushbu xonani o'chirmoqchimisiz? (Xona nofaol holatga o'tadi)")) {
      try {
        await roomsApi.remove(id);
        fetchRooms();
      } catch (err) {
        console.error(err);
        alert('Xonani o\'chirishda xatolik yuz berdi');
      }
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <h2 style={styles.pageTitle}>🏢 O'quv xonalari</h2>
        <button onClick={() => setIsCreateOpen(true)} style={styles.addBtn}>
          + Yangi xona qo'shish
        </button>
      </div>

      {error && <div style={styles.errorBox}>{error}</div>}

      {loading ? (
        <div style={styles.loadingText}>Xonalar yuklanmoqda...</div>
      ) : (
        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thRow}>
                <th style={styles.th}>Xona nomi</th>
                <th style={styles.th}>Sig'imi (O'quvchilar soni)</th>
                <th style={styles.th}>Holati</th>
                <th style={styles.th}>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {rooms.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ ...styles.td, textAlign: 'center', color: '#9ca3af' }}>
                    Faol xonalar topilmadi.
                  </td>
                </tr>
              ) : (
                rooms.map((room) => (
                  <tr key={room.id} style={styles.tr}>
                    <td style={{ ...styles.td, fontWeight: 600, color: '#111827' }}>{room.name}</td>
                    <td style={styles.td}>{room.capacity} ta joy</td>
                    <td style={styles.td}>
                      <span style={styles.badgeActive}>Faol</span>
                    </td>
                    <td style={styles.td}>
                      <div style={styles.actionGroup}>
                        <button onClick={() => handleEditClick(room)} style={styles.editBtn}>
                          Tahrirlash ✏️
                        </button>
                        <button onClick={() => handleRemove(room.id)} style={styles.deleteBtn}>
                          O'chirish 🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      <CreateRoomModal isOpen={isCreateOpen} onClose={() => setIsCreateOpen(false)} onSuccess={fetchRooms} />
      
      <UpdateRoomModal 
        isOpen={isUpdateOpen} 
        onClose={() => { setIsUpdateOpen(false); setSelectedRoom(null); }} 
        onSuccess={fetchRooms} 
        room={selectedRoom} 
      />
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: { padding: '24px', fontFamily: 'sans-serif', backgroundColor: '#f9fafb', minHeight: '100vh' },
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  pageTitle: { fontSize: '22px', fontWeight: 700, color: '#1f2937', margin: 0 },
  addBtn: { padding: '10px 18px', backgroundColor: '#10b981', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 600 },
  tableCard: { backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  thRow: { backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' },
  th: { padding: '14px 16px', fontSize: '13px', fontWeight: 600, color: '#4b5563', textTransform: 'uppercase' },
  tr: { borderBottom: '1px solid #e5e7eb' },
  td: { padding: '14px 16px', fontSize: '14px', color: '#374151' },
  actionGroup: { display: 'flex', gap: '8px' },
  editBtn: { padding: '6px 12px', backgroundColor: '#f3f4f6', border: '1px solid #d1d5db', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' },
  deleteBtn: { padding: '6px 12px', backgroundColor: '#fee2e2', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', color: '#dc2626' },
  errorBox: { padding: '12px', backgroundColor: '#fee2e2', color: '#dc2626', borderRadius: '8px', marginBottom: '16px' },
  loadingText: { textAlign: 'center', padding: '40px', color: '#6b7280' },
  badgeActive: { padding: '4px 10px', backgroundColor: '#def7ec', color: '#03543f', borderRadius: '6px', fontSize: '12px', fontWeight: 600 }
};