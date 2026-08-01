import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { FileText, Upload, CheckCircle2 } from 'lucide-react-native';
import { typography } from '../../../src/theme';
import { CustomHeader } from '../../../src/components/common/CustomHeader';
import { GlassCard } from '../../../src/components/common/GlassCard';
import { GlassInput } from '../../../src/components/input/GlassInput';
import { GoldButton } from '../../../src/components/common/GoldButton';
import { useTeacherStore } from '../../../src/store/useTeacherStore';
import { useTheme } from '../../../src/store/useThemeStore';

export default function TeacherUploadNotesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { uploadMaterial } = useTeacherStore();

  const [title, setTitle] = useState('');
  const [chapterName, setChapterName] = useState('Pure Maths - Chapter 04');
  const [fileSelected, setFileSelected] = useState(false);

  const handleSelectFile = () => {
    setFileSelected(true);
    Alert.alert('PDF File Selected', 'Selected "Integration_Master_Notes_2026.pdf" (4.8 MB)');
  };

  const handlePublish = () => {
    if (!title.trim()) {
      Alert.alert('Validation Error', 'Please enter a note title.');
      return;
    }
    uploadMaterial({
      title,
      type: 'pdf',
      chapterName,
      fileSizeOrDuration: '4.8 MB',
      uploadDate: 'Just now',
    });
    Alert.alert('PDF Notes Published', `"${title}" is now available to all enrolled students!`);
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="Upload PDF Study Notes" subtitle="Publish Material to Student Vault" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.content}>
        <GlassCard style={styles.card}>
          <GlassInput
            label="Document Title"
            placeholder="e.g. Chapter 04 Integration by Parts Master Notes"
            value={title}
            onChangeText={setTitle}
            icon={<FileText color={colors.primary} size={18} />}
          />

          <GlassInput
            label="Chapter / Module Tag"
            placeholder="e.g. Pure Maths - Chapter 04"
            value={chapterName}
            onChangeText={setChapterName}
          />

          <Text style={[styles.label, { color: colors.textSecondary }]}>Attach PDF Document</Text>

          <Pressable
            onPress={handleSelectFile}
            style={[
              styles.uploadBox,
              { backgroundColor: colors.card, borderColor: colors.border },
              fileSelected && { borderColor: colors.success, backgroundColor: `${colors.success}10` },
            ]}
          >
            {fileSelected ? (
              <>
                <CheckCircle2 color={colors.success} size={32} />
                <Text style={[styles.fileSelectedText, { color: colors.success }]}>
                  Integration_Master_Notes_2026.pdf (4.8 MB) Attached
                </Text>
              </>
            ) : (
              <>
                <Upload color={colors.primary} size={32} />
                <Text style={[styles.uploadBoxText, { color: colors.text }]}>Tap to browse PDF file</Text>
                <Text style={[styles.uploadBoxSub, { color: colors.textSecondary }]}>Maximum file size: 25 MB</Text>
              </>
            )}
          </Pressable>
        </GlassCard>

        <GoldButton
          title="Publish PDF to Student Vault"
          onPress={handlePublish}
          icon={<Upload color="#FFF" size={18} />}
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
  label: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    marginBottom: 8,
  },
  uploadBox: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  uploadBoxText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    marginTop: 8,
  },
  uploadBoxSub: {
    fontSize: 10,
    marginTop: 2,
  },
  fileSelectedText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    marginTop: 8,
    textAlign: 'center',
  },
});
