import { create } from 'zustand';
import { SubjectId } from '../types';

export interface TeacherClass {
  id: string;
  subjectName: string;
  subjectId: SubjectId;
  hallName: string;
  startTime: string;
  endTime: string;
  day: string;
  studentCount: number;
  status: 'Live' | 'Upcoming' | 'Completed';
  zoomLink?: string;
}

export interface ManagedStudent {
  id: string;
  fullName: string;
  indexNumber: string;
  avatarUrl: string;
  attendancePercent: number;
  performanceScore: number; // 0-100
  grade: 'A' | 'B' | 'C' | 'S' | 'F';
  weakTopics: string[];
  guardianPhone: string;
}

export interface UploadedMaterial {
  id: string;
  title: string;
  type: 'pdf' | 'video';
  chapterName: string;
  fileSizeOrDuration: string;
  uploadDate: string;
}

export interface ManagedExam {
  id: string;
  title: string;
  totalMarks: number;
  date: string;
  durationMinutes: number;
  status: 'Scheduled' | 'Graded' | 'Draft';
  submissionsCount: number;
}

interface TeacherState {
  subjectId: SubjectId;
  teacherName: string;
  teacherDegree: string;
  experienceYears: number;
  classes: TeacherClass[];
  students: ManagedStudent[];
  materials: UploadedMaterial[];
  exams: ManagedExam[];
  totalEarningsLKR: number;
  setSubject: (subjectId: SubjectId) => void;
  addClass: (cls: Omit<TeacherClass, 'id'>) => void;
  uploadMaterial: (mat: Omit<UploadedMaterial, 'id'>) => void;
  createExam: (exam: Omit<ManagedExam, 'id'>) => void;
}

export const mockCombinedMathsStudents: ManagedStudent[] = [
  { id: 's1', fullName: 'Kavindu Bandara', indexNumber: 'AL/2026/PHY/8819', avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200', attendancePercent: 94, performanceScore: 89, grade: 'A', weakTopics: ['Differential Equations', 'Virtual Work'], guardianPhone: '+94 71 987 6543' },
  { id: 's2', fullName: 'Nimali Senanayake', indexNumber: 'AL/2026/PHY/8820', avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200', attendancePercent: 98, performanceScore: 95, grade: 'A', weakTopics: ['Trigonometric Limits'], guardianPhone: '+94 77 111 2233' },
  { id: 's3', fullName: 'Dilshan Fernando', indexNumber: 'AL/2026/PHY/8821', avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200', attendancePercent: 82, performanceScore: 68, grade: 'C', weakTopics: ['Permutations & Combinations', 'Statics Equilibrium'], guardianPhone: '+94 71 444 5566' },
  { id: 's4', fullName: 'Ama Jayawardena', indexNumber: 'AL/2026/PHY/8822', avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200', attendancePercent: 90, performanceScore: 84, grade: 'A', weakTopics: ['Complex Numbers'], guardianPhone: '+94 76 333 4455' },
  { id: 's5', fullName: 'Kasun Wickramasinghe', indexNumber: 'AL/2026/PHY/8823', avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200', attendancePercent: 76, performanceScore: 58, grade: 'S', weakTopics: ['Integration by Parts', 'Straight Lines'], guardianPhone: '+94 75 999 8877' },
];

export const useTeacherStore = create<TeacherState>((set) => ({
  subjectId: 'combined-maths',
  teacherName: 'Prof. K. Liyanage',
  teacherDegree: 'B.Sc. Special (Hons) in Mathematics',
  experienceYears: 15,

  classes: [
    { id: 'tc-1', subjectName: 'Combined Mathematics', subjectId: 'combined-maths', hallName: 'Hatton Auditorium Hall A', startTime: '08:00 AM', endTime: '11:00 AM', day: 'Today', studentCount: 340, status: 'Live', zoomLink: 'https://zoom.us/j/9876543210' },
    { id: 'tc-2', subjectName: 'Pure Maths Revision', subjectId: 'combined-maths', hallName: 'Hatton Complex Hall B', startTime: '01:00 PM', endTime: '04:00 PM', day: 'Today', studentCount: 280, status: 'Upcoming' },
    { id: 'tc-3', subjectName: 'Applied Maths Statics', subjectId: 'combined-maths', hallName: 'Hatton Auditorium Hall A', startTime: '08:30 AM', endTime: '11:30 AM', day: 'Saturday', studentCount: 360, status: 'Upcoming' },
  ],

  students: mockCombinedMathsStudents,

  materials: [
    { id: 'm1', title: 'Chapter 04 - Integration by Parts Master Notes', type: 'pdf', chapterName: 'Pure Maths', fileSizeOrDuration: '4.8 MB', uploadDate: 'Aug 01, 2026' },
    { id: 'm2', title: 'Statics Friction & Equilibrium Live Recording', type: 'video', chapterName: 'Applied Maths', fileSizeOrDuration: '2h 15m', uploadDate: 'Jul 29, 2026' },
    { id: 'm3', title: 'Complex Numbers & De Moivre Theorem Formula Sheet', type: 'pdf', chapterName: 'Pure Maths', fileSizeOrDuration: '2.1 MB', uploadDate: 'Jul 25, 2026' },
  ],

  exams: [
    { id: 'e1', title: 'All-Island Combined Maths Model Paper 05', totalMarks: 100, date: 'Aug 05, 2026', durationMinutes: 180, status: 'Scheduled', submissionsCount: 0 },
    { id: 'e2', title: 'Pure Integration Term Test 04', totalMarks: 100, date: 'Jul 20, 2026', durationMinutes: 120, status: 'Graded', submissionsCount: 335 },
  ],

  totalEarningsLKR: 850000,

  setSubject: (subjectId) => set({ subjectId }),

  addClass: (cls) =>
    set((state) => ({
      classes: [...state.classes, { ...cls, id: `tc-${Date.now()}` }],
    })),

  uploadMaterial: (mat) =>
    set((state) => ({
      materials: [{ ...mat, id: `m-${Date.now()}` }, ...state.materials],
    })),

  createExam: (exam) =>
    set((state) => ({
      exams: [{ ...exam, id: `e-${Date.now()}` }, ...state.exams],
    })),
}));
