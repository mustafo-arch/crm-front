import React, { useState } from 'react';
import { studentsApi } from '../api/students.api';

interface AxiosErrorResponse {
  response?: {
    data?: {
      message?: string;
    };
  };
}

interface CreateStudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const CreateStudentModal = ({ isOpen, onClose, onSuccess }: CreateStudentModalProps) => {
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [phone, setPhone] = useState<string>(''); // Formatlangan holatda saqlanadi
  const [password, setPassword] = useState<string>('');
  const [dateOfBirth, setDateOfBirth] = useState<string>(''); // YYYY-MM-DD
  const [startDate, setStartDate] = useState<string>('');     // YYYY-MM-DD
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  // 🚀 TELEFON MASKASI FUNKSIYASI (+998 (99) 123-45-67)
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

  const resetForm = () => {
    setFirstName('');
    setLastName('');
    setPhone('');
    setPassword('');
    setDateOfBirth('');
    setStartDate('');
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    // Backend uchun maskani tozalaymiz: +998991234567
    const cleanPhone = '+' + phone.replace(/\D/g, '');

    const payload = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: cleanPhone,
      password: password.trim(),
      // Agar sanalar tanlanmagan bo'lsa, backendga yubormaymiz (yoki undefined)
      dateOfBirth: dateOfBirth || undefined,
      startDate: startDate || undefined,
    };

    try {
      await studentsApi.create(payload);
      resetForm();
      onSuccess();
      onClose();
    } catch (err: unknown) {
      console.error(err);
      const axiosError = err as AxiosErrorResponse;
      setError(axiosError.response?.data?.message || 'Talaba qo\'shishda xatolik yuz berdi');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3 style={styles.title}>➕ Yangi talaba qo'shish</h3>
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
          {/* ISM VA FAMILIYA */}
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

          {/* TELEFON VA PAROL */}
          <div style={styles.row}>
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
              <input 
                type="password" 
                required 
                minLength={6} 
                value={password} 
                onChange={e => setPassword(e.target.value)} 
                placeholder="Kamida 6 ta belgi"
                style={styles.input} 
              />
            </div>
          </div>

          {/* TUG'ILGAN SANA VA O'QISHNI BOSHLAGAN SANA */}
          <div style={styles.row}>
            <div style={styles.field}>
              <label style={styles.label}>Tug'ilgan sanasi</label>
              <input 
                type="date" 
                value={dateOfBirth} 
                onChange={e => setDateOfBirth(e.target.value)} 
                style={styles.input} 
              />
            </div>
            <div style={styles.field}>
              <label style={styles.label}>O'qishni boshlagan vaqti</label>
              <input 
                type="date" 
                value={startDate} 
                onChange={e => setStartDate(e.target.value)} 
                style={styles.input} 
              />
            </div>
          </div>

          {/* AMALLAR TUGMALARI */}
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
              {isSubmitting ? 'Kiritilmoqda...' : 'Talabani qo\'shish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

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
  input: { padding: '10px 12px', borderRadius: '6px', border: '1px solid #d1d5db', fontSize: '14px', outline: 'none', backgroundColor: '#fff' },
  errorBox: { padding: '10px', backgroundColor: '#fee2e2', color: '#dc2626', borderRadius: '6px', fontSize: '13px', fontWeight: 500 },
  actions: { display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '10px', borderTop: '1px solid #e5e7eb', paddingTop: '16px' },
  cancelBtn: { padding: '9px 16px', backgroundColor: '#f3f4f6', color: '#374151', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: 500 },
  submitBtn: { padding: '9px 16px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: 600 }
};