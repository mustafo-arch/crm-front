import React, { useEffect, useState } from 'react';
import { studentsApi } from '../api/students.api';
import { CreateStudentModal } from '../components/CreateStudentModal';
import { UpdateStudentModal } from '../components/UpdateStudentModal';
import type { Student, StudentsResponse } from '../types/students.types';

export const StudentListPage = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Qidiruv va Filtr statelari
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  // Modallarni boshqarish statelari
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState<boolean>(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // 🚀 TELEFON RAQAMINI CHIROYLI FORMATLASH (+998 (99) 123-45-67)
  const formatPhoneDisplay = (val: string) => {
    if (!val) return '';
    const clean = val.replace(/\D/g, '');
    if (clean.length === 12) {
      return `+998 (${clean.substring(3, 5)}) ${clean.substring(5, 8)}-${clean.substring(8, 10)}-${clean.substring(10, 12)}`;
    }
    return val;
  };

  // 🚀 SANANI CHIROYLI FORMATLASH (Masalan: 2002-10-25 -> 25.10.2002)
  const formatDateDisplay = (dateStr: string | null) => {
    if (!dateStr) return <span style={{ color: '#9ca3af' }}>Kiritilmagan</span>;
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };

  // Backenddan talabalarni yuklash
  const fetchStudentsData = async () => {
    setLoading(true);
    setError(null);
    try {
      let isActiveParam: boolean | undefined = undefined;
      if (statusFilter === 'active') isActiveParam = true;
      if (statusFilter === 'inactive') isActiveParam = false;

      const res: StudentsResponse = await studentsApi.getAll({
        search: searchTerm || undefined,
        isActive: isActiveParam,
        page: 1,
        limit: 100, // Ehtiyojga qarab limitni o'zgartirishingiz mumkin
      });

      if (res && res.items && Array.isArray(res.items)) {
        setStudents(res.items);
      } else {
        setStudents([]);
      }
    } catch (err: unknown) {
      console.error('Talabalarni yuklashda xatolik:', err);
      setError('Ma\'lumotlarni yuklashda xatolik yuz berdi.');
      setStudents([]);
    } finally {
      setLoading(false);
    }
  };

  // Filtrlar o'zgarganda ma'lumotlarni qayta yuklash
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchStudentsData();
  }, [statusFilter, searchTerm]);

  // Tahrirlash tugmasi bosilganda
  const handleEditClick = (student: Student) => {
    setSelectedStudent(student);
    setIsUpdateModalOpen(true);
  };

  // 🔴 Soft-delete (Nofaol qilish)
  const handleRemove = async (id: string) => {
    if (window.confirm("Ushbu talabani nofaol holatga keltirmoqchimisiz?")) {
      try {
        await studentsApi.remove(id);
        fetchStudentsData();
      } catch (err) {
        console.error(err);
        alert("Xatolik yuz berdi");
      }
    }
  };

  // 🟣 Qayta tiklash (Faollashtirish)
  const handleRestore = async (id: string) => {
    if (window.confirm("Ushbu talabani qayta faollashtirmoqchimisiz?")) {
      try {
        await studentsApi.restore(id);
        fetchStudentsData();
      } catch (err) {
        console.error(err);
        alert("Xatolik yuz berdi");
      }
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerRow}>
        <h2 style={styles.pageTitle}>🎓 Talabalar tarkibi</h2>
        <button 
          onClick={() => setIsCreateModalOpen(true)} 
          style={styles.addBtn}
        >
          + Yangi talaba qo'shish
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
          <option value="active">🟢 Faol talabalar</option>
          <option value="inactive">🔴 Nofaol talabalar</option>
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
                <th style={styles.th}>Tug'ilgan sanasi</th>
                <th style={styles.th}>O'qishni boshlagan vaqti</th>
                <th style={styles.th}>Holati</th>
                <th style={styles.th}>Amallar</th>
              </tr>
            </thead>
            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ ...styles.td, textAlign: 'center', color: '#9ca3af' }}>
                    Talabalar topilmadi.
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id} style={styles.tr}>
                    <td style={{ ...styles.td, fontWeight: 600, color: '#111827' }}>
                      {student.fullName}
                    </td>
                    <td style={{ ...styles.td, fontFamily: 'monospace', fontSize: '15px' }}>
                      {formatPhoneDisplay(student.phone)}
                    </td>
                    <td style={styles.td}>{formatDateDisplay(student.dateOfBirth)}</td>
                    <td style={styles.td}>{formatDateDisplay(student.startDate)}</td>
                    
                    <td style={styles.td}>
                      {student.isActive ? (
                        <span style={styles.badgeActive}>Faol</span>
                      ) : (
                        <span style={styles.badgeInactive}>Nofaol</span>
                      )}
                    </td>

                    <td style={styles.td}>
                      <div style={styles.actionGroup}>
                        <button onClick={() => handleEditClick(student)} style={styles.editBtn}>
                          Tahrirlash ✏️
                        </button>
                        
                        {/* Statusga qarab soft-delete yoki restore tugmalari chiqadi */}
                        {student.isActive ? (
                          <button onClick={() => handleRemove(student.id)} style={styles.deleteBtn}>
                            Nofaol qilish 🔒
                          </button>
                        ) : (
                          <button onClick={() => handleRestore(student.id)} style={styles.restoreBtn}>
                            Tiklash 🔓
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

      {/* YANGI TALABA QO'SHISH MODALI */}
      <CreateStudentModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={fetchStudentsData}
      />

      {/* TALABA MA'LUMOTLARINI TAHRIRLASH MODALI */}
      <UpdateStudentModal
        isOpen={isUpdateModalOpen}
        onClose={() => {
          setIsUpdateModalOpen(false);
          setSelectedStudent(null);
        }}
        onSuccess={fetchStudentsData}
        student={selectedStudent} // kodingizdagi nomlash yoki shunchaki selectedStudent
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
  restoreBtn: { padding: '6px 12px', backgroundColor: '#e0f2fe', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '13px', color: '#0369a1', fontWeight: 500 },
  loadingText: { textAlign: 'center', padding: '40px', fontSize: '16px', color: '#6b7280' },
  errorBox: { padding: '12px', backgroundColor: '#fee2e2', color: '#dc2626', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' },
  badgeActive: { padding: '4px 10px', backgroundColor: '#def7ec', color: '#03543f', borderRadius: '6px', fontSize: '12px', fontWeight: 600 },
  badgeInactive: { padding: '4px 10px', backgroundColor: '#fde8e8', color: '#9b1c1c', borderRadius: '6px', fontSize: '12px', fontWeight: 600 }
};