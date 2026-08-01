import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps } from 'react-native';
import { typography } from '../../theme';
import { useTheme } from '../../store/useThemeStore';

export interface GlassInputProps extends TextInputProps {
  label?: string;
  icon?: React.ReactNode;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  error?: string;
}

export const GlassInput = React.forwardRef<TextInput, GlassInputProps>(
  ({ label, icon, leftIcon, rightIcon, error, style, onFocus, onBlur, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const { colors } = useTheme();

    const displayIcon = leftIcon || icon;

    return (
      <View style={styles.container}>
        {label && <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>}
        <View
          style={[
            styles.inputWrapper,
            { backgroundColor: colors.card, borderColor: colors.border },
            isFocused && { borderColor: colors.primary },
            error ? { borderColor: colors.error } : null,
          ]}
        >
          {displayIcon && <View style={styles.leftIcon} pointerEvents="none">{displayIcon}</View>}
          <TextInput
            ref={ref}
            placeholderTextColor={colors.textSecondary}
            onFocus={(e) => {
              setIsFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setIsFocused(false);
              onBlur?.(e);
            }}
            style={[styles.input, { color: colors.text }, style]}
            {...props}
          />
          {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
        </View>
        {error && <Text style={[styles.errorText, { color: colors.error }]}>{error}</Text>}
      </View>
    );
  }
);

GlassInput.displayName = 'GlassInput';

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    marginBottom: 6,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderRadius: 14,
    paddingHorizontal: 14,
    height: 52,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: typography.sizes.md,
    paddingVertical: 0,
  },
  leftIcon: {
    marginRight: 10,
  },
  rightIcon: {
    marginLeft: 10,
  },
  errorText: {
    fontSize: typography.sizes.xs,
    marginTop: 4,
  },
});
