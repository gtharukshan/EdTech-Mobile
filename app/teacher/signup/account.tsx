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
import { Mail, Phone, Lock, Eye, EyeOff, ShieldCheck } from 'lucide-react-native';
import { typography } from '../../../src/theme';
import { CustomHeader } from '../../../src/components/common/CustomHeader';
import { GlassCard } from '../../../src/components/common/GlassCard';
import { GlassInput } from '../../../src/components/input/GlassInput';
import { GoldButton } from '../../../src/components/common/GoldButton';
import { useTheme } from '../../../src/store/useThemeStore';
import { useTeacherAuthStore } from '../../../src/store/useTeacherAuthStore';

export default function TeacherAccountSetupScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { signupData, updateSignupAccount, completeSignup } = useTeacherAuthStore();

  const [email, setEmail] = useState(signupData.email);
  const [mobile, setMobile] = useState(signupData.mobile);
  const [password, setPassword] = useState(signupData.password);
  const [confirmPassword, setConfirmPassword] = useState(signupData.password);
  const [showPass, setShowPass] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const getPasswordStrength = () => {
    if (password.length > 8 && /[A-Z]/.test(password) && /[0-9]/.test(password)) return { label: 'STRONG', color: colors.success };
    if (password.length >= 6) return { label: 'MEDIUM', color: colors.warning };
    return { label: 'WEAK', color: colors.error };
  };

  const handleCreateAccount = () => {
    if (!email.includes('@')) {
      setErrorMsg('Please enter a valid Gmail / Institutional email');
      return;
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }
    setErrorMsg('');
    updateSignupAccount({ email, mobile, password });
    completeSignup();
    router.push('/teacher/signup/success');
  };

  const strength = getPasswordStrength();

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.bg }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <CustomHeader
        title="Teacher Account Setup"
        subtitle="Step 2 of 2 • Authentication Credentials"
        onBack={() => router.back()}
      />

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        {/* Step Indicator */}
        <View style={styles.stepIndicatorRow}>
          <View style={[styles.stepDot, { backgroundColor: colors.success }]}>
            <Text style={styles.stepDotText}>✓</Text>
          </View>
          <View style={[styles.stepLine, { backgroundColor: colors.primary }]} />
          <View style={[styles.stepDot, { backgroundColor: colors.primary }]}>
            <Text style={styles.stepDotText}>2</Text>
          </View>
        </View>

        <Text style={[styles.heading, { color: colors.text }]}>Security & Login Credentials</Text>
        <Text style={[styles.subheading, { color: colors.textSecondary }]}>
          Create your login credentials for managing class portals and posting model paper marks.
        </Text>

        {errorMsg ? (
          <View style={[styles.errorBox, { backgroundColor: `${colors.error}20`, borderColor: colors.error }]}>
            <Text style={[styles.errorText, { color: colors.error }]}>{errorMsg}</Text>
          </View>
        ) : null}

        <GlassCard style={styles.formCard}>
          <GlassInput
            label="Gmail / Official Email"
            placeholder="prof.liyanage@science.lk"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            icon={<Mail color={colors.primary} size={18} />}
          />

          <GlassInput
            label="Mobile Contact Number"
            placeholder="+94 77 888 9900"
            value={mobile}
            onChangeText={setMobile}
            keyboardType="phone-pad"
            icon={<Phone color={colors.primary} size={18} />}
          />

          <GlassInput
            label="Password"
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPass}
            icon={<Lock color={colors.primary} size={18} />}
            rightIcon={
              <Pressable onPress={() => setShowPass(!showPass)}>
                {showPass ? <EyeOff color={colors.textSecondary} size={18} /> : <Eye color={colors.textSecondary} size={18} />}
              </Pressable>
            }
          />

          {/* Password Strength Indicator */}
          <View style={styles.strengthRow}>
            <Text style={[styles.strengthLabel, { color: colors.textSecondary }]}>Password Strength:</Text>
            <View style={[styles.strengthBadge, { backgroundColor: `${strength.color}20`, borderColor: strength.color }]}>
              <Text style={[styles.strengthText, { color: strength.color }]}>{strength.label}</Text>
            </View>
          </View>

          <GlassInput
            label="Confirm Password"
            placeholder="••••••••"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry={!showPass}
            icon={<Lock color={colors.primary} size={18} />}
          />
        </GlassCard>

        <GoldButton
          title="Create Teacher Account"
          onPress={handleCreateAccount}
          icon={<ShieldCheck color="#FFF" size={18} />}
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
  errorBox: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  errorText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
  },
  formCard: {
    marginBottom: 10,
  },
  strengthRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: -8,
    marginBottom: 16,
  },
  strengthLabel: {
    fontSize: 10,
  },
  strengthBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  strengthText: {
    fontSize: 9,
    fontWeight: typography.weights.bold,
  },
});
