import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Bell,
  Users,
  Calendar,
  FileText,
  DollarSign,
  Video,
  PlusCircle,
  MessageSquare,
  Palette,
  Award,
} from 'lucide-react-native';
import { typography } from '../../../src/theme';
import { Avatar } from '../../../src/components/common/Avatar';
import { GlassCard } from '../../../src/components/common/GlassCard';
import { StatCard } from '../../../src/components/common/StatCard';
import { SubjectBadge } from '../../../src/components/teacher/SubjectBadge';
import { ClassCard } from '../../../src/components/teacher/ClassCard';
import { useTeacherStore } from '../../../src/store/useTeacherStore';
import { useTheme } from '../../../src/store/useThemeStore';

export default function TeacherHomeScreen() {
  const router = useRouter();
  const { colors, openThemeModal } = useTheme();
  const { teacherName, subjectId, classes, students, totalEarningsLKR } = useTeacherStore();

  const handleStartLiveClass = () => {
    Alert.alert(
      'Start Live Stream',
      'Broadcasting live video feed to Hatton Auditorium Hall A & online student apps...',
      [
        { text: 'Launch Live Stream', onPress: () => {} },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.bg }]} contentContainerStyle={styles.content}>
      {/* Top Header */}
      <View style={styles.topHeader}>
        <View style={styles.userInfoRow}>
          <Avatar uri="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200" size={48} showOnline />
          <View style={styles.userTextCol}>
            <Text style={[styles.greeting, { color: colors.textSecondary }]}>Welcome Back,</Text>
            <Text style={[styles.userName, { color: colors.text }]}>{teacherName}</Text>
          </View>
        </View>

        <View style={styles.headerIcons}>
          <SubjectBadge subjectId={subjectId} size="sm" />
          <Pressable onPress={openThemeModal} style={[styles.iconBtn, { backgroundColor: colors.card, borderColor: colors.border, marginLeft: 8 }]}>
            <Palette color={colors.primary} size={18} />
          </Pressable>
          <Pressable onPress={() => router.push('/screens/notifications')} style={[styles.iconBtn, { backgroundColor: colors.card, borderColor: colors.border, marginLeft: 8 }]}>
            <Bell color={colors.primary} size={18} />
            <View style={[styles.unreadDot, { backgroundColor: colors.error }]} />
          </Pressable>
        </View>
      </View>

      {/* Hero Performance Banner */}
      <GlassCard variant="goldBorder" style={styles.heroCard}>
        <View style={styles.heroRow}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.heroTitle, { color: colors.primary }]}>Master Teacher Portal</Text>
            <Text style={[styles.heroSub, { color: colors.textSecondary }]}>Hatton Auditorium • G.C.E. A/L Portal</Text>
          </View>
          <Pressable onPress={handleStartLiveClass} style={[styles.liveBtn, { backgroundColor: colors.primary }]}>
            <Video color="#FFF" size={16} />
            <Text style={styles.liveBtnText}>Start Live Class</Text>
          </Pressable>
        </View>
      </GlassCard>

      {/* Key Metrics Stats Grid */}
      <View style={styles.statsGrid}>
        <StatCard
          label="Total Students"
          value={students.length * 68}
          subtext="340 Active"
          icon={<Users color={colors.primary} size={18} />}
        />
        <StatCard
          label="Today's Classes"
          value={classes.length}
          subtext="1 Live Now"
          icon={<Calendar color={colors.primary} size={18} />}
        />
      </View>
      <View style={[styles.statsGrid, { marginTop: -12 }]}>
        <StatCard
          label="Pending Homework"
          value="42 Papers"
          subtext="2 Papers Graded"
          icon={<FileText color={colors.primary} size={18} />}
        />
        <StatCard
          label="Monthly Revenue"
          value={`LKR ${(totalEarningsLKR / 1000).toFixed(0)}K`}
          subtext="Aug 2026 Invoiced"
          icon={<DollarSign color={colors.primary} size={18} />}
        />
      </View>

      {/* Quick Action Tiles */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Teacher Quick Actions</Text>
      <View style={styles.quickGrid}>
        {[
          { label: 'Start Live Class', icon: <Video color={colors.primary} size={22} />, action: handleStartLiveClass },
          { label: 'Upload Notes', icon: <FileText color={colors.primary} size={22} />, action: () => router.push('/teacher/screens/upload-notes') },
          { label: 'Create Exam', icon: <Award color={colors.primary} size={22} />, action: () => router.push('/teacher/screens/create-exam') },
          { label: 'Message Students', icon: <MessageSquare color={colors.primary} size={22} />, action: () => router.push('/teacher/(tabs)/students') },
        ].map((item, idx) => (
          <Pressable
            key={idx}
            onPress={item.action}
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

      {/* Today's Schedule */}
      <View style={styles.sectionHeaderRow}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Today's Class Schedule</Text>
        <Pressable onPress={() => router.push('/teacher/(tabs)/classes')}>
          <Text style={[styles.seeAllText, { color: colors.primary }]}>Manage All</Text>
        </Pressable>
      </View>

      {classes.map((cls) => (
        <ClassCard
          key={cls.id}
          item={cls}
          onStartLive={cls.status === 'Live' ? handleStartLiveClass : undefined}
          onUploadNotes={() => router.push('/teacher/screens/upload-notes')}
        />
      ))}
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
  greeting: {
    fontSize: typography.sizes.xs,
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
  heroCard: {
    marginBottom: 20,
    padding: 16,
  },
  heroRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
  },
  heroSub: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
  liveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    gap: 6,
  },
  liveBtnText: {
    color: '#FFF',
    fontWeight: typography.weights.bold,
    fontSize: typography.sizes.xs,
  },
  statsGrid: {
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
  sectionTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.bold,
    marginVertical: 10,
  },
  seeAllText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
  },
  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  quickTile: {
    width: '48%',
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
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }],
  },
});
