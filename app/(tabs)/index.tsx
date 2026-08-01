import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Bell,
  QrCode,
  Flame,
  Award,
  Clock,
  ChevronRight,
  MessageSquare,
  CreditCard,
  Calendar,
  History,
  GraduationCap,
  CheckSquare,
  Palette,
} from 'lucide-react-native';
import { typography } from '../../src/theme';
import { GlassCard } from '../../src/components/common/GlassCard';
import { Badge } from '../../src/components/common/Badge';
import { Avatar } from '../../src/components/common/Avatar';
import { StatCard } from '../../src/components/common/StatCard';
import { ProgressBar } from '../../src/components/common/ProgressBar';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useStudentStore } from '../../src/store/useStudentStore';
import { useTheme } from '../../src/store/useThemeStore';

export default function HomeScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const { attendancePercent, learningStreakDays, todayTimetable } = useStudentStore();
  const { colors, openThemeModal } = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.bg }]}
      contentContainerStyle={styles.content}
    >
      {/* Top Bar Header */}
      <View style={styles.topHeader}>
        <View style={styles.userInfoRow}>
          <Pressable onPress={() => router.push('/screens/student-id')}>
            <Avatar uri={user?.avatarUrl || ''} size={46} showOnline />
          </Pressable>
          <View style={styles.userTextCol}>
            <View style={styles.greetingRow}>
              <Text style={[styles.greetingText, { color: colors.textSecondary }]}>Ayubowan,</Text>
              <Badge label={user?.stream || 'Physical Science'} variant="gold" style={styles.streamBadge} />
            </View>
            <Text style={[styles.userName, { color: colors.text }]}>{user?.fullName || 'Kavindu Bandara'}</Text>
          </View>
        </View>

        <View style={styles.headerIcons}>
          <Pressable
            onPress={openThemeModal}
            style={[styles.iconBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <Palette color={colors.primary} size={18} />
          </Pressable>
          <Pressable
            onPress={() => router.push('/screens/notifications')}
            style={[styles.iconBtn, { backgroundColor: colors.card, borderColor: colors.border, marginLeft: 8 }]}
          >
            <Bell color={colors.primary} size={18} />
            <View style={[styles.unreadDot, { backgroundColor: colors.error }]} />
          </Pressable>
        </View>
      </View>

      {/* Hero Pass Banner */}
      <Pressable onPress={() => router.push('/screens/student-id')}>
        <GlassCard variant="goldBorder" style={styles.heroPassCard}>
          <View style={styles.heroPassHeader}>
            <View>
              <Text style={[styles.cardTitle, { color: colors.primary }]}>SciEnce Smart Pass</Text>
              <Text style={[styles.cardSubtitle, { color: colors.textSecondary }]}>{user?.campusCenter}</Text>
            </View>
            <Badge label="VERIFIED ACTIVE" variant="emerald" />
          </View>

          <View style={styles.heroPassContent}>
            <View>
              <Text style={[styles.passLabel, { color: colors.textMuted }]}>STUDENT INDEX</Text>
              <Text style={[styles.passValue, { color: colors.text }]}>{user?.indexNumber}</Text>
            </View>

            <View style={[styles.qrScanBtn, { backgroundColor: colors.primary }]}>
              <QrCode color="#FFFFFF" size={18} />
              <Text style={styles.qrScanText}>Gate QR</Text>
            </View>
          </View>
        </GlassCard>
      </Pressable>

      {/* Key Metrics Stats */}
      <View style={styles.statsRow}>
        <StatCard
          label="Attendance"
          value={`${attendancePercent}%`}
          subtext="Target: 95%"
          icon={<Clock color={colors.primary} size={18} />}
        />
        <StatCard
          label="Study Streak"
          value={`${learningStreakDays} Days`}
          subtext="🔥 On Fire"
          icon={<Flame color={colors.primary} size={18} />}
        />
        <StatCard
          label="Island Rank"
          value="#14"
          subtext="Batch Rank #2"
          icon={<Award color={colors.primary} size={18} />}
        />
      </View>

      {/* Quick Action Tiles */}
      <Text style={[styles.sectionHeader, { color: colors.text }]}>Quick Student Services</Text>
      <View style={styles.quickGrid}>
        {[
          { label: 'Upcoming Exams', icon: <Calendar color={colors.primary} size={22} />, route: '/screens/exams' },
          { label: 'Exam History', icon: <History color={colors.primary} size={22} />, route: '/screens/exams' },
          { label: 'Subject Results', icon: <GraduationCap color={colors.primary} size={22} />, route: '/screens/exams' },
          { label: 'Attendance', icon: <CheckSquare color={colors.primary} size={22} />, route: '/screens/qr-attendance' },
          { label: 'Teacher Chat', icon: <MessageSquare color={colors.primary} size={22} />, route: '/screens/teacher-chat' },
          { label: 'Payment Invoices', icon: <CreditCard color={colors.primary} size={22} />, route: '/screens/payments' },
        ].map((item, idx) => (
          <Pressable
            key={idx}
            onPress={() => router.push(item.route as any)}
            style={({ pressed }) => [
              styles.quickTile,
              { backgroundColor: colors.card, borderColor: colors.border },
              pressed && styles.pressed,
            ]}
          >
            <View style={[styles.quickIconCircle, { backgroundColor: `${colors.primary}18` }]}>{item.icon}</View>
            <Text style={[styles.quickTileLabel, { color: colors.text }]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>

      {/* Today's Timetable */}
      <View style={styles.sectionHeaderRow}>
        <Text style={[styles.sectionHeader, { color: colors.text }]}>Today's Class Timetable</Text>
        <Pressable onPress={() => router.push('/screens/qr-attendance')}>
          <Text style={[styles.seeAllText, { color: colors.primary }]}>View Log</Text>
        </Pressable>
      </View>

      {todayTimetable.map((session) => (
        <GlassCard key={session.id} style={styles.timetableCard}>
          <View style={styles.sessionHeader}>
            <Badge
              label={session.status}
              variant={session.status === 'Live' ? 'emerald' : 'gold'}
            />
            <Text style={[styles.sessionTime, { color: colors.primary }]}>{session.startTime} - {session.endTime}</Text>
          </View>
          <Text style={[styles.sessionSubject, { color: colors.text }]}>{session.subjectName}</Text>
          <Text style={[styles.sessionTeacher, { color: colors.textSecondary }]}>{session.teacherName} • {session.hallName}</Text>
        </GlassCard>
      ))}

      {/* Exam Countdown Card */}
      <GlassCard variant="goldBorder" style={styles.countdownCard}>
        <View style={styles.countdownRow}>
          <View>
            <Text style={[styles.countdownTitle, { color: colors.textSecondary }]}>2026 G.C.E. A/L Examination</Text>
            <Text style={[styles.countdownDays, { color: colors.text }]}>42 Days Remaining</Text>
          </View>
          <Pressable onPress={() => router.push('/screens/exams')} style={[styles.examBtn, { backgroundColor: colors.primary }]}>
            <Text style={styles.examBtnText}>Exams Hub</Text>
            <ChevronRight color="#FFFFFF" size={16} />
          </Pressable>
        </View>
        <ProgressBar progressPercent={85} style={{ marginTop: 12 }} />
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 40,
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  userInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userTextCol: {
    marginLeft: 12,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  greetingText: {
    fontSize: typography.sizes.xs,
    marginRight: 6,
  },
  streamBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  userName: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
  },
  headerIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    position: 'absolute',
    top: 8,
    right: 8,
  },
  heroPassCard: {
    marginBottom: 20,
  },
  heroPassHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
  },
  cardSubtitle: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
  heroPassContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  passLabel: {
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
  passValue: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.heavy,
    marginTop: 2,
  },
  qrScanBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 12,
  },
  qrScanText: {
    color: '#FFFFFF',
    fontWeight: typography.weights.bold,
    fontSize: typography.sizes.xs,
    marginLeft: 6,
  },
  statsRow: {
    flexDirection: 'row',
    marginBottom: 24,
    marginHorizontal: -4,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
    marginBottom: 12,
  },
  sectionHeader: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    marginTop: 10,
    marginBottom: 12,
  },
  seeAllText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  quickTile: {
    width: '31%',
    borderWidth: 1,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  quickIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  quickTileLabel: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
    textAlign: 'center',
  },
  timetableCard: {
    marginBottom: 12,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  sessionTime: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
  },
  sessionSubject: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
  },
  sessionTeacher: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
  countdownCard: {
    marginTop: 10,
    marginBottom: 20,
  },
  countdownRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  countdownTitle: {
    fontSize: typography.sizes.sm,
  },
  countdownDays: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.heavy,
    marginTop: 2,
  },
  examBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
  },
  examBtnText: {
    color: '#FFFFFF',
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    marginRight: 4,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }],
  },
});
