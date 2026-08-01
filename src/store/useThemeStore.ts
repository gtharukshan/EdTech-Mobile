import { create } from 'zustand';

export type ThemeId = 'midnight_blue' | 'emerald_premium' | 'purple_luxury' | 'black_gold' | 'slate_minimal';
export type ThemeMode = 'light' | 'dark';

export interface ThemePreset {
  id: ThemeId;
  name: string;
  rating: string;
  description: string;
  light: ThemePalette;
  dark: ThemePalette;
}

export interface ThemePalette {
  bg: string;
  surface: string;
  card: string;
  cardElevated: string;
  primary: string;
  primaryHover: string;
  accent: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  borderGlass: string;
  success: string;
  warning: string;
  error: string;
  info: string;
}

export const themePresets: Record<ThemeId, ThemePreset> = {
  midnight_blue: {
    id: 'midnight_blue',
    name: 'Midnight Blue',
    rating: '⭐⭐⭐⭐⭐',
    description: 'A professional education/SaaS look with Apple + Linear + Stripe feel.',
    light: {
      bg: '#FAFAFA',
      surface: '#FFFFFF',
      card: '#F4F4F5',
      cardElevated: '#E4E4E7',
      primary: '#2563EB',
      primaryHover: '#1D4ED8',
      accent: '#3B82F6',
      text: '#18181B',
      textSecondary: '#71717A',
      textMuted: '#A1A1AA',
      border: '#E4E4E7',
      borderGlass: 'rgba(37, 99, 235, 0.15)',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
    },
    dark: {
      bg: '#09090B',
      surface: '#18181B',
      card: '#27272A',
      cardElevated: '#3F3F46',
      primary: '#3B82F6',
      primaryHover: '#60A5FA',
      accent: '#2563EB',
      text: '#FAFAFA',
      textSecondary: '#A1A1AA',
      textMuted: '#71717A',
      border: '#3F3F46',
      borderGlass: 'rgba(255, 255, 255, 0.1)',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
    },
  },
  emerald_premium: {
    id: 'emerald_premium',
    name: 'Emerald Premium',
    rating: '⭐⭐⭐⭐⭐',
    description: 'Looks clean and modern, perfect for an educational platform.',
    light: {
      bg: '#FCFCFC',
      surface: '#FFFFFF',
      card: '#F3F4F6',
      cardElevated: '#E5E7EB',
      primary: '#059669',
      primaryHover: '#047857',
      accent: '#10B981',
      text: '#111827',
      textSecondary: '#6B7280',
      textMuted: '#9CA3AF',
      border: '#E5E7EB',
      borderGlass: 'rgba(5, 150, 105, 0.15)',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
    },
    dark: {
      bg: '#0F172A',
      surface: '#1E293B',
      card: '#334155',
      cardElevated: '#475569',
      primary: '#34D399',
      primaryHover: '#6EE7B7',
      accent: '#10B981',
      text: '#F8FAFC',
      textSecondary: '#94A3B8',
      textMuted: '#64748B',
      border: '#334155',
      borderGlass: 'rgba(52, 211, 153, 0.15)',
      success: '#34D399',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#38BDF8',
    },
  },
  purple_luxury: {
    id: 'purple_luxury',
    name: 'Purple Luxury',
    rating: '⭐⭐⭐⭐☆',
    description: 'A premium AI/technology style with vibrant purple highlights.',
    light: {
      bg: '#FAFAFC',
      surface: '#FFFFFF',
      card: '#F3F4F6',
      cardElevated: '#E5E7EB',
      primary: '#7C3AED',
      primaryHover: '#6D28D9',
      accent: '#A855F7',
      text: '#111827',
      textSecondary: '#6B7280',
      textMuted: '#9CA3AF',
      border: '#E5E7EB',
      borderGlass: 'rgba(124, 58, 237, 0.15)',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
    },
    dark: {
      bg: '#0F0F17',
      surface: '#1A1A27',
      card: '#252538',
      cardElevated: '#34344A',
      primary: '#A78BFA',
      primaryHover: '#C084FC',
      accent: '#8B5CF6',
      text: '#F8FAFC',
      textSecondary: '#94A3B8',
      textMuted: '#64748B',
      border: '#34344A',
      borderGlass: 'rgba(167, 139, 250, 0.15)',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
    },
  },
  black_gold: {
    id: 'black_gold',
    name: 'Black & Gold Luxury',
    rating: '⭐⭐⭐⭐☆',
    description: 'Sophisticated gold accents for high-end luxury portal aesthetic.',
    light: {
      bg: '#FAF9F7',
      surface: '#FFFFFF',
      card: '#F5F3EF',
      cardElevated: '#E7E5E4',
      primary: '#C89D66',
      primaryHover: '#B58B55',
      accent: '#E0A96D',
      text: '#1C1917',
      textSecondary: '#78716C',
      textMuted: '#A8A29E',
      border: '#E7E5E4',
      borderGlass: 'rgba(200, 157, 102, 0.15)',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
    },
    dark: {
      bg: '#0B0B0D',
      surface: '#17171A',
      card: '#222226',
      cardElevated: '#2A2A2E',
      primary: '#D4AF37',
      primaryHover: '#F5D061',
      accent: '#F5D061',
      text: '#FAFAFA',
      textSecondary: '#A1A1AA',
      textMuted: '#71717A',
      border: '#2A2A2E',
      borderGlass: 'rgba(212, 175, 55, 0.2)',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
    },
  },
  slate_minimal: {
    id: 'slate_minimal',
    name: 'Slate Minimal',
    rating: '⭐⭐⭐⭐⭐',
    description: 'Very clean and timeless slate design system.',
    light: {
      bg: '#F8FAFC',
      surface: '#FFFFFF',
      card: '#F1F5F9',
      cardElevated: '#E2E8F0',
      primary: '#0F172A',
      primaryHover: '#1E293B',
      accent: '#3B82F6',
      text: '#0F172A',
      textSecondary: '#64748B',
      textMuted: '#94A3B8',
      border: '#E2E8F0',
      borderGlass: 'rgba(15, 23, 42, 0.12)',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#3B82F6',
    },
    dark: {
      bg: '#020617',
      surface: '#0F172A',
      card: '#1E293B',
      cardElevated: '#334155',
      primary: '#60A5FA',
      primaryHover: '#93C5FD',
      accent: '#38BDF8',
      text: '#F8FAFC',
      textSecondary: '#94A3B8',
      textMuted: '#64748B',
      border: '#334155',
      borderGlass: 'rgba(96, 165, 250, 0.15)',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444',
      info: '#38BDF8',
    },
  },
};

