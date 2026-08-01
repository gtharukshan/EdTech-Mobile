import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, KeyboardAvoidingView, ScrollView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Mail, KeyRound } from 'lucide-react-native';
import { colors, typography } from '../../src/theme';
import { GlassInput } from '../../src/components/input/GlassInput';
import { GoldButton } from '../../src/components/common/GoldButton';
import { CustomHeader } from '../../src/components/common/CustomHeader';

export default function ForgotPasswordScreen() {
  const router = useRouter();
  const [step, setStep] = useState<'request' | 'verify'>('request');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');

  const handleSendOTP = () => {
    if (!email) {
      Alert.alert('Required', 'Please enter registered student email.');
      return;
    }
    setStep('verify');
  };

  const handleVerifyOTP = () => {
    if (otp.length < 4) {
      Alert.alert('Invalid OTP', 'Please enter 4-digit code sent to your SMS.');
      return;
    }
    Alert.alert('Password Reset', 'New password link sent! You may now sign in.', [
      { text: 'Back to Sign In', onPress: () => router.replace('/(auth)/login') },
    ]);
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="Password Recovery" onBack={() => router.back()} />

      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 88 : 0}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          automaticallyAdjustKeyboardInsets={Platform.OS === 'ios'}
          showsVerticalScrollIndicator={false}
        >
          {step === 'request' ? (
            <>
              <Text style={styles.title}>Forgot Password?</Text>
              <Text style={styles.subtitle}>Enter your student email to receive a 4-digit OTP code.</Text>

              <GlassInput
                label="Student Email Address"
                placeholder="kavindu.bandara@science.lk"
                value={email}
                onChangeText={setEmail}
                icon={<Mail color={colors.textMuted} size={20} />}
              />

              <GoldButton title="Send Verification Code" onPress={handleSendOTP} style={{ marginTop: 10 }} />
            </>
          ) : (
            <>
              <Text style={styles.title}>OTP Code Verification</Text>
              <Text style={styles.subtitle}>Enter 4-digit code sent to your registered mobile number.</Text>

              <GlassInput
                label="Enter 4-Digit OTP Code"
                placeholder="9 8 7 1"
                value={otp}
                onChangeText={setOtp}
                keyboardType="number-pad"
                maxLength={4}
                icon={<KeyRound color={colors.textMuted} size={20} />}
              />

              <GoldButton title="Verify Code & Reset Password" onPress={handleVerifyOTP} style={{ marginTop: 10 }} />
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardAvoid: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    padding: 24,
  },
  title: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: typography.sizes.sm,
    color: colors.textSecondary,
    marginTop: 6,
    marginBottom: 24,
  },
});
