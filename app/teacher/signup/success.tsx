import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react-native';
import { typography } from '../../../src/theme';
import { TeacherCard } from '../../../src/components/teacher/TeacherCard';
import { GoldButton } from '../../../src/components/common/GoldButton';
import { useTheme } from '../../../src/store/useThemeStore';
import { useTeacherAuthStore } from '../../../src/store/useTeacherAuthStore';
import { useTeacherStore } from '../../../src/store/useTeacherStore';

export default function TeacherSignupSuccessScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { signupData } = useTeacherAuthStore();
  const { setSubject } = useTeacherStore();

  const handleGoToDashboard = () => {
    setSubject(signupData.subjectId);
    router.replace('/teacher/(tabs)');
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.bg }]} contentContainerStyle={styles.content}>
      <View style={styles.iconBox}>
        <View style={[styles.circle, { backgroundColor: `${colors.success}20`, borderColor: colors.success }]}>
          <CheckCircle2 color={colors.success} size={54} />
        </View>
      </View>

      <Text style={[styles.title, { color: colors.text }]}>Teacher Account Created!</Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Welcome to SciEnce EdTech Master Portal. Your subject environment is configured and ready.
      </Text>

      {/* Teacher Profile Preview Card */}
      <View style={styles.cardWrapper}>
        <TeacherCard
          name={signupData.fullName}
          degree={signupData.degree}
          subjectId={signupData.subjectId}
          experienceYears={15}
          campusCenter={signupData.address}
        />
      </View>

      <GoldButton
        title="Go To Teacher Dashboard"
        onPress={handleGoToDashboard}
        icon={<ArrowRight color="#FFF" size={18} />}
        style={{ marginTop: 24 }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingTop: 70,
    paddingBottom: 40,
    alignItems: 'center',
  },
  iconBox: {
    marginBottom: 20,
  },
  circle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: typography.weights.heavy,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: typography.sizes.xs,
    textAlign: 'center',
    marginTop: 6,
    marginBottom: 24,
    lineHeight: 20,
    paddingHorizontal: 16,
  },
  cardWrapper: {
    width: '100%',
    marginVertical: 10,
  },
});