interface ThemeState {
  themeId: ThemeId;
  mode: ThemeMode;
  isModalOpen: boolean;
  setThemeId: (id: ThemeId) => void;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  openThemeModal: () => void;
  closeThemeModal: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  themeId: 'slate_minimal',
  mode: 'dark',
  isModalOpen: false,

  setThemeId: (id) => set({ themeId: id }),
  setMode: (mode) => set({ mode }),
  toggleMode: () => set((state) => ({ mode: state.mode === 'light' ? 'dark' : 'light' })),
  openThemeModal: () => set({ isModalOpen: true }),
  closeThemeModal: () => set({ isModalOpen: false }),
}));

export const useTheme = () => {
  const { themeId, mode, setThemeId, setMode, toggleMode, isModalOpen, openThemeModal, closeThemeModal } = useThemeStore();
  const preset = themePresets[themeId] || themePresets.slate_minimal;
  const colors = preset[mode];

  const gradients = {
    primaryLinear: [colors.primary, colors.accent] as const,
    primarySoft: [`${colors.primary}25`, `${colors.accent}0D`] as const,
    surfaceCard: [colors.surface, colors.card] as const,
    glassOverlay: [colors.borderGlass, 'rgba(255, 255, 255, 0.01)'] as const,
    heroGlow: [`${colors.primary}20`, colors.bg] as const,
  };

  return {
    themeId,
    mode,
    preset,
    colors,
    gradients,
    setThemeId,
    setMode,
    toggleMode,
    isModalOpen,
    openThemeModal,
    closeThemeModal,
  };
};
