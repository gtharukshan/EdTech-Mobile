import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  User,
  Mail,
  Phone,
  Lock,
  Building,
  GraduationCap,
  Calendar,
  MapPin,
  Briefcase,
  Users,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  ShieldCheck,
  Award,
} from 'lucide-react-native';
import { colors, gradients, typography } from '../../src/theme';
import { GlassInput } from '../../src/components/input/GlassInput';
import { GoldButton } from '../../src/components/common/GoldButton';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { ProgressBar } from '../../src/components/common/ProgressBar';
import { Badge } from '../../src/components/common/Badge';
import { StreamType } from '../../src/types';

export default function RegisterScreen() {
  const router = useRouter();

  const [stage, setStage] = useState(1);

  // Stage 1: Personal Information
  const [nameWithInitials, setNameWithInitials] = useState('');
  const [fullNameCert, setFullNameCert] = useState('');
  const [dob, setDob] = useState('');
  const [nic, setNic] = useState('');

  // Stage 2: Contact & Security
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Stage 3: Academic Information
  const [schoolName, setSchoolName] = useState('');
  const [alYear, setAlYear] = useState('2026');
  const [stream, setStream] = useState<StreamType>('Physical Science');
  const [medium, setMedium] = useState<'Sinhala' | 'Tamil' | 'English'>('English');

  // Stage 4: Parent / Guardian Details
  const [parentName, setParentName] = useState('');
  const [parentPhone, setParentPhone] = useState('');
  const [relationship, setRelationship] = useState<'Father' | 'Mother' | 'Guardian'>('Father');
  const [occupation, setOccupation] = useState('');
  const [parentEmail, setParentEmail] = useState('');

  const handleNextStage = () => {
    if (stage === 1) {
      if (!nameWithInitials.trim() || !fullNameCert.trim() || !dob.trim() || !nic.trim()) {
        Alert.alert('Stage 1 Incomplete', 'Please enter Name with Initials, Full Name, DOB, and NIC.');
        return;
      }
      setStage(2);
    } else if (stage === 2) {
      if (!address.trim() || !phone.trim() || !email.trim() || !password || !confirmPassword) {
        Alert.alert('Stage 2 Incomplete', 'Please fill in address, phone, email, and password.');
        return;
      }
      if (password !== confirmPassword) {
        Alert.alert('Password Mismatch', 'Account password and confirm password do not match.');
        return;
      }
      setStage(3);
    } else if (stage === 3) {
      if (!schoolName.trim()) {
        Alert.alert('Stage 3 Incomplete', 'Please enter your current School Name.');
        return;
      }
      setStage(4);
    }
  };

  const handlePrevStage = () => {
    if (stage > 1) {
      setStage(stage - 1);
    }
  };

  const handleFinalSubmit = () => {
    if (!parentName.trim() || !parentPhone.trim() || !occupation.trim()) {
      Alert.alert('Stage 4 Incomplete', 'Please complete Parent Name, Phone, and Occupation.');
      return;
    }

    Alert.alert(
      'Admission Profile Created!',
      `Welcome to SciEnce EdTech, ${nameWithInitials}!\nYour 4-Stage Student Admission profile has been verified for ${stream} (${alYear} A/L - ${medium} Medium).`,
      [
        {
          text: 'Launch Student Portal',
          onPress: () => router.replace('/(auth)/login'),
        },
      ]
    );
  };

  const stageMeta = [
    { title: 'Personal Information', sub: 'Student Birth Certificate & NIC Records', icon: <User color={colors.champagneGold} size={22} /> },
    { title: 'Contact & Account Security', sub: 'Residential Address, Phone & Login Credentials', icon: <Lock color={colors.champagneGold} size={22} /> },
    { title: 'Academic & Stream Details', sub: 'School Name, Exam Year, A/L Stream & Medium', icon: <GraduationCap color={colors.champagneGold} size={22} /> },
    { title: 'Parent / Guardian Info', sub: 'Emergency Contacts for Gate SMS & Performance Logs', icon: <Users color={colors.champagneGold} size={22} /> },
  ];

  return (
    <View style={styles.container}>
      <LinearGradient colors={gradients.heroGlow} style={StyleSheet.absoluteFill} />

      <CustomHeader title="New Student Registration" subtitle="Hatton Campus Official Admission" onBack={() => router.back()} />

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
          {/* Hero Branding Header */}
          <View style={styles.brandHeroBox}>
            <View style={styles.badgeRow}>
              <Badge label="OFFICIAL ADMISSION PORTAL" variant="gold" />
              <Badge label="2025/2026/2027 A/L" variant="emerald" style={{ marginLeft: 8 }} />
            </View>
            <Text style={styles.heroTitle}>
              Sci<Text style={{ color: colors.champagneGold }}>Ence</Text> Tuition Portal
            </Text>
            <Text style={styles.heroSub}>Sri Lanka’s Premier Physical & Bio Science Learning Hub</Text>
          </View>

          {/* Stepper Progress Card */}
          <View style={styles.stepperCard}>
            <View style={styles.stepperHeader}>
              <View style={styles.stepperTitleRow}>
                <View style={styles.stageIconBadge}>
                  {stageMeta[stage - 1].icon}
                </View>
                <View style={{ marginLeft: 12, flex: 1 }}>
                  <Text style={styles.stageStepText}>STAGE 0{stage} OF 04</Text>
                  <Text style={styles.stageTitle}>{stageMeta[stage - 1].title}</Text>
                </View>
              </View>
            </View>

            <ProgressBar progressPercent={(stage / 4) * 100} style={{ marginTop: 14 }} />

            {/* Step Indicators */}
            <View style={styles.stepDotsContainer}>
              {[1, 2, 3, 4].map((stepNum) => {
                const isCurrent = stepNum === stage;
                const isCompleted = stepNum < stage;
                return (
                  <Pressable
                    key={stepNum}
                    onPress={() => {
                      if (stepNum < stage) setStage(stepNum);
                    }}
                    style={styles.stepDotItem}
                  >
                    <View
                      style={[
                        styles.stepDotCircle,
                        isCurrent ? styles.stepCircleActive : null,
                        isCompleted ? styles.stepCircleCompleted : null,
                      ]}
                    >
                      <Text
                        style={[
                          styles.stepDotText,
                          isCurrent || isCompleted ? styles.stepTextActive : null,
                        ]}
                      >
                        {isCompleted ? '✓' : `0${stepNum}`}
                      </Text>
                    </View>
                    <Text
                      style={[
                        styles.stepDotName,
                        isCurrent ? styles.stepNameActive : isCompleted ? styles.stepNameCompleted : null,
                      ]}
                    >
                      {stepNum === 1 ? 'Personal' : stepNum === 2 ? 'Contact' : stepNum === 3 ? 'Academic' : 'Parent'}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>

          {/* FORM CONTAINER CARD */}
          <View style={styles.formGlassCard}>
            <Text style={styles.formSectionSub}>{stageMeta[stage - 1].sub}</Text>

            {/* STAGE 1: PERSONAL INFORMATION */}
            {stage === 1 && (
              <View>
                <GlassInput
                  label="Name with Initials"
                  placeholder="e.g. K. M. Kavindu Bandara"
                  value={nameWithInitials}
                  onChangeText={setNameWithInitials}
                  icon={<User color={colors.champagneGold} size={20} />}
                />

                <GlassInput
                  label="Full Name (as in Birth Certificate)"
                  placeholder="e.g. Kavindu Madushan Bandara"
                  value={fullNameCert}
                  onChangeText={setFullNameCert}
                  icon={<User color={colors.champagneGold} size={20} />}
                />

                <GlassInput
                  label="Date of Birth (YYYY-MM-DD)"
                  placeholder="e.g. 2006-05-14"
                  value={dob}
                  onChangeText={setDob}
                  icon={<Calendar color={colors.champagneGold} size={20} />}
                />

                <GlassInput
                  label="National Identity Card (NIC) / Birth Reg No"
                  placeholder="e.g. 200612345678 or 200428901234V"
                  value={nic}
                  onChangeText={setNic}
                  icon={<GraduationCap color={colors.champagneGold} size={20} />}
                />
              </View>
            )}

            {/* STAGE 2: CONTACT & ACCOUNT SECURITY */}
            {stage === 2 && (
              <View>
                <GlassInput
                  label="Permanent Residential Address"
                  placeholder="e.g. No. 42, Temple Road, Hatton"
                  value={address}
                  onChangeText={setAddress}
                  icon={<MapPin color={colors.champagneGold} size={20} />}
                />

                <GlassInput
                  label="Student Contact Mobile Number"
                  placeholder="e.g. +94 77 123 4567"
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  icon={<Phone color={colors.champagneGold} size={20} />}
                />

                <GlassInput
                  label="Student Email Address"
                  placeholder="kavindu@example.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  icon={<Mail color={colors.champagneGold} size={20} />}
                />

                <GlassInput
                  label="Create Portal Password"
                  placeholder="Minimum 6 characters"
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                  icon={<Lock color={colors.champagneGold} size={20} />}
                />

                <GlassInput
                  label="Confirm Portal Password"
                  placeholder="Re-enter password"
                  secureTextEntry
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  icon={<Lock color={colors.champagneGold} size={20} />}
                />
              </View>
            )}

            {/* STAGE 3: ACADEMIC & STREAM DETAILS */}
            {stage === 3 && (
              <View>
                <GlassInput
                  label="School Name"
                  placeholder="e.g. Royal College, Colombo / Hatton Highlands College"
                  value={schoolName}
                  onChangeText={setSchoolName}
                  icon={<Building color={colors.champagneGold} size={20} />}
                />

                {/* Exam Year Selector */}
                <Text style={styles.groupLabel}>G.C.E. A/L Examination Year</Text>
                <View style={styles.chipRow}>
                  {['2025', '2026', '2027'].map((yr) => {
                    const isSel = alYear === yr;
                    return (
                      <Pressable
                        key={yr}
                        onPress={() => setAlYear(yr)}
                        style={[styles.chipBox, isSel ? styles.chipActive : null]}
                      >
                        <View style={styles.chipInner}>
                          {isSel && <CheckCircle2 color={colors.champagneGold} size={14} style={{ marginRight: 6 }} />}
                          <Text style={[styles.chipText, isSel ? styles.chipTextActive : null]}>{yr} A/L</Text>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>

                {/* A/L Stream Selector */}
                <Text style={styles.groupLabel}>Advanced Level (A/L) Stream</Text>
                <View style={styles.chipRow}>
                  {(['Physical Science', 'Bio Science'] as StreamType[]).map((st) => {
                    const isSel = stream === st;
                    return (
                      <Pressable
                        key={st}
                        onPress={() => setStream(st)}
                        style={[styles.chipBox, isSel ? styles.chipActive : null]}
                      >
                        <View style={styles.chipInner}>
                          {isSel && <CheckCircle2 color={colors.champagneGold} size={14} style={{ marginRight: 6 }} />}
                          <Text style={[styles.chipText, isSel ? styles.chipTextActive : null]}>
                            {st === 'Physical Science' ? 'Physical Science' : 'Biological Science'}
                          </Text>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>

                {/* Preferred Medium */}
                <Text style={styles.groupLabel}>Preferred Learning Medium</Text>
                <View style={styles.chipRow}>
                  {(['English', 'Sinhala', 'Tamil'] as ('Sinhala' | 'Tamil' | 'English')[]).map((m) => {
                    const isSel = medium === m;
                    return (
                      <Pressable
                        key={m}
                        onPress={() => setMedium(m)}
                        style={[styles.chipBox, isSel ? styles.chipActive : null]}
                      >
                        <View style={styles.chipInner}>
                          {isSel && <CheckCircle2 color={colors.champagneGold} size={14} style={{ marginRight: 6 }} />}
                          <Text style={[styles.chipText, isSel ? styles.chipTextActive : null]}>{m}</Text>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            )}

            {/* STAGE 4: PARENT / GUARDIAN DETAILS */}
            {stage === 4 && (
              <View>
                <GlassInput
                  label="Parent / Guardian Name"
                  placeholder="e.g. D. M. Bandara"
                  value={parentName}
                  onChangeText={setParentName}
                  icon={<Users color={colors.champagneGold} size={20} />}
                />

                <GlassInput
                  label="Parent Contact Phone Number"
                  placeholder="e.g. +94 71 987 6543"
                  value={parentPhone}
                  onChangeText={setParentPhone}
                  keyboardType="phone-pad"
                  icon={<Phone color={colors.champagneGold} size={20} />}
                />

                {/* Relationship Selector */}
                <Text style={styles.groupLabel}>Relationship to Student</Text>
                <View style={styles.chipRow}>
                  {(['Father', 'Mother', 'Guardian'] as ('Father' | 'Mother' | 'Guardian')[]).map((rel) => {
                    const isSel = relationship === rel;
                    return (
                      <Pressable
                        key={rel}
                        onPress={() => setRelationship(rel)}
                        style={[styles.chipBox, isSel ? styles.chipActive : null]}
                      >
                        <View style={styles.chipInner}>
                          {isSel && <CheckCircle2 color={colors.champagneGold} size={14} style={{ marginRight: 6 }} />}
                          <Text style={[styles.chipText, isSel ? styles.chipTextActive : null]}>{rel}</Text>
                        </View>
                      </Pressable>
                    );
                  })}
                </View>

                <GlassInput
                  label="Parent Occupation"
                  placeholder="e.g. Engineer / Accountant / Business"
                  value={occupation}
                  onChangeText={setOccupation}
                  icon={<Briefcase color={colors.champagneGold} size={20} />}
                />

                <GlassInput
                  label="Parent Email Address (Optional)"
                  placeholder="parent@example.com (if available)"
                  value={parentEmail}
                  onChangeText={setParentEmail}
                  keyboardType="email-address"
                  icon={<Mail color={colors.champagneGold} size={20} />}
                />
              </View>
            )}
          </View>

          {/* ACTION BUTTON CONTROLS */}
          <View style={styles.actionRow}>
            {stage > 1 && (
              <Pressable onPress={handlePrevStage} style={styles.backBtn}>
                <ChevronLeft color={colors.champagneGold} size={20} />
                <Text style={styles.backBtnText}>Previous</Text>
              </Pressable>
            )}

            <GoldButton
              title={stage < 4 ? `Continue to Stage 0${stage + 1}` : 'Submit Admission Registration'}
              onPress={stage < 4 ? handleNextStage : handleFinalSubmit}
              icon={stage < 4 ? <ChevronRight color="#000" size={20} /> : <Award color="#000" size={20} />}
              style={{ flex: 1, marginLeft: stage > 1 ? 12 : 0 }}
            />
          </View>

          {/* Security & Verification Footer */}
          <View style={styles.securityFooter}>
            <ShieldCheck color={colors.success} size={16} />
            <Text style={styles.securityText}>256-Bit SSL Encrypted • Smart Gate Attendance Verified</Text>
          </View>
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
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 80,
  },
  brandHeroBox: {
    marginBottom: 20,
    marginTop: 4,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  heroTitle: {
    fontSize: typography.sizes.hero,
    fontWeight: typography.weights.heavy,
    color: colors.textPrimary,
    letterSpacing: 0.5,
  },
  heroSub: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    marginTop: 4,
  },
  stepperCard: {
    backgroundColor: colors.cardElevated,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.goldBorder,
    padding: 20,
    marginBottom: 20,
    shadowColor: colors.primaryGold,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 8,
  },
  stepperHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stepperTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  stageIconBadge: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: 'rgba(212, 175, 55, 0.12)',
    borderWidth: 1,
    borderColor: colors.goldBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stageStepText: {
    fontSize: 10,
    fontWeight: typography.weights.heavy,
    color: colors.champagneGold,
    letterSpacing: 1,
  },
  stageTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    color: colors.textPrimary,
    marginTop: 2,
  },
  stepDotsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  stepDotItem: {
    alignItems: 'center',
    flex: 1,
  },
  stepDotCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: colors.borderGlass,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActive: {
    backgroundColor: colors.champagneGold,
    borderColor: colors.champagneGold,
    shadowColor: colors.champagneGold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  stepCircleCompleted: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  stepDotText: {
    fontSize: 11,
    fontWeight: typography.weights.bold,
    color: colors.textMuted,
  },
  stepTextActive: {
    color: '#0A0B0E',
  },
  stepDotName: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 6,
    fontWeight: typography.weights.semibold,
  },
  stepNameActive: {
    color: colors.champagneGold,
    fontWeight: typography.weights.bold,
  },
  stepNameCompleted: {
    color: colors.success,
  },
  formGlassCard: {
    backgroundColor: colors.cardElevated,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: colors.goldBorder,
    padding: 22,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  formSectionSub: {
    fontSize: typography.sizes.xs,
    color: colors.textSecondary,
    marginBottom: 20,
    lineHeight: 18,
  },
  groupLabel: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    color: colors.champagneGold,
    marginTop: 12,
    marginBottom: 10,
    letterSpacing: 0.5,
  },
  chipRow: {
    flexDirection: 'row',
    marginBottom: 16,
    marginHorizontal: -3,
  },
  chipBox: {
    flex: 1,
    marginHorizontal: 3,
    backgroundColor: colors.cardBackground,
    borderWidth: 1,
    borderColor: colors.borderGlass,
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  chipActive: {
    borderColor: colors.primaryGold,
    borderWidth: 1.5,
    backgroundColor: 'rgba(212, 175, 55, 0.22)',
    shadowColor: colors.primaryGold,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 5,
  },
  chipText: {
    color: colors.textSecondary,
    fontSize: 11,
    fontWeight: typography.weights.semibold,
    textAlign: 'center',
  },
  chipTextActive: {
    color: colors.textGold,
    fontWeight: typography.weights.heavy,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    borderColor: colors.goldBorder,
    backgroundColor: colors.cardBackground,
  },
  backBtnText: {
    color: colors.champagneGold,
    fontWeight: typography.weights.bold,
    fontSize: typography.sizes.sm,
    marginLeft: 4,
  },
  securityFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
  },
  securityText: {
    fontSize: 11,
    color: colors.textMuted,
    marginLeft: 6,
    fontWeight: typography.weights.semibold,
  },
});
