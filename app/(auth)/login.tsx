import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Mail, Lock, Fingerprint, Eye, EyeOff, GraduationCap, ArrowRight } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { GlassInput } from '../../src/components/input/GlassInput';
import { GoldButton } from '../../src/components/common/GoldButton';
import { useAuthStore } from '../../src/store/useAuthStore';
import { biometricService } from '../../src/services/biometricService';
import { useTheme } from '../../src/store/useThemeStore';

export default function LoginScreen() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const loginBiometric = useAuthStore((state) => state.loginBiometric);
  const { colors } = useTheme();

  const [email, setEmail] = useState('kavindu.bandara@science.lk');
  const [password, setPassword] = useState('password123');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      await login(email, password);
      router.replace('/(tabs)');
    } catch (err: any) {
      Alert.alert('Login Failed', err.message || 'Check credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricLogin = async () => {
    const success = await biometricService.authenticateBiometrics();
    if (success) {
      await loginBiometric();
      router.replace('/(tabs)');
    }
  };

  const handleFillDemoStudent = () => {
    setEmail('kavindu.bandara@science.lk');
    setPassword('password123');
  };

  const handleOpenTeacherPortal = () => {
    router.push('/teacher/(tabs)');
  };

  const handleOpenTeacherSignup = () => {
    router.push('/teacher/signup/profile');
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={[styles.container, { backgroundColor: colors.bg }]}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.headerBox}>
          <Text style={[styles.title, { color: colors.text }]}>SciEnce Portal</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>Hatton Campus G.C.E. A/L Portal Sign In</Text>
        </View>

        {/* Teacher Portal Direct Banner */}
        <View style={[styles.teacherPortalBox, { backgroundColor: `${colors.primary}15`, borderColor: colors.primary }]}>
          <View style={styles.teacherHeaderRow}>
            <GraduationCap color={colors.primary} size={22} />
            <View style={{ flex: 1, marginLeft: 10 }}>
              <Text style={[styles.teacherBoxTitle, { color: colors.primary }]}>Teacher Master Portal</Text>
              <Text style={[styles.teacherBoxSub, { color: colors.textSecondary }]}>Subject isolated dashboard for A/L Teachers</Text>
            </View>
          </View>
          <View style={styles.teacherBtnRow}>
            <Pressable
              onPress={handleOpenTeacherPortal}
              style={[styles.teacherPillBtn, { backgroundColor: colors.primary }]}
            >
              <Text style={styles.teacherPillText}>Teacher Dashboard</Text>
              <ArrowRight color="#FFF" size={14} />
            </Pressable>
            <Pressable
              onPress={handleOpenTeacherSignup}
              style={[styles.teacherOutlineBtn, { borderColor: colors.primary }]}
            >
              <Text style={[styles.teacherOutlineText, { color: colors.primary }]}>Teacher Onboarding</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.form}>
          <GlassInput
            label="Email Address / Index"
            placeholder="kavindu.bandara@science.lk"
            value={email}
            onChangeText={setEmail}
            leftIcon={<Mail color={colors.primary} size={18} />}
          />

          <GlassInput
            label="Account Password"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPass}
            leftIcon={<Lock color={colors.primary} size={18} />}
            rightIcon={
              <Pressable onPress={() => setShowPass(!showPass)}>
                {showPass ? <EyeOff color={colors.textSecondary} size={18} /> : <Eye color={colors.textSecondary} size={18} />}
              </Pressable>
            }
          />

          <Pressable onPress={() => router.push('/(auth)/forgot-password')} style={styles.forgotBtn}>
            <Text style={[styles.forgotText, { color: colors.primary }]}>Forgot Password?</Text>
          </Pressable>

          <GoldButton title="Sign In to Student Portal" onPress={handleLogin} loading={loading} style={{ marginTop: 10 }} />

          <Pressable
            onPress={handleBiometricLogin}
            style={[styles.bioBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Fingerprint color={colors.primary} size={22} />
            <Text style={[styles.bioText, { color: colors.text }]}>Sign In with Face ID / Fingerprint</Text>
          </Pressable>
        </View>

        {/* Demo Fast Login Pills */}
        <View style={[styles.demoBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.demoLabel, { color: colors.textSecondary }]}>FAST DEMO AUTO-FILL:</Text>
          <View style={styles.demoRow}>
            <Pressable onPress={handleFillDemoStudent} style={[styles.demoPill, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.demoPillText, { color: colors.primary }]}>Student (Kavindu)</Text>
            </Pressable>
            <Pressable onPress={handleOpenTeacherPortal} style={[styles.demoPill, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.demoPillText, { color: colors.primary }]}>Teacher (Prof. Liyanage)</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  headerBox: {
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: typography.weights.heavy,
  },
  subtitle: {
    fontSize: typography.sizes.sm,
    marginTop: 6,
  },
  teacherPortalBox: {
    padding: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    marginBottom: 20,
  },
  teacherHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  teacherBoxTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  teacherBoxSub: {
    fontSize: 10,
    marginTop: 2,
  },
  teacherBtnRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  teacherPillBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 10,
    gap: 6,
  },
  teacherPillText: {
    color: '#FFF',
    fontWeight: typography.weights.bold,
    fontSize: typography.sizes.xs,
  },
  teacherOutlineBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  teacherOutlineText: {
    fontWeight: typography.weights.bold,
    fontSize: typography.sizes.xs,
  },
  form: {
    marginBottom: 24,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: 16,
  },
  forgotText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
  },
  bioBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 14,
  },
  bioText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
    marginLeft: 10,
  },
  demoBox: {
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  demoLabel: {
    fontSize: 10,
    fontWeight: typography.weights.bold,
    marginBottom: 10,
  },
  demoRow: {
    flexDirection: 'row',
    gap: 8,
  },
  demoPill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
  },
  demoPillText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
  },
});
