import { create } from 'zustand';
import { UserProfile } from '../types';
import { mockUser } from '../constants/mockData';
import { api } from '../services/api';

interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  user: UserProfile | null;
  isBiometricEnabled: boolean;
  isLoading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  loginBiometric: () => Promise<void>;
  logout: () => void;
  toggleBiometrics: () => void;
  updateProfile: (updated: Partial<UserProfile>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  isAuthenticated: true, // Default active session for presentation
  token: 'mock-jwt-token-science-edtech',
  user: mockUser,
  isBiometricEnabled: true,
  isLoading: false,

  login: async (email, pass) => {
    set({ isLoading: true });
    try {
      const res = await api.login(email, pass);
      set({ isAuthenticated: true, token: res.token, user: res.user, isLoading: false });
    } catch (err) {
      set({ isLoading: false });
      throw err;
    }
  },

  loginBiometric: async () => {
    set({ isLoading: true });
    await new Promise((res) => setTimeout(res, 500));
    set({ isAuthenticated: true, token: 'mock-jwt-token-biometric', user: mockUser, isLoading: false });
  },

  logout: () => {
    set({ isAuthenticated: false, token: null, user: null });
  },

  toggleBiometrics: () => {
    set((state) => ({ isBiometricEnabled: !state.isBiometricEnabled }));
  },

  updateProfile: (updated) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...updated } : null,
    }));
  },
}));
