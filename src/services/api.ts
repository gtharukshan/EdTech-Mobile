import { mockUser, mockClassSessions, mockAttendanceRecords, mockExamResults, mockInvoices, mockBooks } from '../constants/mockData';
import { syllabusData } from '../constants/syllabusData';
import { AIProblemSolution, SubjectId } from '../types';

// Simulated API Service Layer with latency & JWT error handling
export const api = {
  async login(email: string, pass: string) {
    await new Promise((res) => setTimeout(res, 600));
    if ((email.toLowerCase() === 'admin' || email === 'admin@science.lk') && pass === '1234') {
      return {
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.admin-token',
        refreshToken: 'ref-admin-jwt',
        user: {
          ...mockUser,
          fullName: 'System Administrator',
          stream: 'Physical Science' as const,
          indexNumber: 'ADM-2026-001',
        },
      };
    }
    if (email && pass) {
      return {
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJzdGQtMjAyNi04ODE5IiwiaWF0IjoxNTE2MjM5MDIyfQ',
        refreshToken: 'ref-9988223311-jwt',
        user: mockUser,
      };
    }
    throw new Error('Invalid credentials');
  },

  async getDashboardData() {
    await new Promise((res) => setTimeout(res, 400));
    return {
      user: mockUser,
      attendancePercent: 94.2,
      learningStreakDays: 14,
      dailyGoalPercent: 85,
      nextExamDays: 42,
      todaySessions: mockClassSessions,
      recentAttendance: mockAttendanceRecords,
      latestExams: mockExamResults,
    };
  },

  async getSubjectModules() {
    await new Promise((res) => setTimeout(res, 300));
    return syllabusData;
  },

  async solveAIQuestion(query: string, subjectId: SubjectId): Promise<AIProblemSolution> {
    await new Promise((res) => setTimeout(res, 1200)); // Simulate AI model stream
    return {
      id: `sol-${Date.now()}`,
      query,
      subjectId,
      stepByStep: [
        'Step 1: Identify given parameters and state appropriate Physical equation.',
        'Step 2: Apply Integration by Parts formula: ∫ u dv = uv - ∫ v du.',
        'Step 3: Let u = x and dv = e^(2x) dx => du = dx, v = 1/2 e^(2x).',
        'Step 4: Substitute parameters into formula and integrate the remaining term.',
        'Step 5: Add integration constant C and evaluate boundary conditions.',
      ],
      finalAnswer: 'Result: I = 1/2 x e^(2x) - 1/4 e^(2x) + C',
      keyFormulas: ['∫ u dv = uv - ∫ v du', 'd/dx [e^(ax)] = a e^(ax)'],
      timestamp: new Date().toLocaleTimeString(),
    };
  },

  async getInvoices() {
    await new Promise((res) => setTimeout(res, 300));
    return mockInvoices;
  },

  async getBooks() {
    await new Promise((res) => setTimeout(res, 300));
    return mockBooks;
  },
};
