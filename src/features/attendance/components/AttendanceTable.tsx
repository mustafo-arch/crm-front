import React from 'react';
import { AttendanceStatus, type AttendanceStudent } from '../types/attendance.types';

interface Props {
  students: AttendanceStudent[];
  onChange: (studentId: string, status: AttendanceStatus) => void;
}

export const AttendanceTable: React.FC<Props> = ({ students, onChange }) => {
  return (
    <table className="attendance-table">
      <thead>
        <tr>
          <th>O'quvchi F.I.O</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {students.map(s => (
          <tr key={s.studentId}>
            <td>{s.fullName}</td>
            <td>
              <select 
                value={s.status} 
                onChange={(e) => onChange(s.studentId, e.target.value as AttendanceStatus)}
              >
                <option value={AttendanceStatus.UNKNOWN}>Noma'lum</option>
                <option value={AttendanceStatus.PRESENT}>Keldi</option>
                <option value={AttendanceStatus.ABSENT}>Kelmadi</option>
                <option value={AttendanceStatus.LATE}>Kechikdi</option>
              </select>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};