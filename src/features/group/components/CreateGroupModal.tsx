import React, { useState } from 'react';
import { groupsApi } from '../api/groups.api';
import type { GroupModuleRoom } from '../types/groups.types';
import { AxiosError } from 'axios';

interface CreateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  rooms: GroupModuleRoom[];
}

// Barcha fieldlar aniq ko'rsatilgan
interface GroupFormData {
  name: string;
  capacity: number;
  daysPattern: 'ODD' | 'EVEN';
  startTime: string;
  endTime: string;
  monthlyFee: number;
  roomId: string;
}

export const CreateGroupModal: React.FC<CreateGroupModalProps> = ({ 
  isOpen, onClose, onSuccess, rooms 
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState<GroupFormData>({
    name: '',
    capacity: 10,
    daysPattern: 'ODD',
    startTime: '09:00',
    endTime: '10:30',
    monthlyFee: 0,
    roomId: rooms[0]?.id || '', // Birinchi xonani default tanlash
  });

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Backendga aynan shu formatda yuborishimiz kerak
      await groupsApi.create({
        name: formData.name,
        capacity: Number(formData.capacity),
        daysPattern: formData.daysPattern,
        startTime: formData.startTime,
        endTime: formData.endTime,
        monthlyFee: Number(formData.monthlyFee),
        roomId: formData.roomId || null,
      });
      
      onSuccess();
      onClose();
    } catch (err: unknown) {
      const error = err as AxiosError<{ message: string }>;
      console.error('API Error:', error.response?.data);
      alert(error.response?.data?.message || 'Guruh yaratishda xatolik yuz berdi!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.modal}>
        <h3 style={modalStyles.title}>Yangi guruh ochish</h3>
        <form onSubmit={handleSubmit} style={modalStyles.form}>
          
          <div style={modalStyles.field}>
            <label style={modalStyles.label}>Guruh nomi</label>
            <input required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} style={modalStyles.input} />
          </div>

          <div style={modalStyles.row}>
            <div style={modalStyles.field}>
              <label style={modalStyles.label}>Sig'im</label>
              <input type="number" value={formData.capacity} onChange={(e) => setFormData({...formData, capacity: Number(e.target.value)})} style={modalStyles.input} />
            </div>
            <div style={modalStyles.field}>
              <label style={modalStyles.label}>Narx (so'm)</label>
              <input type="number" value={formData.monthlyFee} onChange={(e) => setFormData({...formData, monthlyFee: Number(e.target.value)})} style={modalStyles.input} />
            </div>
          </div>

          <div style={modalStyles.field}>
            <label style={modalStyles.label}>Kunlar tartibi</label>
            <select value={formData.daysPattern} onChange={(e) => setFormData({...formData, daysPattern: e.target.value as 'ODD' | 'EVEN'})} style={modalStyles.input}>
              <option value="ODD">Toq kunlar (Dush-Chor-Jum)</option>
              <option value="EVEN">Juft kunlar (Sesh-Pay-Shan)</option>
            </select>
          </div>

          <div style={modalStyles.row}>
            <div style={modalStyles.field}>
              <label style={modalStyles.label}>Boshlanish</label>
              <input type="time" value={formData.startTime} onChange={(e) => setFormData({...formData, startTime: e.target.value})} style={modalStyles.input} />
            </div>
            <div style={modalStyles.field}>
              <label style={modalStyles.label}>Tugash</label>
              <input type="time" value={formData.endTime} onChange={(e) => setFormData({...formData, endTime: e.target.value})} style={modalStyles.input} />
            </div>
          </div>

          <div style={modalStyles.field}>
            <label style={modalStyles.label}>Xona</label>
            <select value={formData.roomId} onChange={(e) => setFormData({...formData, roomId: e.target.value})} style={modalStyles.input}>
              {rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </div>
          
          <div style={modalStyles.actions}>
            <button type="button" onClick={onClose} style={modalStyles.cancelBtn}>Bekor qilish</button>
            <button type="submit" disabled={loading} style={modalStyles.saveBtn}>
              {loading ? 'Saqlanmoqda...' : 'Saqlash'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const modalStyles: Record<string, React.CSSProperties> = {
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { backgroundColor: '#fff', padding: '24px', borderRadius: '12px', width: '400px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
  title: { margin: '0 0 16px 0', fontSize: '18px' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  field: { display: 'flex', flexDirection: 'column' },
  label: { fontSize: '12px', fontWeight: 600, color: '#666', marginBottom: '4px' },
  input: { padding: '8px', borderRadius: '6px', border: '1px solid #ccc' },
  row: { display: 'flex', gap: '10px' },
  actions: { display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' },
  saveBtn: { padding: '8px 16px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' },
  cancelBtn: { padding: '8px 16px', backgroundColor: '#e5e7eb', border: 'none', borderRadius: '6px', cursor: 'pointer' }
};