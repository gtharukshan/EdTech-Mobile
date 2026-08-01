import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Clock, MapPin, Users, Video, FileText } from 'lucide-react-native';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';
import { TeacherClass } from '../../store/useTeacherStore';
import { useTheme } from '../../store/useThemeStore';
import { typography } from '../../theme';

interface ClassCardProps {
  item: TeacherClass;
  onStartLive?: () => void;
  onUploadNotes?: () => void;
}

export const ClassCard: React.FC<ClassCardProps> = ({ item, onStartLive, onUploadNotes }) => {
  const { colors } = useTheme();

  return (
    <GlassCard style={styles.card}>
      <View style={styles.header}>
        <View style={{ flex: 1 }}>
          <Text style={[styles.title, { color: colors.text }]}>{item.subjectName}</Text>
          <View style={styles.timeRow}>
            <Clock color={colors.primary} size={14} />
            <Text style={[styles.timeText, { color: colors.textSecondary }]}>
              {item.day} • {item.startTime} - {item.endTime}
            </Text>
          </View>
        </View>

        <Badge
          label={item.status}
          variant={item.status === 'Live' ? 'emerald' : item.status === 'Upcoming' ? 'gold' : 'glass'}
        />
      </View>

      <View style={styles.locationRow}>
        <MapPin color={colors.textSecondary} size={14} />
        <Text style={[styles.locText, { color: colors.textSecondary }]}>{item.hallName}</Text>
      </View>

      <View style={styles.footerRow}>
        <View style={styles.countRow}>
          <Users color={colors.primary} size={16} />
          <Text style={[styles.countText, { color: colors.text }]}>{item.studentCount} Students Enrolled</Text>
        </View>

        <View style={styles.actions}>
          {onUploadNotes && (
            <Pressable
              onPress={onUploadNotes}
              style={[styles.btn, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <FileText color={colors.primary} size={14} />
            </Pressable>
          )}

          {onStartLive && (
            <Pressable
              onPress={onStartLive}
              style={[styles.btn, { backgroundColor: colors.primary, borderColor: colors.primary }]}
            >
              <Video color="#FFFFFF" size={14} />
              <Text style={styles.btnText}>Start Live</Text>
            </Pressable>
          )}
        </View>
      </View>
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  title: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 4,
  },
  timeText: {
    fontSize: typography.sizes.xs,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  locText: {
    fontSize: 11,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 14,
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  countText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semibold,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    gap: 4,
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: typography.weights.bold,
  },
});
