import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { FileText, Calendar, CheckCircle2 } from 'lucide-react-native';
import { typography } from '../../../src/theme';
import { CustomHeader } from '../../../src/components/common/CustomHeader';
import { GlassCard } from '../../../src/components/common/GlassCard';
import { GlassInput } from '../../../src/components/input/GlassInput';
import { GoldButton } from '../../../src/components/common/GoldButton';
import { useTheme } from '../../../src/store/useThemeStore';

export default function TeacherCreateHomeworkScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('Aug 12, 2026');
  const [instructions, setInstructions] = useState('');

  const handlePublish = () => {
    if (!title.trim()) {
      Alert.alert('Validation Error', 'Please enter a homework assignment title.');
      return;
    }
    Alert.alert(
      'Homework Published',
      `"${title}" due on ${dueDate} published. Notification sent to student apps!`
    );
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="Create Homework Assignment" subtitle="Assign Practice Problems & Essay Drills" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.content}>
        <GlassCard style={styles.card}>
          <GlassInput
            label="Assignment Title"
            placeholder="e.g. Pure Maths Integration by Parts 25 Problems Drill"
            value={title}
            onChangeText={setTitle}
            icon={<FileText color={colors.primary} size={18} />}
          />

          <GlassInput
            label="Submission Due Date"
            placeholder="Aug 12, 2026"
            value={dueDate}
            onChangeText={setDueDate}
            icon={<Calendar color={colors.primary} size={18} />}
          />

          <GlassInput
            label="Instructions & Topic Tag"
            placeholder="Complete questions 1 to 25 from Chapter 04 workbook and upload PDF scan."
            value={instructions}
            onChangeText={setInstructions}
            multiline
            numberOfLines={3}
          />
        </GlassCard>

        <GoldButton
          title="Publish Homework Assignment"
          onPress={handlePublish}
          icon={<CheckCircle2 color="#FFF" size={18} />}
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
});
