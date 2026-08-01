import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { User, BookOpen, MapPin, GraduationCap, ArrowRight, Check } from 'lucide-react-native';
import { typography } from '../../../src/theme';
import { CustomHeader } from '../../../src/components/common/CustomHeader';
import { GlassCard } from '../../../src/components/common/GlassCard';
import { GlassInput } from '../../../src/components/input/GlassInput';
import { GoldButton } from '../../../src/components/common/GoldButton';
import { useTheme } from '../../../src/store/useThemeStore';
import { useTeacherAuthStore } from '../../../src/store/useTeacherAuthStore';
import { SubjectId } from '../../../src/types';

export default function TeacherProfileSetupScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { signupData, updateSignupProfile, setStep } = useTeacherAuthStore();

  const [fullName, setFullName] = useState(signupData.fullName);
  const [subjectId, setSubjectId] = useState<SubjectId>(signupData.subjectId);
  const [address, setAddress] = useState(signupData.address);
  const [degree, setDegree] = useState(signupData.degree);

  const subjects: { id: SubjectId; label: string }[] = [
    { id: 'combined-maths', label: 'Combined Mathematics' },
    { id: 'physics', label: 'Physics' },
    { id: 'chemistry', label: 'Chemistry' },
    { id: 'biology', label: 'Biology' },
  ];

  const handleNext = () => {
    if (!fullName.trim() || !degree.trim()) {
      return;
    }
    updateSignupProfile({ fullName, subjectId, address, degree });
    setStep(2);
    router.push('/teacher/signup/account');
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <CustomHeader
        title="Teacher Academic Profile"
        subtitle="Step 1 of 2 • Sri Lanka EdTech Portal"
        onBack={() => router.back()}
      />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Step Indicator */}
        <View style={styles.stepIndicatorRow}>
          <View style={[styles.stepDot, { backgroundColor: colors.primary }]}>
            <Text style={styles.stepDotText}>1</Text>
          </View>
          <View style={[styles.stepLine, { backgroundColor: colors.border }]} />
          <View style={[styles.stepDot, { backgroundColor: colors.card, borderColor: colors.border, borderWidth: 1 }]}>
            <Text style={[styles.stepDotText, { color: colors.textSecondary }]}>2</Text>
          </View>
        </View>

        <Text style={[styles.heading, { color: colors.text }]}>Academic & Teaching Setup</Text>
        <Text style={[styles.subheading, { color: colors.textSecondary }]}>
          Configure your subject specialization and university credentials to manage A/L students.
        </Text>

        <GlassCard style={styles.formCard}>
          <GlassInput
            label="Full Name & Title"
            placeholder="Prof. K. Liyanage"
            value={fullName}
            onChangeText={setFullName}
            icon={<User color={colors.primary} size={18} />}
          />

          <Text style={[styles.fieldLabel, { color: colors.textSecondary }]}>Assigned Subject Specialization</Text>
          <View style={styles.subjectGrid}>
            {subjects.map((sub) => {
              const isSelected = subjectId === sub.id;
              return (
                <Pressable
                  key={sub.id}
                  onPress={() => setSubjectId(sub.id)}
                  style={[
                    styles.subjectTile,
                    { backgroundColor: colors.card, borderColor: colors.border },
                    isSelected && { backgroundColor: `${colors.primary}20`, borderColor: colors.primary, borderWidth: 2 },
                  ]}
                >
                  <BookOpen color={isSelected ? colors.primary : colors.textSecondary} size={16} />
                  <Text
                    style={[
                      styles.subjectTileText,
                      { color: colors.textSecondary },
                      isSelected && { color: colors.primary, fontWeight: typography.weights.bold },
                    ]}
                  >
                    {sub.label}
                  </Text>
                  {isSelected && (
                    <View style={[styles.checkCircle, { backgroundColor: colors.primary }]}>
                      <Check color="#FFF" size={10} />
                    </View>
                  )}
                </Pressable>
              );
            })}
          </View>

          <GlassInput
            label="Degree & Academic Qualifications"
            placeholder="B.Sc. Special (Hons) in Mathematics, Univ. of Peradeniya"
            value={degree}
            onChangeText={setDegree}
            icon={<GraduationCap color={colors.primary} size={18} />}
          />

          <GlassInput
            label="Campus / Institute Address"
            placeholder="No. 45, Main Street, Hatton, Sri Lanka"
            value={address}
            onChangeText={setAddress}
            icon={<MapPin color={colors.primary} size={18} />}
            multiline
            numberOfLines={2}
          />
        </GlassCard>

        <GoldButton
          title="Continue to Account Setup"
          onPress={handleNext}
          icon={<ArrowRight color="#FFF" size={18} />}
          style={{ marginTop: 14 }}
        />
      </ScrollView>
    </KeyboardAvoidingView>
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
  stepIndicatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  stepDot: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotText: {
    color: '#FFF',
    fontWeight: typography.weights.bold,
    fontSize: 12,
  },
  stepLine: {
    width: 60,
    height: 2,
    marginHorizontal: 8,
  },
  heading: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.heavy,
  },
  subheading: {
    fontSize: typography.sizes.xs,
    marginTop: 4,
    marginBottom: 20,
    lineHeight: 18,
  },
  formCard: {
    marginBottom: 10,
  },
  fieldLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    marginBottom: 8,
  },
  subjectGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  subjectTile: {
    width: '48%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    gap: 6,
    position: 'relative',
  },
  subjectTileText: {
    fontSize: 11,
    flex: 1,
  },
  checkCircle: {
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 6,
    right: 6,
  },
});
