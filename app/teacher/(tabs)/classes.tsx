import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Video, FileText, Plus, BookOpen, Upload, Play, CheckCircle2 } from 'lucide-react-native';
import { typography } from '../../../src/theme';
import { CustomHeader } from '../../../src/components/common/CustomHeader';
import { GlassCard } from '../../../src/components/common/GlassCard';
import { Badge } from '../../../src/components/common/Badge';
import { ClassCard } from '../../../src/components/teacher/ClassCard';
import { SubjectBadge } from '../../../src/components/teacher/SubjectBadge';
import { useTeacherStore } from '../../../src/store/useTeacherStore';
import { useTheme } from '../../../src/store/useThemeStore';

export default function TeacherClassesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { subjectId, classes, materials } = useTeacherStore();
  const [activeTab, setActiveTab] = useState<'schedule' | 'recorded' | 'chapters'>('schedule');

  const chaptersList = [
    { id: 'ch1', title: 'Chapter 01: Differential & Integral Calculus', lessonCount: 18, status: 'Active' },
    { id: 'ch2', title: 'Chapter 02: Permutations, Combinations & Binomial', lessonCount: 12, status: 'Active' },
    { id: 'ch3', title: 'Chapter 03: Statics & Virtual Work Derivations', lessonCount: 15, status: 'Upcoming' },
    { id: 'ch4', title: 'Chapter 04: Complex Numbers & Quadratic Equations', lessonCount: 14, status: 'Completed' },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader
        title="Class & Curriculum Management"
        subtitle="Manage Live Streams, Recorded Lectures & Chapters"
        rightAction={<SubjectBadge subjectId={subjectId} size="sm" />}
      />

      {/* Segmented Filter Bar */}
      <View style={styles.segmentBar}>
        {[
          { id: 'schedule', label: 'Class Schedule' },
          { id: 'recorded', label: 'Recorded Vault' },
          { id: 'chapters', label: 'Curriculum' },
        ].map((tab) => (
          <Pressable
            key={tab.id}
            onPress={() => setActiveTab(tab.id as any)}
            style={[
              styles.segmentBtn,
              { backgroundColor: colors.card, borderColor: colors.border },
              activeTab === tab.id && { backgroundColor: colors.primary, borderColor: colors.primary },
            ]}
          >
            <Text
              style={[
                styles.segmentText,
                { color: colors.textSecondary },
                activeTab === tab.id && { color: '#FFF', fontWeight: typography.weights.bold },
              ]}
            >
              {tab.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {activeTab === 'schedule' && (
          <>
            <View style={styles.sectionHeaderRow}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Scheduled Lectures</Text>
              <Pressable
                onPress={() => Alert.alert('Schedule Class', 'Add a new lecture session to Hatton Campus calendar.')}
                style={[styles.addBtn, { backgroundColor: colors.primary }]}
              >
                <Plus color="#FFF" size={14} />
                <Text style={styles.addBtnText}>New Class</Text>
              </Pressable>
            </View>

            {classes.map((cls) => (
              <ClassCard
                key={cls.id}
                item={cls}
                onStartLive={
                  cls.status === 'Live'
                    ? () => Alert.alert('Live Stream Active', 'Broadcast session live.')
                    : undefined
                }
                onUploadNotes={() => router.push('/teacher/screens/upload-notes')}
              />
            ))}
          </>
        )}

        {activeTab === 'recorded' && (
          <>
            <View style={styles.sectionHeaderRow}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Recorded Lecture Library</Text>
              <Pressable
                onPress={() => router.push('/teacher/screens/upload-video')}
                style={[styles.addBtn, { backgroundColor: colors.primary }]}
              >
                <Upload color="#FFF" size={14} />
                <Text style={styles.addBtnText}>Upload Video</Text>
              </Pressable>
            </View>

            {materials
              .filter((m) => m.type === 'video')
              .map((vid) => (
                <GlassCard key={vid.id} style={styles.materialCard}>
                  <View style={styles.materialRow}>
                    <View style={[styles.videoPlayBox, { backgroundColor: `${colors.primary}20` }]}>
                      <Play color={colors.primary} size={22} />
                    </View>
                    <View style={styles.materialCol}>
                      <Text style={[styles.matTitle, { color: colors.text }]}>{vid.title}</Text>
                      <Text style={[styles.matSub, { color: colors.textSecondary }]}>
                        {vid.chapterName} • Duration: {vid.fileSizeOrDuration}
                      </Text>
                      <Text style={[styles.matDate, { color: colors.primary }]}>Uploaded {vid.uploadDate}</Text>
                    </View>
                  </View>
                </GlassCard>
              ))}
          </>
        )}

        {activeTab === 'chapters' && (
          <>
            <View style={styles.sectionHeaderRow}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Subject Chapters ({chaptersList.length})</Text>
              <Pressable
                onPress={() => Alert.alert('Add Chapter', 'Add a new chapter module to syllabus.')}
                style={[styles.addBtn, { backgroundColor: colors.primary }]}
              >
                <Plus color="#FFF" size={14} />
                <Text style={styles.addBtnText}>Add Chapter</Text>
              </Pressable>
            </View>

            {chaptersList.map((ch) => (
              <GlassCard key={ch.id} style={styles.chapterCard}>
                <View style={styles.chapterRow}>
                  <BookOpen color={colors.primary} size={20} />
                  <View style={styles.chapterCol}>
                    <Text style={[styles.chapterTitle, { color: colors.text }]}>{ch.title}</Text>
                    <Text style={[styles.chapterSub, { color: colors.textSecondary }]}>
                      {ch.lessonCount} Video & PDF Lessons Attached
                    </Text>
                  </View>
                  <Badge label={ch.status} variant={ch.status === 'Active' ? 'emerald' : 'gold'} />
                </View>
              </GlassCard>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  segmentBar: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 12,
    gap: 8,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
  },
  segmentText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    gap: 4,
  },
  addBtnText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
  materialCard: {
    marginBottom: 10,
    padding: 14,
  },
  materialRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  videoPlayBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  materialCol: {
    marginLeft: 14,
    flex: 1,
  },
  matTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  matSub: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
  matDate: {
    fontSize: 10,
    marginTop: 4,
    fontWeight: typography.weights.semibold,
  },
  chapterCard: {
    marginBottom: 10,
    padding: 14,
  },
  chapterRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chapterCol: {
    marginLeft: 12,
    flex: 1,
  },
  chapterTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  chapterSub: {
    fontSize: 10,
    marginTop: 2,
  },
});
