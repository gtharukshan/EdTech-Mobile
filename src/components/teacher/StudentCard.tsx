import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { MessageSquare, ChevronRight, AlertTriangle } from 'lucide-react-native';
import { GlassCard } from '../common/GlassCard';
import { Avatar } from '../common/Avatar';
import { Badge } from '../common/Badge';
import { ManagedStudent } from '../../store/useTeacherStore';
import { useTheme } from '../../store/useThemeStore';
import { typography } from '../../theme';

interface StudentCardProps {
  student: ManagedStudent;
  onPressMessage?: () => void;
  onPressProfile?: () => void;
}

export const StudentCard: React.FC<StudentCardProps> = ({
  student,
  onPressMessage,
  onPressProfile,
}) => {
  const { colors } = useTheme();

  return (
    <GlassCard style={styles.card}>
      <Pressable onPress={onPressProfile} style={styles.mainRow}>
        <Avatar uri={student.avatarUrl} size={50} showOnline />
        <View style={styles.infoCol}>
          <View style={styles.nameHeader}>
            <Text style={[styles.name, { color: colors.text }]}>{student.fullName}</Text>
            <Badge
              label={`Grade ${student.grade}`}
              variant={student.grade === 'A' ? 'emerald' : student.grade === 'B' ? 'gold' : 'crimson'}
            />
          </View>
          <Text style={[styles.index, { color: colors.textSecondary }]}>{student.indexNumber}</Text>

          <View style={styles.metricsRow}>
            <Text style={[styles.metricText, { color: colors.textSecondary }]}>
              Att: <Text style={{ color: colors.primary, fontWeight: typography.weights.bold }}>{student.attendancePercent}%</Text>
            </Text>
            <Text style={[styles.metricText, { color: colors.textSecondary }]}>
              Score: <Text style={{ color: colors.primary, fontWeight: typography.weights.bold }}>{student.performanceScore}%</Text>
            </Text>
          </View>

          {student.weakTopics.length > 0 && (
            <View style={styles.weakTopicRow}>
              <AlertTriangle color={colors.warning} size={12} />
              <Text style={[styles.weakTopicText, { color: colors.warning }]} numberOfLines={1}>
                Needs help in: {student.weakTopics.join(', ')}
              </Text>
            </View>
          )}
        </View>

        <View style={styles.rightActions}>
          {onPressMessage && (
            <Pressable
              onPress={onPressMessage}
              style={[styles.msgBtn, { backgroundColor: `${colors.primary}18`, borderColor: colors.primary }]}
            >
              <MessageSquare color={colors.primary} size={16} />
            </Pressable>
          )}
          <ChevronRight color={colors.textSecondary} size={18} />
        </View>
      </Pressable>
    </GlassCard>
  );
};

const styles = StyleSheet.create({
  card: {
    marginBottom: 10,
    padding: 14,
  },
  mainRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoCol: {
    marginLeft: 14,
    flex: 1,
  },
  nameHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 8,
  },
  name: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold,
  },
  index: {
    fontSize: 10,
    marginTop: 2,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 14,
    marginTop: 6,
  },
  metricText: {
    fontSize: 11,
  },
  weakTopicRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 4,
  },
  weakTopicText: {
    fontSize: 10,
    fontWeight: typography.weights.medium,
    flex: 1,
  },
  rightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  msgBtn: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
