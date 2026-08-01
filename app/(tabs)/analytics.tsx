import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Award, AlertTriangle, Lightbulb, CheckCircle2 } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { Badge } from '../../src/components/common/Badge';
import { ProgressBar } from '../../src/components/common/ProgressBar';
import { useExamStore } from '../../src/store/useExamStore';
import { useTheme } from '../../src/store/useThemeStore';

export default function AnalyticsScreen() {
  const { predictedGrade, predictedIslandRank, weakTopics } = useExamStore();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="AI Neural Analytics" subtitle="A/L Result Prediction & Rank Calculator" />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Hero Grade Prediction Banner */}
        <GlassCard variant="goldBorder" style={styles.heroCard}>
          <View style={styles.heroHeader}>
            <View>
              <Text style={[styles.heroTitle, { color: colors.primary }]}>Predicted A/L Grade</Text>
              <Text style={[styles.heroStream, { color: colors.textSecondary }]}>Physical Science Stream (2026)</Text>
            </View>
            <Badge label="HIGH ACCURACY AI MODEL" variant="emerald" />
          </View>

          <View style={styles.gradeRow}>
            <Text style={[styles.gradeText, { color: colors.text }]}>{predictedGrade}</Text>
            <View style={[styles.rankPill, { backgroundColor: `${colors.primary}20`, borderColor: colors.primary }]}>
              <Award color={colors.primary} size={18} />
              <Text style={[styles.rankText, { color: colors.primary }]}>Island Rank #{predictedIslandRank}</Text>
            </View>
          </View>
          <Text style={[styles.gradeSub, { color: colors.textSecondary }]}>
            Based on last 5 term assessments & homework speed
          </Text>
        </GlassCard>

        {/* Subject Mastery Radar Breakdown */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Subject Mastery Radar</Text>

        {[
          { name: 'Combined Mathematics', percent: 89, grade: 'A', color: colors.primary },
          { name: 'Physics', percent: 84, grade: 'A', color: colors.accent },
          { name: 'Chemistry', percent: 92, grade: 'A', color: colors.success },
          { name: 'Biology', percent: 60, grade: 'B', color: colors.warning },
        ].map((item, idx) => (
          <GlassCard key={idx} style={styles.masteryCard}>
            <View style={styles.masteryHeader}>
              <Text style={[styles.subjectName, { color: colors.text }]}>{item.name}</Text>
              <Text style={[styles.gradeBadge, { color: item.color }]}>{item.grade} ({item.percent}%)</Text>
            </View>
            <ProgressBar progressPercent={item.percent} style={{ marginTop: 8 }} />
          </GlassCard>
        ))}

        {/* Weak Topic Detection AI Radar */}
        <View style={styles.weakHeaderRow}>
          <AlertTriangle color={colors.warning} size={20} />
          <Text style={[styles.weakTitle, { color: colors.text }]}>AI Weak Topic Detection</Text>
        </View>

        <GlassCard style={styles.weakCard}>
          {weakTopics.map((topic, tIdx) => (
            <View key={tIdx} style={styles.weakRow}>
              <View style={[styles.redDot, { backgroundColor: colors.warning }]} />
              <Text style={[styles.weakTopicText, { color: colors.text }]}>{topic}</Text>
            </View>
          ))}
        </GlassCard>

        {/* AI Actionable Recommendations */}
        <View style={styles.recHeaderRow}>
          <Lightbulb color={colors.primary} size={20} />
          <Text style={[styles.recTitle, { color: colors.text }]}>AI Study Recommendations</Text>
        </View>

        <GlassCard variant="goldBorder" style={styles.recCard}>
          {[
            'Complete 25 past paper questions on Differential Equations of First Order.',
            'Review Rotational Motion formulas & angular momentum derivations.',
            'Practice past essay question speed for Inorganic Chemistry qualitative analysis.',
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
  heroCard: {
    marginBottom: 20,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  heroTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
  },
  heroStream: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
  gradeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: 16,
  },
  gradeText: {
    fontSize: 44,
    fontWeight: typography.weights.heavy,
  },
  rankPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
  },
  rankText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    marginLeft: 6,
  },
  gradeSub: {
    fontSize: 10,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginVertical: 12,
  },
  masteryCard: {
    marginBottom: 10,
  },
  masteryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subjectName: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
  },
  gradeBadge: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  weakHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 18,
    marginBottom: 8,
  },
  weakTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginLeft: 8,
  },
  weakCard: {
    marginBottom: 16,
  },
  weakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
  },
  redDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 10,
  },
  weakTopicText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium,
  },
  recHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 8,
  },
  recTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginLeft: 8,
  },
  recCard: {
    marginBottom: 20,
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
