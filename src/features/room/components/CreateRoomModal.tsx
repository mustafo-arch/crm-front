import React, { useState } from 'react';
import { roomsApi } from '../api/rooms.api';

interface AxiosErrorResponse {
  response?: {
    data?: {
      message?: string;
    };
  };
}

interface CreateRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const CreateRoomModal = ({ isOpen, onClose, onSuccess }: CreateRoomModalProps) => {
  const [name, setName] = useState<string>('');
  const [capacity, setCapacity] = useState<number>(20); // Default o'rtacha 20 ta joy
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const resetForm = () => {
    setName('');
    setCapacity(20);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    if (capacity < 1) {
      setError("Xona sig'imi kamida 1 kishilik bo'lishi shart");
      setIsSubmitting(false);
      return;
    }

    try {
      await roomsApi.create({ name, capacity });
      resetForm();
      onSuccess();
      onClose();
    } catch (err: unknown) {
      console.error(err);
      const axiosError = err as AxiosErrorResponse;
      setError(axiosError.response?.data?.message || 'Xona qo\'shishda xatolik yuz berdi');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3 style={styles.title}>➕ Yangi xona qo'shish</h3>
          <button 
            type="button" 
            onClick={() => { resetForm(); onClose(); }} 
            style={styles.closeBtn}
          >
            &times;
          </button>
        </div>

        {error && <div style={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Xona nomi / Raqami</label>
            <input 
              type="text" 
              required 
              placeholder="Masalan: Frontend xonasi yoki Room 101"
              value={name} 
              onChange={e => setName(e.target.value)} 
              style={styles.input} 
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Sig'imi (O'quvchilar soni)</label>
            <input 
              type="number" 
              required 
              min={1}
              value={capacity} 
              onChange={e => setCapacity(Number(e.target.value))} 
              style={styles.input} 
            />
          </div>

          <div style={styles.actions}>
            <button 
              type="button" 
              onClick={() => { resetForm(); onClose(); }} 
              disabled={isSubmitting} 
              style={styles.cancelBtn}
            >
              Bekor qilish
            </button>
            <button type="submit" disabled={isSubmitting} style={styles.submitBtn}>
              {isSubmitting ? 'Kiritilmoqda...' : 'Xonani yaratish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};


const styles: Record<string, React.CSSProperties> = {
  overlay: { 
    position: 'fixed', 
    top: 0, 
    left: 0, 
    right: 0, 
    bottom: 0, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    zIndex: 1000, 
    fontFamily: 'sans-serif' 
  },
  modal: { 
    backgroundColor: '#fff', 
    width: '100%', 
    maxWidth: '420px', 
    borderRadius: '12px', 
    padding: '24px', 
    boxShadow: '0 10px 25px rgba(0,0,0,0.15)', 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '16px' 
  },
  header: { 
    display: 'flex', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    borderBottom: '1px solid #e5e7eb', 
    paddingBottom: '12px' 
  },
  title: { 
    margin: 0, 
    fontSize: '18px', 
    color: '#111827', 
    fontWeight: 600 
  },
  closeBtn: { 
    border: 'none', 
    backgroundColor: 'transparent', 
    fontSize: '24px', 
    cursor: 'pointer', 
    color: '#9ca3af' 
  },
  form: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '14px' 
  },
  field: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '6px' 
  },
  label: { 
    fontSize: '13px', 
    fontWeight: 500, 
    color: '#4b5563' 
  },
  input: { 
    padding: '10px 12px', 
    borderRadius: '6px', 
    border: '1px solid #d1d5db', 
    fontSize: '14px', 
    outline: 'none' 
  },
  errorBox: { 
    padding: '10px', 
    backgroundColor: '#fee2e2', 
    color: '#dc2626', 
    borderRadius: '6px', 
    fontSize: '13px', 
    fontWeight: 500 
  },
  actions: { 
    display: 'flex', 
    justifyContent: 'flex-end', 
    gap: '12px', 
    marginTop: '10px', 
    borderTop: '1px solid #e5e7eb', 
    paddingTop: '16px' 
  },
  cancelBtn: { 
    padding: '9px 16px', 
    backgroundColor: '#f3f4f6', 
    color: '#374151', 
    border: 'none', 
    borderRadius: '6px', 
    cursor: 'pointer', 
    fontSize: '14px' 
  },
  submitBtn: { 
    padding: '9px 16px', 
    backgroundColor: '#10b981', 
    color: '#fff', 
    border: 'none', 
    borderRadius: '6px', 
    cursor: 'pointer', 
    fontSize: '14px', 
    fontWeight: 600 
  }
};