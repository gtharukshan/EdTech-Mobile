import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { typography } from '../../theme';
import { useTheme } from '../../store/useThemeStore';

interface BadgeProps {
  label: string;
  variant?: 'gold' | 'emerald' | 'crimson' | 'sapphire' | 'glass';
  icon?: React.ReactNode;
  style?: ViewStyle;
}

export const Badge: React.FC<BadgeProps> = ({ label, variant = 'gold', icon, style }) => {
  const { colors } = useTheme();

  let bg = `${colors.primary}20`;
  let border = colors.border;
  let text = colors.primary;

  if (variant === 'emerald') {
    bg = `${colors.success}20`;
    border = `${colors.success}50`;
    text = colors.success;
  } else if (variant === 'crimson') {
    bg = `${colors.error}20`;
    border = `${colors.error}50`;
    text = colors.error;
  } else if (variant === 'sapphire') {
    bg = `${colors.info}20`;
    border = `${colors.info}50`;
    text = colors.info;
  } else if (variant === 'glass') {
    bg = colors.card;
    border = colors.border;
    text = colors.textSecondary;
  }

  return (
    <View style={[styles.badge, { backgroundColor: bg, borderColor: border }, style]}>
      {icon}
      <Text style={[styles.text, { color: text }, icon ? { marginLeft: 5 } : null]}>{label}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 100,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
  },
});
