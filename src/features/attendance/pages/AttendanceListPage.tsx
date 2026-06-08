import { useEffect, useState } from 'react';
import { attendanceApi } from '../api/attendance.api';
import { AttendanceTable } from '../components/AttendanceTable';
import { useAuthStore } from '../../auth/store/auth.store'; // Auth storeingni import qil
import type { AttendanceSheet, AttendanceStatus } from '../types/attendance.types';

export const AttendanceListPage = () => {
  const { user } = useAuthStore(); // Hozirgi foydalanuvchi ma'lumotlari (Roli bilan)
  const [data, setData] = useState<AttendanceSheet | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Bu yerga bazangda bor bo'lgan haqiqiy Group ID ni qo'yishing shart!
  const targetGroupId = 'SAYRI_GURUH_ID_YOKI_REAL_ID'; 
  const currentDate = '2026-06-08'; 
  const currentMonth = '2026-06';

  const fetchData = async () => {
    try {
      setLoading(true);
      
      if (user?.role === 'ADMIN') {
        // 1. Agar ADMIN bo'lsa, oylik/umumiy endpointdan ma'lumot olamiz
        const res = await attendanceApi.getGroupMonthSheets(targetGroupId, currentMonth);
        
        // Month endpoint massiv qaytargani uchun birinchi sheetni vaqtincha olib turamiz
        if (res.sheets && res.sheets.length > 0) {
          setData({
            sheetId: res.sheets[0].sheetId,
            date: res.sheets[0].date,
            lesson: res.sheets[0].lesson,
            status: res.sheets[0].status,
            students: res.sheets[0].students,
          });
        } else {
          setData(null);
        }
      } else {
        // 2. Agar TEACHER bo'lsa, kunlik maxsus endpointni chaqiramiz
        const res = await attendanceApi.getTeacherGroupSheet(targetGroupId, currentDate);
        setData(res);
      }
    } catch (error) {
      console.error("Davomatni yuklashda xatolik:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      fetchData();
    }
  }, [user]);

  const handleStatusChange = (studentId: string, status: AttendanceStatus) => {
    if (!data) return;
    setData({
      ...data,
      students: data.students.map(s => 
        s.studentId === studentId ? { ...s, status } : s
      )
    });
  };

  const handleSave = async () => {
    if (!data) return;
    if (user?.role === 'ADMIN') {
      alert("Admin hozircha davomatni o'zgartira olmaydi (Backendda faqat Teacher ruxsati bor)!");
      return;
    }
    
    try {
      setSaving(true);
      const items = data.students.map(s => ({
        studentId: s.studentId,
        status: s.status,
        comment: s.comment || undefined
      }));

      await attendanceApi.updateSheet(data.sheetId, { items });
      alert("Davomat muvaffaqiyatli saqlandi!");
    } catch (error) {
      console.error("Saqlashda xatolik:", error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div>Yuklanmoqda...</div>;
  if (!data) return <div style={{ padding: '20px' }}>⚠️ Davomat jadvali topilmadi yoki guruhga hech kim biriktirilmagan.</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Davomat: {data.date} ({user?.role} ko'rinishi)</h2>
      <AttendanceTable students={data.students} onChange={handleStatusChange} />
      
      {user?.role === 'TEACHER' && (
        <button onClick={handleSave} disabled={saving} style={{ marginTop: '20px', padding: '10px 20px' }}>
          {saving ? 'Saqlanmoqda...' : 'Saqlash'}
        </button>
      )}
    </div>
  );
};