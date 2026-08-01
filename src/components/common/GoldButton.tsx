import React from 'react';
import { Pressable, Text, StyleSheet, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { typography } from '../../theme';
import { useTheme } from '../../store/useThemeStore';

interface GoldButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'gold' | 'outline' | 'ghost';
  icon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
  loading?: boolean;
  disabled?: boolean;
}

export const GoldButton: React.FC<GoldButtonProps> = ({
  title,
  onPress,
  variant = 'gold',
  icon,
  style,
  textStyle,
  loading = false,
  disabled = false,
}) => {
  const { colors, gradients } = useTheme();

  if (variant === 'gold') {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled || loading}
        style={({ pressed }) => [styles.btnWrapper, pressed && styles.pressed, style]}
      >
        <LinearGradient
          colors={gradients.primaryLinear}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" size="small" />
          ) : (
            <>
              {icon}
              <Text style={[styles.goldText, icon ? { marginLeft: 8 } : null, textStyle]}>{title}</Text>
            </>
          )}
        </LinearGradient>
      </Pressable>
    );
  }

  const isOutline = variant === 'outline';

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.btnWrapper,
        isOutline
          ? [styles.outlineBtn, { borderColor: colors.primary, backgroundColor: colors.surface }]
          : styles.ghostBtn,
        pressed && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.primary} size="small" />
      ) : (
        <>
          {icon}
          <Text
            style={[
              isOutline ? [styles.outlineText, { color: colors.primary }] : [styles.ghostText, { color: colors.textSecondary }],
              icon ? { marginLeft: 8 } : null,
              textStyle,
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  btnWrapper: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  gradient: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goldText: {
    color: '#FFFFFF',
    fontWeight: typography.weights.bold,
    fontSize: typography.sizes.md,
    textAlign: 'center',
  },
  outlineBtn: {
    borderWidth: 1.5,
    paddingVertical: 13,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlineText: {
    fontWeight: typography.weights.semibold,
    fontSize: typography.sizes.md,
    textAlign: 'center',
  },
  ghostBtn: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghostText: {
    fontWeight: typography.weights.medium,
    fontSize: typography.sizes.md,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.98 }],
  },
});
