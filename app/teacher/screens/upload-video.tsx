import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Video, Upload, CheckCircle2 } from 'lucide-react-native';
import { typography } from '../../../src/theme';
import { CustomHeader } from '../../../src/components/common/CustomHeader';
import { GlassCard } from '../../../src/components/common/GlassCard';
import { GlassInput } from '../../../src/components/input/GlassInput';
import { GoldButton } from '../../../src/components/common/GoldButton';
import { useTeacherStore } from '../../../src/store/useTeacherStore';
import { useTheme } from '../../../src/store/useThemeStore';

export default function TeacherUploadVideoScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { uploadMaterial } = useTeacherStore();

  const [title, setTitle] = useState('');
  const [chapterName, setChapterName] = useState('Applied Maths - Statics');
  const [duration, setDuration] = useState('2h 15m');
  const [fileSelected, setFileSelected] = useState(false);

  const handleSelectVideo = () => {
    setFileSelected(true);
    Alert.alert('Video Selected', 'Selected "Statics_Friction_Lecture_HD.mp4" (650 MB)');
  };

  const handlePublish = () => {
    if (!title.trim()) {
      Alert.alert('Validation Error', 'Please enter a video lecture title.');
      return;
    }
    uploadMaterial({
      title,
      type: 'video',
      chapterName,
      fileSizeOrDuration: duration,
      uploadDate: 'Just now',
    });
    Alert.alert('Video Published', `"${title}" has been published to student recorded video library!`);
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="Upload Video Lecture" subtitle="Add HD Stream Recording to Course Library" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.content}>
        <GlassCard style={styles.card}>
          <GlassInput
            label="Lecture Video Title"
            placeholder="e.g. Statics Friction & Equilibrium Live Recording"
            value={title}
            onChangeText={setTitle}
            icon={<Video color={colors.primary} size={18} />}
          />

          <GlassInput
            label="Chapter / Module Tag"
            placeholder="e.g. Applied Maths - Statics"
            value={chapterName}
            onChangeText={setChapterName}
          />

          <GlassInput
            label="Video Duration"
            placeholder="2h 15m"
            value={duration}
            onChangeText={setDuration}
          />

          <Text style={[styles.label, { color: colors.textSecondary }]}>Select Video File (MP4/MKV)</Text>

          <Pressable
            onPress={handleSelectVideo}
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
                  Statics_Friction_Lecture_HD.mp4 (650 MB) Attached
                </Text>
              </>
            ) : (
              <>
                <Upload color={colors.primary} size={32} />
                <Text style={[styles.uploadBoxText, { color: colors.text }]}>Tap to browse video file</Text>
                <Text style={[styles.uploadBoxSub, { color: colors.textSecondary }]}>Supported formats: MP4, MOV (HD 1080p)</Text>
              </>
            )}
          </Pressable>
        </GlassCard>

        <GoldButton
          title="Publish Video Lecture"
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
