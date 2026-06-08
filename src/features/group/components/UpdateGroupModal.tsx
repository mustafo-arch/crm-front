import React, { useState, useEffect } from 'react';
import { groupsApi } from '../api/groups.api';
import type { Group, GroupModuleRoom } from '../types/groups.types';
import { AxiosError } from 'axios';

interface UpdateGroupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  group: Group | null;
  rooms: GroupModuleRoom[];
}

export const UpdateGroupModal: React.FC<UpdateGroupModalProps> = ({ 
  isOpen, 
  onClose, 
  onSuccess, 
  group, 
  rooms 
}) => {
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    name: '',
    capacity: 10,
    daysPattern: 'ODD' as 'ODD' | 'EVEN',
    startTime: '09:00',
    endTime: '10:30',
    monthlyFee: 0,
    roomId: '',
  });

  // Guruh tanlanganda formani o'sha ma'lumotlar bilan to'ldirish
  useEffect(() => {
    if (group) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData({
        name: group.name,
        capacity: group.capacity,
        daysPattern: group.daysPattern,
        startTime: group.startTime,
        endTime: group.endTime,
        monthlyFee: Number(group.monthlyFee),
        roomId: group.roomId || rooms[0]?.id || '',
      });
    }
  }, [group, rooms]);

  if (!isOpen || !group) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      await groupsApi.update(group.id, {
        ...formData,
        monthlyFee: Number(formData.monthlyFee),
        capacity: Number(formData.capacity),
      });
      onSuccess();
      onClose();
    } catch (err: unknown) {
      const error = err as AxiosError<{ message: string }>;
      alert(error.response?.data?.message || 'Guruhni yangilashda xatolik!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={modalStyles.overlay}>
      <div style={modalStyles.modal}>
        <h3 style={modalStyles.title}>Guruhni tahrirlash: {group.name}</h3>
        <form onSubmit={handleSubmit} style={modalStyles.form}>
          <input 
            required 
            placeholder="Guruh nomi" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})} 
            style={modalStyles.input} 
          />
          <div style={modalStyles.row}>
            <input 
              type="number" 
              placeholder="Sig'im" 
              value={formData.capacity}
              onChange={(e) => setFormData({...formData, capacity: Number(e.target.value)})} 
              style={modalStyles.input} 
            />
            <input 
              type="number" 
              placeholder="Narx" 
              value={formData.monthlyFee}
              onChange={(e) => setFormData({...formData, monthlyFee: Number(e.target.value)})} 
              style={modalStyles.input} 
            />
          </div>
          <select 
            value={formData.daysPattern}
            onChange={(e) => setFormData({...formData, daysPattern: e.target.value as 'ODD' | 'EVEN'})} 
            style={modalStyles.input}
          >
            <option value="ODD">Toq kunlar (ODD)</option>
            <option value="EVEN">Juft kunlar (EVEN)</option>
          </select>
          <div style={modalStyles.row}>
            <input 
              type="time" 
              value={formData.startTime}
              onChange={(e) => setFormData({...formData, startTime: e.target.value})} 
              style={modalStyles.input} 
            />
            <input 
              type="time" 
              value={formData.endTime}
              onChange={(e) => setFormData({...formData, endTime: e.target.value})} 
              style={modalStyles.input} 
            />
          </div>
          <select 
            value={formData.roomId}
            onChange={(e) => setFormData({...formData, roomId: e.target.value})} 
            style={modalStyles.input}
          >
            {rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          
          <div style={modalStyles.actions}>
            <button type="button" onClick={onClose} style={modalStyles.cancelBtn}>Bekor qilish</button>
            <button type="submit" disabled={loading} style={modalStyles.saveBtn}>
              {loading ? 'Saqlanmoqda...' : 'O\'zgarishlarni saqlash'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// CSS-lar bir xil bo'lishi uchun (yoki bitta faylga chiqarib qo'yish kerak)
const modalStyles: Record<string, React.CSSProperties> = {
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { backgroundColor: '#fff', padding: '24px', borderRadius: '12px', width: '400px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
  title: { margin: '0 0 16px 0', fontSize: '18px', color: '#111827' },
  form: { display: 'flex', flexDirection: 'column', gap: '12px' },
  input: { padding: '10px', borderRadius: '6px', border: '1px solid #d1d5db', width: '100%' },
  row: { display: 'flex', gap: '8px' },
  actions: { display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' },
  saveBtn: { padding: '10px 20px', backgroundColor: '#059669', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 },
  cancelBtn: { padding: '10px 20px', backgroundColor: '#f3f4f6', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }
};