import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Bell } from 'lucide-react-native';
import { typography } from '../../src/theme';
import { CustomHeader } from '../../src/components/common/CustomHeader';
import { GlassCard } from '../../src/components/common/GlassCard';
import { mockNotifications } from '../../src/constants/mockData';
import { NotificationItem } from '../../src/types';
import { useTheme } from '../../src/store/useThemeStore';

export default function NotificationsScreen() {
  const router = useRouter();
  const [list, setList] = useState<NotificationItem[]>(mockNotifications);
  const { colors } = useTheme();

  const markNotificationRead = (id: string) => {
    setList((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.bg }]}>
      <CustomHeader title="Student Alerts & Notices" subtitle="Class Gate Logs, Exam Results & System Notices" onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Recent Notifications</Text>

        {list.map((notif: NotificationItem) => (
          <Pressable key={notif.id} onPress={() => markNotificationRead(notif.id)}>
            <GlassCard
              style={[
                styles.notifCard,
                !notif.isRead && { borderColor: colors.primary, backgroundColor: `${colors.primary}10` },
              ]}
            >
              <View style={styles.notifRow}>
                <View style={[styles.iconBox, { backgroundColor: `${colors.primary}20` }]}>
                  <Bell color={colors.primary} size={20} />
                </View>

                <View style={styles.notifTextCol}>
                  <View style={styles.titleRow}>
                    <Text style={[styles.notifTitle, { color: colors.text }]}>{notif.title}</Text>
                    <Text style={[styles.timestamp, { color: colors.textSecondary }]}>{notif.timestamp}</Text>
                  </View>

                  <Text style={[styles.notifMessage, { color: colors.textSecondary }]}>{notif.body}</Text>
                </View>
              </View>
            </GlassCard>
          </Pressable>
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
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
    marginBottom: 14,
  },
  notifCard: {
    marginBottom: 10,
  },
  notifRow: {
    flexDirection: 'row',
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifTextCol: {
    marginLeft: 12,
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  notifTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
    flex: 1,
  },
  timestamp: {
    fontSize: 10,
  },
  notifMessage: {
    fontSize: typography.sizes.xs,
    marginTop: 4,
    lineHeight: 18,
  },
});
