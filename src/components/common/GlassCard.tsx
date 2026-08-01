import React from 'react';
import { View, ViewStyle, StyleSheet, StyleProp, Platform } from 'react-native';
import { useTheme } from '../../store/useThemeStore';

interface GlassCardProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  variant?: 'standard' | 'goldBorder' | 'elevated';
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, style, variant = 'standard' }) => {
  const { colors, mode } = useTheme();

  const getShadow = (
    color: string,
    offsetY: number,
    opacity: number,
    radius: number,
    elevation: number
  ): ViewStyle => {
    if (Platform.OS === 'web') {
      return {
        boxShadow: `0px ${offsetY}px ${radius}px rgba(0, 0, 0, ${mode === 'dark' ? opacity : 0.08})`,
      } as any;
    }
    return {
      shadowColor: color,
      shadowOffset: { width: 0, height: offsetY },
      shadowOpacity: mode === 'dark' ? opacity : 0.08,
      shadowRadius: radius,
      elevation,
    };
  };

  let dynamicBg = colors.surface;
  let dynamicBorder = colors.border;

  if (variant === 'goldBorder') {
    dynamicBg = colors.surface;
    dynamicBorder = colors.primary;
  } else if (variant === 'elevated') {
    dynamicBg = colors.cardElevated;
    dynamicBorder = colors.border;
  } else {
    dynamicBg = colors.card;
    dynamicBorder = colors.border;
  }

  const baseStyle: ViewStyle = {
    backgroundColor: dynamicBg,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: dynamicBorder,
    ...getShadow('#000000', 6, 0.25, 12, 6),
  };

  return <View style={[baseStyle, styles.padding, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  padding: {
    padding: 16,
  },
});
