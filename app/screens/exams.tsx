import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Download } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { Badge } from '../../src/components/common/Badge';
import { useExamStore } from '../../src/store/useExamStore';
import { useTheme } from '../../src/store/useThemeStore';

export default function ExamsScreen() {
  const router = useRouter();
  const { examResults } = useExamStore();
  const { colors } = useTheme();

  const handleDownloadReport = (title: string) => {
    Alert.alert('PDF Report Downloaded', `All-Island Rank report for "${title}" saved to local downloads.`);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="Exams & Island Ranks" subtitle="G.C.E. A/L Model Papers & Result Analysis" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Island Rank Summary Banner */}
        <GlassCard variant="goldBorder" style={styles.rankBanner}>
          <View style={styles.bannerHeader}>
            <View>
              <Text style={[styles.bannerTitle, { color: colors.primary }]}>All-Island Rank Performance</Text>
              <Text style={[styles.bannerSub, { color: colors.textSecondary }]}>Sri Lanka A/L Physical Science Stream</Text>
            </View>
            <Badge label="RANK #14" variant="gold" />
          </View>

          <View style={styles.rankMetricsRow}>
            <View style={styles.metricItem}>
              <Text style={[styles.metricVal, { color: colors.text }]}>#14</Text>
              <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>Island Rank</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={[styles.metricVal, { color: colors.text }]}>#02</Text>
              <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>Batch Rank</Text>
            </View>
            <View style={styles.metricItem}>
              <Text style={[styles.metricVal, { color: colors.text }]}>#01</Text>
              <Text style={[styles.metricLabel, { color: colors.textSecondary }]}>Hatton District</Text>
            </View>
          </View>
        </GlassCard>

        {/* Exam Results List */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Model Exam Results History</Text>

        {examResults.map((res) => {
          const percentage = Math.round((res.marksObtained / res.maxMarks) * 100);
          return (
            <GlassCard key={res.id} style={styles.examCard}>
              <View style={styles.examHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.examTitle, { color: colors.text }]}>{res.examTitle}</Text>
                  <Text style={[styles.examDate, { color: colors.textSecondary }]}>{res.date}</Text>
                </View>
                <Badge label={`Grade ${res.grade}`} variant={res.grade === 'A' ? 'emerald' : 'gold'} />
              </View>

              <View style={styles.marksRow}>
                <Text style={[styles.marksText, { color: colors.primary }]}>
                  {res.marksObtained}/{res.maxMarks} Marks ({percentage}%)
                </Text>
                <Text style={[styles.rankBadgeText, { color: colors.textSecondary }]}>
                  Rank #{res.batchRank} Batch • #{res.islandRank} Island
                </Text>
              </View>

              <Pressable
                onPress={() => handleDownloadReport(res.examTitle)}
                style={[styles.downloadBtn, { backgroundColor: colors.surface, borderColor: colors.border }]}
              >
                <Download color={colors.primary} size={16} />
                <Text style={[styles.downloadText, { color: colors.primary }]}>Download Analytics Report (PDF)</Text>
              </Pressable>
            </GlassCard>
          );
        })}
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
  rankBanner: {
    marginBottom: 20,
  },
  bannerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  bannerTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
  },
  bannerSub: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
  rankMetricsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  metricItem: {
    alignItems: 'center',
    flex: 1,
  },
  metricVal: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.heavy,
  },
  metricLabel: {
    fontSize: 10,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginVertical: 14,
  },
  examCard: {
    marginBottom: 12,
  },
  examHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  examTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  examDate: {
    fontSize: 10,
    marginTop: 2,
  },
  marksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },
  marksText: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
  },
  rankBadgeText: {
    fontSize: typography.sizes.xs,
  },
  downloadBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 4,
  },
  downloadText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
    marginLeft: 6,
  },
});
