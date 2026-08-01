import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { ChevronLeft, Palette } from 'lucide-react-native';
import { typography } from '../../theme';
import { useTheme } from '../../store/useThemeStore';

interface CustomHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  showThemeBtn?: boolean;
}

export const CustomHeader: React.FC<CustomHeaderProps> = ({
  title,
  subtitle,
  onBack,
  rightAction,
  showThemeBtn = true,
}) => {
  const { colors, openThemeModal } = useTheme();

  return (
    <View
      style={[
        styles.headerContainer,
        { backgroundColor: colors.bg, borderBottomColor: colors.border },
      ]}
    >
      <View style={styles.leftRow}>
        {onBack && (
          <Pressable
            onPress={onBack}
            style={[
              styles.backBtn,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <ChevronLeft color={colors.primary} size={24} />
          </Pressable>
        )}
        <View>
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          {subtitle && <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text>}
        </View>
      </View>

      <View style={styles.rightRow}>
        {rightAction}
        {showThemeBtn && (
          <Pressable
            onPress={openThemeModal}
            style={[
              styles.themeBtn,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Palette color={colors.primary} size={18} />
          </Pressable>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 14,
    borderBottomWidth: 1,
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  rightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  themeBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
  },
  subtitle: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
});
