import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Award, Plus, Calendar, Clock, CheckCircle2 } from 'lucide-react-native';
import { typography } from '../../../src/theme';
import { CustomHeader } from '../../../src/components/common/CustomHeader';
import { GlassCard } from '../../../src/components/common/GlassCard';
import { GlassInput } from '../../../src/components/input/GlassInput';
import { GoldButton } from '../../../src/components/common/GoldButton';
import { useTeacherStore } from '../../../src/store/useTeacherStore';
import { useTheme } from '../../../src/store/useThemeStore';

export default function TeacherCreateExamScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { createExam } = useTeacherStore();

  const [examTitle, setExamTitle] = useState('');
  const [date, setDate] = useState('Aug 15, 2026');
  const [totalMarks, setTotalMarks] = useState('100');
  const [durationMinutes, setDurationMinutes] = useState('180');
  const [questionCount, setQuestionCount] = useState(5);

  const handleCreate = () => {
    if (!examTitle.trim()) {
      Alert.alert('Validation Error', 'Please enter an exam title.');
      return;
    }

    createExam({
      title: examTitle,
      totalMarks: Number(totalMarks) || 100,
      date,
      durationMinutes: Number(durationMinutes) || 180,
      status: 'Scheduled',
      submissionsCount: 0,
    });

    Alert.alert(
      'Exam Scheduled & Published',
      `"${examTitle}" scheduled for ${date}. Notification sent to all enrolled students!`
    );
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="Create Exam Paper" subtitle="All-Island Model Paper Builder" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.content}>
        <GlassCard style={styles.card}>
          <GlassInput
            label="Exam / Paper Title"
            placeholder="e.g. All-Island Combined Maths Model Paper 06"
            value={examTitle}
            onChangeText={setExamTitle}
            icon={<Award color={colors.primary} size={18} />}
          />

          <View style={styles.rowTwo}>
            <View style={{ flex: 1 }}>
              <GlassInput
                label="Scheduled Date"
                placeholder="Aug 15, 2026"
                value={date}
                onChangeText={setDate}
                icon={<Calendar color={colors.primary} size={18} />}
              />
            </View>
            <View style={{ flex: 1, marginLeft: 10 }}>
              <GlassInput
                label="Duration (Mins)"
                placeholder="180"
                value={durationMinutes}
                onChangeText={setDurationMinutes}
                keyboardType="number-pad"
                icon={<Clock color={colors.primary} size={18} />}
              />
            </View>
          </View>

          <GlassInput
            label="Total Marks"
            placeholder="100"
            value={totalMarks}
            onChangeText={setTotalMarks}
            keyboardType="number-pad"
          />

          {/* Question Paper Section Counter */}
          <Text style={[styles.label, { color: colors.textSecondary }]}>Question Paper Structure</Text>
          <View style={[styles.sectionBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <View style={styles.sectionRow}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Part A: Short Answer Structured Questions (05)</Text>
              <CheckCircle2 color={colors.success} size={18} />
            </View>

            <View style={[styles.sectionRow, { marginTop: 8 }]}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>Part B: Full Essay Derivation Questions (05)</Text>
              <CheckCircle2 color={colors.success} size={18} />
            </View>

            <Pressable
              onPress={() => setQuestionCount((c) => c + 1)}
              style={[styles.addQBtn, { backgroundColor: `${colors.primary}20`, borderColor: colors.primary }]}
            >
              <Plus color={colors.primary} size={14} />
              <Text style={[styles.addQText, { color: colors.primary }]}>Add Question Item ({questionCount} Included)</Text>
            </Pressable>
          </View>
        </GlassCard>

        <GoldButton
          title="Schedule & Publish Exam"
          onPress={handleCreate}
          icon={<Award color="#FFF" size={18} />}
          style={{ marginTop: 14 }}
        />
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
  card: {
    padding: 16,
  },
  rowTwo: {
    flexDirection: 'row',
  },
  label: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    marginBottom: 8,
  },
  sectionBox: {
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginBottom: 10,
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
  },
  addQBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 1,
    marginTop: 12,
    gap: 6,
  },
  addQText: {
    fontSize: 11,
    fontWeight: typography.weights.bold,
  },
});
