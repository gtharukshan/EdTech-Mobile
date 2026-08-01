import { create } from 'zustand';
import { AttendanceRecord, ClassSession } from '../types';
import { mockAttendanceRecords, mockClassSessions } from '../constants/mockData';

interface StudentState {
  attendancePercent: number;
  learningStreakDays: number;
  dailyGoalPercent: number;
  attendanceHistory: AttendanceRecord[];
  todayTimetable: ClassSession[];
  markAttendance: (subjectName: string) => void;
}

export const useStudentStore = create<StudentState>((set) => ({
  attendancePercent: 94.2,
  learningStreakDays: 14,
  dailyGoalPercent: 85,
  attendanceHistory: mockAttendanceRecords,
  todayTimetable: mockClassSessions,

  markAttendance: (subjectName: string) => {
    const newRecord: AttendanceRecord = {
      id: `att-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Present',
      checkInTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      subjectName,
      method: 'Gate QR',
    };
    set((state) => ({
      attendanceHistory: [newRecord, ...state.attendanceHistory],
      attendancePercent: Math.min(100, Number((state.attendancePercent + 0.3).toFixed(1))),
    }));
  },
}));
