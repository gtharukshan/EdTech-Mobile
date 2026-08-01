import { themePresets, useThemeStore } from '../store/useThemeStore';

export const colors = {
  get background() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].bg;
  },
  get backgroundSecondary() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].surface;
  },
  get cardBackground() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].card;
  },
  get cardElevated() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].cardElevated;
  },
  get glassOverlay() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].borderGlass;
  },
  get primaryGold() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].primary;
  },
  get champagneGold() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].accent;
  },
  get deepBronze() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].primaryHover;
  },
  get mutedGold() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].textMuted;
  },
  get goldGlow() {
    const { themeId, mode } = useThemeStore.getState();
    return `${(themePresets[themeId] || themePresets.slate_minimal)[mode].primary}40`;
  },
  get goldBorder() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].border;
  },
  get textPrimary() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].text;
  },
  get textSecondary() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].textSecondary;
  },
  get textMuted() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].textMuted;
  },
  get textGold() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].primary;
  },
  get success() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].success;
  },
  get warning() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].warning;
  },
  get error() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].error;
  },
  get info() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].info;
  },
  get purpleAccent() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].accent;
  },
  get borderGlass() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].borderGlass;
  },
  get borderGoldLight() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].border;
  },
  get divider() {
    const { themeId, mode } = useThemeStore.getState();
    return (themePresets[themeId] || themePresets.slate_minimal)[mode].border;
  },
};

export const gradients = {
  get goldLinear() {
    const { themeId, mode } = useThemeStore.getState();
    const p = (themePresets[themeId] || themePresets.slate_minimal)[mode];
    return [p.primary, p.accent] as const;
  },
  get goldSoft() {
    const { themeId, mode } = useThemeStore.getState();
    const p = (themePresets[themeId] || themePresets.slate_minimal)[mode];
    return [`${p.primary}25`, `${p.accent}0D`] as const;
  },
  get obsidianCard() {
    const { themeId, mode } = useThemeStore.getState();
    const p = (themePresets[themeId] || themePresets.slate_minimal)[mode];
    return [p.surface, p.card] as const;
  },
  get glassOverlay() {
    const { themeId, mode } = useThemeStore.getState();
    const p = (themePresets[themeId] || themePresets.slate_minimal)[mode];
    return [p.borderGlass, 'rgba(255, 255, 255, 0.01)'] as const;
  },
  get aiGlow() {
    const { themeId, mode } = useThemeStore.getState();
    const p = (themePresets[themeId] || themePresets.slate_minimal)[mode];
    return [p.primary, p.accent] as const;
  },
  get heroGlow() {
    const { themeId, mode } = useThemeStore.getState();
    const p = (themePresets[themeId] || themePresets.slate_minimal)[mode];
    return [`${p.primary}20`, p.bg] as const;
  },
};
