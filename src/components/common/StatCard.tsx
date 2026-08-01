import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GlassCard } from './GlassCard';
import { typography } from '../../theme';
import { useTheme } from '../../store/useThemeStore';

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ label, value, subtext, icon }) => {
  const { colors } = useTheme();

  return (
    <GlassCard variant="goldBorder" style={styles.card}>
      <View style={styles.header}>
        <View style={[styles.iconCircle, { backgroundColor: `${colors.primary}20` }]}>{icon}</View>
        <Text style={[styles.label, { color: colors.textSecondary }]}>{label}</Text>
      </View>
      <Text style={[styles.value, { color: colors.text }]}>{value}</Text>
      {subtext && <Text style={[styles.subtext, { color: colors.primary }]}>{subtext}</Text>}
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    marginHorizontal: 4,
    padding: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  label: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium,
  },
  value: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.heavy,
  },
  subtext: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
});
