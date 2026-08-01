import { ViewStyle, Platform } from 'react-native';
import { colors } from './colors';

const getShadow = (
  color: string,
  offsetY: number,
  opacity: number,
  radius: number,
  elevation: number
): ViewStyle => {
  if (Platform.OS === 'web') {
    return {
      boxShadow: `0px ${offsetY}px ${radius}px rgba(0, 0, 0, ${opacity})`,
    } as any;
  }
  return {
    shadowColor: color,
    shadowOffset: { width: 0, height: offsetY },
    shadowOpacity: opacity,
    shadowRadius: radius,
    elevation,
  };
};

export const glassmorphism = {
  get container(): ViewStyle {
    return {
      backgroundColor: colors.cardBackground,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.borderGlass,
      ...getShadow('#000000', 8, 0.4, 16, 8),
    };
  },
  get goldContainer(): ViewStyle {
    return {
      backgroundColor: colors.cardBackground,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.goldBorder,
      ...getShadow(colors.primaryGold, 4, 0.2, 12, 6),
    };
  },
  get glowBadge(): ViewStyle {
    return {
      backgroundColor: `${colors.primaryGold}20`,
      borderRadius: 100,
      borderWidth: 1,
      borderColor: colors.goldBorder,
    };
  },
  get floatingTabBar(): ViewStyle {
    return {
      backgroundColor: colors.cardBackground,
      borderRadius: 32,
      borderWidth: 1,
      borderColor: colors.goldBorder,
      ...getShadow(colors.primaryGold, 6, 0.25, 16, 10),
    };
  },
};
