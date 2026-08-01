import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import {
  User,
  Settings,
  QrCode,
  Award,
  BookMarked,
  ShieldCheck,
  LogOut,
  ChevronRight,
  Phone,
  Building,
  GraduationCap,
  Palette,
} from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { Avatar } from '../../src/components/common/Avatar';
import { Badge } from '../../src/components/common/Badge';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useTheme } from '../../src/store/useThemeStore';

export default function ProfileScreen() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { colors, openThemeModal } = useTheme();

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to log out of your student account?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader
        title="Student Command Center"
        rightAction={
          <Pressable onPress={openThemeModal} style={[styles.themeBtn, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Palette color={colors.primary} size={18} />
          </Pressable>
        }
      />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Profile Card Showcase */}
        <GlassCard variant="goldBorder" style={styles.profileCard}>
          <View style={styles.avatarRow}>
            <Avatar uri={user?.avatarUrl || ''} size={64} showOnline />
            <View style={styles.nameCol}>
              <Text style={[styles.name, { color: colors.text }]}>{user?.fullName}</Text>
              <Text style={[styles.index, { color: colors.textSecondary }]}>{user?.indexNumber}</Text>
              <Badge label={user?.stream || 'Physical Science'} variant="gold" style={{ marginTop: 6 }} />
            </View>
          </View>
        </GlassCard>

        {/* Student Details Summary */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Registration & Institute Info</Text>

        <GlassCard style={styles.infoCard}>
          <View style={[styles.infoRow, { borderBottomColor: colors.border }]}>
            <Building color={colors.primary} size={18} />
            <View style={styles.infoTextCol}>
              <Text style={[styles.infoLabel, { color: colors.textMuted }]}>Tuition Campus</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{user?.campusCenter}</Text>
            </View>
          </View>

          <View style={[styles.infoRow, { borderBottomColor: colors.border }]}>
            <GraduationCap color={colors.primary} size={18} />
            <View style={styles.infoTextCol}>
              <Text style={[styles.infoLabel, { color: colors.textMuted }]}>Batch & Stream</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{user?.batchYear} • {user?.stream}</Text>
            </View>
          </View>

          <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <Phone color={colors.primary} size={18} />
            <View style={styles.infoTextCol}>
              <Text style={[styles.infoLabel, { color: colors.textMuted }]}>Guardian Contact</Text>
              <Text style={[styles.infoValue, { color: colors.text }]}>{user?.guardianName} ({user?.guardianPhone})</Text>
            </View>
          </View>
        </GlassCard>

        {/* Account Quick Links */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Account & Services</Text>

        {[
          { label: 'Digital Student Hologram Pass', icon: <QrCode color={colors.primary} size={20} />, route: '/screens/student-id' },
          { label: 'Exams & All-Island Rank History', icon: <Award color={colors.primary} size={20} />, route: '/screens/exams' },
          { label: 'Study Book Store & Materials', icon: <BookMarked color={colors.primary} size={20} />, route: '/screens/book-store' },
          { label: 'App Settings & Preferences', icon: <Settings color={colors.primary} size={20} />, route: '/screens/settings' },
        ].map((item, idx) => (
          <Pressable
            key={idx}
            onPress={() => router.push(item.route as any)}
            style={({ pressed }) => [
              styles.linkRow,
              { backgroundColor: colors.card, borderColor: colors.border },
              pressed && styles.pressed,
            ]}
          >
            <View style={styles.linkLeft}>
              <View style={[styles.linkIconCircle, { backgroundColor: `${colors.primary}20` }]}>{item.icon}</View>
              <Text style={[styles.linkLabel, { color: colors.text }]}>{item.label}</Text>
            </View>
            <ChevronRight color={colors.textSecondary} size={18} />
          </Pressable>
        ))}

        {/* Logout Action Button */}
        <Pressable onPress={handleLogout} style={[styles.logoutBtn, { backgroundColor: `${colors.error}15`, borderColor: `${colors.error}40` }]}>
          <LogOut color={colors.error} size={20} />
          <Text style={[styles.logoutText, { color: colors.error }]}>Sign Out of SciEnce Portal</Text>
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
  },
  avatarRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nameCol: {
    marginLeft: 16,
    flex: 1,
  },
  name: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold,
  },
  index: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginVertical: 12,
  },
  infoCard: {
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  infoTextCol: {
    marginLeft: 12,
  },
  infoLabel: {
    fontSize: 10,
  },
  infoValue: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
    marginTop: 2,
  },
  linkRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 10,
  },
  linkLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  linkIconCircle: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  linkLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semibold,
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
  pressed: {
    opacity: 0.8,
  },
});
