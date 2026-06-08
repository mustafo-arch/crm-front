import React, { useEffect, useState } from 'react';
import { teachersApi } from '../api/teachers.api';
import { CreateTeacherModal } from '../components/CreateTeacherModal';
import { UpdateTeacherModal } from '../components/UpdateTeacherModal';
import type { Teacher } from '../types/teachers.types';

interface TeachersResponse {
  items: Teacher[];
  meta?: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}

export const TeacherListPage = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  // Qidiruv va Filtr statelari
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  
  // Modallarni boshqarish statelari
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState<boolean>(false);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);

  // 🚀 JADVALDA TELEFON RAQAMINI CHIROYLI KO'RSATISH FUNKSIYASI (+998 (99) 123-45-67)
  const formatPhoneDisplay = (val: string) => {
    if (!val) return '';
    const clean = val.replace(/\D/g, '');
    
    if (clean.length === 12) {
      return `+998 (${clean.substring(3, 5)}) ${clean.substring(5, 8)}-${clean.substring(8, 10)}-${clean.substring(10, 12)}`;
    }
    return val;
  };

  // Backenddan ma'lumotlarni tortish
  const fetchTeachersData = async () => {
    setLoading(true);
    setError(null);
    try {
      let isActiveParam: boolean | undefined = undefined;
      if (statusFilter === 'active') isActiveParam = true;
      if (statusFilter === 'inactive') isActiveParam = false;

      const res: TeachersResponse = await teachersApi.getAll({
        search: searchTerm || undefined,
        isActive: isActiveParam,
        page: 1,
        limit: 100,
      });

      if (res && res.items && Array.isArray(res.items)) {
        setTeachers(res.items);
      } else if (Array.isArray(res)) {
        setTeachers(res);
      } else {
        setTeachers([]);
      }
    } catch (err: unknown) {
      console.error('Yuklashda xatolik:', err);
      setError('Ma\'lumotlarni yuklashda xatolik yuz berdi.');
      setTeachers([]);
    } finally {
      setLoading(false);
    }
  };

  // Filtr yoki qidiruv o'zgarganda jadvalni yangilash
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTeachersData();
  }, [statusFilter, searchTerm]);

  // Tahrirlash tugmasi bosilganda
  const handleEditClick = (teacher: Teacher) => {
    setSelectedTeacher(teacher);
    setIsUpdateModalOpen(true);
  };

  // 🚀 O'CHIRISH FUNKSIYASI (SOFT-DELETE)
  const handleRemoveTeacher = async (id: string, name: string) => {
    if (window.confirm(`Rostdan ham o'qituvchi "${name}" ni tizimdan o'chirmoqchimisiz?`)) {
      try {
        await teachersApi.delete(id); 
        fetchTeachersData(); // Muammosiz qayta yuklash
      } catch (err) {
        console.error("O'qituvchini o'chirishda xatolik:", err);
        alert("O'chirishda muammo yuz berdi. API'da 'remove' borligini tekshiring.");
      }
    }
  };

  // 🚀 QAYTA TIKLASH FUNKSIYASI
  const handleRestoreTeacher = async (id: string, name: string) => {
    if (window.confirm(`O'qituvchi "${name}" ni qayta faollashtirmoqchimisiz?`)) {
      try {
        await teachersApi.restore(id); 
        fetchTeachersData(); // Muammosiz qayta yuklash
      } catch (err) {
        console.error("O'qituvchini tiklashda xatolik:", err);
        alert("Tiklashda muammo yuz berdi. API'da 'restore' borligini tekshiring.");
      }
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <h2 style={styles.pageTitle}>🧑‍🏫 O'qituvchilar tarkibi</h2>
        <button 
          onClick={() => setIsCreateModalOpen(true)} 
          style={styles.addBtn}
        >
          + Yangi o'qituvchi qo'shish
        </button>
      </div>

      {/* FILTRLAR QATLAMI */}
      <div style={styles.filterRow}>
        <input
          type="text"
          placeholder="Ism, familiya yoki telefon bo'yicha qidirish..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as 'all' | 'active' | 'inactive')}
          style={styles.selectInput}
        >
          <option value="all">🌐 Barcha holatlar</option>
          <option value="active">🟢 Faol o'qituvchilar</option>
          <option value="inactive">🔴 Nofaol o'qituvchilar</option>
        </select>
      </div>

      {error && <div style={styles.errorBox}>{error}</div>}

      {/* JADVAL QATLAMI */}
      {loading ? (
        <div style={styles.loadingText}>Yuklanmoqda...</div>
      ) : (
        <div style={styles.tableCard}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.thRow}>
                <th style={styles.th}>F.I.Sh</th>
                <th style={styles.th}>Telefon Raqami</th>
                <th style={styles.th}>To'lov Tizimi</th>
                <th style={styles.th}>Holati</th>
                <th style={styles.th}>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {teachers.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ ...styles.td, textAlign: 'center', color: '#9ca3af' }}>
                    O'qituvchilar topilmadi.
                  </td>
                </tr>
              ) : (
                teachers.map((teacher) => (
                  <tr key={teacher.id} style={styles.tr}>
                    <td style={{ ...styles.td, fontWeight: 600, color: '#111827' }}>
                      {teacher.fullName}
                    </td>
                    
                    {/* TELEFON RAQAMI FORMATLANGAN HOLATDA */}
                    <td style={{ ...styles.td, fontFamily: 'monospace', fontSize: '15px' }}>
                      {formatPhoneDisplay(teacher.phone)}
                    </td>
                    
                    {/* MAOSH FORMATI */}
                    <td style={styles.td}>
                      {teacher.monthlySalary && teacher.monthlySalary !== 'null' && teacher.monthlySalary !== '0' ? (
                        `💰 Oylik: ${Number(teacher.monthlySalary).toLocaleString('fr-FR')} so'm`
                      ) : teacher.percentShare && teacher.percentShare !== 'null' && teacher.percentShare !== '0' ? (
                        `📊 Ulush: ${teacher.percentShare}%`
                      ) : (
                        <span style={{ color: '#9ca3af' }}>⚠️ Biriktirilmagan</span>
                      )}
                    </td>

                    {/* HOLATI */}
                    <td style={styles.td}>
                      {teacher.isActive ? (
                        <span style={styles.badgeActive}>Faol</span>
                      ) : (
                        <span style={styles.badgeInactive}>Nofaol</span>
                      )}
                    </td>

                    {/* AMALLAR */}
                    <td style={styles.td}>
                      <div style={styles.actionGroup}>
                        <button onClick={() => handleEditClick(teacher)} style={styles.editBtn}>
                          Tahrirlash ✏️
                        </button>
                        
                        {/* Statusga ko'ra tugmalarni boshqarish */}
                        {teacher.isActive ? (
                          <button 
                            onClick={() => handleRemoveTeacher(teacher.id, teacher.fullName)} 
                            style={styles.deleteBtn}
                          >
                            O'chirish 🗑️
                          </button>
                        ) : (
                          <button 
                            onClick={() => handleRestoreTeacher(teacher.id, teacher.fullName)} 
                            style={styles.restoreBtn}
                          >
                            Tiklash 🔄
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* YANGI QO'SHISH MODALI */}
      <CreateTeacherModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={fetchTeachersData}
      />

      {/* TAHRIRLASH MODALI */}
      <UpdateTeacherModal
        isOpen={isUpdateModalOpen}
        onClose={() => {
          setIsUpdateModalOpen(false);
          setSelectedTeacher(null);
        }}
        onSuccess={fetchTeachersData}
        teacher={selectedTeacher}
      />
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  container: { padding: '24px', fontFamily: 'sans-serif', backgroundColor: '#f9fafb', minHeight: '100vh' },
  headerRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' },
  pageTitle: { fontSize: '22px', fontWeight: 700, color: '#1f2937', margin: 0 },
  addBtn: { padding: '10px 18px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 600 },
  filterRow: { display: 'flex', gap: '16px', marginBottom: '20px' },
  searchInput: { padding: '10px 14px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '14px', width: '100%', maxWidth: '350px', outline: 'none' },
  selectInput: { padding: '10px 14px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '14px', outline: 'none', cursor: 'pointer', backgroundColor: '#fff' },
  tableCard: { backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', border: '1px solid #e5e7eb', overflow: 'hidden' },
  table: { width: '100%', borderCollapse: 'collapse', textAlign: 'left' },
  thRow: { backgroundColor: '#f9fafb', borderBottom: '1px solid #e5e7eb' },
  th: { padding: '14px 16px', fontSize: '13px', fontWeight: 600, color: '#4b5563', textTransform: 'uppercase', letterSpacing: '0.05em' },
  tr: { borderBottom: '1px solid #e5e7eb', transition: 'background-color 0.2s' },
  td: { padding: '14px 16px', fontSize: '14px', color: '#374151' },
  actionGroup: { display: 'flex', gap: '8px' },
  editBtn: { padding: '6px 12px', backgroundColor: '#f3f4f6', border: '1px solid #d1d5db', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', color: '#374151', fontWeight: 500 },
  deleteBtn: { padding: '6px 12px', backgroundColor: '#fee2e2', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', color: '#dc2626', fontWeight: 500 },
  restoreBtn: { padding: '6px 12px', backgroundColor: '#def7ec', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', color: '#03543f', fontWeight: 500 },
  loadingText: { textAlign: 'center', padding: '40px', fontSize: '16px', color: '#6b7280' },
  errorBox: { padding: '12px', backgroundColor: '#fee2e2', color: '#dc2626', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' },
  badgeActive: { padding: '4px 10px', backgroundColor: '#def7ec', color: '#03543f', borderRadius: '6px', fontSize: '12px', fontWeight: 600 },
  badgeInactive: { padding: '4px 10px', backgroundColor: '#fde8e8', color: '#9b1c1c', borderRadius: '6px', fontSize: '12px', fontWeight: 600 }
};