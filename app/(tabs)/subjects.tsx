import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle2, ChevronRight } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { SearchBar } from '../../src/components/input/SearchBar';
import { ProgressBar } from '../../src/components/common/ProgressBar';
import { Badge } from '../../src/components/common/Badge';
import { syllabusData } from '../../src/constants/syllabusData';
import { SubjectId } from '../../src/types';
import { useTheme } from '../../src/store/useThemeStore';

export default function SubjectsScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId>('combined-maths');
  const [searchQuery, setSearchQuery] = useState('');

  const activeSubject = syllabusData.find((s) => s.id === selectedSubjectId) || syllabusData[0];

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="Syllabus & Course Modules" subtitle="Sri Lanka G.C.E. A/L Science Curriculum" />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Subject Switcher Tabs */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsRow}>
          {syllabusData.map((sub) => {
            const isActive = sub.id === selectedSubjectId;
            return (
              <Pressable
                key={sub.id}
                onPress={() => setSelectedSubjectId(sub.id)}
                style={[
                  styles.tabChip,
                  { backgroundColor: colors.card, borderColor: colors.border },
                  isActive && { backgroundColor: colors.primary, borderColor: colors.primary },
                ]}
              >
                <Text
                  style={[
                    styles.tabText,
                    { color: colors.textSecondary },
                    isActive && { color: '#FFFFFF', fontWeight: typography.weights.bold },
                  ]}
                >
                  {sub.name}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        <SearchBar value={searchQuery} onChangeText={setSearchQuery} placeholder={`Search ${activeSubject.name} lessons...`} />

        {/* Subject Overview Card */}
        <GlassCard variant="goldBorder" style={styles.subjectOverviewCard}>
          <View style={styles.subjectHeader}>
            <View>
              <Text style={[styles.subjectName, { color: colors.text }]}>{activeSubject.name}</Text>
              <Text style={[styles.teacherTitle, { color: colors.textSecondary }]}>
                {activeSubject.teacherName} • {activeSubject.teacherTitle}
              </Text>
            </View>
            <Badge label={`${activeSubject.overallProgress}% Complete`} variant="emerald" />
          </View>

          <ProgressBar progressPercent={activeSubject.overallProgress} style={{ marginVertical: 12 }} />

          <View style={styles.overviewStatsRow}>
            <View style={styles.statCol}>
              <Text style={[styles.statValue, { color: colors.primary }]}>{activeSubject.chapters.length}</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Chapters</Text>
            </View>
            <View style={styles.statCol}>
              <Text style={[styles.statValue, { color: colors.primary }]}>24</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>PDF Notes</Text>
            </View>
            <View style={styles.statCol}>
              <Text style={[styles.statValue, { color: colors.primary }]}>2015-2025</Text>
              <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Past Papers</Text>
            </View>
          </View>
        </GlassCard>

        {/* Chapter & Lesson List */}
        <Text style={[styles.chaptersTitle, { color: colors.text }]}>
          Syllabus Chapters ({activeSubject.chapters.length})
        </Text>

        {activeSubject.chapters.map((chapter) => (
          <GlassCard key={chapter.id} style={styles.chapterCard}>
            <View style={styles.chapterHeader}>
              <Text style={[styles.chapterNum, { color: colors.primary }]}>Chapter 0{chapter.chapterNumber}</Text>
              <Text style={[styles.chapterProgress, { color: colors.textSecondary }]}>
                {chapter.completedLessons}/{chapter.totalLessons} Lessons
              </Text>
            </View>
            <Text style={[styles.chapterTitle, { color: colors.text }]}>{chapter.title}</Text>

            <View style={styles.lessonsList}>
              {chapter.lessons.map((lesson) => (
                <Pressable
                  key={lesson.id}
                  onPress={() => router.push('/screens/notes-vault')}
                  style={[styles.lessonRow, { borderBottomColor: colors.border }]}
                >
                  <View style={styles.lessonLeft}>
                    <CheckCircle2
                      color={lesson.completedPercent === 100 ? colors.success : colors.textMuted}
                      size={20}
                    />
                    <View style={{ marginLeft: 10 }}>
                      <Text style={[styles.lessonTitle, { color: colors.text }]}>{lesson.title}</Text>
                      <Text style={[styles.lessonSub, { color: colors.textSecondary }]}>
                        {lesson.subtitle} • {lesson.durationMinutes} mins
                      </Text>
                    </View>
                  </View>
                  <ChevronRight color={colors.textSecondary} size={18} />
                </Pressable>
              ))}
            </View>
          </GlassCard>
        ))}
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
  tabsRow: {
    marginBottom: 16,
  },
  tabChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    marginRight: 8,
  },
  tabText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium,
  },
  subjectOverviewCard: {
    marginVertical: 16,
  },
  subjectHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  subjectName: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
  },
  teacherTitle: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
  overviewStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  statCol: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
  },
  statLabel: {
    fontSize: 10,
    marginTop: 2,
  },
  chaptersTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginBottom: 12,
  },
  chapterCard: {
    marginBottom: 14,
  },
  chapterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  chapterNum: {
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
  chapterProgress: {
    fontSize: 10,
  },
  chapterTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginBottom: 12,
  },
  lessonsList: {
    marginTop: 4,
  },
  lessonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  lessonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  lessonTitle: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
  },
  lessonSub: {
    fontSize: 10,
    marginTop: 2,
  },
});
