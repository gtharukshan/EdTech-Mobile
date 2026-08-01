import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { TrendingUp, Users, Award, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react-native';
import { typography } from '../../../src/theme';
import { CustomHeader } from '../../../src/components/common/CustomHeader';
import { GlassCard } from '../../../src/components/common/GlassCard';
import { StatCard } from '../../../src/components/common/StatCard';
import { SubjectBadge } from '../../../src/components/teacher/SubjectBadge';
import { AnalyticsCard } from '../../../src/components/teacher/AnalyticsCard';
import { useTeacherStore } from '../../../src/store/useTeacherStore';
import { useTeacherAnalyticsStore } from '../../../src/store/useTeacherAnalyticsStore';
import { useTheme } from '../../../src/store/useThemeStore';

export default function TeacherAnalyticsScreen() {
  const { colors } = useTheme();
  const { subjectId } = useTeacherStore();
  const { getSubjectTopics, averageAttendancePercent, averageExamScore, topRankerName } =
    useTeacherAnalyticsStore();

  const topics = getSubjectTopics(subjectId);

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader
        title="Teacher AI Analytics"
        subtitle="Batch Performance, Weak Topic Detection & Island Ranks"
        rightAction={<SubjectBadge subjectId={subjectId} size="sm" />}
      />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Top Ranker Highlight */}
        <GlassCard variant="goldBorder" style={styles.rankerCard}>
          <View style={styles.rankerRow}>
            <Award color={colors.primary} size={24} />
            <View style={{ marginLeft: 12, flex: 1 }}>
              <Text style={[styles.rankerLabel, { color: colors.primary }]}>BATCH TOP RANKER</Text>
              <Text style={[styles.rankerName, { color: colors.text }]}>{topRankerName}</Text>
            </View>
          </View>
        </GlassCard>

        {/* Analytics Key Stat Cards */}
        <View style={styles.statsRow}>
          <StatCard
            label="Avg Attendance"
            value={`${averageAttendancePercent}%`}
            subtext="340 Students Tracked"
            icon={<Users color={colors.primary} size={18} />}
          />
          <StatCard
            label="Avg Model Score"
            value={`${averageExamScore}%`}
            subtext="Target: 80%"
            icon={<TrendingUp color={colors.primary} size={18} />}
          />
        </View>

        {/* Subject Specific Sub-Topic Breakdown */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Subject Sub-Topic Mastery Breakdown
        </Text>

        {topics.map((topic, idx) => (
          <AnalyticsCard key={idx} topic={topic} />
        ))}

        {/* AI Action Items for Teacher */}
        <View style={styles.headerRow}>
          <Lightbulb color={colors.primary} size={20} />
          <Text style={[styles.sectionTitle, { color: colors.text, marginBottom: 0, marginLeft: 8 }]}>
            AI Recommended Teaching Focus
          </Text>
        </View>

        <GlassCard variant="goldBorder" style={styles.recCard}>
          {[
            'Schedule a special revision tutorial on Statics Virtual Work & Friction derivations.',
            'Provide 15 additional practice questions for Integration by Parts.',
            'Review past paper marking scheme for Pure Maths Section Bessay questions.',
          ].map((rec, rIdx) => (
            <View key={rIdx} style={styles.recRow}>
              <CheckCircle2 color={colors.success} size={18} />
              <Text style={[styles.recText, { color: colors.textSecondary }]}>{rec}</Text>
            </View>
          ))}
        </GlassCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  rankerCard: {
    marginBottom: 16,
    padding: 16,
  },
  rankerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rankerLabel: {
    fontSize: 10,
    fontWeight: typography.weights.bold,
    letterSpacing: 0.5,
  },
  rankerName: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.heavy,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 20,
    marginHorizontal: -4,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginVertical: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 12,
  },
  recCard: {
    padding: 16,
  },
  recRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
  },
  recText: {
    fontSize: typography.sizes.xs,
    marginLeft: 10,
    flex: 1,
  },
});
