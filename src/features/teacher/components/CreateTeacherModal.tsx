import React, { useState } from 'react';
import { teachersApi } from '../api/teachers.api';

interface AxiosErrorResponse {
  response?: { data?: { message?: string } };
}

interface CreateTeacherModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const CreateTeacherModal = ({ isOpen, onClose, onSuccess }: CreateTeacherModalProps) => {
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [phone, setPhone] = useState<string>(''); // Formatlangan ko'rinishda saqlanadi
  const [password, setPassword] = useState<string>('');
  const [payScheme, setPayScheme] = useState<'FIXED' | 'PERCENT'>('FIXED');
  const [monthlySalary, setMonthlySalary] = useState<string>('');
  const [percentShare, setPercentShare] = useState<string>('');
  const [photoUrl, setPhotoUrl] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  // 🚀 TELEFON MASKASI FUNKSIYASI
  const formatPhoneDisplay = (val: string) => {
    const clean = val.replace(/\D/g, '');
    if (!clean) return '';
    
    let formatted = '+998';
    if (clean.length > 3) {
      formatted += ` (${clean.substring(3, 5)}`;
    }
    if (clean.length > 5) {
      formatted += `) ${clean.substring(5, 8)}`;
    }
    if (clean.length > 8) {
      formatted += `-${clean.substring(8, 10)}`;
    }
    if (clean.length > 10) {
      formatted += `-${clean.substring(10, 12)}`;
    }
    return formatted;
  };

  // 🚀 MAOSH FORMATLASH FUNKSIYASI
  const formatDisplayMoney = (val: string) => {
    const clean = val.replace(/\D/g, '');
    return clean.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  };

  const resetForm = () => {
    setFirstName(''); setLastName(''); setPhone(''); setPassword('');
    setPayScheme('FIXED'); setMonthlySalary(''); setPercentShare('');
    setPhotoUrl(''); setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Backend uchun raqam va maoshni tozalaymiz
    const cleanPhone = '+' + phone.replace(/\D/g, ''); 
    const cleanSalary = monthlySalary.replace(/\s/g, '');

    const payload: Record<string, unknown> = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: cleanPhone, // 🚀 Toza format ketadi: +998991234567
      password: password.trim(),
      photoUrl: photoUrl.trim() || undefined,
    };

    if (payScheme === 'FIXED') {
      payload.monthlySalary = String(cleanSalary);
    } else {
      payload.percentShare = String(percentShare);
    }

    try {
      await teachersApi.create(payload);
      resetForm();
      onSuccess();
      onClose();
    } catch (err: unknown) {
      console.error(err);
      const axiosError = err as AxiosErrorResponse;
      setError(axiosError.response?.data?.message || 'Xatolik yuz berdi');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3 style={styles.title}>➕ Yangi o'qituvchi qo'shish</h3>
          <button type="button" onClick={() => { resetForm(); onClose(); }} style={styles.closeBtn}>&times;</button>
        </div>

        {error && <div style={styles.errorBox}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Ism</label>
              <input type="text" required value={firstName} onChange={e => setFirstName(e.target.value)} style={styles.input} />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Familiya</label>
              <input type="text" required value={lastName} onChange={e => setLastName(e.target.value)} style={styles.input} />
            </div>
          </div>

          <div style={styles.row}>
            {/* MASKALI TELEFON INPUTI */}
            <div style={styles.field}>
              <label style={styles.label}>Telefon raqami</label>
              <input 
                type="text" 
                required 
                maxLength={19}
                value={phone} 
                onChange={e => setPhone(formatPhoneDisplay(e.target.value))} 
                placeholder="+998 (99) 123-45-67" 
                style={styles.input} 
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>Tizim uchun Parol</label>
              <input type="password" required minLength={6} value={password} onChange={e => setPassword(e.target.value)} style={styles.input} />
            </div>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>To'lov turi</label>
            <div style={styles.radioContainer}>
              <label style={styles.radioLabel}>
                <input type="radio" name="payCreate" checked={payScheme === 'FIXED'} onChange={() => { setPayScheme('FIXED'); setPercentShare(''); }} style={styles.radioInput} />
                💰 Ruxsat etilgan oylik maosh (Fixed)
              </label>
              <label style={styles.radioLabel}>
                <input type="radio" name="payCreate" checked={payScheme === 'PERCENT'} onChange={() => { setPayScheme('PERCENT'); setMonthlySalary(''); }} style={styles.radioInput} />
                📊 Kurs tushumidan ulush (%)
              </label>
            </div>
          </div>

          {payScheme === 'FIXED' ? (
            <div style={styles.field}>
              <label style={styles.label}>Oylik maosh summasi (so'mda)</label>
              <input type="text" required value={monthlySalary} onChange={e => setMonthlySalary(formatDisplayMoney(e.target.value))} placeholder="Masalan: 5 000 000" style={styles.input} />
            </div>
          ) : (
            <div style={styles.field}>
              <label style={styles.label}>Foiz ulushi (%)</label>
              <input type="number" required value={percentShare} onChange={e => setPercentShare(e.target.value)} min="0" max="100" style={styles.input} />
            </div>
          )}

          <div style={styles.field}>
            <label style={styles.label}>Rasm URL</label>
            <input type="text" value={photoUrl} onChange={e => setPhotoUrl(e.target.value)} style={styles.input} />
          </div>

          <div style={styles.actions}>
            <button type="button" onClick={() => { resetForm(); onClose(); }} disabled={isSubmitting} style={styles.cancelBtn}>Bekor qilish</button>
            <button type="submit" disabled={isSubmitting} style={styles.submitBtn}>{isSubmitting ? 'Kiritilmoqda...' : 'O\'qituvchini qo\'shish'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Oldingi stillar o'zgarishsiz qoladi...
const styles: Record<string, React.CSSProperties> = {
  overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000, fontFamily: 'sans-serif' },
  modal: { backgroundColor: '#fff', width: '100%', maxWidth: '550px', borderRadius: '12px', padding: '24px', boxShadow: '0 10px 25px rgba(0,0,0,0.15)', display: 'flex', flexDirection: 'column', gap: '16px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e5e7eb', paddingBottom: '12px' },
  title: { margin: 0, fontSize: '18px', color: '#111827', fontWeight: 600 },
  closeBtn: { border: 'none', backgroundColor: 'transparent', fontSize: '24px', cursor: 'pointer', color: '#9ca3af' },
  form: { display: 'flex', flexDirection: 'column', gap: '14px' },
  row: { display: 'flex', gap: '16px' },
  field: { display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 },
  label: { fontSize: '13px', fontWeight: 500, color: '#4b5563' },
  input: { padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '14px', outline: 'none' },
  errorBox: { padding: '10px', backgroundColor: '#fee2e2', color: '#dc2626', borderRadius: '6px', fontSize: '13px', fontWeight: 500 },
  actions: { display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px', borderTop: '1px solid #e5e7eb', paddingTop: '16px' },
  cancelBtn: { padding: '9px 16px', backgroundColor: '#f3f4f6', color: '#374151', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: 500 },
  submitBtn: { padding: '9px 16px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: 600 },
  radioContainer: { display: 'flex', gap: '20px', padding: '8px 0' },
  radioLabel: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', cursor: 'pointer', color: '#374151', fontWeight: 500 },
  radioInput: { width: '16px', height: '16px', cursor: 'pointer' }
};