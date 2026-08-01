import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { QrCode, CheckCircle2 } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { Badge } from '../../src/components/common/Badge';
import { useStudentStore } from '../../src/store/useStudentStore';
import { useTheme } from '../../src/store/useThemeStore';
import { AttendanceRecord } from '../../src/types';

export default function QRAttendanceScreen() {
  const router = useRouter();
  const { attendancePercent, attendanceHistory } = useStudentStore();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="Gate QR & Attendance Log" subtitle="Physical Class Entry & Biometric Records" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Holographic QR Display Card */}
        <GlassCard variant="goldBorder" style={styles.qrCard}>
          <Text style={[styles.qrTitle, { color: colors.primary }]}>SCAN AT CAMPUS TURNSTILE GATE</Text>
          <Text style={[styles.qrSub, { color: colors.textSecondary }]}>SciEnce Smart Gate System • Hatton Campus</Text>

          <View style={[styles.qrBox, { backgroundColor: '#FFFFFF', borderColor: colors.primary }]}>
            <QrCode color="#0A0B0E" size={170} />
          </View>

          <Badge label="BIOMETRIC ENCRYPTED PASS" variant="emerald" style={{ alignSelf: 'center', marginTop: 14 }} />
        </GlassCard>

        {/* Attendance Stats */}
        <View style={styles.statsRow}>
          <GlassCard style={styles.statBox}>
            <Text style={[styles.statVal, { color: colors.primary }]}>{attendancePercent}%</Text>
            <Text style={[styles.statLab, { color: colors.textSecondary }]}>Total Attendance</Text>
          </GlassCard>
          <GlassCard style={styles.statBox}>
            <Text style={[styles.statVal, { color: colors.success }]}>28</Text>
            <Text style={[styles.statLab, { color: colors.textSecondary }]}>Classes Present</Text>
          </GlassCard>
          <GlassCard style={styles.statBox}>
            <Text style={[styles.statVal, { color: colors.warning }]}>01</Text>
            <Text style={[styles.statLab, { color: colors.textSecondary }]}>Leaves Taken</Text>
          </GlassCard>
        </View>

        {/* Attendance Logs List */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Gate Entry & Exit Logs</Text>

        {attendanceHistory.map((log: AttendanceRecord) => (
          <GlassCard key={log.id} style={styles.logCard}>
            <View style={styles.logRow}>
              <View style={[styles.checkCircle, { backgroundColor: `${colors.success}20` }]}>
                <CheckCircle2 color={colors.success} size={20} />
              </View>

              <View style={styles.logTextCol}>
                <View style={styles.logHeader}>
                  <Text style={[styles.logSubject, { color: colors.text }]}>{log.subjectName}</Text>
                  <Badge label={log.status.toUpperCase()} variant="emerald" />
                </View>
                <Text style={[styles.logMeta, { color: colors.textSecondary }]}>
                  {log.date} • Gate In: {log.checkInTime || '08:15 AM'} • Method: {log.method}
                </Text>
              </View>
            </View>
          </GlassCard>
        ))}
      </ScrollView>
    </View>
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
  qrCard: {
    alignItems: 'center',
    paddingVertical: 20,
    marginBottom: 20,
  },
  qrTitle: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    letterSpacing: 1,
  },
  qrSub: {
    fontSize: 10,
    marginTop: 2,
    marginBottom: 16,
  },
  qrBox: {
    padding: 16,
    borderRadius: 20,
    borderWidth: 2,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  statBox: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  statVal: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.heavy,
  },
  statLab: {
    fontSize: 10,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginBottom: 12,
  },
  logCard: {
    marginBottom: 10,
  },
  logRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logTextCol: {
    marginLeft: 12,
    flex: 1,
  },
  logHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logSubject: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  logMeta: {
    fontSize: 10,
    marginTop: 2,
  },
});
