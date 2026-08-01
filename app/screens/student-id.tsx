import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { QrCode, ShieldCheck } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { Avatar } from '../../src/components/common/Avatar';
import { Badge } from '../../src/components/common/Badge';
import { useAuthStore } from '../../src/store/useAuthStore';
import { useTheme } from '../../src/store/useThemeStore';

export default function StudentIDScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="Digital Hologram Pass" subtitle="Official SciEnce Student Identification" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Digital Hologram ID Card */}
        <GlassCard variant="goldBorder" style={styles.idCard}>
          <View style={styles.cardHeaderRow}>
            <View>
              <Text style={[styles.instTitle, { color: colors.primary }]}>SciEnce Institute of Higher Education</Text>
              <Text style={[styles.instCampus, { color: colors.textSecondary }]}>Hatton Main Campus • Sri Lanka</Text>
            </View>
            <Badge label="2026 BATCH" variant="gold" />
          </View>

          <View style={styles.photoInfoRow}>
            <Avatar uri={user?.avatarUrl || ''} size={84} showOnline />
            <View style={styles.studentInfoCol}>
              <Text style={[styles.name, { color: colors.text }]}>{user?.fullName}</Text>
              <Text style={[styles.indexNum, { color: colors.primary }]}>{user?.indexNumber}</Text>
              <Badge label={user?.stream || 'Physical Science'} variant="emerald" style={{ marginTop: 6 }} />
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.border }]} />

          <View style={styles.detailGrid}>
            <View style={styles.gridCol}>
              <Text style={[styles.gridLabel, { color: colors.textMuted }]}>NATIONAL ID (NIC)</Text>
              <Text style={[styles.gridVal, { color: colors.text }]}>{user?.nic}</Text>
            </View>
            <View style={styles.gridCol}>
              <Text style={[styles.gridLabel, { color: colors.textMuted }]}>CAMPUS CENTER</Text>
              <Text style={[styles.gridVal, { color: colors.text }]}>{user?.campusCenter}</Text>
            </View>
          </View>

          {/* QR Pass Code */}
          <View style={[styles.qrContainer, { backgroundColor: '#FFFFFF', borderColor: colors.primary }]}>
            <QrCode color="#0A0B0E" size={140} />
          </View>
          <Text style={[styles.qrFooterText, { color: colors.textSecondary }]}>SciEnce Gate Protocol v3.2 Encrypted Hologram</Text>
        </GlassCard>

        {/* Verification Status */}
        <GlassCard style={styles.verifiedCard}>
          <View style={styles.verifiedRow}>
            <ShieldCheck color={colors.success} size={24} />
            <View style={{ marginLeft: 12 }}>
              <Text style={[styles.verifiedTitle, { color: colors.text }]}>Verified Student Active Pass</Text>
              <Text style={[styles.verifiedSub, { color: colors.textSecondary }]}>Valid for entry at Hatton Auditorium & Online Portal</Text>
            </View>
          </View>
        </GlassCard>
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
  idCard: {
    padding: 20,
    marginBottom: 20,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  instTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  instCampus: {
    fontSize: 10,
    marginTop: 2,
  },
  photoInfoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  studentInfoCol: {
    marginLeft: 16,
    flex: 1,
  },
  name: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.heavy,
  },
  indexNum: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
    marginTop: 2,
  },
  divider: {
    height: 1,
    marginVertical: 14,
  },
  detailGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  gridCol: {
    flex: 1,
  },
  gridLabel: {
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
  gridVal: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
    marginTop: 2,
  },
  qrContainer: {
    alignSelf: 'center',
    padding: 12,
    borderRadius: 16,
    borderWidth: 2,
    marginVertical: 10,
  },
  qrFooterText: {
    fontSize: 10,
    textAlign: 'center',
    marginTop: 6,
  },
  verifiedCard: {
    padding: 14,
  },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  verifiedTitle: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold,
  },
  verifiedSub: {
    fontSize: 10,
    marginTop: 2,
  },
});
