import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GlassCard } from '../common/GlassCard';
import { ProgressBar } from '../common/ProgressBar';
import { SubjectTopicMastery } from '../../store/useTeacherAnalyticsStore';
import { useTheme } from '../../store/useThemeStore';
import { typography } from '../../theme';

interface AnalyticsCardProps {
  topic: SubjectTopicMastery;
}

export const AnalyticsCard: React.FC<AnalyticsCardProps> = ({ topic }) => {
  const { colors } = useTheme();

  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>{topic.topicName}</Text>
        <Text style={[styles.percent, { color: colors.primary }]}>{topic.masteryPercent}% Mastery</Text>
      </View>

      <ProgressBar progressPercent={topic.masteryPercent} style={{ marginVertical: 8 }} />

      <View style={styles.breakdownRow}>
        <Text style={[styles.subText, { color: colors.success }]}>
          {topic.gradeAStudentsCount} Students (Grade A/B)
        </Text>
        <Text style={[styles.subText, { color: colors.warning }]}>
          {topic.weakStudentsCount} Need Support
        </Text>
      </View>
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
    padding: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  percent: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.heavy,
  },
  breakdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  subText: {
    fontSize: 10,
    fontWeight: typography.weights.medium,
  },
});
