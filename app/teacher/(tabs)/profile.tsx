import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import {
  GraduationCap,
  Award,
  Palette,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Settings,
  Bell,
  Trash2,
} from 'lucide-react-native';
import { typography } from '../../../src/theme';
import { CustomHeader } from '../../../src/components/common/CustomHeader';
import { GlassCard } from '../../../src/components/common/GlassCard';
import { Avatar } from '../../../src/components/common/Avatar';
import { SubjectBadge } from '../../../src/components/teacher/SubjectBadge';
import { useTeacherStore } from '../../../src/store/useTeacherStore';
import { useTeacherAuthStore } from '../../../src/store/useTeacherAuthStore';
import { useTheme } from '../../../src/store/useThemeStore';

export default function TeacherProfileScreen() {
  const router = useRouter();
  const { colors, preset, mode, openThemeModal } = useTheme();
  const { teacherName, subjectId, teacherDegree, experienceYears } = useTeacherStore();
  const { logoutTeacher } = useTeacherAuthStore();

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out of Teacher Portal?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: () => {
          logoutTeacher();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader
        title="Teacher Profile & Settings"
        subtitle="Hatton Science Campus Master Portal"
        rightAction={
          <Pressable onPress={openThemeModal} style={[styles.themeBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Palette color={colors.primary} size={18} />
          </Pressable>
        }
      />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Profile Card */}
        <GlassCard variant="goldBorder" style={styles.profileCard}>
          <View style={styles.avatarRow}>
            <Avatar uri="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400" size={70} showOnline />
            <View style={styles.nameCol}>
              <Text style={[styles.name, { color: colors.text }]}>{teacherName}</Text>
              <SubjectBadge subjectId={subjectId} size="sm" />
              <Text style={[styles.degree, { color: colors.textSecondary }]}>{teacherDegree}</Text>
            </View>
          </View>
        </GlassCard>

        {/* Theme Settings Tile */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Appearance & Customization</Text>
        <GlassCard style={styles.card}>
          <Pressable onPress={openThemeModal} style={styles.rowBetween}>
            <View style={styles.leftRow}>
              <View style={[styles.iconCircle, { backgroundColor: `${colors.primary}20` }]}>
                <Palette color={colors.primary} size={20} />
              </View>
              <View style={{ marginLeft: 12 }}>
                <Text style={[styles.label, { color: colors.text }]}>Theme Preset</Text>
                <Text style={[styles.sublabel, { color: colors.textSecondary }]}>
                  {preset.name} • {mode === 'dark' ? 'Dark Mode' : 'Light Mode'}
                </Text>
              </View>
            </View>
            <ChevronRight color={colors.textSecondary} size={18} />
          </Pressable>
        </GlassCard>

        {/* Academic Overview & Verification */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Teaching Credentials</Text>
        <GlassCard style={styles.card}>
          <View style={[styles.infoRow, { borderBottomColor: colors.border }]}>
            <Award color={colors.primary} size={18} />
            <View style={{ marginLeft: 12 }}>
              <Text style={[styles.infoLabel, { color: colors.textMuted }]}>TEACHING EXPERIENCE</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{experienceYears}+ Years G.C.E. A/L Tuition</Text>
            </View>
          </View>

          <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <ShieldCheck color={colors.success} size={18} />
            <View style={{ marginLeft: 12 }}>
              <Text style={[styles.infoLabel, { color: colors.textMuted }]}>VERIFIED MASTER</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>Hatton Auditorium Senior Faculty</Text>
            </View>
          </View>
        </GlassCard>

        {/* Logout Action */}
        <Pressable
          onPress={handleLogout}
          style={[
            styles.logoutBtn,
            { backgroundColor: `${colors.error}15`, borderColor: `${colors.error}40` },
          ]}
        >
          <LogOut color={colors.error} size={20} />
          <Text style={[styles.logoutText, { color: colors.error }]}>Sign Out of Teacher Portal</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  themeBtn: {
    width: 36,
    height: 36,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  profileCard: {
    marginBottom: 20,
    padding: 16,
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nameCol: {
    marginLeft: 16,
    flex: 1,
    gap: 4,
  },
  name: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
  degree: {
    fontSize: 10,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginVertical: 12,
  },
  card: {
    marginBottom: 12,
    padding: 16,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
  },
  sublabel: {
    fontSize: 10,
    marginTop: 2,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  infoLabel: {
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
  infoValue: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
    marginTop: 2,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingVertical: 14,
    marginTop: 20,
  },
  logoutText: {
    fontWeight: typography.weights.bold,
    fontSize: typography.sizes.md,
    marginLeft: 8,
  },
});
