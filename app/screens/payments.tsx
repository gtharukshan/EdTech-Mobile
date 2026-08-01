import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle2 } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { GoldButton } from '../../src/components/common/GoldButton';
import { Badge } from '../../src/components/common/Badge';
import { mockInvoices } from '../../src/constants/mockData';
import { Invoice } from '../../src/types';
import { useTheme } from '../../src/store/useThemeStore';

export default function PaymentsScreen() {
  const router = useRouter();
  const { colors } = useTheme();

  const handlePayNow = () => {
    Alert.alert('Payment Successful', 'LKR 4,500 monthly fee paid via Gateway. Digital Hologram pass renewed!');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="Tuition Payments & Fees" subtitle="Sri Lanka Online Gateway & Slip Upload" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.content}>
        {/* Active Due Fee Card */}
        <GlassCard variant="goldBorder" style={styles.dueCard}>
          <View style={styles.dueHeader}>
            <View>
              <Text style={[styles.dueTitle, { color: colors.primary }]}>Monthly Tuition Fee - August 2026</Text>
              <Text style={[styles.dueSub, { color: colors.textSecondary }]}>Hatton Auditorium Main Science Hall</Text>
            </View>
            <Badge label="DUE NOW" variant="gold" />
          </View>

          <View style={styles.amountRow}>
            <Text style={[styles.amount, { color: colors.text }]}>LKR 4,500.00</Text>
            <Text style={[styles.dueDate, { color: colors.textSecondary }]}>Due by: Aug 10, 2026</Text>
          </View>

          <GoldButton title="Pay Now LKR 4,500" onPress={handlePayNow} style={{ marginTop: 14 }} />
        </GlassCard>

        {/* Payment History */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Payment Receipts History</Text>

        {mockInvoices.map((pay: Invoice) => (
          <GlassCard key={pay.id} style={styles.historyCard}>
            <View style={styles.historyRow}>
              <View style={[styles.payIconBox, { backgroundColor: `${colors.success}20` }]}>
                <CheckCircle2 color={colors.success} size={22} />
              </View>

              <View style={styles.historyTextCol}>
                <View style={styles.titleRow}>
                  <Text style={[styles.payTitle, { color: colors.text }]}>{pay.monthYear}</Text>
                  <Badge label={pay.status.toUpperCase()} variant={pay.status === 'Paid' ? 'emerald' : 'gold'} />
                </View>
                <Text style={[styles.payDate, { color: colors.textSecondary }]}>
                  Due: {pay.dueDate} {pay.receiptNumber ? `• Ref: ${pay.receiptNumber}` : ''}
                </Text>
                <Text style={[styles.payAmount, { color: colors.primary }]}>LKR {pay.amountLKR.toLocaleString()}</Text>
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
  dueCard: {
    marginBottom: 20,
  },
  dueHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  dueTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  dueSub: {
    fontSize: typography.sizes.xs,
    marginTop: 2,
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  amount: {
    fontSize: 28,
    fontWeight: typography.weights.heavy,
  },
  dueDate: {
    fontSize: 10,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginVertical: 14,
  },
  historyCard: {
    marginBottom: 10,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  payIconBox: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyTextCol: {
    marginLeft: 12,
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  payTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  payDate: {
    fontSize: 10,
    marginTop: 2,
  },
  payAmount: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    marginTop: 4,
  },
});
