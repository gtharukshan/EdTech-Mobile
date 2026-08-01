import { create } from 'zustand';
import { SubjectId } from '../types';

export interface TeacherSignupData {
  fullName: string;
  subjectId: SubjectId;
  address: string;
  degree: string;
  email: string;
  mobile: string;
  password: string;
}

interface TeacherAuthState {
  signupData: TeacherSignupData;
  isAuthenticated: boolean;
  step: 1 | 2 | 3;
  updateSignupProfile: (data: Partial<Pick<TeacherSignupData, 'fullName' | 'subjectId' | 'address' | 'degree'>>) => void;
  updateSignupAccount: (data: Partial<Pick<TeacherSignupData, 'email' | 'mobile' | 'password'>>) => void;
  setStep: (step: 1 | 2 | 3) => void;
  completeSignup: () => void;
  loginAsTeacher: (email: string, pass: string) => void;
  logoutTeacher: () => void;
}

export const useTeacherAuthStore = create<TeacherAuthState>((set) => ({
  signupData: {
    fullName: 'Prof. K. Liyanage',
    subjectId: 'combined-maths',
    address: 'No. 45, Main Street, Hatton, Sri Lanka',
    degree: 'B.Sc. Special (Hons) in Mathematics, Univ. of Peradeniya',
    email: 'prof.liyanage@science.lk',
    mobile: '+94 77 888 9900',
    password: 'Password@123',
  },
  isAuthenticated: true,
  step: 1,

  updateSignupProfile: (data) =>
    set((state) => ({
      signupData: { ...state.signupData, ...data },
    })),

  updateSignupAccount: (data) =>
    set((state) => ({
      signupData: { ...state.signupData, ...data },
    })),

  setStep: (step) => set({ step }),

  completeSignup: () => set({ isAuthenticated: true, step: 3 }),

  loginAsTeacher: (email, pass) => set({ isAuthenticated: true }),

  logoutTeacher: () => set({ isAuthenticated: false, step: 1 }),
}));
